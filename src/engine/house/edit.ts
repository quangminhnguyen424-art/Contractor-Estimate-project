// The contractor's corrections to the house. Every change returns a new spec with its walls worked out again.
import { along, boundsOf, cleanHouse, EPS, houseBounds, levelOf, polyArea, rebuild, wallLength, type HouseOpening, type HouseRoof, type HouseRoom, type HouseSpec, type OpeningKind, type Pt, type Rect } from './spec';

const near = (a: number, b: number) => Math.abs(a - b) < 0.06;
const newId = (p: string, used: { id: string }[]) => { let n = used.length + 1; while (used.some((u) => u.id === `${p}${n}`)) n++; return `${p}${n}`; };

export const patchRoom = (s: HouseSpec, id: string, p: Partial<Pick<HouseRoom, 'name' | 'type' | 'vaulted'>>): HouseSpec =>
  rebuild({ ...s, rooms: s.rooms.map((r) => (r.id === id ? { ...r, ...p, from: 'you' } : r)) });

/**
 * Sets a room's width (x) or depth (y) by moving its right or top wall.
 * 'grow': everything past that wall moves with it, so other rooms keep their size and the house changes.
 * 'wall': only that wall line moves; the house keeps its size. An outside wall always changes the house.
 * A size that would squeeze another room below a foot is refused (the same spec comes back).
 */
export function resizeRoom(s: HouseSpec, id: string, axis: 'x' | 'y', size: number, mode: 'grow' | 'wall'): HouseSpec {
  const room = s.rooms.find((r) => r.id === id); const k = axis === 'x' ? 0 : 1;
  if (!room || !(size >= 1) || size > 300) return s;
  const b = boundsOf(room.poly); const edge = b[k + 2]; const by = size - (edge - b[k]);
  if (Math.abs(by) < 1e-6) return s;
  const line = mode === 'wall' && !near(edge, houseBounds(s)[k + 2]);
  const move = (v: number) => (line ? near(v, edge) : v > edge - EPS) ? Math.round((v + by) * 1000) / 1000 : v;
  const pt = (p: Pt): Pt => (k ? [p[0], move(p[1])] : [move(p[0]), p[1]]);
  const rect = (r: Rect): Rect => (k ? [r[0], move(r[1]), r[2], move(r[3])] : [move(r[0]), r[1], move(r[2]), r[3]]);
  const here = (level: string) => !line || level === room.level;
  const rooms = s.rooms.map((r) => (here(r.level) ? { ...r, poly: r.poly.map(pt), ...(r.id === id ? { from: 'you' as const } : {}) } : r));
  const broke = rooms.some((r, i) => { const n = boundsOf(r.poly); const o = boundsOf(s.rooms[i].poly); return n[k + 2] - n[k] < Math.min(1, o[k + 2] - o[k]) - EPS || polyArea(r.poly) < 1; });
  // Moving one line past another corner of the plan would fold a room over itself.
  const crossed = s.rooms.some((r) => here(r.level) && r.poly.some((p) => !near(p[k], edge) && (by > 0 ? line && p[k] > edge && p[k] < edge + by + 0.5 : p[k] < edge && p[k] > edge + by - 0.5 && (r.id !== id || !near(p[k], b[k])))));
  if (broke || crossed) return s;
  return rebuild({
    ...s, rooms,
    openings: s.openings.map((o) => (here(o.level) ? { ...o, at: pt(o.at) } : o)),
    ...(line ? {} : { roofs: s.roofs.map((r) => ({ ...r, rect: rect(r.rect) })), decks: s.decks.map((d) => ({ ...d, rect: rect(d.rect) })) }),
    stairs: s.stairs.map((d) => (here(d.level) && !line ? { ...d, rect: rect(d.rect) } : d)),
  });
}

/** Changes a floor-to-ceiling height; floors and roofs above it move by the same amount. */
export function setLevelHeight(s: HouseSpec, id: string, height: number): HouseSpec {
  const l = levelOf(s, id); const h = Math.min(30, Math.max(6, height)); const by = h - l.height;
  const top = l.elevation + l.height;
  if (!(Math.abs(by) > 1e-6)) return s;
  return rebuild({
    ...s,
    levels: s.levels.map((x) => (x.id === l.id ? { ...x, height: h } : x.elevation > l.elevation ? { ...x, elevation: x.elevation + by } : x)),
    // A porch roof hangs on the wall below the ceiling line: it stays where it is.
    roofs: s.roofs.map((r) => (r.eave > top - 0.75 ? { ...r, eave: Math.round((r.eave + by) * 1000) / 1000 } : r)),
  });
}

export const patchRoof = (s: HouseSpec, id: string, p: Partial<Omit<HouseRoof, 'id'>>): HouseSpec => cleanHouse({ ...s, roofs: s.roofs.map((r) => (r.id === id ? { ...r, ...p } : r)) }) ?? s;
export const patchOpening = (s: HouseSpec, id: string, p: Partial<Omit<HouseOpening, 'id' | 'wall'>>): HouseSpec => cleanHouse({ ...s, openings: s.openings.map((o) => (o.id === id ? { ...o, ...p } : o)) }) ?? s;
export const removeOpening = (s: HouseSpec, id: string): HouseSpec => rebuild({ ...s, openings: s.openings.filter((o) => o.id !== id) });

const SIZE: Record<OpeningKind, [number, number, number]> = { door: [2.67, 6.67, 0], window: [3, 4, 3], opening: [4, 6.8, 0], garage: [9, 7, 0] };
/** Adds a door or window to a room, on the free stretch of wall that suits it best; the contractor then moves or sizes it. */
export function addOpening(s: HouseSpec, roomId: string, kind: OpeningKind): HouseSpec {
  const room = s.rooms.find((r) => r.id === roomId); const [width, height, sill] = SIZE[kind];
  if (!room) return s;
  const outside = kind === 'window' || kind === 'garage';
  const spots = s.walls.filter((w) => w.rooms.includes(roomId)).flatMap((w) => {
    const L = wallLength(w); const taken = s.openings.filter((o) => o.wall === w.id);
    return [0.5, 0.25, 0.75].map((t) => ({ w, at: along(w, L * t), L, score: (outside === (w.kind === 'exterior') ? 100 : 0) + L / 10 }))
      .filter((c) => c.L >= width + 0.5 && taken.every((o) => Math.hypot(o.at[0] - c.at[0], o.at[1] - c.at[1]) > (o.width + width) / 2 + 0.3));
  }).sort((a, b) => b.score - a.score);
  if (!spots.length) return s;
  return rebuild({ ...s, openings: [...s.openings, { id: newId('n', s.openings), level: room.level, kind, at: spots[0].at, width, height, sill }] });
}

/** Adds a room against the right side of that floor; the contractor sizes it from there. */
export function addRoom(s: HouseSpec, level: string, name: string, width: number, depth: number): HouseSpec {
  const same = s.rooms.filter((r) => r.level === level);
  const b = same.length ? boundsOf(same.flatMap((r) => r.poly)) : houseBounds(s);
  const [x, y] = [b[2], b[1]];
  return cleanHouse({ ...s, rooms: [...s.rooms, { id: newId('n', s.rooms), level, name, type: 'other', poly: [[x, y], [x + width, y], [x + width, y + depth], [x, y + depth]], from: 'you' }] }) ?? s;
}
export function removeRoom(s: HouseSpec, id: string): HouseSpec {
  return s.rooms.length > 1 ? rebuild({ ...s, rooms: s.rooms.filter((r) => r.id !== id), open: s.open.filter((p) => !p.includes(id)) }) : s;
}
