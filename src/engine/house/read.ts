// Turns what the AI read from the drawings into a house spec. The AI only reads; everything here is plain code:
// lining rooms up on shared walls, stacking the floors, filling in what was not on the sheets and saying so.
import { extractJson } from '../ai';
import { checkHouse, type HouseIssue, type Printed } from './check';
import { cleanHouse, cleanName, DEFAULT_FINISHES, FLOOR_T, houseBounds, ROOM_TYPES, SIDING_STYLES, type HouseLevel, type HouseRoof, type HouseSpec, type Pt, type Rect, type RoomType, type Side } from './spec';

// ---- Which sheets matter ----

export type SheetKind = 'floor' | 'elevation' | 'roof' | 'section' | 'other';
export interface Sheet { n: number; kind: SheetKind; level?: string; best?: boolean; /** A second floor plan drawn on the same page. */ also?: string }

const LEVEL_WORDS: [RegExp, string, number][] = [
  [/\b(basement|lower (level|floor))\b/i, 'Basement', -1], [/\b(first|1st|main|ground)[ -](floor|level|storey)\b|\blevel (1|one)\b/i, 'First floor', 0],
  [/\b(second|2nd|upper)[ -](floor|level|storey)\b|\blevel (2|two)\b/i, 'Second floor', 1], [/\b(third|3rd)[ -](floor|level|storey)\b|\blevel (3|three)\b/i, 'Third floor', 2], [/\b(loft|attic)\b/i, 'Loft', 3],
];
/** Where a storey sits in the house by its name: basement, first, second… */
export const levelRank = (name: string) => LEVEL_WORDS.find(([re]) => re.test(name))?.[2] ?? 0.5;

const NOT_PLAN = /\b(electrical|lighting|power|plumbing|mechanical|hvac|framing|foundation|reflected|ceiling plan|demolition|demo|existing|site|landscape|erosion|fire|energy)\b/i;
/** Sorts a page from its own title words, without AI. Null when the words do not settle it. */
export function sheetFromText(title: string): Omit<Sheet, 'n'> | null {
  const t = title.replace(/\s+/g, ' ');
  // Each floor plan title on the page, with the words just before it; "loft plan" counts as one.
  const plans = [...t.matchAll(/((?:[\w,&-]+ ){0,3}?)\b(floor plans?|(?:loft|basement|level \w+) plan)\b/gi)].filter((m) => !NOT_PLAN.test(m[0]));
  const plan = plans[0] ?? /([\w ,&-]{0,40})\bfloor plans?\b|([\w ,&-]{0,40})\b(loft|basement|level \w+) plan\b/i.exec(t);
  const hits = [/\belevations?\b/i.test(t) ? 'elevation' : '', /\broof plan\b/i.test(t) ? 'roof' : '', /\b(building|cross|house) sections?\b/i.test(t) ? 'section' : '', plan && !NOT_PLAN.test(plan[0]) ? 'floor' : ''].filter(Boolean) as SheetKind[];
  if (hits.length !== 1) return !hits.length && NOT_PLAN.test(t) ? { kind: 'other' } : null;
  if (hits[0] !== 'floor') return { kind: hits[0] };
  const levels = [...new Set((plans.length ? plans.map((m) => m[0]) : [plan![0]]).map((words) => LEVEL_WORDS.find(([re]) => re.test(words))?.[1] ?? 'First floor'))].sort((a, b) => levelRank(a) - levelRank(b));
  return { kind: 'floor', level: levels[0], ...(levels[1] ? { also: levels[1] } : {}) };
}

export function sheetsFromReply(text: string, pages: number[]): Sheet[] {
  const raw = (extractJson(text) as { pages?: unknown }).pages;
  return (Array.isArray(raw) ? raw : []).flatMap((p): Sheet[] => {
    const kind = (['floor', 'elevation', 'roof', 'section', 'other'] as const).find((k) => k === p?.kind);
    if (!kind || !pages.includes(p?.n)) return [];
    return [{ n: p.n, kind, ...(kind === 'floor' ? { level: cleanName(p.level, 'First floor', 40) } : {}), ...(p.best === true ? { best: true } : {}) }];
  });
}

