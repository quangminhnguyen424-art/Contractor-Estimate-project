// The house spec turned into solid pieces, in the order a crew would put them up.
import * as THREE from 'three';

import { furnish } from '../src/engine/house/furnish';
import { covers, outward, overhangs, roofZ, roomAbove, wallCuts, wallFrame, wallPanels, wallTop, mainRect, type Panel } from '../src/engine/house/shape';
import { isStairWell, roomFloor } from '../src/engine/house/takeoff';
import { EXT_T, houseBounds, INT_T, inPoly, levelOf, project, roomOf, type HouseRoof, type HouseSpec, type HouseWall, type Pt } from '../src/engine/house/spec';
import { piece } from './furniture';
import { repeatFt, reseed, rnd } from './materials';
import { Mesher, type Built } from './mesher';

type V3 = [number, number, number];
export interface Step { id: string; level?: number; at: number; for: number }
export interface HouseBuild { parts: Built[]; steps: Step[]; total: number; center: Pt; radius: number; top: number }

export const GROUND = -0.6;

/** The film's steps for this house: one framing step per storey, however many there are. */
export function timeline(s: HouseSpec): Step[] {
  const plan: [string, number, number?][] = [
    ['lot', 1.5], ['foundation', 2.6], ...s.levels.flatMap((_l, i): [string, number, number?][] => (i ? [['floor', 2, i], ['walls', 2.8, i]] : [['walls', 3, i]])),
    ...(s.roofs.length ? [['rafters', 2.6] as [string, number]] : []), ['siding', 3], ['openings', 2.6], ...(s.roofs.length ? [['roofing', 2.6] as [string, number]] : []), ['interior', 4.4], ['yard', 2.4],
  ];
  let t = 0;
  return plan.map(([id, d, level]) => { const x = { id, at: t, for: d, ...(level !== undefined ? { level } : {}) }; t += d; return x; });
}

