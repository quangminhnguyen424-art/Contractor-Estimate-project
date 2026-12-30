// A house model from rooms scanned with LiDAR or measured by hand. No AI is used.
// Each scan has its own directions, so every room is turned square and set beside the one before it.
import type { PlanRoom } from '@/engine/types';

import { cleanHouse, type HouseSpec, type Pt, type RoomType } from './spec';

const TYPES: [RegExp, RoomType][] = [
  [/bath|toilet|powder/i, 'bath'], [/bed/i, 'bedroom'], [/kitchen/i, 'kitchen'], [/dining/i, 'dining'], [/living|family/i, 'living'],
  [/laundry/i, 'laundry'], [/closet|pantry/i, 'closet'], [/hall/i, 'hall'], [/entry|foyer/i, 'entry'], [/office/i, 'office'], [/garage/i, 'garage'],
];
const SNAP = 0.75; // two wall ends this close are one corner

/** The scan's walls joined end to end into an outline, or null when they do not close. */
function outline(walls: [Pt, Pt][]): Pt[] | null {
  const left = walls.slice(1);
  const out: Pt[] = [walls[0][0], walls[0][1]];
  const near = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= SNAP;
  while (left.length) {
    const end = out[out.length - 1];
    const i = left.findIndex(([a, b]) => near(a, end) || near(b, end));
    if (i < 0) return null;
    const [[a, b]] = left.splice(i, 1);
    out.push(near(a, end) ? b : a);
  }
  return near(out[0], out[out.length - 1]) ? out.slice(0, -1) : null;
}

/** Corners moved so each side runs exactly along x or y (scans are never perfectly square). */
function square(p: Pt[]): Pt[] {
  const q = p.map((c) => [...c] as Pt);
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length];
    const k = Math.abs(a[0] - b[0]) >= Math.abs(a[1] - b[1]) ? 1 : 0; // the coordinate the two ends share
    if (Math.abs(a[k] - b[k]) < SNAP) b[k] = a[k];
  });
  return q;
}

/** One room turned square with its lower-left corner at (0, 0): outline and door/window middles. */
function placed(r: PlanRoom): { poly: Pt[]; at: Pt[] } {
  const longest = [...r.walls].sort((a, b) => Math.hypot(b.x2 - b.x1, b.y2 - b.y1) - Math.hypot(a.x2 - a.x1, a.y2 - a.y1))[0];
  const angle = longest ? -Math.atan2(longest.y2 - longest.y1, longest.x2 - longest.x1) : 0;
  const turn = (x: number, y: number): Pt => [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle)];
  const joined = r.walls.length >= 3 ? outline(r.walls.map((w) => [turn(w.x1, w.y1), turn(w.x2, w.y2)])) : null;
  if (joined) {
    const x0 = Math.min(...joined.map((p) => p[0])); const y0 = Math.min(...joined.map((p) => p[1]));
    const move = ([x, y]: Pt): Pt => [x - x0, y - y0];
    const at = r.openings.map((o) => move(turn(((o.x1 ?? 0) + (o.x2 ?? 0)) / 2, ((o.y1 ?? 0) + (o.y2 ?? 0)) / 2)));
    return { poly: square(joined.map(move)), at };
  }
  // By hand (or a scan that did not close): a rectangle, doors along the bottom and windows along the top.
  const L = r.lengthFt; const W = r.widthFt;
  const count = (kind: string) => r.openings.filter((o) => o.kind === kind).length;
  const used: Record<string, number> = {};
  const at = r.openings.map((o): Pt => { const n = (used[o.kind] = (used[o.kind] ?? 0) + 1); return [(L * n) / (count(o.kind) + 1), o.kind === 'window' ? W : 0]; });
  return { poly: [[0, 0], [L, 0], [L, W], [0, W]], at };
}

export function houseFromRooms(rooms: PlanRoom[], name: string): HouseSpec | null {
  let x = 0;
  const all = rooms.map((r, i) => {
    const p = placed(r); const dx = x;
    x += Math.max(...p.poly.map((c) => c[0])) + 2;
    const move = ([a, b]: Pt): Pt => [a + dx, b];
    return {
      room: { id: `r${i + 1}`, level: 'L1', name: r.name, type: TYPES.find(([re]) => re.test(r.name))?.[1] ?? 'other', poly: p.poly.map(move), from: 'drawing' },
      openings: r.openings.map((o, j) => ({ id: `o${i + 1}_${j + 1}`, level: 'L1', kind: o.kind, at: move(p.at[j]), width: o.widthFt, height: o.heightFt, sill: o.kind === 'window' ? 3 : 0 })),
    };
  });
  const height = Math.max(0, ...rooms.map((r) => r.heightFt));
  return cleanHouse({
    name, levels: [{ id: 'L1', name: 'First floor', elevation: 0, height }],
    rooms: all.map((a) => a.room), openings: all.flatMap((a) => a.openings),
  });
}