/** One entry per floor plan: a page with two of them gives two. */
export function floorEntries(sheets: Sheet[]): Sheet[] {
  return sheets.filter((s) => s.kind === 'floor').flatMap(({ also, ...s }) => (also ? [s, { ...s, level: also }] : [s]));
}
/** The entries of one page folded back together, for the screen that shows each page once. */
export function onePerPage(floors: Sheet[]): Sheet[] {
  return floors.reduce<Sheet[]>((out, f) => { const same = out.find((x) => x.n === f.n); if (!same) out.push({ ...f }); else if (f.level && f.level !== same.level) same.also ??= f.level; return out; }, []);
}

/** The pages worth paying to read: one plan per storey (at most 4) and at most 4 pages of the outside. */
export function pickSheets(sheets: Sheet[]): { floors: Sheet[]; outside: Sheet[] } {
  const byBest = [...sheets].sort((a, b) => Number(!!b.best) - Number(!!a.best) || a.n - b.n);
  const floors: Sheet[] = [];
  for (const s of floorEntries(byBest)) if (!floors.some((f) => (f.level ?? '').toLowerCase() === (s.level ?? '').toLowerCase())) floors.push(s);
  const outside = byBest.filter((s) => s.kind === 'elevation').slice(0, 2).concat(byBest.filter((s) => s.kind === 'roof').slice(0, 1), byBest.filter((s) => s.kind === 'section').slice(0, 1));
  return { floors: floors.sort((a, b) => levelRank(a.level ?? '') - levelRank(b.level ?? '') || a.n - b.n).slice(0, 4), outside };
}