export function buildHouse(s: HouseSpec): HouseBuild {
  reseed(97);
  const [x0, y0, x1, y1] = houseBounds(s); const cx = (x0 + x1) / 2; const cy = (y0 + y1) / 2;
  const m = new Mesher(cx, cy); const steps = timeline(s);
  const on = (layer: string, step: string, level?: number) => { m.layer = layer; m.stage = Math.max(0, steps.findIndex((x) => x.id === step && (level === undefined || x.level === level))); };
  const L = (id: string) => s.levels.findIndex((l) => l.id === id);

  // A box on a wall: u along it, n across it (+ is outdoors on an outside wall), z up.
  const frames = new Map(s.walls.map((w) => { const f = wallFrame(w); return [w.id, { ...f, k: w.kind === 'exterior' ? outward(s, w) : 1 }]; }));
  const P = (w: HouseWall, u: number, n: number, z: number): V3 => { const f = frames.get(w.id)!; return m.at(w.a[0] + f.d[0] * u + f.n[0] * n * f.k, w.a[1] + f.d[1] * u + f.n[1] * n * f.k, z); };
  const wbox = (mat: string, w: HouseWall, u0: number, u1: number, n0: number, n1: number, z0: number, z1: number) => { if (u1 - u0 > 0.01 && z1 - z0 > 0.01) m.prism(mat, [P(w, u0, n0, z0), P(w, u1, n0, z0), P(w, u1, n1, z0), P(w, u0, n1, z0)], [P(w, u0, n0, z1), P(w, u1, n0, z1), P(w, u1, n1, z1), P(w, u0, n1, z1)]); };
  const slab = (mat: string, w: HouseWall, p: Panel, n0: number, n1: number) => m.prism(mat, [P(w, p.u0, n0, p.z), P(w, p.u1, n0, p.z), P(w, p.u1, n1, p.z), P(w, p.u0, n1, p.z)], [P(w, p.u0, n0, p.t0), P(w, p.u1, n0, p.t1), P(w, p.u1, n1, p.t1), P(w, p.u0, n1, p.t0)]);
  const poly = (mat: string, pts: Pt[], z0: number, z1: number) => m.prism(mat, pts.map((p) => m.at(p[0], p[1], z0)), pts.map((p) => m.at(p[0], p[1], z1)));

  /** Whether an outside wall turns a corner at this end (rather than carrying straight on). */
  const corner = (w: HouseWall, end: Pt) => !s.walls.some((o) => o !== w && o.level === w.level && o.kind === 'exterior' && Math.abs(frames.get(o.id)!.d[0] * frames.get(w.id)!.d[1] - frames.get(o.id)!.d[1] * frames.get(w.id)!.d[0]) < 0.05 && (near(o.a, end) || near(o.b, end)));

  // ---- Lot ----
  on('site', 'lot');
  m.box('dirt', x0 - 3, y0 - 3, x1 + 3, y1 + 3, GROUND - 0.3, GROUND + 0.05);

  // ---- Foundation ----
  on('base', 'foundation');
  const first = s.levels[0];
  for (const w of s.walls.filter((k) => k.level === first.id && k.kind === 'exterior')) wbox('concrete', w, -EXT_T / 2, frames.get(w.id)!.L + EXT_T / 2, -EXT_T / 2 - 0.1, EXT_T / 2 + 0.02, first.elevation + Math.min(-1, GROUND - 0.3), first.elevation - 0.06);
  for (const r of s.rooms.filter((k) => k.level === first.id)) poly('concrete', r.poly, first.elevation - 0.5, first.elevation - 0.02);

  // ---- Framing ----
  s.levels.forEach((level, i) => {
    if (i) {
      on(`L${i}`, 'floor', i);
      for (const r of s.rooms.filter((k) => k.level === level.id && !isStairWell(s, k))) {
        m.layer = `frame:${i}`;
        const [a, b, c, d] = mainRect(r.poly); const alongX = c - a <= d - b;
        for (let t = alongX ? b : a; t <= (alongX ? d : c) - 0.1; t += 1.333) { if (alongX) m.box('joist', a, t, c, t + 0.13, level.elevation - 0.95, level.elevation - 0.12); else m.box('joist', t, b, t + 0.13, d, level.elevation - 0.95, level.elevation - 0.12); }
        m.layer = `L${i}`;
        poly('ceiling', r.poly, level.elevation - 0.98, level.elevation - 0.94);
        poly('stud', r.poly, level.elevation - 0.12, level.elevation - 0.02);
      }
    }
    on(`frame:${i}`, 'walls', i);
    for (const w of s.walls.filter((k) => k.level === level.id)) {
      const top = wallTop(s, w); const cuts = wallCuts(s, w); const len = frames.get(w.id)!.L; const t = w.kind === 'exterior' ? 0.17 : 0.13; const z0 = level.elevation;
      const at = (u: number) => { for (let k = 1; k < top.length; k++) if (u <= top[k][0]) { const [a, b] = [top[k - 1], top[k]]; return b[0] === a[0] ? b[1] : a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]); } return top[top.length - 1][1]; };
      wbox('stud', w, 0, len, -t, t, z0, z0 + 0.13);
      for (let k = 1; k < top.length; k++) m.prism('stud', [P(w, top[k - 1][0], -t, top[k - 1][1] - 0.25), P(w, top[k][0], -t, top[k][1] - 0.25), P(w, top[k][0], t, top[k][1] - 0.25), P(w, top[k - 1][0], t, top[k - 1][1] - 0.25)], [P(w, top[k - 1][0], -t, top[k - 1][1]), P(w, top[k][0], -t, top[k][1]), P(w, top[k][0], t, top[k][1]), P(w, top[k - 1][0], t, top[k - 1][1])]);
      for (let u = 0; u <= len - 0.12; u += 1.333) {
        const inCut = cuts.filter((c) => u + 0.06 > c.u0 && u + 0.06 < c.u1); let z = z0 + 0.13;
        for (const c of inCut) { wbox('stud', w, u, u + 0.125, -t, t, z, c.z0 - 0.12); z = c.z1 + 0.45; }
        wbox('stud', w, u, u + 0.125, -t, t, z, at(u + 0.06) - 0.25);
      }
      for (const c of cuts) { for (const u of [c.u0 - 0.125, c.u1]) wbox('stud', w, Math.max(0, u), Math.min(len, u + 0.125), -t, t, z0 + 0.13, at(u) - 0.25); wbox('joist', w, c.u0, c.u1, -t, t, c.z1, c.z1 + 0.45); if (c.z0 > z0 + 0.3) wbox('stud', w, c.u0, c.u1, -t, t, c.z0 - 0.12, c.z0); }
    }
  });

  // ---- Roofs ----
  const roofLayer = (r: HouseRoof) => `roof:${Math.max(0, s.levels.reduce((t, l, i) => (r.eave > l.elevation + 3 ? i : t), 0))}`;
  for (const r of s.roofs) {
    const o = overhangs(s, r); const planes = roofPlanes(r, o); const z = (p: Pt) => roofZ(r, p[0], p[1]);
    on('frame:roof', 'rafters');
    for (const pl of planes) rafters(r, pl, o).forEach(([a, b]) => m.bar('joist', [a[0], a[1], z(a)], [b[0], b[1], z(b)], 0.13, 0.02, 0.5));
    on(roofLayer(r), 'roofing');
    const up = (p: Pt, h: number) => m.at(p[0], p[1], z(p) + h);
    for (const pl of planes) { m.prism('ceiling', pl.map((p) => up(p, 0.02)), pl.map((p) => up(p, 0.42))); m.prism('roof', pl.map((p) => up(p, 0.42)), pl.map((p) => up(p, 0.56))); }
    for (const e of roofEdges(r, o)) {
      m.bar('trim', [...e.a, z(e.a)], [...e.b, z(e.b)], 0.12, 0.28, 0.5);
      if (e.eave && r.type !== 'flat') { const k = 0.24; const n: Pt = [e.out[0] * k, e.out[1] * k]; const a: V3 = [e.a[0] + n[0], e.a[1] + n[1], z(e.a)]; const b: V3 = [e.b[0] + n[0], e.b[1] + n[1], z(e.b)]; m.bar('trim', a, b, 0.36, 0.06, 0.36); m.bar('frame', [a[0], a[1], a[2] + 0.36], [b[0], b[1], b[2] + 0.36], 0.24, 0, 0.012); }
    }
    for (const [a, b] of ridges(r, o)) m.bar('roof', [...a, z(a)], [...b, z(b)], 0.6, 0, 0.66);
  }

  // ---- Outside walls ----
  for (const w of s.walls.filter((k) => k.kind === 'exterior')) {
    const i = L(w.level); const f = frames.get(w.id)!; const level = s.levels[i];
    on(`L${i}`, 'siding');
    const panels = wallPanels(s, w, { base: i ? level.elevation : level.elevation - 0.12 });
    const ext = (EXT_T / 2 - 0.02);
    panels.forEach((p) => slab('siding', w, { ...p, u0: p.u0 < 0.001 && corner(w, w.a) ? -ext : p.u0, u1: p.u1 > f.L - 0.001 && corner(w, w.b) ? f.L + ext : p.u1 }, -0.02, EXT_T / 2));
    // Corner boards, where two outside walls meet pointing outward.
    for (const [end, u] of [[w.a, 0], [w.b, f.L]] as const) if (corner(w, end)) {
      const q = P(w, u + (u ? 0.4 : -0.4), 0.4, 0); const inside = s.rooms.some((r) => r.level === w.level && inPoly([q[0] + cx, cy - q[2]], r.poly));
      if (inside) continue;
      const top = wallTop(s, w); const z1 = u ? top[top.length - 1][1] : top[0][1];
      wbox('trim', w, u ? f.L - 0.22 : -EXT_T / 2 - 0.06, u ? f.L + EXT_T / 2 + 0.06 : 0.22, EXT_T / 2 - 0.02, EXT_T / 2 + 0.06, i ? level.elevation : level.elevation - 0.12, z1);
    }
    if (i === 0) wbox('trim', w, corner(w, w.a) ? -EXT_T / 2 - 0.05 : 0, corner(w, w.b) ? f.L + EXT_T / 2 + 0.05 : f.L, EXT_T / 2 - 0.02, EXT_T / 2 + 0.07, level.elevation - 0.2, level.elevation - 0.06);
    // Inside face
    on(`L${i}`, 'interior');
    const vaulted = roomOf(s, w.rooms[0])?.vaulted; const cap = level.elevation + level.height;
    wallPanels(s, w, vaulted ? {} : { cap }).forEach((p) => slab('wall', w, p, -EXT_T / 2, -0.02));
  }
  // ---- Walls between rooms ----
  for (const w of s.walls.filter((k) => k.kind === 'interior')) { on(`L${L(w.level)}`, 'interior'); wallPanels(s, w).forEach((p) => slab('wall', w, p, -INT_T / 2, INT_T / 2)); }

  // ---- Doors and windows ----
  const pieces = furnish(s);
  /** How a door inside stands open: flat against the wall beside it where there is room, otherwise straight out. */
  const openWay = (w: HouseWall, a: number, b: number): { side: 1 | -1; hinge: 0 | 1; swing: number } => {
    const f = frames.get(w.id)!; const leaf = b - a; const spot = (u: number, n: number): Pt => { const q = P(w, u, n, 0); return [q[0] + cx, cy - q[2]]; };
    for (const side of [1, -1] as const) for (const hinge of [0, 1] as const) {
      const from = hinge ? b : a - leaf; if (from < 0.2 || from + leaf > f.L - 0.2) continue;
      const pts = [0.05, 0.5, 0.95].flatMap((t) => [0.35, 0.6].map((n) => spot(from + leaf * t, n * side)));
      const shut = s.openings.some((o) => o.wall === w.id && Math.abs(project(w, o.at).u - (from + leaf / 2)) < (o.width + leaf) / 2 - 0.1);
      if (!shut && pts.every((q) => s.rooms.some((r) => w.rooms.includes(r.id) && inPoly(q, r.poly))) && !pieces.some((k) => !k.flat && k.level === w.level && pts.some((q) => q[0] > k.rect[0] - 0.1 && q[0] < k.rect[2] + 0.1 && q[1] > k.rect[1] - 0.1 && q[1] < k.rect[3] + 0.1))) return { side, hinge, swing: 3.0 };
    }
    return { side: 1, hinge: 0, swing: 1.5 };
  };
  for (const o of s.openings) {
    const w = s.walls.find((k) => k.id === o.wall); if (!w) continue;
    const i = L(w.level); const z0 = levelOf(s, w.level).elevation + o.sill; const z1 = z0 + o.height; const u = project(w, o.at).u; const a = u - o.width / 2; const b = u + o.width / 2;
    const ext = w.kind === 'exterior'; const t = (ext ? EXT_T : INT_T) / 2; const c = 0.32;
    on(`L${i}`, 'openings');
    const casing = (n0: number, n1: number, sill: boolean, wide = c) => { wbox('trim', w, a - wide, a, n0, n1, sill ? z0 - 0.06 : z0, z1); wbox('trim', w, b, b + wide, n0, n1, sill ? z0 - 0.06 : z0, z1); wbox('trim', w, a - wide - 0.06, b + wide + 0.06, n0, n1 + Math.sign(n1) * 0.02, z1, z1 + wide + 0.06); if (sill) wbox('trim', w, a - wide - 0.08, b + wide + 0.08, n0, n1 + Math.sign(n1) * 0.1, z0 - 0.2, z0 - 0.02); };
    if (ext) casing(t - 0.02, t + 0.09, o.kind === 'window');
    casing(-t + 0.01, -t - 0.07, o.kind === 'window', 0.28); if (!ext) casing(t - 0.01, t + 0.07, false, 0.28);
    // Lining of the hole
    wbox('trim', w, a - 0.01, a + 0.06, -t, t, z0, z1); wbox('trim', w, b - 0.06, b + 0.01, -t, t, z0, z1); wbox('trim', w, a, b, -t, t, z1 - 0.06, z1 + 0.01); if (o.kind === 'window') wbox('trim', w, a, b, -t, t, z0 - 0.02, z0 + 0.05);
    const glazed = (g0: number, g1: number, h0: number, h1: number, mat: string, bars: [number, number], n = ext ? 0.04 : 0) => {
      const f = 0.14; wbox(mat, w, g0, g0 + f, n - 0.07, n + 0.07, h0, h1); wbox(mat, w, g1 - f, g1, n - 0.07, n + 0.07, h0, h1); wbox(mat, w, g0 + f, g1 - f, n - 0.07, n + 0.07, h0, h0 + f); wbox(mat, w, g0 + f, g1 - f, n - 0.07, n + 0.07, h1 - f, h1);
      wbox('glass', w, g0 + f, g1 - f, n - 0.015, n + 0.015, h0 + f, h1 - f);
      for (let k = 1; k < bars[0]; k++) { const x = g0 + ((g1 - g0) * k) / bars[0]; wbox(mat, w, x - 0.03, x + 0.03, n - 0.04, n + 0.04, h0 + f, h1 - f); }
      for (let k = 1; k < bars[1]; k++) { const y = h0 + ((h1 - h0) * k) / bars[1]; wbox(mat, w, g0 + f, g1 - f, n - 0.04, n + 0.04, y - 0.03, y + 0.03); }
    };
    if (o.kind === 'window') {
      const units = Math.max(1, Math.round(o.width / 3)); const each = o.width / units;
      for (let k = 0; k < units; k++) { const g0 = a + 0.05 + k * each; const g1 = a - 0.05 + (k + 1) * each; const tall = o.height > 3.4; const mid = z0 + o.height * 0.5; if (tall) { glazed(g0, g1, mid - 0.06, z1 - 0.05, 'frame', [2, 1], 0.06); glazed(g0, g1, z0 + 0.05, mid + 0.06, 'frame', [1, 1], 0); } else glazed(g0, g1, z0 + 0.05, z1 - 0.05, 'frame', [each > 2.2 ? 2 : 1, 1]); }
    } else if (o.kind === 'garage') {
      const rows = 4; const cols = Math.max(2, Math.round(o.width / 2)); const h = o.height / rows; const cw = o.width / cols;
      for (let y = 0; y < rows; y++) { wbox('leaf', w, a, b, 0, 0.12, z0 + y * h + 0.02, z0 + (y + 1) * h); for (let x = 0; x < cols; x++) { const p0 = a + x * cw + 0.16; const p1 = a + (x + 1) * cw - 0.16; if (y === rows - 1) { wbox('frame', w, p0, p1, 0.1, 0.15, z0 + y * h + 0.3, z0 + (y + 1) * h - 0.3); wbox('glass', w, p0 + 0.05, p1 - 0.05, 0.14, 0.17, z0 + y * h + 0.35, z0 + (y + 1) * h - 0.35); } else wbox('leaf', w, p0, p1, 0.1, 0.17, z0 + y * h + 0.25, z0 + (y + 1) * h - 0.22); } }
    } else if (o.kind === 'door' && ext && o.width >= 5) { // sliding glass door
      glazed(a + 0.05, u + 0.1, z0, z1 - 0.05, 'frame', [1, 1], 0.08); glazed(u - 0.1, b - 0.05, z0, z1 - 0.05, 'frame', [1, 1], -0.06); wbox('steel', w, u - 0.02, u + 0.05, 0.14, 0.22, z0 + 2.8, z0 + 3.8);
    } else if (o.kind === 'door') {
      const front = ext && s.decks.some((d) => o.at[0] >= d.rect[0] - 1 && o.at[0] <= d.rect[2] + 1 && o.at[1] >= d.rect[1] - 1 && o.at[1] <= d.rect[3] + 1);
      const mat = ext && front ? 'door' : 'leaf'; const leaves = o.width >= 4.4 ? 2 : 1; const lw = (o.width - 0.14) / leaves; const lh = o.height - 0.1;
      for (let k = 0; k < leaves; k++) {
        const way = ext ? null : leaves === 2 ? { side: 1 as const, hinge: (k ? 1 : 0) as 0 | 1, swing: 1.5 } : openWay(w, a, b); const right = way ? way.hinge === 1 : !!k;
        const M = leafMatrix(w, right ? b - 0.07 : a + 0.07, right ? -1 : 1, way?.swing ?? 0, ext ? 0.08 : (t + 0.12) * way!.side, way?.side ?? 1); const q = (mt: string, x: number, y: number, z: number, bw: number, bh: number, bd: number) => m.geometry(mt, new THREE.BoxGeometry(bw, bh, bd), new THREE.Matrix4().makeTranslation(x, y, z).premultiply(M));
        q(mat, lw / 2, z0 + lh / 2 + 0.03, 0, lw, lh, 0.13);
        const glass = ext && front; const rows: [number, number][] = glass ? [[0.45, 2.9], [3.4, lh - 0.45]] : [[0.5, lh * 0.42], [lh * 0.42 + 0.35, lh - 0.45]];
        rows.forEach(([r0, r1], j) => { for (const sd of [-1, 1]) if (glass && j) { q('frame', lw / 2, z0 + (r0 + r1) / 2, sd * 0.06, lw - 0.86, r1 - r0, 0.03); q('glass', lw / 2, z0 + (r0 + r1) / 2, sd * 0.09, lw - 0.98, r1 - r0 - 0.12, 0.02); } else { q(mat, lw / 2, z0 + (r0 + r1) / 2, sd * 0.075, lw - 0.72, r1 - r0, 0.03); q(mat, lw / 2, z0 + (r0 + r1) / 2, sd * 0.1, lw - 0.98, r1 - r0 - 0.26, 0.03); } });
        for (const sd of [-1, 1]) { const g = new THREE.SphereGeometry(0.1, 16, 12); m.geometry('brass', g, new THREE.Matrix4().makeTranslation(lw - 0.24, z0 + 3.05, sd * 0.2).premultiply(M)); q('brass', lw - 0.24, z0 + 3.05, sd * 0.1, 0.05, 0.05, 0.16); if (glass) q('brass', lw - 0.24, z0 + 3.45, sd * 0.08, 0.14, 0.22, 0.04); }
      }
      if (ext && !front) { on('base', 'yard'); const f = frames.get(w.id)!; const p: Pt = [w.a[0] + f.d[0] * u + f.n[0] * f.k * 1.7, w.a[1] + f.d[1] * u + f.n[1] * f.k * 1.7]; const hx = Math.abs(f.d[0]) * (o.width / 2 + 0.7) + Math.abs(f.n[0]) * 1.5; const hy = Math.abs(f.d[1]) * (o.width / 2 + 0.7) + Math.abs(f.n[1]) * 1.5; if (i === 0) m.box('concrete', p[0] - hx, p[1] - hy, p[0] + hx, p[1] + hy, GROUND - 0.2, first.elevation - 0.15); }
    }
  }
  function leafMatrix(w: HouseWall, u: number, dir: number, open: number, n: number, side: number) {
    const p = P(w, u, n, 0); const t = P(w, u + dir, n, 0); const out = P(w, u, n + side, 0);
    const x = new THREE.Vector3(t[0] - p[0], 0, t[2] - p[2]).multiplyScalar(Math.cos(open)).add(new THREE.Vector3(out[0] - p[0], 0, out[2] - p[2]).multiplyScalar(Math.sin(open))).normalize();
    const y = new THREE.Vector3(0, 1, 0); return new THREE.Matrix4().makeBasis(x, y, new THREE.Vector3().crossVectors(x, y)).setPosition(p[0], 0, p[2]);
  }

  // ---- Inside ----
  for (const r of s.rooms) {
    const i = L(r.level); const level = s.levels[i]; on(`L${i}`, 'interior');
    if (!isStairWell(s, r)) { const style = roomFloor(s, r); const mat = style === s.finishes.floor.style ? 'floor' : style === 'tile' ? 'floor-tile' : 'floor-concrete'; poly(mat, r.poly, level.elevation - 0.02, level.elevation + 0.035); }
    const [a, b, c, d] = mainRect(r.poly);
    if (!r.vaulted && !roomAbove(s, r.level, [(a + c) / 2, (b + d) / 2])) { on(`ceil:${i}`, 'interior'); poly('ceiling', r.poly, level.elevation + level.height, level.elevation + level.height + 0.06); }
    // Ceiling lights
    if (r.type !== 'garage' && r.type !== 'stair' && !r.vaulted) { m.layer = `ceil:${i}`; const nx = Math.max(1, Math.round((c - a) / 6)); const ny = Math.max(1, Math.round((d - b) / 6)); for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) m.geometry('lamp', new THREE.CylinderGeometry(0.22, 0.22, 0.04, 20), new THREE.Matrix4().makeTranslation(...m.at(a + ((x + 0.5) * (c - a)) / nx, b + ((y + 0.5) * (d - b)) / ny, level.elevation + level.height - 0.02))); }
  }
  for (const w of s.walls) {
    const i = L(w.level); const z = levelOf(s, w.level).elevation; on(`L${i}`, 'interior'); const f = frames.get(w.id)!;
    const cuts = wallCuts(s, w).filter((c) => c.z0 < z + 0.4).sort((p, q) => p.u0 - q.u0); const runs: [number, number][] = []; let u = 0; for (const c of cuts) { runs.push([u, c.u0 - 0.28]); u = c.u1 + 0.28; } runs.push([u, f.L]);
    const sides = w.kind === 'exterior' ? [[-EXT_T / 2 - 0.05, -EXT_T / 2]] : [[-INT_T / 2 - 0.05, -INT_T / 2], [INT_T / 2, INT_T / 2 + 0.05]];
    for (const [a, b] of runs) for (const [n0, n1] of sides) wbox('trim', w, a, b, n0, n1, z + 0.03, z + 0.46);
  }
  for (const st of s.stairs) {
    const i = L(st.level); const z0 = s.levels[i].elevation; const z1 = s.levels[i + 1]?.elevation; if (z1 === undefined) continue;
    on(`L${i}`, 'interior'); const [a, b, c, d] = st.rect; const n = Math.max(8, Math.round((z1 - z0) / 0.62)); const rise = (z1 - z0) / n;
    for (let k = 0; k < n; k++) {
      const t0 = k / n; const t1 = (k + 1) / n; const z = z0 + (k + 1) * rise;
      const q = st.up === 'e' ? [a + (c - a) * t0, b, a + (c - a) * t1, d] : st.up === 'w' ? [c - (c - a) * t1, b, c - (c - a) * t0, d] : st.up === 'n' ? [a, b + (d - b) * t0, c, b + (d - b) * t1] : [a, d - (d - b) * t1, c, d - (d - b) * t0];
      m.box('trim', q[0], q[1], q[2], q[3], Math.max(z0, z - rise - 0.9), z - 0.1); const e = 0.08; m.box('floor', q[0] - (st.up === 'e' ? e : 0), q[1] - (st.up === 'n' ? e : 0), q[2] + (st.up === 'w' ? e : 0), q[3] + (st.up === 's' ? e : 0), z - 0.1, z);
      const bx = (q[0] + q[2]) / 2; const by = (q[1] + q[3]) / 2; const rail = st.up === 'e' || st.up === 'w' ? [bx, b + 0.15] : [a + 0.15, by]; m.box('frame', rail[0] - 0.035, rail[1] - 0.035, rail[0] + 0.035, rail[1] + 0.035, z, z + 2.8);
    }
    const lo: V3 = st.up === 'e' ? [a, b + 0.15, z0 + 3.2] : st.up === 'w' ? [c, b + 0.15, z0 + 3.2] : st.up === 'n' ? [a + 0.15, b, z0 + 3.2] : [a + 0.15, d, z0 + 3.2]; const hi: V3 = st.up === 'e' ? [c, b + 0.15, z1 + 2.85] : st.up === 'w' ? [a, b + 0.15, z1 + 2.85] : st.up === 'n' ? [a + 0.15, d, z1 + 2.85] : [a + 0.15, b, z1 + 2.85];
    m.bar('oak', lo, hi, 0.2, 0.05, 0.1);
  }
  // Railings where an upper floor is open to a stair or to the room below
  for (const [p, q] of s.open) { const A = roomOf(s, p)!; const B = roomOf(s, q)!; const well = [A, B].find((r) => isStairWell(s, r)); if (!well) continue; const land = well === A ? B : A; const z = levelOf(s, well.level).elevation; const st = s.stairs.find((x) => inPoly([(x.rect[0] + x.rect[2]) / 2, (x.rect[1] + x.rect[3]) / 2], well.poly)); on(`L${L(well.level)}`, 'interior');
    for (const [a, b] of shared(well.poly, land.poly).flatMap((e) => (st ? clearLanding(st, e) : [e]))) { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); m.bar('oak', [a[0], a[1], z + 3], [b[0], b[1], z + 3], 0.22, 0, 0.12); for (let t = 0; t <= len; t += 0.4) { const x = a[0] + ((b[0] - a[0]) * t) / len; const y = a[1] + ((b[1] - a[1]) * t) / len; m.box('frame', x - 0.035, y - 0.035, x + 0.035, y + 0.035, z, z + 3); } } }
  for (const p of pieces) { on(`${p.high ? 'high' : 'in'}:${L(p.level)}`, 'interior'); piece(m, p); }

  // ---- Porches ----
  for (const d of s.decks) {
    on('base', 'yard'); const [a, b, c, e] = d.rect; const low = d.z < 1.5; m.box(low ? 'concrete' : 'oak', a, b, c, e, low ? GROUND - 0.2 : d.z - 0.7, d.z);
    const roof = s.roofs.find((r) => covers(r, [(a + c) / 2, (b + e) / 2]) && r.eave < d.z + 14);
    const spots: Pt[] = []; const n = (l: number) => Math.max(1, Math.round(l / 8));
    const edge = (p: Pt, q: Pt) => { const mid: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (s.rooms.some((r) => [0.6, -0.6].some((k) => inPoly([mid[0] + (Math.abs(p[1] - q[1]) < 0.01 ? 0 : k), mid[1] + (Math.abs(p[1] - q[1]) < 0.01 ? k : 0)], r.poly)))) return; const k = n(Math.hypot(q[0] - p[0], q[1] - p[1])); for (let j = 0; j <= k; j++) { const pt: Pt = [p[0] + ((q[0] - p[0]) * j) / k, p[1] + ((q[1] - p[1]) * j) / k]; if (!spots.some((x) => near(x, pt)) && !s.rooms.some((r) => inPoly([pt[0], pt[1] + 0.4], r.poly) || inPoly([pt[0], pt[1] - 0.4], r.poly) || inPoly([pt[0] + 0.4, pt[1]], r.poly) || inPoly([pt[0] - 0.4, pt[1]], r.poly))) spots.push(pt); } };
    const i4 = 0.4; edge([a + i4, b + i4], [c - i4, b + i4]); edge([a + i4, e - i4], [c - i4, e - i4]); edge([a + i4, b + i4], [a + i4, e - i4]); edge([c - i4, b + i4], [c - i4, e - i4]);
    if (roof) { on('post', 'roofing'); for (const [x, y] of spots) { const z = roofZ(roof, x, y); m.box('trim', x - 0.25, y - 0.25, x + 0.25, y + 0.25, d.z, z); m.box('trim', x - 0.36, y - 0.36, x + 0.36, y + 0.36, d.z, d.z + 0.7); m.box('trim', x - 0.34, y - 0.34, x + 0.34, y + 0.34, z - 0.9, z - 0.55); } }
    else if (!low) { on('base', 'yard'); for (const [x, y] of spots) { m.box('trim', x - 0.17, y - 0.17, x + 0.17, y + 0.17, d.z, d.z + 3.2); m.box('oak', x - 0.25, y - 0.25, x + 0.25, y + 0.25, GROUND - 0.3, d.z - 0.7); } }
    else { on('site', 'yard'); if (c - a > 9 && e - b > 9) patioSet(m, (a + c) / 2, (b + e) / 2, d.z); }
  }

  // ---- Yard ----
  on('site', 'yard');
  const garage = s.openings.filter((o) => o.kind === 'garage' && o.wall); const drives: [number, number, number, number][] = [];
  for (const o of garage) { const w = s.walls.find((k) => k.id === o.wall)!; const f = frames.get(w.id)!; const n: Pt = [f.n[0] * f.k, f.n[1] * f.k]; const h = o.width / 2 + 1.2; const far = 46; const q: [number, number, number, number] = Math.abs(n[1]) > 0.5 ? [o.at[0] - h, Math.min(o.at[1], o.at[1] + n[1] * far), o.at[0] + h, Math.max(o.at[1], o.at[1] + n[1] * far)] : [Math.min(o.at[0], o.at[0] + n[0] * far), o.at[1] - h, Math.max(o.at[0], o.at[0] + n[0] * far), o.at[1] + h]; drives.push(q); m.box('drive', ...q, GROUND - 0.2, GROUND + 0.1); }
  const door = s.openings.find((o) => o.kind === 'door' && o.wall && s.walls.find((w) => w.id === o.wall)?.kind === 'exterior' && s.decks.some((d) => near([Math.min(Math.max(o.at[0], d.rect[0]), d.rect[2]), Math.min(Math.max(o.at[1], d.rect[1]), d.rect[3])], o.at)));
  if (door) { const d = s.decks.find((k) => near([Math.min(Math.max(door.at[0], k.rect[0]), k.rect[2]), Math.min(Math.max(door.at[1], k.rect[1]), k.rect[3])], door.at))!; if (d.rect[3] <= y0 + 0.6) { m.box('concrete', door.at[0] - 2, y0 - 46, door.at[0] + 2, d.rect[1], GROUND - 0.2, GROUND + 0.08); m.box('concrete', door.at[0] - 2.6, d.rect[1] - 1.1, door.at[0] + 2.6, d.rect[1], GROUND - 0.2, (GROUND + d.z) / 2 + 0.02); } }
  const busy = (x: number, y: number, pad: number) => drives.some((d) => x > d[0] - pad && x < d[2] + pad && y > d[1] - pad && y < d[3] + pad) || s.decks.some((d) => x > d.rect[0] - pad && x < d.rect[2] + pad && y > d.rect[1] - pad && y < d.rect[3] + pad) || (door && Math.abs(x - door.at[0]) < 2 + pad && y < y0) || s.rooms.some((r) => { const b = mainRect(r.poly); return x > b[0] - pad && x < b[2] + pad && y > b[1] - pad && y < b[3] + pad; });
  const bush = (mat: string, x: number, y: number, z: number, r: number, squash = 0.8) => m.geometry(mat, blob(r, squash), new THREE.Matrix4().makeTranslation(...m.at(x, y, z)));
  for (const w of s.walls.filter((k) => k.kind === 'exterior' && k.level === first.id)) { const f = frames.get(w.id)!; for (let u = 1.6; u < f.L - 1; u += 2.7 + rnd()) { const q = P(w, u, 1.9, 0); const x = q[0] + cx; const y = cy - q[2]; if (busy(x, y, 1.1) || s.openings.some((o) => o.wall === w.id && o.kind !== 'window' && Math.abs(project(w, o.at).u - u) < o.width / 2 + 1.5)) continue; const r = 0.75 + rnd() * 0.6; bush(rnd() < 0.5 ? 'shrub' : 'tree2', x, y, GROUND + r * 0.45, r); } }
  const R = Math.hypot(x1 - x0, y1 - y0) / 2;
  // Trees stand beside and behind the house, never in front where they would hide it.
  for (let k = 0; k < 24; k++) { const a = k * 2.4 + 0.5; const d = R + 14 + rnd() * 34; const x = cx + Math.cos(a) * d; const y = cy + Math.sin(a) * d * 0.95; if (busy(x, y, 7) || y < cy - d * 0.35) continue; tree(m, x, y, 0.8 + rnd() * 0.6); }

  const parts = m.finish((k) => repeatFt(k, s.finishes), steps.map((st) => ({ at: st.at, for: st.for * 0.72 })));
  const top = Math.max(...s.roofs.map((r) => Math.max(...roofPlanes(r, { n: 0, s: 0, e: 0, w: 0 }).flat().map((p) => roofZ(r, p[0], p[1])))), s.levels[s.levels.length - 1].elevation + s.levels[s.levels.length - 1].height);
  return { parts, steps, total: steps[steps.length - 1].at + steps[steps.length - 1].for, center: [cx, cy], radius: R, top };
}

