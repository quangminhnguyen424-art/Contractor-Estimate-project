// Furniture and cabinets for the model, so rooms read as rooms. It is illustration: placed by rule along free walls,
// never read from the drawings and never counted in the takeoff.
import { mainRect } from './shape';
import { levelOf, type HouseRoom, type HouseSpec, type Rect, type Side } from './spec';

export type PieceKind = 'base' | 'upper' | 'range' | 'fridge' | 'island' | 'sofa' | 'chair' | 'tv' | 'table' | 'coffee' | 'rug' | 'bed' | 'night' | 'dresser' | 'toilet' | 'vanity' | 'tub' | 'shower' | 'washer' | 'desk' | 'shelf' | 'rod' | 'bench' | 'plant' | 'car' | 'heater';
export interface Piece {
  kind: PieceKind; room: string; level: string; rect: Rect; z: number;
  /** The way it faces, away from the wall behind it. */
  face: Side;
  /** Lies on the floor (a rug): people walk over it. */
  flat?: boolean;
  /** Hangs on the wall above other things. */
  high?: boolean;
  /** A sink sits in it. */
  sink?: boolean;
}
const GAP = 0.3; // half a wall and its drywall
const hit = (a: Rect, b: Rect, pad = 0) => a[0] < b[2] + pad && a[2] > b[0] - pad && a[1] < b[3] + pad && a[3] > b[1] - pad;

/** The floor in front of every door and open passage, both sides, which stays clear. */
export function doorZones(s: HouseSpec): { level: string; rect: Rect }[] {
  return s.openings.filter((o) => o.wall && o.kind !== 'window').map((o) => {
    const w = s.walls.find((x) => x.id === o.wall)!; const alongX = Math.abs(w.a[1] - w.b[1]) < 0.05; const h = o.width / 2 + 0.1; const d = o.kind === 'garage' ? 1 : 2.6;
    return { level: o.level, rect: alongX ? [o.at[0] - h, o.at[1] - d, o.at[0] + h, o.at[1] + d] : [o.at[0] - d, o.at[1] - h, o.at[0] + d, o.at[1] + h] };
  });
}