/** Takes contact details off words found on a sheet before they are sent anywhere or shown. */
export function withoutContacts(text: string): string {
  return text
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '')
    .replace(/(\+?1[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}/g, '')
    .replace(/\b\d{2,6}\s+(?:[NSEW]\.?|[NS][EW])?\s*(?:[\w']+\s+){1,4}(?:street|st|avenue|ave|road|rd|drive|dr|lane|ln|court|ct|place|pl|way|blvd|boulevard|circle|cir|terrace|ter|highway|hwy)\b\.?(?:\s+(?:[NSEW]|[NS][EW])\b)?/gi, '')
    .replace(/\b(owner|client|applicant|prepared for|project address|site address|parcel|apn)\b\s*(no|number|name|#)?\s*[:.#].*/gi, '');
}

// ---- One storey ----

export interface LevelReading {
  name: string; ceiling?: number; overall?: [number, number];
  rooms: { name: string; type: RoomType; poly: Pt[]; printed?: [number, number]; sure: boolean; vaulted: boolean }[];
  open: [string, string][];
  openings: { kind: string; at: Pt; width?: unknown; height?: unknown; sill?: unknown }[];
  stairs: { rect: Rect; up?: unknown }[]; porches: { name: string; rect: Rect; covered: boolean }[]; notes: string[];
}
const arr = (v: unknown): Record<string, any>[] => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []);
/** 12.5, "12.5", or 12'-6" the way plans print it. */
export function feet(v: unknown): number | undefined {
  if (typeof v === 'number') return Number.isFinite(v) ? v : undefined;
  if (typeof v !== 'string') return undefined;
  const t = v.trim().replace(/[′’]/g, "'").replace(/[″”]/g, '"');
  const m = /^(\d+)\s*'\s*-?\s*(?:(\d+)?(?:\s*-?\s*(\d+)\/(\d+))?\s*"?)?$/.exec(t);
  if (m) return Number(m[1]) + (Number(m[2] ?? 0) + (m[3] ? Number(m[3]) / Number(m[4]) : 0)) / 12;
  return t && Number.isFinite(Number(t)) ? Number(t) : undefined;
}
const nums = (v: unknown, n: number): number[] | undefined => { const a = Array.isArray(v) ? v.slice(0, n).map(feet) : []; return a.length === n && a.every((x) => x !== undefined && Math.abs(x) < 1000) ? (a as number[]) : undefined; };
const pair = (v: unknown): [number, number] | undefined => { const p = nums(v, 2); return p && p[0] > 1 && p[1] > 1 ? [p[0], p[1]] : undefined; };
const notesOf = (v: unknown) => (Array.isArray(v) ? v : []).filter((x): x is string => typeof x === 'string' && !!x.trim()).map((x) => withoutContacts(x).replace(/[<>]/g, ' ').trim().slice(0, 220)).filter(Boolean).slice(0, 6);
const box = ([a, b, c, d]: number[]): Rect => [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)];

export function readLevel(text: string, name: string): LevelReading {
  const j = extractJson(text) as Record<string, unknown>;
  const rooms = arr(j.rooms).flatMap((r): LevelReading['rooms'] => {
    const rect = nums(r.rect, 4); const poly = Array.isArray(r.poly) ? r.poly.map((p: unknown) => nums(p, 2)) : [];
    const pts: Pt[] = poly.length >= 3 && poly.every(Boolean) ? (poly as Pt[]) : rect ? (([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]] as Pt[])(box(rect)) : [];
    if (!pts.length) return [];
    return [{ name: cleanName(withoutContacts(String(r.name ?? '')), 'Room'), type: ROOM_TYPES.find((t) => t === r.type) ?? 'other', poly: pts, printed: pair(r.printed), sure: r.sure !== false, vaulted: r.vaulted === true }];
  });
  if (!rooms.length) throw new Error('No rooms could be read on that page. Pick a page with a floor plan.');
  const ceiling = feet(j.ceiling);
  return {
    name, rooms, notes: notesOf(j.notes), overall: pair(j.overall), ...(ceiling && ceiling >= 6 && ceiling <= 30 ? { ceiling } : {}),
    open: (Array.isArray(j.open) ? j.open : []).flatMap((p: unknown): [string, string][] => (Array.isArray(p) && typeof p[0] === 'string' && typeof p[1] === 'string' ? [[p[0], p[1]]] : [])),
    openings: arr(j.openings).flatMap((o) => { const at = nums(o.at, 2); return at ? [{ kind: String(o.kind), at: at as Pt, width: feet(o.width), height: feet(o.height), sill: feet(o.sill) }] : []; }),
    stairs: arr(j.stairs).flatMap((o) => { const r = nums(o.rect, 4); return r ? [{ rect: box(r), up: o.up }] : []; }),
    porches: arr(j.porches).flatMap((o) => { const r = nums(o.rect, 4); return r ? [{ name: cleanName(o.name, 'Porch'), rect: box(r), covered: o.covered === true }] : []; }),
  };
}

// ---- The outside ----

export interface OutsideReading { levels: { name: string; ceiling?: number; floorToFloor?: number }[]; roofs: Partial<HouseRoof>[]; siding?: string; roofing?: string; notes: string[] }
export function readOutside(text: string): OutsideReading {
  const j = extractJson(text) as Record<string, any>;
  return {
    levels: arr(j.levels).map((l) => ({ name: String(l.name ?? ''), ceiling: feet(l.ceiling), floorToFloor: feet(l.floorToFloor) })),
    roofs: arr(j.roofs).flatMap((r): Partial<HouseRoof>[] => { const rect = nums(r.rect, 4); return rect ? [{ type: r.type, rect: box(rect), eave: feet(r.eave), pitch: feet(r.pitch), overhang: feet(r.overhang), ridge: r.ridge, high: r.high }] : []; }),
    siding: SIDING_STYLES.find((s) => s === j.siding?.style), roofing: ['shingle', 'metal'].find((s) => s === j.roofing), notes: notesOf(j.notes),
  };
}

// ---- Putting the house together ----

/** Rooms measured to the face of a wall leave gaps as wide as the wall: numbers this close are the same wall. */
const SNAP = 0.7;
/** Maps nearly equal positions to one shared position (the most used one wins, so printed sizes survive). */
export function snapper(values: number[], tol = SNAP): (v: number) => number {
  const count = new Map<number, number>();
  for (const v of values) { const k = Math.round(v * 24) / 24; count.set(k, (count.get(k) ?? 0) + 1); }
  const keys = [...count.keys()].sort((a, b) => a - b); const groups: number[][] = [];
  for (const k of keys) { const g = groups[groups.length - 1]; if (g && k - g[0] <= tol) g.push(k); else groups.push([k]); }
  const to = groups.map((g) => ({ lo: g[0], hi: g[g.length - 1], at: g.length === 2 && count.get(g[0]) === count.get(g[1]) ? Math.round(((g[0] + g[1]) / 2) * 100) / 100 : g.reduce((b, k) => (count.get(k)! > count.get(b)! ? k : b), g[0]) }));
  return (v) => { const g = to.find((x) => v >= x.lo - 0.03 && v <= x.hi + 0.03); return Math.round((g ? g.at : v) * 100) / 100; };
}

export interface HouseReading { spec: HouseSpec; issues: HouseIssue[]; notes: string[]; said: Printed }

/** The whole house from its readings. What the drawings did not say gets a usual value and a line asking to check it. */
export function assembleHouse(name: string, readings: LevelReading[], outside: OutsideReading | null): HouseReading {
  const floors = [...readings].sort((a, b) => levelRank(a.name) - levelRank(b.name));
  if (!floors.length) throw new Error('No floor plan was read.');
  const xs = floors.flatMap((f) => f.rooms.flatMap((r) => r.poly.map((p) => p[0]))); const ys = floors.flatMap((f) => f.rooms.flatMap((r) => r.poly.map((p) => p[1])));
  const sx = snapper(xs); const sy = snapper(ys);
  const assumed: string[] = []; const levels: HouseLevel[] = [];
  floors.forEach((f, i) => {
    const o = outside?.levels.find((l) => levelRank(l.name) === levelRank(f.name) && l.name) ?? outside?.levels[i];
    const height = f.ceiling ?? o?.ceiling;
    if (!height) assumed.push(`${f.name}: the ceiling height was not found, so 8 ft is used. Check it.`);
    const below = levels[i - 1]; const prev = i ? (outside?.levels.find((l) => l.name && levelRank(l.name) === levelRank(floors[i - 1].name)) ?? outside?.levels[i - 1]) : undefined;
    const rise = below ? Math.max(below.height + 0.5, prev?.floorToFloor ?? below.height + FLOOR_T) : 0;
    levels.push({ id: `L${i + 1}`, name: f.name, elevation: below ? below.elevation + rise : 0, height: height ?? 8 });
  });
  // The first floor sits at zero; a basement goes below it.
  const first = Math.max(0, floors.findIndex((f) => levelRank(f.name) >= 0)); const zero = levels[first].elevation;
  levels.forEach((l) => { l.elevation -= zero; });

  const said: Printed = { printed: {}, overall: floors[0].overall };
  const rooms: unknown[] = []; const openings: unknown[] = []; const open: [string, string][] = []; const decks: unknown[] = []; const stairs: unknown[] = []; const covered: Rect[] = [];
  floors.forEach((f, i) => {
    const level = levels[i].id; const idOf = new Map<string, string>();
    f.rooms.forEach((r, k) => {
      const id = `${level}r${k + 1}`; const key = r.name.toLowerCase();
      if (!idOf.has(key)) idOf.set(key, id);
      if (r.printed) said.printed![id] = r.printed;
      rooms.push({ id, level, name: r.name, type: r.type, poly: r.poly.map((p) => [sx(p[0]), sy(p[1])]), vaulted: r.vaulted, from: r.sure ? 'drawing' : 'guess' });
    });
    for (const [a, b] of f.open) { const p = idOf.get(a.toLowerCase()); const q = idOf.get(b.toLowerCase()); if (p && q) open.push([p, q]); }
    for (const o of f.openings) openings.push({ level, kind: o.kind, at: [sx(o.at[0]), sy(o.at[1])], width: o.width, height: o.height, sill: o.sill });
    for (const s of f.stairs) if (i < floors.length - 1) stairs.push({ level, rect: s.rect, up: s.up });
    for (const p of f.porches) { decks.push({ name: p.name, rect: p.rect, z: levels[i].elevation - 0.3 }); if (p.covered) covered.push(p.rect); }
  });

  const draft = cleanHouse({ name, levels, rooms, openings, open, decks, stairs });
  if (!draft) throw new Error('No rooms could be read. Pick a page with a floor plan.');
  let roofs = (outside?.roofs ?? []).map((r) => ({ ...r }) as Record<string, unknown>);
  const top = levels[levels.length - 1];
  if (!roofs.length) {
    roofs = usualRoofs(draft).map((r) => ({ ...r }));
    assumed.push('The roof was not read from the drawings, so a 6 in 12 gable is used. Check it under Roof.');
  } else for (const r of roofs) {
    if (r.eave === undefined) r.eave = top.elevation + top.height;
    if (r.pitch === undefined && r.type !== 'flat') { r.pitch = 6; assumed.push('A roof pitch was not readable, so 6 in 12 is used. Check it under Roof.'); }
    r.rect = (r.rect as Rect).map((v, k) => (k % 2 ? sy(v) : sx(v)));
  }
  for (const rect of covered) if (!roofs.some((r) => overlap(r.rect as Rect, rect) > 0.5)) {
    roofs.push({ type: 'shed', rect, eave: 8, pitch: 2, overhang: 0.5, high: sideTouching(rect, houseBounds(draft)) });
  }
  const spec = cleanHouse({
    ...draft, roofs,
    finishes: { ...DEFAULT_FINISHES, siding: { ...DEFAULT_FINISHES.siding, style: outside?.siding ?? 'lap' }, roof: { ...DEFAULT_FINISHES.roof, style: outside?.roofing ?? 'shingle' } },
  })!;
  const notes = [...assumed, ...floors.flatMap((f) => f.notes.map((n) => (floors.length > 1 ? `${f.name}: ${n}` : n))), ...(outside?.notes ?? [])];
  return { spec, said, notes, issues: checkHouse(spec, said) };
}

const overlap = (a: Rect, b: Rect) => { const w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]); const h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]); return w > 0 && h > 0 ? (w * h) / ((b[2] - b[0]) * (b[3] - b[1])) : 0; };
/** The side of a porch that is against the house. */
function sideTouching(p: Rect, h: Rect): Side {
  const gap: [Side, number][] = [['n', Math.abs(p[3] - h[1])], ['s', Math.abs(p[1] - h[3])], ['e', Math.abs(p[2] - h[0])], ['w', Math.abs(p[0] - h[2])]];
  return gap.sort((a, b) => a[1] - b[1])[0][0];
}
/** A plain gable over each storey that has nothing above most of it. */
export function usualRoofs(s: HouseSpec): HouseRoof[] {
  const boxes = s.levels.map((l) => { const r = s.rooms.filter((x) => x.level === l.id); return r.length ? { l, b: houseBounds({ rooms: r }) } : null; }).filter((x): x is { l: HouseLevel; b: Rect } => !!x);
  return boxes.flatMap(({ l, b }, i): HouseRoof[] => {
    const up = boxes[i + 1];
    if (up && overlap(up.b, b) > 0.85) return [];
    return [{ id: `f${i + 1}`, type: 'gable', rect: b, eave: l.elevation + l.height, pitch: 6, overhang: 1, ridge: b[2] - b[0] >= b[3] - b[1] ? 'x' : 'y' }];
  });
}
