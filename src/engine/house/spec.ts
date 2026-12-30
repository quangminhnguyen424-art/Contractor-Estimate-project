// The "house spec": one house as plain data (levels, rooms, walls, doors and windows, roofs, colors). The 3D viewer
// draws whatever this says, the takeoff measures it, and the contractor's corrections change it.
// Feet everywhere. x runs right (east) and y runs up the sheet (north) from the building's bottom-left corner;
// z is up from the first floor. Plain TypeScript, no React and no three.js: the app, the viewer and the tests share it.

export type Pt = [number, number];
export type Rect = [number, number, number, number]; // x0, y0, x1, y1
export type Side = 'n' | 's' | 'e' | 'w';

export const ROOM_TYPES = ['living', 'kitchen', 'dining', 'bedroom', 'bath', 'laundry', 'closet', 'hall', 'entry', 'office', 'garage', 'stair', 'loft', 'utility', 'other'] as const;
export type RoomType = (typeof ROOM_TYPES)[number];

export interface HouseLevel { id: string; name: string; /** Floor height above the first floor. */ elevation: number; /** Floor to ceiling. */ height: number }
export interface HouseRoom {
  id: string; level: string; name: string; type: RoomType; poly: Pt[];
  /** Open to the roof: no flat ceiling. */
  vaulted?: boolean;
  /** 'guess': the drawing did not say; the contractor is asked to check it. 'you': corrected by hand. */
  from?: 'drawing' | 'guess' | 'you';
}
export interface HouseWall { id: string; level: string; a: Pt; b: Pt; kind: 'exterior' | 'interior'; /** The rooms on its two sides. */ rooms: string[] }
export const OPENING_KINDS = ['door', 'window', 'opening', 'garage'] as const;
export type OpeningKind = (typeof OPENING_KINDS)[number];
export interface HouseOpening {
  id: string; level: string; kind: OpeningKind; /** Its middle, on the wall. */ at: Pt; width: number; height: number; /** Bottom above the floor. */ sill: number;
  /** The wall it sits on, worked out by `rebuild`. None: it is not on any wall and is not drawn. */
  wall?: string;
}
export const ROOF_TYPES = ['gable', 'hip', 'shed', 'flat'] as const;
export interface HouseRoof {
  id: string; type: (typeof ROOF_TYPES)[number]; /** The walls it sits on, without the overhang. */ rect: Rect;
  /** Height of the low edge over the wall, above the first floor. */ eave: number; /** Rise in 12. */ pitch: number; overhang: number;
  /** Which way the ridge runs (gable). */ ridge: 'x' | 'y'; /** The high side (shed). */ high?: Side;
}
export interface HouseDeck { id: string; name: string; rect: Rect; z: number }
export interface HouseStair { id: string; level: string; rect: Rect; /** The side you arrive at, going up. */ up: Side }

export const SIDING_STYLES = ['lap', 'board', 'shingle', 'stucco', 'brick'] as const;
export const ROOFING_STYLES = ['shingle', 'metal'] as const;
export const FLOOR_STYLES = ['wood', 'lvp', 'tile', 'carpet', 'concrete'] as const;
export interface Surface<S extends string> { style: S; color: string }
export interface Finishes {
  siding: Surface<(typeof SIDING_STYLES)[number]>;
  roof: Surface<(typeof ROOFING_STYLES)[number]>;
  floor: Surface<(typeof FLOOR_STYLES)[number]>;
  cabinet: string; counter: string; trim: string; wall: string; door: string; /** Tile in bathrooms and showers. */ tile: string;
}
export interface HouseSpec {
  v: 1; name: string; levels: HouseLevel[]; rooms: HouseRoom[]; walls: HouseWall[]; openings: HouseOpening[]; roofs: HouseRoof[];
  decks: HouseDeck[]; stairs: HouseStair[]; /** The house as it is today, for a remodel: shown beside the new one. Never has a `before` of its own. */ before?: HouseSpec; /** Pairs of rooms with no wall between them. */ open: [string, string][]; finishes: Finishes;
}