/** One room being filled: knows its free walls and what is already standing in it. */
class Filler {
  readonly out: Piece[] = [];
  readonly r: Rect;
  private readonly keep: Rect[];
  private readonly windows: Rect[];
  private readonly solid: Record<Side, boolean>;
  constructor(private s: HouseSpec, private room: HouseRoom, zones: { level: string; rect: Rect }[]) {
    const m = mainRect(room.poly); const tol = 0.4;
    this.r = [m[0] + GAP, m[1] + GAP, m[2] - GAP, m[3] - GAP];
    this.keep = zones.filter((z) => z.level === room.level && hit(z.rect, m)).map((z) => z.rect);
    this.keep.push(...s.stairs.filter((x) => x.level === room.level && room.type !== 'stair').map((x) => x.rect));
    this.windows = s.openings.filter((o) => o.kind === 'window' && o.level === room.level && o.wall).map((o): Rect => [o.at[0] - o.width / 2, o.at[1] - o.width / 2, o.at[0] + o.width / 2, o.at[1] + o.width / 2]);
    // A side counts as a wall when real walls cover nearly all of it; an open side cannot hold cabinets.
    const cover = (side: Side) => {
      const k = side === 'n' || side === 's' ? 0 : 1; const c = side === 'n' ? m[3] : side === 's' ? m[1] : side === 'e' ? m[2] : m[0];
      const got = s.walls.filter((w) => w.level === room.level && w.rooms.includes(room.id) && Math.abs(w.a[1 - k] - c) < tol && Math.abs(w.b[1 - k] - c) < tol)
        .reduce((t, w) => t + Math.max(0, Math.min(Math.max(w.a[k], w.b[k]), m[k + 2]) - Math.max(Math.min(w.a[k], w.b[k]), m[k])), 0);
      return got > (m[k + 2] - m[k]) * 0.9;
    };
    this.solid = { n: cover('n'), s: cover('s'), e: cover('e'), w: cover('w') };
  }
  get w() { return this.r[2] - this.r[0]; }
  get d() { return this.r[3] - this.r[1]; }
  sides(): Side[] { return (['n', 'w', 'e', 's'] as Side[]).filter((x) => this.solid[x]).sort((a, b) => this.len(b) - this.len(a)); }
  len(side: Side) { return side === 'n' || side === 's' ? this.w : this.d; }
  at(side: Side, t: number, width: number, depth: number, off = 0): Rect {
    const [x0, y0, x1, y1] = this.r;
    if (side === 'n') return [x0 + t, y1 - off - depth, x0 + t + width, y1 - off];
    if (side === 's') return [x0 + t, y0 + off, x0 + t + width, y0 + off + depth];
    if (side === 'w') return [x0 + off, y0 + t, x0 + off + depth, y0 + t + width];
    return [x1 - off - depth, y0 + t, x1 - off, y0 + t + width];
  }
  free(q: Rect, pad = 0, ignoreHigh = true) {
    const [x0, y0, x1, y1] = this.r;
    return q[0] >= x0 - 1e-6 && q[1] >= y0 - 1e-6 && q[2] <= x1 + 1e-6 && q[3] <= y1 + 1e-6 && !this.keep.some((k) => hit(q, k)) && !this.out.some((p) => !p.flat && !(ignoreHigh && p.high) && hit(q, p.rect, pad - 1e-6));
  }
  window(q: Rect) { return this.windows.some((k) => hit(q, k)); }
  put(kind: PieceKind, rect: Rect, face: Side, extra: Partial<Piece> = {}) { this.out.push({ kind, room: this.room.id, level: this.room.level, rect, z: levelOf(this.s, this.room.level).elevation, face, ...extra }); return rect; }
  /** Finds a place against a wall: tries the middle first, then slides out to the corners. */
  wall(kind: PieceKind, width: number, depth: number, opts: { sides?: Side[]; tall?: boolean; room?: number; corner?: boolean; extra?: Partial<Piece> } = {}): { side: Side; t: number; rect: Rect } | null {
    for (const side of opts.sides ?? this.sides()) {
      const L = this.len(side) - width;
      if (L < -1e-6) continue;
      const spots: number[] = [];
      for (let i = 0; i <= L * 2; i++) spots.push(i / 2);
      if (!spots.length || spots[spots.length - 1] < L) spots.push(L);
      spots.sort((a, b) => (opts.corner ? Math.min(a, L - a) - Math.min(b, L - b) : Math.abs(a - L / 2) - Math.abs(b - L / 2)));
      for (const t of spots) {
        const q = this.at(side, t, width, depth); const front = this.at(side, t, width, depth + (opts.room ?? 0));
        if (this.free(front) && !(opts.tall && this.window(q))) { this.put(kind, q, INTO[side], opts.extra); return { side, t, rect: q }; }
      }
    }
    return null;
  }
  center(kind: PieceKind, w: number, d: number, face: Side, extra: Partial<Piece> = {}): Rect | null {
    const cx = (this.r[0] + this.r[2]) / 2; const cy = (this.r[1] + this.r[3]) / 2;
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) {
      const q: Rect = [cx - w / 2 + dx, cy - d / 2 + dy, cx + w / 2 + dx, cy + d / 2 + dy];
      if (this.free(q, extra.flat ? 0 : 1.2)) return this.put(kind, q, face, extra);
    }
    return null;
  }
}
/** Against the north wall, a thing faces south. */
const INTO: Record<Side, Side> = { n: 's', s: 'n', e: 'w', w: 'e' };

