// Collects solid pieces and joins them into a few big meshes, one per material and part of the house, so a whole house
// draws in a few dozen calls on a phone. Each piece remembers when it appears in the "watch it built" film.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

type V3 = [number, number, number];
interface Bucket { mat: string; layer: string; stage: number; pos: number[]; nor: number[]; pieces: { at: number; order: number }[] }
export interface Built { mat: string; layer: string; stage: number; geo: THREE.BufferGeometry }

export class Mesher {
  private buckets = new Map<string, Bucket>();
  private counts: number[] = [];
  layer = 'site'; stage = 0;
  /** `cx`, `cy`: the middle of the house in plan, which becomes the middle of the scene. */
  constructor(readonly cx: number, readonly cy: number) {}
  /** Plan feet (x east, y north, z up) to the scene. */
  at(x: number, y: number, z: number): V3 { return [x - this.cx, z, this.cy - y]; }

  private bucket(mat: string) {
    const k = `${mat}|${this.layer}|${this.stage}`; let b = this.buckets.get(k);
    if (!b) this.buckets.set(k, (b = { mat, layer: this.layer, stage: this.stage, pos: [], nor: [], pieces: [] }));
    b.pieces.push({ at: b.pos.length / 3, order: (this.counts[this.stage] = (this.counts[this.stage] ?? 0) + 1) });
    return b;
  }
  geometry(mat: string, g: THREE.BufferGeometry, m?: THREE.Matrix4) {
    const n = g.index ? g.toNonIndexed() : g; if (m) n.applyMatrix4(m);
    const b = this.bucket(mat); const p = n.attributes.position.array; const q = n.attributes.normal.array;
    for (let i = 0; i < p.length; i++) { b.pos.push(p[i]); b.nor.push(q[i]); }
  }
  /** A solid between two polygons with the same number of corners (scene coordinates). */
  prism(mat: string, bottom: V3[], top: V3[]) {
    const b = this.bucket(mat); const n = bottom.length; const all = [...bottom, ...top];
    const mid: V3 = [0, 1, 2].map((k) => all.reduce((t, p) => t + p[k], 0) / all.length) as V3;
    const face = (pts: V3[]) => {
      const [a, c, d] = pts; const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; const w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
      let nx = u[1] * w[2] - u[2] * w[1]; let ny = u[2] * w[0] - u[0] * w[2]; let nz = u[0] * w[1] - u[1] * w[0]; const l = Math.hypot(nx, ny, nz);
      if (l < 1e-9) return; nx /= l; ny /= l; nz /= l;
      const flip = nx * (a[0] - mid[0]) + ny * (a[1] - mid[1]) + nz * (a[2] - mid[2]) < 0; const s = flip ? -1 : 1;
      for (let i = 1; i < pts.length - 1; i++) for (const p of flip ? [pts[0], pts[i + 1], pts[i]] : [pts[0], pts[i], pts[i + 1]]) { b.pos.push(...p); b.nor.push(nx * s, ny * s, nz * s); }
    };
    // A dented outline (an L-shaped room) needs real triangles for its top and bottom.
    const flat = (pts: V3[]) => {
      if (n <= 4) { face(pts); return; }
      const tris = THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(p[0], p[2])), []);
      for (const t of tris) face(t.map((i) => pts[i]));
    };
    flat(bottom); flat(top);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; sides(b, [bottom[i], bottom[j], top[j], top[i]], bottom, face, n > 4); }
  }
  /** A box in plan feet. */
  box(mat: string, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
    const c = (z: number): V3[] => [this.at(x0, y0, z), this.at(x1, y0, z), this.at(x1, y1, z), this.at(x0, y1, z)];
    this.prism(mat, c(z0), c(z1));
  }
  /** A bar from one point to another (plan feet), `w` thick, from `lo` below to `hi` above the line. */
  bar(mat: string, a: V3, b: V3, w: number, lo: number, hi: number) {
    const dx = b[0] - a[0]; const dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; const nx = (-dy / l) * (w / 2); const ny = (dx / l) * (w / 2);
    const ring = (h: number): V3[] => [this.at(a[0] + nx, a[1] + ny, a[2] + h), this.at(b[0] + nx, b[1] + ny, b[2] + h), this.at(b[0] - nx, b[1] - ny, b[2] + h), this.at(a[0] - nx, a[1] - ny, a[2] + h)];
    this.prism(mat, ring(-lo), ring(hi));
  }
  round(mat: string, m: THREE.Matrix4, x: number, y: number, z: number, w: number, h: number, d: number, r = 0.12) {
    this.geometry(mat, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.05, h / 2.05, d / 2.05)), new THREE.Matrix4().makeTranslation(x, y, z).premultiply(m));
  }

  /** Joins everything up. `when` gives each stage's start and length in seconds. */
  finish(repeat: (mat: string) => [number, number], when: { at: number; for: number }[]): Built[] {
    return [...this.buckets.values()].map((b) => {
      const count = b.pos.length / 3; const uv = new Float32Array(count * 2); const aT = new Float32Array(count); const [ru, rv] = repeat(b.mat);
      for (let i = 0; i < count; i++) {
        const [x, y, z] = [b.pos[i * 3], b.pos[i * 3 + 1], b.pos[i * 3 + 2]]; const [nx, ny, nz] = [b.nor[i * 3], b.nor[i * 3 + 1], b.nor[i * 3 + 2]];
        // The picture runs level across a surface and straight up it, so siding is level and shingles follow the slope.
        const l = Math.hypot(nx, nz);
        if (l < 0.04) { uv[i * 2] = x / ru; uv[i * 2 + 1] = z / rv; }
        else { const tx = nz / l; const tz = -nx / l; uv[i * 2] = (x * tx + z * tz) / ru; uv[i * 2 + 1] = (x * (ny * tz) + y * (nz * tx - nx * tz) + z * (-ny * tx)) / rv; }
      }
      const total = this.counts[b.stage] ?? 1; const w = when[b.stage] ?? { at: 0, for: 0 };
      b.pieces.forEach((p, k) => aT.fill(w.at + (p.order / total) * w.for, p.at, b.pieces[k + 1]?.at ?? count));
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1));
      return { mat: b.mat, layer: b.layer, stage: b.stage, geo };
    });
  }
}

/** The side faces of a prism; on a dented outline the outward side comes from the outline's own direction. */
function sides(b: Bucket, quad: V3[], ring: V3[], face: (p: V3[]) => void, dented: boolean) {
  if (!dented) { face(quad); return; }
  let area = 0; ring.forEach((p, k) => { const q = ring[(k + 1) % ring.length]; area += p[0] * q[2] - q[0] * p[2]; });
  const [a, c, d, e] = quad; const dx = c[0] - a[0]; const dz = c[2] - a[2]; const l = Math.hypot(dx, dz); if (l < 1e-9) return;
  const s = area > 0 ? 1 : -1; const n: V3 = [(dz / l) * s, 0, (-dx / l) * s];
  for (const p of s > 0 ? [a, e, d, a, d, c] : [a, c, d, a, d, e]) { b.pos.push(...p); b.nor.push(...n); }
}