export const EXT_T = 0.5; // exterior wall, feet
export const INT_T = 0.375; // interior wall
export const FLOOR_T = 1; // floor framing between storeys

export const DEFAULT_FINISHES: Finishes = {
  siding: { style: 'lap', color: '#eceae3' }, roof: { style: 'shingle', color: '#3b4147' }, floor: { style: 'wood', color: '#b98d5f' },
  cabinet: '#3f5a4f', counter: '#ece9e2', trim: '#f7f6f2', wall: '#f1ede4', door: '#8d4a2b', tile: '#d9d8d2',
};

const MAX = { levels: 5, rooms: 80, openings: 200, roofs: 16, decks: 12, stairs: 8, poly: 24 };
export const EPS = 0.02;

const obj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
const list = (v: unknown, max: number) => (Array.isArray(v) ? v.slice(0, max) : []);
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const num = (v: unknown): number | null => { const n = typeof v === 'string' && v.trim() ? Number(v) : v; return typeof n === 'number' && Number.isFinite(n) ? r3(n) : null; };
const within = (v: unknown, lo: number, hi: number, d: number) => { const n = num(v); return n === null ? d : Math.min(hi, Math.max(lo, n)); };
const one = <T extends string>(v: unknown, all: readonly T[], d: T): T => (all.includes(v as T) ? (v as T) : d);
const color = (v: unknown, d: string) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : d);
export const cleanName = (v: unknown, d: string, max = 48) => (typeof v === 'string' ? v.replace(/[<>&"'`\\\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '') || d;
const coord = (v: unknown) => { const n = num(v); return n !== null && Math.abs(n) <= 1000 ? n : null; };
const point = (v: unknown): Pt | null => { const p = list(v, 2).map(coord); return p.length === 2 && p[0] !== null && p[1] !== null ? [p[0], p[1]] : null; };
const rectOf = (v: unknown): Rect | null => {
  const p = list(v, 4).map(coord);
  if (p.length !== 4 || p.some((n) => n === null)) return null;
  const [a, b, c, d] = p as number[];
  const r: Rect = [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)];
  return r[2] - r[0] >= 0.5 && r[3] - r[1] >= 0.5 ? r : null;
};

export function polyArea(p: Pt[]): number {
  let t = 0;
  p.forEach(([x, y], i) => { const [u, v] = p[(i + 1) % p.length]; t += x * v - u * y; });
  return Math.abs(t) / 2;
}
export const boundsOf = (pts: Pt[]): Rect => [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))];
export const houseBounds = (s: Pick<HouseSpec, 'rooms'>): Rect => (s.rooms.length ? boundsOf(s.rooms.flatMap((r) => r.poly)) : [0, 0, 1, 1]);
export function inPoly([x, y]: Pt, p: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i]; const [xj, yj] = p[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export function cleanFinishes(raw: unknown, base: Finishes = DEFAULT_FINISHES): Finishes {
  const f = obj(raw); const s = obj(f.siding); const r = obj(f.roof); const fl = obj(f.floor);
  return {
    siding: { style: one(s.style, SIDING_STYLES, base.siding.style), color: color(s.color, base.siding.color) },
    roof: { style: one(r.style, ROOFING_STYLES, base.roof.style), color: color(r.color, base.roof.color) },
    floor: { style: one(fl.style, FLOOR_STYLES, base.floor.style), color: color(fl.color, base.floor.color) },
    cabinet: color(f.cabinet, base.cabinet), counter: color(f.counter, base.counter), trim: color(f.trim, base.trim), wall: color(f.wall, base.wall), door: color(f.door, base.door), tile: color(f.tile, base.tile),
  };
}

/** Turns anything (an AI answer, a saved file, a shared link) into a safe spec, or null when there is no house in it. */
/** A house from anywhere (a file, the AI, another device) made safe to draw, with the earlier house if it carries one. */
export function cleanHouse(raw: unknown): HouseSpec | null {
  const s = cleanOne(raw); if (!s) return null;
  const was = obj(raw).before; const before = was ? cleanOne(was) : null;
  return before ? { ...s, before } : s;
}
function cleanOne(raw: unknown): HouseSpec | null {
  const h = obj(raw);
  const ids = () => { const used = new Set<string>(); return (v: unknown, d: string) => { let id = typeof v === 'string' && /^[\w-]{1,40}$/.test(v) ? v : d; while (used.has(id)) id = `${id.slice(0, 34)}_${used.size}`; used.add(id); return id; }; };
  const lid = ids();
  const levels = list(h.levels, MAX.levels).map((v, i): HouseLevel => {
    const l = obj(v);
    return { id: lid(l.id, `L${i + 1}`), name: cleanName(l.name, `Level ${i + 1}`), elevation: within(l.elevation, -20, 60, i * 10), height: within(l.height, 6, 30, 8) };
  }).sort((a, b) => a.elevation - b.elevation);
  const has = new Set(levels.map((l) => l.id));
  const rid = ids();
  const rooms = list(h.rooms, MAX.rooms).flatMap((v, i): HouseRoom[] => {
    const r = obj(v); const pts = list(r.poly, MAX.poly).map(point);
    if (!has.has(String(r.level)) || pts.length < 3 || pts.some((p) => !p) || polyArea(pts as Pt[]) < 1) return [];
    return [{
      id: rid(r.id, `r${i + 1}`), level: String(r.level), name: cleanName(r.name, `Room ${i + 1}`), type: one(r.type, ROOM_TYPES, 'other'), poly: tidyPoly(pts as Pt[]),
      ...(r.vaulted === true ? { vaulted: true } : {}), ...(r.from === 'drawing' || r.from === 'guess' || r.from === 'you' ? { from: r.from } : {}),
    }];
  });
  if (!levels.length || !rooms.length) return null;
  const roomIds = new Set(rooms.map((r) => r.id));
  const oid = ids(); const fid = ids(); const did = ids(); const sid = ids();
  const spec: HouseSpec = {
    v: 1, name: cleanName(h.name, 'House', 80), levels, rooms, walls: [],
    openings: list(h.openings, MAX.openings).flatMap((v, i): HouseOpening[] => {
      const o = obj(v); const at = point(o.at); const kind = one(o.kind, OPENING_KINDS, 'door');
      if (!at || !has.has(String(o.level))) return [];
      return [{ id: oid(o.id, `o${i + 1}`), level: String(o.level), kind, at, width: within(o.width, 0.5, 40, 3), height: within(o.height, 0.5, 24, 6.67), sill: kind === 'window' ? within(o.sill, 0, 24, 3) : 0 }];
    }),
    roofs: list(h.roofs, MAX.roofs).flatMap((v, i): HouseRoof[] => {
      const r = obj(v); const rect = rectOf(r.rect);
      if (!rect) return [];
      const type = one(r.type, ROOF_TYPES, 'gable');
      return [{
        id: fid(r.id, `f${i + 1}`), type, rect, eave: within(r.eave, 1, 80, 8), pitch: type === 'flat' ? 0 : within(r.pitch, 0.25, 24, 6), overhang: within(r.overhang, 0, 8, 1),
        ridge: one(r.ridge, ['x', 'y'] as const, rect[2] - rect[0] >= rect[3] - rect[1] ? 'x' : 'y'), ...(type === 'shed' ? { high: one(r.high, ['n', 's', 'e', 'w'] as const, 'n') } : {}),
      }];
    }),
    decks: list(h.decks, MAX.decks).flatMap((v, i): HouseDeck[] => { const d = obj(v); const rect = rectOf(d.rect); return rect ? [{ id: did(d.id, `d${i + 1}`), name: cleanName(d.name, 'Porch'), rect, z: within(d.z, -10, 40, -0.3) }] : []; }),
    stairs: list(h.stairs, MAX.stairs).flatMap((v, i): HouseStair[] => { const d = obj(v); const rect = rectOf(d.rect); return rect && has.has(String(d.level)) ? [{ id: sid(d.id, `s${i + 1}`), level: String(d.level), rect, up: one(d.up, ['n', 's', 'e', 'w'] as const, 'n') }] : []; }),
    open: list(h.open, 100).flatMap((v): [string, string][] => { const [a, b] = list(v, 2); return typeof a === 'string' && typeof b === 'string' && a !== b && roomIds.has(a) && roomIds.has(b) ? [[a, b]] : []; }),
    finishes: cleanFinishes(h.finishes),
  };
  return rebuild(spec);
}

/** Drops repeated points and points in the middle of a straight side. */
function tidyPoly(p: Pt[]): Pt[] {
  const out = p.filter((q, i) => { const n = p[(i + 1) % p.length]; return Math.hypot(q[0] - n[0], q[1] - n[1]) > EPS; });
  const kept = out.filter((q, i) => { const a = out[(i + out.length - 1) % out.length]; const b = out[(i + 1) % out.length]; return Math.abs((q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0])) > 1e-3; });
  return kept.length >= 3 ? kept : p;
}

