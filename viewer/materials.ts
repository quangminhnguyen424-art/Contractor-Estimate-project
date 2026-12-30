// Every surface in the model, drawn in code (no image files to load). Textures are pale so the finish color a client
// picks shows as it is: the picture is multiplied by the color.
import * as THREE from 'three';

import type { Finishes } from '../src/engine/house/spec';

let seed = 11;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const reseed = (n: number) => { seed = n; };

type G = CanvasRenderingContext2D;
const S = 512;
const grey = (v: number) => { const c = Math.round(Math.max(0, Math.min(1, v)) * 255); return `rgb(${c},${c},${c})`; };
/** Two pictures of the same surface: its color and its height. */
function pair(draw: (c: G, h: G) => void): [HTMLCanvasElement, HTMLCanvasElement] {
  const make = () => { const el = document.createElement('canvas'); el.width = el.height = S; return el; };
  const a = make(); const b = make(); const c = a.getContext('2d')!; const h = b.getContext('2d')!;
  c.fillStyle = '#fff'; h.fillStyle = '#808080'; c.fillRect(0, 0, S, S); h.fillRect(0, 0, S, S);
  draw(c, h); return [a, b];
}
function noise(g: G, n: number, a: number, w = 2, h = 2) {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,255,255'},${a * rnd()})`; g.fillRect(rnd() * S, rnd() * S, w * (0.5 + rnd()), h * (0.5 + rnd())); }
}
/** Soft uneven patches, the way poured concrete dries. */
function clouds(g: G, n: number, a: number) {
  for (let i = 0; i < n; i++) { const r = 30 + rnd() * 90; const x = r + rnd() * (S - 2 * r); const y = r + rnd() * (S - 2 * r); const f = g.createRadialGradient(x, y, 0, x, y, r); const k = rnd() < 0.5 ? '0,0,0' : '255,255,255'; f.addColorStop(0, `rgba(${k},${a})`); f.addColorStop(1, `rgba(${k},0)`); g.fillStyle = f; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
}
const both = (c: G, h: G, x: number, y: number, w: number, d: number, tone: number, high: number) => { c.fillStyle = grey(tone); c.fillRect(x, y, w, d); h.fillStyle = grey(high); h.fillRect(x, y, w, d); };

/** One row of boards or shingles that meets itself at the picture's edge, so the repeat does not show as a line. */
function boards(min: number, max: number, one: (x: number, w: number) => void) {
  const off = rnd() * max; let x = 0; const cuts: number[] = [];
  while (x < S - min) { const w = Math.min(min + rnd() * (max - min), S - x); cuts.push(x, S - x - w < min ? S - x : w); x += S - x - w < min ? S : w; }
  for (let i = 0; i < cuts.length; i += 2) { const a = (cuts[i] + off) % S; const seedWas = seed; one(a, cuts[i + 1]); if (a + cuts[i + 1] > S) { seed = seedWas; one(a - S, cuts[i + 1]); } }
}
const DRAW: Record<string, { ft: [number, number]; bump: number; rough: number; metal?: number; draw: (c: G, h: G) => void }> = {
  lap: { ft: [8, 4], bump: 1.3, rough: 0.75, draw: (c, h) => { const n = 8; const d = S / n; for (let i = 0; i < n; i++) { const g = h.createLinearGradient(0, i * d, 0, (i + 1) * d); g.addColorStop(0, '#404040'); g.addColorStop(0.94, '#e8e8e8'); g.addColorStop(1, '#101010'); h.fillStyle = g; h.fillRect(0, i * d, S, d); c.fillStyle = grey(0.95 + rnd() * 0.05); c.fillRect(0, i * d, S, d); c.fillStyle = 'rgba(0,0,0,.24)'; c.fillRect(0, (i + 1) * d - 4, S, 4); c.fillStyle = 'rgba(0,0,0,.07)'; c.fillRect(0, i * d, S, 6); const j = rnd() * S; c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(j, i * d, 1.5, d); } noise(c, 2500, 0.05, 14, 1); } },
  board: { ft: [4, 4], bump: 2.4, rough: 0.75, draw: (c, h) => { const n = 3; const d = S / n; c.fillStyle = grey(0.96); c.fillRect(0, 0, S, S); for (let i = 0; i < n; i++) { const x = i * d + d / 2; both(c, h, x - 11, 0, 22, S, 1, 0.95); c.fillStyle = 'rgba(0,0,0,.30)'; c.fillRect(x + 11, 0, 5, S); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x - 14, 0, 3, S); } noise(c, 2200, 0.05, 1, 16); } },
  shake: { ft: [4, 4], bump: 2.4, rough: 0.9, draw: (c, h) => { const n = 7; const d = S / n; for (let i = 0; i < n; i++) { boards(26, 70, (x, w) => { const t = 0.82 + rnd() * 0.18; const g = h.createLinearGradient(0, i * d, 0, (i + 1) * d); g.addColorStop(0, '#484848'); g.addColorStop(1, '#e6e6e6'); c.fillStyle = grey(t); c.fillRect(x, i * d, w, d); h.fillStyle = g; h.fillRect(x, i * d, w, d); both(c, h, x + w - 2, i * d, 2.5, d, 0.45, 0.05); }); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, (i + 1) * d - 4, S, 4); } noise(c, 3500, 0.07, 1, 12); } },
  stucco: { ft: [6, 6], bump: 1.4, rough: 0.95, draw: (c, h) => { noise(c, 9000, 0.05, 4, 4); noise(h, 16000, 0.5, 4, 4); } },
  brick: { ft: [2.67, 2.67], bump: 2, rough: 0.9, draw: (c, h) => { c.fillStyle = grey(0.86); c.fillRect(0, 0, S, S); h.fillStyle = '#303030'; h.fillRect(0, 0, S, S); const rows = 12; const d = S / rows; const w = S / 4; for (let r = 0; r < rows; r++) for (let i = -1; i < 5; i++) both(c, h, i * w + (r % 2 ? w / 2 : 0) + 3, r * d + 3, w - 6, d - 6, 0.62 + rnd() * 0.34, 0.8 + rnd() * 0.15); noise(c, 6000, 0.12); } },
  shingle: { ft: [6, 5], bump: 2, rough: 0.95, draw: (c, h) => { const n = 12; const d = S / n; for (let i = 0; i < n; i++) { boards(22, 68, (x, w) => { const t = 0.62 + rnd() * 0.38; const g = h.createLinearGradient(0, i * d, 0, (i + 1) * d); g.addColorStop(0, '#505050'); g.addColorStop(1, rnd() < 0.5 ? '#b0b0b0' : '#f0f0f0'); c.fillStyle = grey(t); c.fillRect(x, i * d, w, d); h.fillStyle = g; h.fillRect(x, i * d, w, d); }); c.fillStyle = 'rgba(0,0,0,.42)'; c.fillRect(0, (i + 1) * d - 4, S, 4); } noise(c, 16000, 0.2, 2, 2); } },
  seam: { ft: [4.5, 4.5], bump: 3, rough: 0.5, metal: 0.2, draw: (c, h) => { const n = 3; const d = S / n; for (let i = 0; i < n; i++) { const x = i * d + d / 2; both(c, h, x - 5, 0, 10, S, 1, 1); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x + 5, 0, 5, S); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x + d / 2 - 14, 0, 3, S); c.fillRect(x + d / 2 + 14, 0, 3, S); } noise(c, 800, 0.03, 2, 40); } },
  wood: { ft: [7.5, 3.75], bump: 0.5, rough: 0.42, draw: (c, h) => { const n = 9; const d = S / n; for (let i = 0; i < n; i++) { boards(170, 330, (x, w) => { c.fillStyle = grey(0.78 + rnd() * 0.22); c.fillRect(x, i * d, w, d); for (let k = 0; k < 26; k++) { c.fillStyle = `rgba(60,30,10,${0.03 + rnd() * 0.09})`; c.fillRect(x + rnd() * w * 0.5, i * d + rnd() * d, w * (0.2 + rnd() * 0.5), 0.8 + rnd() * 1.6); } both(c, h, x + w - 1, i * d, 2, d, 0.42, 0.1); }); c.fillStyle = 'rgba(40,20,5,.5)'; c.fillRect(0, i * d, S, 1.6); h.fillStyle = '#101010'; h.fillRect(0, i * d, S, 2); } } },
  tile: { ft: [4, 4], bump: 1, rough: 0.25, draw: (c, h) => { c.fillStyle = grey(0.74); c.fillRect(0, 0, S, S); h.fillStyle = '#202020'; h.fillRect(0, 0, S, S); const d = S / 4; for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) both(c, h, i * 2 * d + (j % 2 ? d : 0) - (j % 2 && i ? S : 0) * 0 + 2, j * d + 2, 2 * d - 4, d - 4, 0.94 + rnd() * 0.06, 0.8); both(c, h, 2, d + 2, d - 4, d - 4, 0.96, 0.8); both(c, h, 2, 3 * d + 2, d - 4, d - 4, 0.97, 0.8); noise(c, 2500, 0.04, 12, 3); } },
  carpet: { ft: [2, 2], bump: 1.4, rough: 1, draw: (c, h) => { noise(c, 26000, 0.16, 2, 3); noise(h, 26000, 0.7, 2, 3); } },
  concrete: { ft: [8, 8], bump: 0.4, rough: 0.85, draw: (c, h) => { clouds(c, 90, 0.022); noise(c, 9000, 0.1); noise(h, 7000, 0.3); } },
  fabric: { ft: [1, 1], bump: 0.7, rough: 0.95, draw: (c, h) => { for (let i = 0; i < 64; i++) for (let j = 0; j < 64; j++) if ((i + j) % 2) both(c, h, i * 8, j * 8, 8, 8, 0.93, 0.7); noise(c, 6000, 0.06); } },
  oak: { ft: [3, 1.2], bump: 0.3, rough: 0.5, draw: (c) => { for (let k = 0; k < 520; k++) { c.fillStyle = `rgba(70,35,10,${0.02 + rnd() * 0.07})`; c.fillRect(rnd() * S - 100, rnd() * S, 80 + rnd() * 400, 0.8 + rnd() * 2.4); } } },
  stone: { ft: [6, 6], bump: 0, rough: 0.16, draw: (c) => { c.lineCap = 'round'; for (let k = 0; k < 26; k++) { let x = rnd() * S; let y = rnd() * S; c.strokeStyle = `rgba(90,90,100,${0.04 + rnd() * 0.1})`; c.lineWidth = 0.6 + rnd() * 3; c.beginPath(); c.moveTo(x, y); for (let i = 0; i < 12; i++) { x += (rnd() - 0.35) * 60; y += (rnd() - 0.4) * 46; c.lineTo(x, y); } c.stroke(); } } },
  grass: { ft: [14, 14], bump: 1.5, rough: 1, draw: (c, h) => { c.fillStyle = '#7f9458'; c.fillRect(0, 0, S, S); for (let i = 0; i < 26000; i++) { c.fillStyle = `hsla(${72 + rnd() * 34},${26 + rnd() * 20}%,${24 + rnd() * 32}%,.55)`; c.fillRect(rnd() * S, rnd() * S, 1.6, 3 + rnd() * 5); } noise(h, 20000, 0.7, 2, 5); } },
  asphalt: { ft: [10, 10], bump: 0.6, rough: 0.95, draw: (c, h) => { noise(c, 18000, 0.14); noise(h, 12000, 0.4); } },
  leaf: { ft: [2.4, 2.4], bump: 3, rough: 0.9, draw: (c, h) => { c.fillStyle = grey(0.45); c.fillRect(0, 0, S, S); h.fillStyle = '#000'; h.fillRect(0, 0, S, S); for (let i = 0; i < 1500; i++) { const x = rnd() * S; const y = rnd() * S; const v = 0.5 + rnd() * 0.5; const a = rnd() * 7; for (const [g, k] of [[c, v], [h, v]] as const) { g.fillStyle = grey(k); g.beginPath(); g.ellipse(x, y, 5 + v * 9, 3 + v * 5, a, 0, 7); g.fill(); } } } },
};
const cache = new Map<string, [THREE.CanvasTexture, THREE.CanvasTexture]>();
function textures(name: string, aniso: number) {
  if (!cache.has(name)) {
    reseed(name.length * 977 + name.charCodeAt(0));
    const [a, b] = pair(DRAW[name].draw);
    cache.set(name, [a, b].map((el, i) => { const t = new THREE.CanvasTexture(el); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (!i) t.colorSpace = THREE.SRGBColorSpace; return t; }) as [THREE.CanvasTexture, THREE.CanvasTexture]);
  }
  return cache.get(name)!;
}