function kitchen(f: Filler) {
  // Cabinets fill the free stretches of the two best walls that meet; the range, sink and fridge take their places in them.
  const sides = f.sides(); const [a] = sides; if (!a) return;
  const b = sides.find((x) => x !== a && x !== INTO[a]);
  f.wall('fridge', 3, 2.6, { sides: [...(b ? [b] : []), a], tall: true, corner: true, room: 1 });
  f.wall('range', 2.5, 2.1, { sides: [a, ...(b ? [b] : [])], tall: true, room: 1.5 });
  for (const side of [a, ...(b ? [b] : [])]) {
    const L = f.len(side); let start: number | null = null; const runs: [number, number][] = [];
    for (let t = 0; t <= L + 0.2; t += 0.25) {
      const ok = t + 0.25 <= L + 1e-6 && f.free(f.at(side, t, 0.25, 2.1));
      if (ok && start === null) start = t;
      if (!ok && start !== null) { if (t - start >= 1) runs.push([start, t]); start = null; }
    }
    const placed = runs.map(([t0, t1]) => ({ t0, t1, rect: f.at(side, t0, t1 - t0, 2.1) }));
    const under = placed.findIndex((p) => p.t1 - p.t0 >= 2.5 && f.window(p.rect));
    placed.forEach((p, i) => f.put('base', p.rect, INTO[side], !f.out.some((x) => x.sink) && (i === under || (under < 0 && side === (b ?? a) && p.t1 - p.t0 >= 2.5)) ? { sink: true } : {}));
    for (const p of placed) { // wall cabinets between the windows
      let s0: number | null = null;
      for (let t = p.t0; t <= p.t1 + 0.2; t += 0.25) {
        const ok = t + 0.25 <= p.t1 + 1e-6 && !f.window(f.at(side, t, 0.25, 1.1));
        if (ok && s0 === null) s0 = t;
        if (!ok && s0 !== null) { if (t - s0 >= 1) f.put('upper', f.at(side, s0, t - s0, 1.1), INTO[side], { high: true }); s0 = null; }
      }
    }
  }
  if (Math.min(f.w, f.d) >= 10.5) { const x = f.w >= f.d; const L = Math.min(7, (x ? f.w : f.d) - 7); if (L >= 3.5) f.center('island', x ? L : 3, x ? 3 : L, x ? 's' : 'w', {}); }
}
function living(f: Filler) {
  const tv = f.wall('tv', Math.min(6, f.w - 1, f.d - 1), 1.4, { tall: true, room: 7 }) ?? f.wall('tv', 4, 1.4, { room: 6 });
  if (tv) {
    const mid = tv.t + (tv.side === 'n' || tv.side === 's' ? tv.rect[2] - tv.rect[0] : tv.rect[3] - tv.rect[1]) / 2;
    const far = Math.min(10.5, (tv.side === 'n' || tv.side === 's' ? f.d : f.w) - 3.2);
    const place = (width: number, depth: number, off: number) => f.at(tv.side, Math.max(0, Math.min(f.len(tv.side) - width, mid - width / 2)), width, depth, off);
    // The sofa as far back as the room lets it, as long as it can be.
    const spot = [0, 0.75, 1.5, 2.25].flatMap((d) => [7, 6, 5].map((w) => ({ off: far - d, q: place(w, 3, far - d) }))).find((x) => x.off > 6 && f.free(x.q));
    const away = spot?.off ?? far;
    if (spot) f.put('sofa', spot.q, tv.side);
    const coffee = place(3.6, 1.9, away - 3.4); if (f.free(coffee)) f.put('coffee', coffee, tv.side);
    const rug = place(Math.min(9, f.len(tv.side)), Math.min(7, away), Math.max(1.6, away - 5.6)); f.put('rug', [Math.max(rug[0], f.r[0]), Math.max(rug[1], f.r[1]), Math.min(rug[2], f.r[2]), Math.min(rug[3], f.r[3])], tv.side, { flat: true });
    const x = tv.side === 'n' || tv.side === 's'; const c = coffee;
    const chair: Rect = x ? [c[2] + 1.6, (c[1] + c[3]) / 2 - 1.3, c[2] + 4.2, (c[1] + c[3]) / 2 + 1.3] : [(c[0] + c[2]) / 2 - 1.3, c[3] + 1.6, (c[0] + c[2]) / 2 + 1.3, c[3] + 4.2];
    if (f.free(chair)) f.put('chair', chair, x ? 'w' : 's');
  }
  f.wall('plant', 1.6, 1.6, { corner: true });
}
function bedroom(f: Filler) {
  const big = f.w * f.d > 140; const bw = big ? 6.4 : f.w * f.d > 95 ? 5.2 : 3.4;
  const bed = f.wall('bed', bw, 6.9, { tall: true }) ?? f.wall('bed', bw, 6.9) ?? f.wall('bed', 3.3, 6.5);
  if (bed) {
    for (const t of [bed.t - 1.9, bed.t + bw + 0.2]) { const q = f.at(bed.side, t, 1.7, 1.4); if (t >= 0 && t + 1.7 <= f.len(bed.side) && f.free(q)) f.put('night', q, INTO[bed.side]); }
    const rw = Math.min(f.len(bed.side), bw + 3); const t = Math.max(0, Math.min(f.len(bed.side) - rw, bed.t + bw / 2 - rw / 2)); const depth = bed.side === 'n' || bed.side === 's' ? f.d : f.w;
    f.put('rug', f.at(bed.side, t, rw, Math.min(6, depth - 2.2), 2), INTO[bed.side], { flat: true });
  }
  f.wall('dresser', 4.5, 1.6, { tall: true, room: 1.5 }) ?? f.wall('dresser', 3, 1.5);
  f.wall('plant', 1.4, 1.4, { corner: true });
}
function bath(f: Filler) {
  if (f.w * f.d >= 45) {
    const ends = f.sides().sort((a, b) => f.len(a) - f.len(b));
    f.wall('tub', 5, 2.6, { sides: ends, corner: true }) ?? f.wall('shower', 3, 3, { corner: true });
    if (f.w * f.d >= 85) f.wall('shower', 4, 3, { corner: true, tall: true });
  }
  f.wall('vanity', f.w * f.d >= 85 ? 5 : f.w * f.d >= 45 ? 3 : 2, 1.8, { room: 1.6 });
  f.wall('toilet', 1.7, 2.3, { corner: true, room: 1.2 }) ?? f.wall('toilet', 1.7, 2.3);
}
const BY_TYPE: Partial<Record<HouseRoom['type'], (f: Filler) => void>> = {
  kitchen, living, bedroom, bath, loft: living,
  dining: (f) => { const x = f.w >= f.d; const L = Math.min(7, (x ? f.w : f.d) - 5); if (L >= 3) { const q = f.center('table', x ? L : 3.2, x ? 3.2 : L, x ? 'n' : 'e'); if (q) f.put('rug', [Math.max(f.r[0], q[0] - 2), Math.max(f.r[1], q[1] - 2), Math.min(f.r[2], q[2] + 2), Math.min(f.r[3], q[3] + 2)], 'n', { flat: true }); } f.wall('plant', 1.6, 1.6, { corner: true }); },
  office: (f) => { f.wall('desk', 5, 2.4, { room: 2.6 }) ?? f.wall('desk', 4, 2, { room: 2 }); f.wall('shelf', 4, 1.1, { tall: true, corner: true }); f.wall('plant', 1.5, 1.5, { corner: true }); },
  laundry: (f) => { f.wall('washer', 4.8, 2.5, { room: 2 }); f.wall('base', 4, 2, { room: 1.5, extra: { sink: true } }); },
  closet: (f) => { const s = f.sides(); for (const side of s.slice(0, 2)) { const L = f.len(side); f.wall('rod', Math.min(L, 6), 1.8, { sides: [side], tall: true }) ?? f.wall('rod', Math.min(L, 3), 1.8, { sides: [side], tall: true }); } },
  entry: (f) => { f.wall('bench', 3.5, 1.3, { corner: true }); f.wall('plant', 1.4, 1.4, { corner: true }); },
  garage: (f) => {
    const w = f.w; const deep = f.d >= 17; const two = w >= 19;
    if (deep) for (const x of two ? [w * 0.27, w * 0.73] : [w / 2]) { const q: Rect = [f.r[0] + x - 3, f.r[1] + 2, f.r[0] + x + 3, f.r[1] + 16.5]; if (f.free(q)) { f.put('car', q, 's'); break; } }
    f.wall('shelf', 6, 1.6, { sides: ['n', 'e', 'w'], tall: true });
    f.wall('heater', 1.9, 1.9, { corner: true, sides: ['n', 'e', 'w'] });
  },
  utility: (f) => { f.wall('heater', 1.9, 1.9, { corner: true }); f.wall('shelf', 3, 1.3, { tall: true }); },
};