const near = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.15;
/** A leafy lump: a ball pushed in and out at random. */
function blob(r: number, squash: number) {
  const g = new THREE.IcosahedronGeometry(r, 3); const p = g.attributes.position; const k = [rnd() * 9, rnd() * 9, rnd() * 9]; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); const w = 1 + 0.13 * Math.sin(n.x * 5 + k[0]) * Math.sin(n.y * 6 + k[1]) + 0.1 * Math.sin(n.z * 9 + k[2]) * Math.sin(n.x * 11 + k[1]) + 0.05 * Math.sin(n.y * 23 + k[0]) * Math.sin(n.z * 21); p.setXYZ(i, v.x * w, v.y * w * squash, v.z * w); }
  g.computeVertexNormals(); return g;
}
function tree(m: Mesher, x: number, y: number, k: number) {
  const at = (dx: number, dy: number, z: number) => new THREE.Matrix4().makeTranslation(...m.at(x + dx, y + dy, z));
  m.geometry('bark', new THREE.CylinderGeometry(0.28 * k, 0.55 * k, 9 * k, 10), at(0, 0, GROUND + 4.5 * k));
  const mat = rnd() < 0.5 ? 'tree' : 'tree2';
  for (let i = 0; i < 7; i++) { const a = i * 2.4; const d = i ? 2.7 * k : 0; m.geometry(mat, blob((2.6 + rnd() * 1.3) * k, 0.85), at(Math.cos(a) * d, Math.sin(a) * d, GROUND + (9.5 + (i % 3) * 2.1) * k)); }
}
function patioSet(m: Mesher, x: number, y: number, z: number) {
  const M = new THREE.Matrix4().makeTranslation(...m.at(x, y, z)); const r = (mat: string, a: number, h: number, b: number, w: number, t: number, d: number, k = 0.08) => m.round(mat, M, a, h, b, w, t, d, k);
  r('oak', 0, 1.35, 0, 3.4, 0.16, 2); for (const i of [-1, 1]) for (const j of [-1, 1]) r('frame', i * 1.45, 0.65, j * 0.8, 0.12, 1.3, 0.12, 0.02);
  for (const k of [-1, 1]) { r('walnut', 0, 0.75, k * 3, 4.8, 0.5, 2.1); r('linen', 0, 1.2, k * 2.95, 4.6, 0.42, 1.9, 0.18); r('linen', 0, 1.85, k * 3.85, 4.6, 1.1, 0.42, 0.18); }
}