/** Shared by every material: the build-animation clock and the look of a wall cut through. */
export const clock = { uT: { value: 1e6 }, uCap: { value: 0 }, uCapColor: { value: new THREE.Color('#33403b') } };
const RISE = /* glsl */ `
  float kT = clamp((uT - aT) / 0.9, 0.0, 1.0); kT = kT * kT * (3.0 - 2.0 * kT);
  transformed.y += (1.0 - kT) * 2.6;
  if (uT < aT) transformed = vec3(0.0, -9999.0, 0.0);`;
/** Uneven tone across a surface, measured in feet of the world so it never repeats the way a picture does. */
const GRAIN: Record<string, number> = { siding: 0.11, roof: 0.2, concrete: 0.24, drive: 0.3, dirt: 0.35, floor: 0.12, 'floor-tile': 0.08, 'floor-concrete': 0.18, wall: 0.045, ceiling: 0.03, stud: 0.25, joist: 0.25, bark: 0.3, shrub: 0.3, tree: 0.3, tree2: 0.3 };
const NOISE = /* glsl */ `
float gH(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float gN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(gH(i), gH(i+vec3(1,0,0)), f.x), mix(gH(i+vec3(0,1,0)), gH(i+vec3(1,1,0)), f.x), f.y), mix(mix(gH(i+vec3(0,0,1)), gH(i+vec3(1,0,1)), f.x), mix(gH(i+vec3(0,1,1)), gH(i+vec3(1,1,1)), f.x), f.y), f.z); }`;
export function animate<M extends THREE.Material>(m: M, cap = true, grain = 0): M {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, clock);
    if (cap) {
      s.uniforms.uGrain = { value: grain };
      s.vertexShader = `varying vec3 vG;\n${s.vertexShader}`.replace('#include <project_vertex>', '#include <project_vertex>\n vG = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      s.fragmentShader = `uniform float uGrain;\nvarying vec3 vG;\n${NOISE}\n${s.fragmentShader}`.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= 1.0 + uGrain * ((gN(vG * 0.28) - 0.5) + 0.6 * (gN(vG * 1.9) - 0.5));');
    }
    s.vertexShader = `attribute float aT;\nuniform float uT;\n${s.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>\n${RISE}`);
    if (cap) s.fragmentShader = `uniform float uCap;\nuniform vec3 uCapColor;\n${s.fragmentShader}`.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n if (uCap > 0.5 && !gl_FrontFacing) gl_FragColor = vec4(uCapColor, 1.0);');
  };
  m.customProgramCacheKey = () => (cap ? 'studwise-cap' : 'studwise');
  return m;
}

