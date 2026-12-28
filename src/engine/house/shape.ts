// Shapes worked out from the house spec: how high the roof is over a point, where the top of a wall runs, and the
// solid pieces of a wall once its doors and windows are cut out. The viewer draws these same pieces the takeoff measures.
import { boundsOf, EPS, inPoly, levelOf, project, roomOf, wallLength, type HouseRoof, type HouseRoom, type HouseSpec, type HouseWall, type Pt, type Side } from './spec';

/** Height of a roof over a point, following its slope past the wall line for the overhang. */
export function roofZ(r: HouseRoof, x: number, y: number): number {
  return r.eave + (r.pitch / 12) * Math.min(...roofDistances(r).map((f) => f(x, y)));
}
/** One function per roof plane: how far in from that plane's low edge a point is. */
function roofDistances(r: HouseRoof): ((x: number, y: number) => number)[] {
  const [x0, y0, x1, y1] = r.rect;
  const from: Record<Side, (x: number, y: number) => number> = { w: (x) => x - x0, e: (x) => x1 - x, s: (_x, y) => y - y0, n: (_x, y) => y1 - y };
  if (r.type === 'flat') return [() => 0];
  if (r.type === 'hip') return [from.w, from.e, from.s, from.n];
  if (r.type === 'shed') return [from[OPPOSITE[r.high ?? 'n']]];
  return r.ridge === 'x' ? [from.s, from.n] : [from.w, from.e];
}
export const OPPOSITE: Record<Side, Side> = { n: 's', s: 'n', e: 'w', w: 'e' };
export const covers = (r: HouseRoof, [x, y]: Pt, pad = 0) => x >= r.rect[0] - pad && x <= r.rect[2] + pad && y >= r.rect[1] - pad && y <= r.rect[3] + pad;

/** How far each side of a roof runs past the walls: nothing where it dies into a taller part of the house. */
export function overhangs(s: HouseSpec, r: HouseRoof): Record<Side, number> {
  const [x0, y0, x1, y1] = r.rect;
  const side = (f: (t: number) => Pt) => {
    let hit = 0;
    for (let i = 0; i < 10; i++) {
      const p = f((i + 0.5) / 10);
      if (s.rooms.some((m) => { const l = levelOf(s, m.level); return l.elevation + l.height > r.eave - 0.6 && inPoly(p, m.poly); })) hit++;
    }
    return hit >= 5 ? 0 : r.overhang;
  };
  const X = (t: number) => x0 + (x1 - x0) * t; const Y = (t: number) => y0 + (y1 - y0) * t;
  return { w: side((t) => [x0 - 0.5, Y(t)]), e: side((t) => [x1 + 0.5, Y(t)]), s: side((t) => [X(t), y0 - 0.5]), n: side((t) => [X(t), y1 + 0.5]) };
}

/** The unit direction of a wall and its left-hand normal. */
export function wallFrame(w: HouseWall) {
  const L = wallLength(w) || 1;
  const d: Pt = [(w.b[0] - w.a[0]) / L, (w.b[1] - w.a[1]) / L];
  return { L, d, n: [-d[1], d[0]] as Pt };
}
/** +1 or −1: the side of an exterior wall (along its normal) that faces outdoors. */
export function outward(s: HouseSpec, w: HouseWall): 1 | -1 {
  const { L, d, n } = wallFrame(w); const room = roomOf(s, w.rooms[0]);
  const m: Pt = [w.a[0] + (d[0] * L) / 2, w.a[1] + (d[1] * L) / 2];
  return room && inPoly([m[0] + n[0] * 0.2, m[1] + n[1] * 0.2], room.poly) ? -1 : 1;
}

const levelAbove = (s: HouseSpec, id: string) => s.levels[s.levels.findIndex((l) => l.id === id) + 1];
/** The room upstairs over a point, if any. */
export function roomAbove(s: HouseSpec, level: string, p: Pt): HouseRoom | undefined {
  const up = levelAbove(s, level);
  return up && s.rooms.find((r) => r.level === up.id && inPoly(p, r.poly));
}

/** The line along the top of a wall: [distance along the wall, height], in order. */
export function wallTop(s: HouseSpec, w: HouseWall): Pt[] {
  const { L, d, n } = wallFrame(w); const level = levelOf(s, w.level); const flat = level.elevation + level.height;
  const level2 = (z: number): Pt[] => [[0, z], [L, z]];
  const vaulted = w.rooms.some((id) => roomOf(s, id)?.vaulted);
  if (w.kind === 'interior' && !vaulted) return level2(flat);
  // Look just inside the room(s), so a porch roof that only touches this wall from outside does not count.
  const sides = w.kind === 'exterior' ? [-outward(s, w)] : [1, -1];
  const at = (u: number, side: number): Pt => [w.a[0] + d[0] * u + n[0] * side * 0.3, w.a[1] + d[1] * u + n[1] * side * 0.3];
  const mid = Math.max(0.1, L / 2);
  const up = sides.map((k) => roomAbove(s, w.level, at(mid, k)) ?? roomAbove(s, w.level, at(L * 0.1, k)) ?? roomAbove(s, w.level, at(L * 0.9, k))).find(Boolean);
  if (up) return level2(w.kind === 'exterior' ? levelOf(s, up.level).elevation : flat);
  const over = s.roofs.filter((r) => [0.02, 0.25, 0.5, 0.75, 0.98].some((t) => sides.some((k) => covers(r, at(L * t, k), 0.05))) && r.eave > level.elevation + 3);
  if (!over.length) return level2(flat);
  // Every plane's height along the wall is a straight line; the top can only bend where two lines cross or a roof ends.
  const lines = over.flatMap((r) => roofDistances(r).map((f) => {
    const z = (u: number) => r.eave + (r.pitch / 12) * f(w.a[0] + d[0] * u, w.a[1] + d[1] * u);
    return { b: z(0), m: (z(L) - z(0)) / L };
  }));
  const cuts = [0, L];
  const add = (u: number) => { if (u > 0.01 && u < L - 0.01) cuts.push(u - 0.002, u + 0.002); };
  lines.forEach((p, i) => lines.slice(i + 1).forEach((q) => { if (Math.abs(p.m - q.m) > 1e-9) { const u = (q.b - p.b) / (p.m - q.m); if (u > 0.01 && u < L - 0.01) cuts.push(u); } }));
  for (const r of over) for (const [k, i] of [[0, 0], [2, 0], [1, 1], [3, 1]] as const) if (Math.abs(d[i]) > 1e-6) add((r.rect[k] - w.a[i]) / d[i]);
  const height = (u: number) => {
    const p: Pt = [w.a[0] + d[0] * u, w.a[1] + d[1] * u];
    const zs = over.filter((r) => covers(r, p, 0.01)).map((r) => roofZ(r, p[0], p[1]));
    return zs.length ? Math.max(...zs) : flat;
  };
  const pts = [...new Set(cuts)].sort((p, q) => p - q).map((u): Pt => [u, height(u)]);
  return pts.filter((p, i) => {
    if (!i || i === pts.length - 1) return true;
    const a = pts[i - 1]; const b = pts[i + 1];
    return Math.abs(a[1] + ((b[1] - a[1]) * (p[0] - a[0])) / (b[0] - a[0]) - p[1]) > 1e-3;
  });
}