/** Works the walls out again from the rooms and puts every opening back on its wall. Call it after any change. */
export function rebuild(s: HouseSpec): HouseSpec {
  const walls = deriveWalls(s);
  return { ...s, walls, openings: s.openings.map((o) => attach(o, walls)) };
}

/** The rooms' edges, each once: with a room on both sides it is an interior wall, with a room on one side an exterior one. */
export function deriveWalls(s: Pick<HouseSpec, 'levels' | 'rooms' | 'open'>): HouseWall[] {
  const openPair = new Set(s.open.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));
  const walls: HouseWall[] = [];
  for (const level of s.levels) {
    // Each edge on its line: along an axis, at one coordinate, from t0 to t1, with the room on its + or − side.
    type Edge = { t0: number; t1: number; plus: boolean; room: string };
    const lines = new Map<string, { axis: 'x' | 'y'; c: number; edges: Edge[] }>();
    const slanted: { a: Pt; b: Pt; room: string }[] = [];
    for (const r of s.rooms.filter((x) => x.level === level.id)) {
      r.poly.forEach((a, i) => {
        const b = r.poly[(i + 1) % r.poly.length];
        const axis = Math.abs(a[1] - b[1]) < EPS ? 'x' : Math.abs(a[0] - b[0]) < EPS ? 'y' : null;
        if (!axis) { slanted.push({ a, b, room: r.id }); return; }
        const k = axis === 'x' ? 0 : 1; const c = axis === 'x' ? a[1] : a[0];
        const t0 = Math.min(a[k], b[k]); const t1 = Math.max(a[k], b[k]);
        if (t1 - t0 < EPS) return;
        const mid = (t0 + t1) / 2;
        const plus = inPoly(axis === 'x' ? [mid, c + 0.05] : [c + 0.05, mid], r.poly);
        const key = `${axis}${Math.round(c * 20)}`;
        if (!lines.has(key)) lines.set(key, { axis, c, edges: [] });
        lines.get(key)!.edges.push({ t0, t1, plus, room: r.id });
      });
    }
    let n = 0;
    const push = (a: Pt, b: Pt, rooms: string[]) => walls.push({ id: `${level.id}w${++n}`, level: level.id, a, b, kind: rooms.length > 1 ? 'interior' : 'exterior', rooms });
    for (const key of [...lines.keys()].sort()) {
      const { axis, c, edges } = lines.get(key)!;
      const cuts = [...new Set(edges.flatMap((e) => [e.t0, e.t1]))].sort((p, q) => p - q).filter((t, i, all) => !i || t - all[i - 1] > EPS);
      let run: { t0: number; t1: number; rooms: string[] } | null = null;
      const flush = () => { if (run) push(axis === 'x' ? [run.t0, c] : [c, run.t0], axis === 'x' ? [run.t1, c] : [c, run.t1], run.rooms); run = null; };
      for (let i = 0; i < cuts.length - 1; i++) {
        const mid = (cuts[i] + cuts[i + 1]) / 2;
        const on = edges.filter((e) => mid > e.t0 && mid < e.t1);
        const plus = on.find((e) => e.plus)?.room; const minus = on.find((e) => !e.plus)?.room;
        const rooms = [minus, plus].filter((x): x is string => !!x);
        const none = !rooms.length || (rooms.length === 2 && openPair.has(rooms.join('|')));
        const same: boolean = !!run && !none && (run as { rooms: string[] }).rooms.join('|') === rooms.join('|');
        if (same) (run as unknown as { t1: number }).t1 = cuts[i + 1];
        else { flush(); if (!none) run = { t0: cuts[i], t1: cuts[i + 1], rooms }; }
      }
      flush();
    }
    // Angled walls are shared only when both rooms list the very same edge.
    const near = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.1;
    slanted.forEach((e, i) => {
      const twin = slanted.findIndex((o, j) => j !== i && o.room !== e.room && ((near(o.a, e.b) && near(o.b, e.a)) || (near(o.a, e.a) && near(o.b, e.b))));
      if (twin >= 0 && twin < i) return;
      const rooms = twin >= 0 ? [e.room, slanted[twin].room] : [e.room];
      if (rooms.length === 2 && openPair.has(rooms.join('|'))) return;
      push(e.a, e.b, rooms);
    });
  }
  return walls;
}