export function furnish(s: HouseSpec): Piece[] {
  const zones = doorZones(s);
  return s.rooms.flatMap((r) => { const go = BY_TYPE[r.type]; if (!go) return []; const f = new Filler(s, r, zones); if (f.w < 2 || f.d < 2) return []; go(f); return f.out; });
}

/** Where to stand in a room and where to look: the corner that sees the most, away from the furniture. */
export function standpoint(s: HouseSpec, roomId: string): { eye: [number, number, number]; to: [number, number, number] } {
  const room = s.rooms.find((r) => r.id === roomId) ?? s.rooms[0]; const [x0, y0, x1, y1] = mainRect(room.poly); const z = levelOf(s, room.level).elevation;
  const m = Math.min(1.6, (x1 - x0) / 4, (y1 - y0) / 4); const mine = furnish({ ...s, rooms: [room] }).filter((p) => !p.flat && !p.high);
  const corners: [number, number][] = [[x0 + m, y0 + m], [x1 - m, y0 + m], [x0 + m, y1 - m], [x1 - m, y1 - m]];
  corners.push([(x0 + x1) / 2, y0 + m], [(x0 + x1) / 2, y1 - m], [x0 + m, (y0 + y1) / 2], [x1 - m, (y0 + y1) / 2]);
  // Doors stand open in the model: next to one, its leaf would fill the view.
  const doors = s.openings.filter((o) => o.kind === 'door' && o.level === room.level && o.wall);
  const cx = (x0 + x1) / 2; const cy = (y0 + y1) / 2;
  const score = ([x, y]: [number, number]) => { const block = mine.some((p) => x > p.rect[0] - 0.7 && x < p.rect[2] + 0.7 && y > p.rect[1] - 0.7 && y < p.rect[3] + 0.7); const leaf = doors.some((o) => Math.hypot(x - o.at[0], y - o.at[1]) < o.width + 0.6); return Math.hypot(x - cx, y - cy) - (block ? 100 : 0) - (leaf ? 30 : 0) + Math.min(6, ...mine.map((p) => Math.hypot(x - (p.rect[0] + p.rect[2]) / 2, y - (p.rect[1] + p.rect[3]) / 2))) * 0.3; };
  const eye = corners.sort((a, b) => score(b) - score(a))[0];
  return { eye: [eye[0], eye[1], z + 5.2], to: [cx + (cx - eye[0]) * 0.6, cy + (cy - eye[1]) * 0.6, z + 3.4] };
}
