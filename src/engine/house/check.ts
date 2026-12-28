// What does not add up in a house read from drawings, in words the contractor can act on. Plain arithmetic, no AI:
// the AI reads, this checks, the contractor decides.
import { ftIn } from '../floorplan';
import { boundsOf, houseBounds, inPoly, polyArea, type HouseRoom, type HouseSpec } from './spec';

export interface HouseIssue { id: string; level: 'fix' | 'check'; text: string; room?: string; opening?: string }
/** Sizes as they are printed on the drawing, to compare with the model. */
export interface Printed { printed?: Record<string, [number, number]>; overall?: [number, number] }

/** 12'-6": the way sizes are written on plans. */
export const ftDash = (ft: number) => ftIn(ft).replace("'", "'-");
const size = (a: number, b: number) => `${ftDash(a)} × ${ftDash(b)}`;

/** Floor two rooms share, in SF: over a few inches of wall it means one of them is placed wrong. */
export function overlapSf(a: HouseRoom, b: HouseRoom): number {
  const p = boundsOf(a.poly); const q = boundsOf(b.poly);
  const x0 = Math.max(p[0], q[0]); const y0 = Math.max(p[1], q[1]); const x1 = Math.min(p[2], q[2]); const y1 = Math.min(p[3], q[3]);
  if (x1 - x0 < 0.3 || y1 - y0 < 0.3) return 0;
  const n = 24; let hit = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const c: [number, number] = [x0 + ((i + 0.5) / n) * (x1 - x0), y0 + ((j + 0.5) / n) * (y1 - y0)]; if (inPoly(c, a.poly) && inPoly(c, b.poly)) hit++; }
  return (hit / (n * n)) * (x1 - x0) * (y1 - y0);
}

export function checkHouse(s: HouseSpec, said: Printed = {}): HouseIssue[] {
  const out: HouseIssue[] = [];
  s.rooms.forEach((a, i) => s.rooms.slice(i + 1).forEach((b) => {
    if (a.level === b.level && overlapSf(a, b) > 2) out.push({ id: `over-${a.id}-${b.id}`, level: 'fix', room: a.id, text: `${a.name} and ${b.name} overlap. Check their sizes.` });
  }));
  if (said.overall) {
    const b = houseBounds({ rooms: s.rooms.filter((r) => r.level === s.levels[0].id) }); const w = b[2] - b[0]; const d = b[3] - b[1];
    if (Math.abs(w - said.overall[0]) > 0.75 || Math.abs(d - said.overall[1]) > 0.75) out.push({ id: 'overall', level: 'check', text: `The drawing says the building is ${size(...said.overall)}. The model is ${size(w, d)}.` });
  }
  for (const r of s.rooms) {
    const printed = said.printed?.[r.id]; const b = boundsOf(r.poly); const w = b[2] - b[0]; const d = b[3] - b[1];
    // The drawing may give the two sizes in either order, and to the face of the wall rather than its middle.
    const off = (p: [number, number]) => Math.max(Math.abs(w - p[0]), Math.abs(d - p[1]));
    if (printed && Math.min(off(printed), off([printed[1], printed[0]])) > 0.75) out.push({ id: `size-${r.id}`, level: 'check', room: r.id, text: `${r.name}: the drawing says ${size(...printed)}, the model has ${size(w, d)}.` });
    else if (r.from === 'guess') out.push({ id: `guess-${r.id}`, level: 'check', room: r.id, text: `${r.name}: its size was not printed on the drawing. Check ${size(w, d)}.` });
    const walls = new Set(s.walls.filter((x) => x.rooms.includes(r.id)).map((x) => x.id));
    const on = s.openings.filter((o) => o.wall && walls.has(o.wall));
    const wayIn = on.some((o) => o.kind !== 'window') || s.open.some((p) => p.includes(r.id));
    if (!wayIn && polyArea(r.poly) > 12) out.push({ id: `door-${r.id}`, level: 'check', room: r.id, text: `${r.name} has no door. Add one, or join it to the next room.` });
    if (r.type === 'bedroom' && !on.some((o) => o.kind === 'window')) out.push({ id: `win-${r.id}`, level: 'check', room: r.id, text: `${r.name} has no window. A bedroom needs one to get out in a fire.` });
  }
  for (const o of s.openings) if (!o.wall) out.push({ id: `stray-${o.id}`, level: 'check', opening: o.id, text: `A ${ftDash(o.width)} ${o.kind === 'garage' ? 'garage door' : o.kind} is not on a wall, so it is not drawn. Remove it or add it to the right room.` });
  if (!s.roofs.length) out.push({ id: 'roof', level: 'check', text: 'No roof was read from the drawings. Add one under Roof.' });
  return out;
}