type Over = Record<'n' | 's' | 'e' | 'w', number>;
/** Each sloped face of a roof as its corners in plan, overhangs included. */
export function roofPlanes(r: HouseRoof, o: Over): Pt[][] {
  const [x0, y0, x1, y1] = r.rect; const X0 = x0 - o.w; const X1 = x1 + o.e; const Y0 = y0 - o.s; const Y1 = y1 + o.n; const xm = (x0 + x1) / 2; const ym = (y0 + y1) / 2;
  if (r.type === 'flat' || r.type === 'shed') return [[[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]];
  if (r.type === 'gable') return r.ridge === 'x' ? [[[X0, Y0], [X1, Y0], [X1, ym], [X0, ym]], [[X0, ym], [X1, ym], [X1, Y1], [X0, Y1]]] : [[[X0, Y0], [xm, Y0], [xm, Y1], [X0, Y1]], [[xm, Y0], [X1, Y0], [X1, Y1], [xm, Y1]]];
  const w = x1 - x0; const d = y1 - y0; const h = Math.min(w, d) / 2; const a: Pt = w >= d ? [x0 + h, ym] : [xm, y0 + h]; const b: Pt = w >= d ? [x1 - h, ym] : [xm, y1 - h];
  const c: Pt[] = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]];
  const uniq = (p: Pt[]) => p.filter((q, i) => !p.slice(0, i).some((k) => near(k, q)));
  return (w >= d ? [[c[0], c[1], b, a], [c[1], c[2], b], [c[2], c[3], a, b], [c[3], c[0], a]] : [[c[0], c[1], a], [c[1], c[2], b, a], [c[2], c[3], b], [c[3], c[0], a, b]]).map(uniq);
}
function roofEdges(r: HouseRoof, o: Over): { a: Pt; b: Pt; eave: boolean; out: Pt }[] {
  const [x0, y0, x1, y1] = r.rect; const X0 = x0 - o.w; const X1 = x1 + o.e; const Y0 = y0 - o.s; const Y1 = y1 + o.n; const xm = (x0 + x1) / 2; const ym = (y0 + y1) / 2; const g = r.type === 'gable';
  const low = (side: 'n' | 's' | 'e' | 'w') => (r.type === 'hip' || r.type === 'flat' ? true : r.type === 'shed' ? ({ n: 's', s: 'n', e: 'w', w: 'e' } as const)[r.high ?? 'n'] === side : r.ridge === 'x' ? side === 'n' || side === 's' : side === 'e' || side === 'w');
  const run = (side: 'n' | 's' | 'e' | 'w', a: Pt, b: Pt, mid: Pt, out: Pt) => (o[side] === 0 && r.overhang > 0 ? [] : g && !low(side) ? [{ a, b: mid, eave: false, out }, { a: mid, b, eave: false, out }] : [{ a, b, eave: low(side), out }]);
  return [...run('s', [X0, Y0], [X1, Y0], [xm, Y0], [0, -1]), ...run('n', [X0, Y1], [X1, Y1], [xm, Y1], [0, 1]), ...run('w', [X0, Y0], [X0, Y1], [X0, ym], [-1, 0]), ...run('e', [X1, Y0], [X1, Y1], [X1, ym], [1, 0])];
}
function ridges(r: HouseRoof, o: Over): [Pt, Pt][] {
  const [x0, y0, x1, y1] = r.rect; const xm = (x0 + x1) / 2; const ym = (y0 + y1) / 2;
  if (r.type === 'gable') return r.ridge === 'x' ? [[[x0 - o.w, ym], [x1 + o.e, ym]]] : [[[xm, y0 - o.s], [xm, y1 + o.n]]];
  if (r.type !== 'hip') return [];
  const w = x1 - x0; const d = y1 - y0; const h = Math.min(w, d) / 2; const a: Pt = w >= d ? [x0 + h, ym] : [xm, y0 + h]; const b: Pt = w >= d ? [x1 - h, ym] : [xm, y1 - h];
  const top: [Pt, Pt][] = near(a, b) ? [] : [[a, b]]; const c: [Pt, Pt][] = w >= d ? [[[x0 - o.w, y0 - o.s], a], [[x0 - o.w, y1 + o.n], a], [[x1 + o.e, y0 - o.s], b], [[x1 + o.e, y1 + o.n], b]] : [[[x0 - o.w, y0 - o.s], a], [[x1 + o.e, y0 - o.s], a], [[x0 - o.w, y1 + o.n], b], [[x1 + o.e, y1 + o.n], b]];
  return [...top, ...c];
}
/** Rafters across one roof face, 2 feet apart, each from its low end to where the face stops. */
function rafters(r: HouseRoof, plane: Pt[], _o: Over): [Pt, Pt][] {
  // The face's uphill direction, from its heights.
  const c: Pt = [plane.reduce((t, p) => t + p[0], 0) / plane.length, plane.reduce((t, p) => t + p[1], 0) / plane.length]; const e = 0.05;
  const gx = roofZ(r, c[0] + e, c[1]) - roofZ(r, c[0] - e, c[1]); const gy = roofZ(r, c[0], c[1] + e) - roofZ(r, c[0], c[1] - e);
  const k = Math.abs(gx) > Math.abs(gy) ? 0 : 1; const other = 1 - k; const lo = Math.min(...plane.map((p) => p[other])); const hi = Math.max(...plane.map((p) => p[other]));
  const out: [Pt, Pt][] = [];
  for (let t = lo + 0.07; t <= hi; t += Math.max(0.5, Math.min(2, (hi - lo - 0.14) / Math.max(1, Math.round((hi - lo) / 2))))) {
    const hits = plane.flatMap((p, i) => { const q = plane[(i + 1) % plane.length]; if ((p[other] - t) * (q[other] - t) > 0 || Math.abs(p[other] - q[other]) < 1e-6) return []; return [p[k] + ((q[k] - p[k]) * (t - p[other])) / (q[other] - p[other])]; });
    if (hits.length < 2) continue; const a = Math.min(...hits); const b = Math.max(...hits); if (b - a < 0.5) continue;
    out.push(k ? [[t, a], [t, b]] : [[a, t], [b, t]]);
  }
  return out;
}
/** The stretches of edge two rooms share. */
function shared(a: Pt[], b: Pt[]): [Pt, Pt][] {
  const out: [Pt, Pt][] = [];
  a.forEach((p, i) => { const q = a[(i + 1) % a.length]; b.forEach((u, j) => { const v = b[(j + 1) % b.length]; for (const k of [0, 1] as const) { const o = (1 - k) as 0 | 1; if (Math.abs(p[o] - q[o]) < 0.05 && Math.abs(u[o] - v[o]) < 0.05 && Math.abs(p[o] - u[o]) < 0.05) { const t0 = Math.max(Math.min(p[k], q[k]), Math.min(u[k], v[k])); const t1 = Math.min(Math.max(p[k], q[k]), Math.max(u[k], v[k])); if (t1 - t0 > 0.3) out.push(k ? [[p[0], t0], [p[0], t1]] : [[t0, p[1]], [t1, p[1]]]); } } }); });
  return out;
}
/** What is left of a railing once the last steps of the stair are kept clear to walk off. */
function clearLanding(st: HouseSpec['stairs'][number], [a, b]: [Pt, Pt]): [Pt, Pt][] {
  const [x0, y0, x1, y1] = st.rect; const k = st.up === 'n' || st.up === 's' ? 1 : 0; const far = st.up === 'n' || st.up === 'e'; const lim = far ? (k ? y1 : x1) - 3.4 : (k ? y0 : x0) + 3.4;
  const lo = Math.min(a[k], b[k]); const hi = Math.max(a[k], b[k]); const t0 = far ? lo : Math.max(lo, lim); const t1 = far ? Math.min(hi, lim) : hi;
  return t1 - t0 < 0.3 ? [] : k ? [[[a[0], t0], [a[0], t1]]] : [[[t0, a[1]], [t1, a[1]]]];
}
