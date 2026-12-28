// Walking through the model: a step is allowed unless it crosses a wall somewhere other than a door.
import { wallCuts } from '../src/engine/house/shape';
import { levelOf, project, wallLength, type HouseSpec, type Pt } from '../src/engine/house/spec';

const cross = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
/** Where a step from `p` to `q` ends up: at `q`, slid along the wall that is in the way, or back at `p`. */
export function walkTo(s: HouseSpec, level: string, p: Pt, q: Pt): Pt {
  const z = levelOf(s, level).elevation; const body = 0.7;
  const clear = (t: Pt) => s.walls.every((w) => {
    if (w.level !== level) return true;
    const near = project(w, t); const L = wallLength(w);
    const door = wallCuts(s, w).some((c) => c.z0 <= z + 0.5 && c.z1 > z + 5.5 && near.u > c.u0 + 0.35 && near.u < c.u1 - 0.35);
    if (door) return true;
    if (near.off < body && near.u > 0 && near.u < L) return false;
    return !(cross(w.a, w.b, p) * cross(w.a, w.b, t) < 0 && cross(p, t, w.a) * cross(p, t, w.b) < 0);
  });
  if (clear(q)) return q;
  if (clear([q[0], p[1]])) return [q[0], p[1]];
  if (clear([p[0], q[1]])) return [p[0], q[1]];
  return p;
}