export type MatKey = string;
/** What each key looks like: [texture, color, overrides]. The finish colors come from the spec. */
export function describe(key: MatKey, f: Finishes): { tex?: string; color: string; o?: THREE.MeshStandardMaterialParameters } {
  const siding = { lap: 'lap', board: 'board', shingle: 'shake', stucco: 'stucco', brick: 'brick' }[f.siding.style];
  const floor = { wood: 'wood', lvp: 'wood', tile: 'tile', carpet: 'carpet', concrete: 'concrete' } as const;
  const table: Record<string, { tex?: string; color: string; o?: THREE.MeshStandardMaterialParameters }> = {
    siding: { tex: siding, color: f.siding.color }, roof: { tex: f.roof.style === 'metal' ? 'seam' : 'shingle', color: f.roof.color },
    floor: { tex: floor[f.floor.style], color: f.floor.color }, 'floor-tile': { tex: 'tile', color: f.tile }, 'floor-concrete': { tex: 'concrete', color: '#b5b3ad' },
    cabinet: { color: f.cabinet, o: { roughness: 0.5 } }, counter: f.counter.toLowerCase() === '#b98a58' ? { tex: 'oak', color: f.counter } : { tex: 'stone', color: f.counter }, trim: { color: f.trim, o: { roughness: 0.55 } }, wall: { color: f.wall, o: { roughness: 0.92 } }, ceiling: { color: '#fbfaf7', o: { roughness: 0.95 } },
    door: { tex: 'oak', color: f.door }, leaf: { color: '#f5f3ee', o: { roughness: 0.5 } },
    stud: { tex: 'oak', color: '#dcb179' }, joist: { tex: 'oak', color: '#cfa067' }, concrete: { tex: 'concrete', color: '#bdbab3' }, drive: { tex: 'asphalt', color: '#a9a7a1' }, dirt: { tex: 'asphalt', color: '#6d5642' },
    frame: { color: '#23282b', o: { roughness: 0.45 } }, sash: { color: f.trim, o: { roughness: 0.5 } }, steel: { color: '#c9cdd0', o: { roughness: 0.28, metalness: 0.85 } }, brass: { color: '#c9aa6b', o: { roughness: 0.3, metalness: 0.9 } },
    black: { color: '#17191a', o: { roughness: 0.32 } }, white: { color: '#fbfbf9', o: { roughness: 0.18 } }, linen: { tex: 'fabric', color: '#f1ede3' }, sofa: { tex: 'fabric', color: '#8f9c92' }, throw: { tex: 'fabric', color: '#b9714f' }, rug: { tex: 'carpet', color: '#d9cfbb' },
    oak: { tex: 'oak', color: '#b98a58' }, walnut: { tex: 'oak', color: '#7d5637' }, plant: { tex: 'leaf', color: '#6d9a54' }, pot: { color: '#d7d2c6', o: { roughness: 0.8 } }, bark: { tex: 'oak', color: '#7b6148' },
    tree: { tex: 'leaf', color: '#7fa35a' }, tree2: { tex: 'leaf', color: '#93ad62' }, shrub: { tex: 'leaf', color: '#6f9450' }, paint: { color: '#5c7f86', o: { roughness: 0.22, metalness: 0.45 } }, rubber: { color: '#1d1e1f', o: { roughness: 0.9 } }, lamp: { color: '#fff3d6', o: { emissive: '#ffdf9e', emissiveIntensity: 0.9 } },
  };
  return table[key] ?? { color: '#ff00ff' };
}
export const TINTED: MatKey[] = ['siding', 'roof', 'floor', 'floor-tile', 'cabinet', 'counter', 'trim', 'wall', 'door', 'sash'];