export const wallLength = (w: Pick<HouseWall, 'a' | 'b'>) => Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]);
/** Distance along a wall to the point nearest `p`, and how far off the wall `p` is. */
export function project(w: Pick<HouseWall, 'a' | 'b'>, p: Pt): { u: number; off: number } {
  const L = wallLength(w) || 1; const dx = (w.b[0] - w.a[0]) / L; const dy = (w.b[1] - w.a[1]) / L;
  const u = Math.max(0, Math.min(L, (p[0] - w.a[0]) * dx + (p[1] - w.a[1]) * dy));
  return { u, off: Math.hypot(w.a[0] + dx * u - p[0], w.a[1] + dy * u - p[1]) };
}
export const along = (w: Pick<HouseWall, 'a' | 'b'>, u: number): Pt => { const L = wallLength(w) || 1; return [r3(w.a[0] + ((w.b[0] - w.a[0]) * u) / L), r3(w.a[1] + ((w.b[1] - w.a[1]) * u) / L)]; };

/** An opening counts as on a wall when its middle is within this many feet of it. */
const REACH = 1.25;
function attach(o: HouseOpening, walls: HouseWall[]): HouseOpening {
  const { wall: _old, ...rest } = o;
  let best: { w: HouseWall; u: number; off: number } | null = null;
  for (const w of walls) {
    if (w.level !== o.level) continue;
    // Windows and garage doors belong on an outside wall when one is as near.
    const p = project(w, o.at); const off = p.off + (o.kind === 'window' || o.kind === 'garage' ? (w.kind === 'interior' ? 0.5 : 0) : 0);
    if (off <= REACH && (!best || off < best.off - 1e-6)) best = { w, u: p.u, off };
  }
  if (!best) return rest;
  const L = wallLength(best.w); const half = Math.min(o.width, L) / 2;
  return { ...rest, at: along(best.w, Math.max(half, Math.min(L - half, best.u))), wall: best.w.id };
}

export const levelOf = (s: HouseSpec, id: string) => s.levels.find((l) => l.id === id) ?? s.levels[0];
export const roomOf = (s: HouseSpec, id: string) => s.rooms.find((r) => r.id === id);