/** A solid piece of wall between u0 and u1: its bottom is level, its top may slope. */
export interface Panel { u0: number; u1: number; z: number; t0: number; t1: number }
export const panelArea = (p: Panel) => (p.u1 - p.u0) * ((p.t0 + p.t1) / 2 - p.z);
export interface Cut { u0: number; u1: number; z0: number; z1: number }

/** Where a wall's doors and windows are, along the wall and above the first floor. */
export function wallCuts(s: HouseSpec, w: HouseWall): Cut[] {
  const { elevation } = levelOf(s, w.level); const L = wallLength(w);
  return s.openings.filter((o) => o.wall === w.id).map((o) => {
    const u = project(w, o.at).u;
    return { u0: Math.max(0, u - o.width / 2), u1: Math.min(L, u + o.width / 2), z0: elevation + o.sill, z1: elevation + o.sill + o.height };
  });
}

/** The wall as solid pieces with its openings cut out. `cap` limits the height (a room is measured to its ceiling). */
export function wallPanels(s: HouseSpec, w: HouseWall, opts: { base?: number; cap?: number; top?: Pt[] } = {}): Panel[] {
  const base = opts.base ?? levelOf(s, w.level).elevation;
  let top = opts.top ?? wallTop(s, w);
  const cuts = wallCuts(s, w);
  if (opts.cap !== undefined) {
    const cap = opts.cap; const pts: Pt[] = [];
    top.forEach((p, i) => { // bend the line where it crosses the cap
      const q = top[i - 1];
      if (q && (q[1] - cap) * (p[1] - cap) < 0) pts.push([q[0] + ((cap - q[1]) * (p[0] - q[0])) / (p[1] - q[1]), cap]);
      pts.push([p[0], Math.min(p[1], cap)]);
    });
    top = pts;
  }
  const us = [...top.map((p) => p[0]), ...cuts.flatMap((c) => [c.u0, c.u1])].sort((a, b) => a - b).filter((u, i, all) => !i || u - all[i - 1] > 1e-6);
  const zAt = (u: number) => {
    for (let i = 1; i < top.length; i++) if (u <= top[i][0] + 1e-9) { const [a, b] = [top[i - 1], top[i]]; return b[0] - a[0] < 1e-9 ? b[1] : a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]); }
    return top[top.length - 1][1];
  };
  const out: Panel[] = [];
  for (let i = 0; i < us.length - 1; i++) {
    const [u0, u1] = [us[i], us[i + 1]]; const mid = (u0 + u1) / 2;
    const [t0, t1] = [zAt(u0), zAt(u1)];
    let z = base;
    for (const c of cuts.filter((k) => mid > k.u0 && mid < k.u1).sort((a, b) => a.z0 - b.z0)) {
      if (c.z0 - z > EPS && c.z0 < Math.min(t0, t1)) out.push({ u0, u1, z, t0: c.z0, t1: c.z0 });
      z = Math.max(z, c.z1);
    }
    if ((t0 + t1) / 2 - z > EPS) out.push({ u0, u1, z, t0: Math.max(z, t0), t1: Math.max(z, t1) });
  }
  return out;
}

/** The biggest straight-sided box inside a room: the whole room when it is a rectangle, the best part of an L. */
export function mainRect(poly: Pt[]): [number, number, number, number] {
  const xs = [...new Set(poly.map((p) => p[0]))].sort((a, b) => a - b); const ys = [...new Set(poly.map((p) => p[1]))].sort((a, b) => a - b);
  let best = boundsOf(poly); let area = 0;
  for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) for (let k = 0; k < ys.length; k++) for (let m = k + 1; m < ys.length; m++) {
    const a = (xs[j] - xs[i]) * (ys[m] - ys[k]);
    if (a <= area) continue;
    let ok = true;
    for (let p = i; ok && p < j; p++) for (let q = k; ok && q < m; q++) ok = inPoly([(xs[p] + xs[p + 1]) / 2, (ys[q] + ys[q + 1]) / 2], poly);
    if (ok) { best = [xs[i], ys[k], xs[j], ys[m]]; area = a; }
  }
  return best;
}