export function material(key: MatKey, f: Finishes, aniso: number): THREE.MeshStandardMaterial {
  if (key === 'glass') return animate(new THREE.MeshPhysicalMaterial({ color: '#c4d9de', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.32, depthWrite: false, envMapIntensity: 1.7, specularIntensity: 1 }), false);
  const m = new THREE.MeshStandardMaterial();
  dress(m, key, f, aniso);
  return animate(m, true, GRAIN[key] ?? 0);
}
/** Puts a finish on a material that already exists: this is what happens when a client taps a color. */
export function dress(m: THREE.MeshStandardMaterial, key: MatKey, f: Finishes, aniso: number) {
  const d = describe(key, f); const t = d.tex ? DRAW[d.tex] : undefined;
  if (d.tex) { const [map, bump] = textures(d.tex, aniso); m.map = map; m.bumpMap = t!.bump ? bump : null; m.bumpScale = t!.bump; }
  m.color.set(d.color);
  m.setValues({ roughness: t?.rough ?? 0.7, metalness: t?.metal ?? 0, ...d.o });
  m.needsUpdate = true;
}
/** How many feet one repeat of a material's picture covers. */
export const repeatFt = (key: MatKey, f: Finishes): [number, number] => { const t = describe(key, f).tex; return t ? DRAW[t].ft : [4, 4]; };
export const grassTexture = (aniso: number) => textures('grass', aniso);
