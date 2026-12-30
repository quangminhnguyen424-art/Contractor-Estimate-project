// The 3D view of one house: camera, light and what is showing. It knows nothing about the page around it, so the same
// view serves the contractor's screen, the client's link and, later, a film export (renderAt draws any moment exactly).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { tourAt, tourLength, tourStops, type TourStop } from '../src/engine/house/tour';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { standpoint } from '../src/engine/house/furnish';
import { mainRect } from '../src/engine/house/shape';
import { boundsOf, inPoly, levelOf, type Finishes, type HouseRoom, type HouseSpec, type Pt } from '../src/engine/house/spec';
import { buildHouse, GROUND, type HouseBuild } from './build';
import { animate, clock, dress, grassTexture, material, reseed, rnd, TINTED } from './materials';
import { walkTo } from './walk';

/** 'house', 'noroof', 'cut', 'frame', or a level by its place: 'level:0'. */
export type Mode = 'house' | 'noroof' | 'cut' | 'frame' | `level:${number}`;
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The last touch, as a camera would see it: a little more contrast, warm light, cool shade, darker corners. */
const GRADE = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; varying vec2 u;
    void main(){
      vec3 c = texture2D(tDiffuse, u).rgb;
      c = mix(c, c*c*(3.-2.*c), 0.22);
      float l = dot(c, vec3(.299, .587, .114));
      c *= mix(vec3(.965, .985, 1.04), vec3(1.035, 1.0, .955), smoothstep(.15, .85, l));
      c = mix(vec3(dot(c, vec3(.299, .587, .114))), c, 1.06);
      vec2 d = u - .5; c *= 1.0 - 0.34 * smoothstep(.18, .62, dot(d, d));
      gl_FragColor = vec4(c, 1.0);
    }`,
};

export type Time = 'day' | 'evening' | 'night';
/** Morning-to-night light. polar and turn place the sun (or the moon); glow is the lamps seen through the windows. */
const TIMES: Record<Time, { sun: string; power: number; env: number; fill: number; exposure: number; sky: string; fog: string; polar: number; turn: number; glow: number }> = {
  day: { sun: '#ffe7c6', power: 3.25, env: 1, fill: 1, exposure: 1, sky: '#ffffff', fog: '#b9c6c6', polar: 56, turn: -42, glow: 0 },
  evening: { sun: '#ff9a55', power: 2.6, env: 0.6, fill: 0.7, exposure: 0.95, sky: '#e9a37c', fog: '#a9897c', polar: 82, turn: -68, glow: 0.55 },
  night: { sun: '#8fa8d8', power: 0.35, env: 0.16, fill: 0.28, exposure: 0.9, sky: '#1a2440', fog: '#141b2c', polar: 40, turn: 40, glow: 1.1 },
};

/** Light levels outdoors and indoors. */
const OUT = { env: 0.6, fill: 0.12, exposure: 0.92 }; const IN = { env: 0.55, fill: 0.3, exposure: 0.86 };
const SKY = /* glsl */ `
  varying vec3 d; uniform vec3 sun; uniform vec3 tint; uniform float calm;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 17.; a *= .5; } return s; }
  void main(){
    vec3 v = normalize(d); float y = max(v.y, 0.);
    vec3 zenith = mix(vec3(.13,.31,.62), vec3(.42,.50,.60), calm), low = mix(vec3(.62,.76,.88), vec3(.80,.83,.85), calm), land = vec3(.46,.43,.37);
    vec3 c = mix(low, zenith, pow(y, .55)); float glow = max(dot(v, sun), 0.);
    if (v.y > .015) { vec2 q = v.xz / (v.y + .12) * 1.15; float k = smoothstep(.50, .80, fbm(q + 3.7)); float lit = .86 + .14 * smoothstep(.4, .9, fbm(q * 1.7 + 9.)); c = mix(c, vec3(1.0,.99,.97) * lit, k * .85 * smoothstep(.015, .16, v.y)); }
    c += vec3(1.,.86,.62) * (pow(glow, 12.) * .10 + pow(glow, 260.) * mix(.9, 5., calm));
    c = mix(c, mix(vec3(.72,.78,.80), land, calm), smoothstep(.01, -.05, v.y));
    gl_FragColor = vec4(c, 1.0);
    gl_FragColor.rgb *= tint;
}`;

export class HouseView {
  readonly renderer: THREE.WebGLRenderer;
  readonly camera = new THREE.PerspectiveCamera(36, 1, 0.3, 900);
  readonly controls: OrbitControls;
  private scene = new THREE.Scene(); private composer: EffectComposer; private ao: GTAOPass;
  private house = new THREE.Group(); private picks: THREE.Mesh[] = []; private mats = new Map<string, THREE.MeshStandardMaterial>();
  private sun = new THREE.DirectionalLight('#ffe7c6', 3.25); private dome!: THREE.Mesh; private room = new THREE.PointLight('#ffe9c8', 0, 26, 1.4); private fill = new THREE.HemisphereLight('#eef2f4', '#a59a80', OUT.fill);
  private clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e4); private clipIn = this.clip.clone(); private site: THREE.Object3D[] = []; 
  private spec!: HouseSpec; private built!: HouseBuild; private insets = { top: 0, right: 0, bottom: 0, left: 0 };
  private dirty = true; private last = 0; private slow = 0; private fast = true; private moved = 0;
  private fly: { t: number; for: number; p0: THREE.Vector3; p1: THREE.Vector3; q0: THREE.Vector3; q1: THREE.Vector3 } | null = null;
  private keys = new Set<string>(); private yaw = 0; private pitch = 0; private film: { start: number } | null = null;
  private tour: { start: number; stops: TourStop[]; at: number; yaw: number } | null = null; private person: THREE.Group | null = null;
  time: Time = 'day'; scale = false;
  mode: Mode = 'house'; selected: string | null = null; walking = false; quality: 'high' | 'low';
  /** The page listens here. */
  onPick: (room: string | null) => void = () => {}; onFrame: () => void = () => {}; onFilm: (t: number, done: boolean) => void = () => {}; onMode: () => void = () => {};

  constructor(private canvas: HTMLCanvasElement, opts: { quality?: 'high' | 'low'; still?: boolean } = {}) {
    const nav = navigator as Navigator & { deviceMemory?: number };
    this.quality = opts.quality ?? ((nav.deviceMemory ?? 8) <= 3 || (nav.hardwareConcurrency ?? 8) <= 2 ? 'low' : 'high');
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = OUT.exposure; r.localClippingEnabled = true;
    this.scene.fog = new THREE.Fog('#b9c6c6', 150, 470);
    this.controls = new OrbitControls(this.camera, canvas); Object.assign(this.controls, { enableDamping: true, dampingFactor: 0.08, maxPolarAngle: 1.53, zoomToCursor: true }); this.controls.addEventListener('change', () => this.touch());
    this.scene.add(this.house, this.sun, this.sun.target, this.room, this.fill);
    // The lamp in the room being stood in throws real shadows: under the table, behind the sofa, under the cabinets.
    if (this.quality === 'high') { this.room.castShadow = true; this.room.shadow.mapSize.set(1024, 1024); this.room.shadow.bias = -0.004; this.room.shadow.normalBias = 0.06; this.room.shadow.radius = 6; }
    const size = this.quality === 'high' ? 4096 : 2048; this.sun.castShadow = true; this.sun.shadow.mapSize.set(size, size); this.sun.shadow.bias = -0.0003; this.sun.shadow.normalBias = 0.05; this.sun.shadow.radius = 2.2;
    this.sky();
    this.composer = new EffectComposer(r, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: this.quality === 'high' ? 4 : 2 }));
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.ao = new GTAOPass(this.scene, this.camera, 2, 2);
    this.ao.updateGtaoMaterial({ radius: 1.6, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: 16 }); this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, radiusExponent: 1, rings: 2, samples: 16 });
    // Glass, grass blades and the room highlight must not darken what is behind them.
    const pass = this.ao as unknown as { _overrideVisibility: () => void; _visibilityCache: THREE.Object3D[]; normalMaterial: THREE.Material };
    const own = pass._overrideVisibility.bind(this.ao);
    pass._overrideVisibility = () => { own(); this.scene.traverse((o) => { if (o.userData.noAO && o.visible) { o.visible = false; pass._visibilityCache.push(o); } }); };
    pass.normalMaterial.side = THREE.DoubleSide; pass.normalMaterial.clippingPlanes = [this.clip];
    animate(pass.normalMaterial, false); // parts not built yet must not leave a shadow in the video
    this.composer.addPass(this.ao); this.composer.addPass(new OutputPass()); this.composer.addPass(new ShaderPass(GRADE));
    this.input(); if (!opts.still) r.setAnimationLoop((now) => this.loop(now));
  }

  /** Daylight: a sky with soft clouds lights everything, and a sun gives the shadows. */
  private sky() {
    const dir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(56), THREE.MathUtils.degToRad(-42));
    const dome = (calm: number) => new THREE.Mesh(new THREE.SphereGeometry(700, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: dir }, calm: { value: calm }, tint: { value: new THREE.Color('#ffffff') } }, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: SKY }));
    const sky = (this.dome = dome(0)); sky.userData.noAO = true; sky.frustumCulled = false; sky.renderOrder = -1; this.scene.add(sky); this.sun.userData.dir = dir;
    // The light that bounces around is the same sky with less blue in it, or white walls would turn blue.
    const lit = new THREE.Scene(); lit.add(dome(1));
    const gen = new THREE.PMREMGenerator(this.renderer); this.scene.environment = gen.fromScene(lit, 0.02, 1, 1000).texture; gen.dispose(); this.scene.environmentIntensity = OUT.env;
  }

  /** Draws a house. Called again after every correction; the camera stays where it is unless the house is new. */
  load(spec: HouseSpec, keep = false) {
    this.spec = spec; this.built = buildHouse(spec);
    this.house.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose(); }); this.house.clear(); this.picks = [];
    const aniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    for (const p of this.built.parts) {
      // Walls and what is fixed in them are cut open in a level view; furniture and the yard stay whole.
      const kind = p.layer === 'site' ? '@site' : /^(in|high):/.test(p.layer) ? '@in' : ''; const key = p.mat + kind;
      let m = this.mats.get(key); if (!m) { m = material(p.mat, spec.finishes, aniso); this.mats.set(key, m); if (kind !== '@site') { m.clippingPlanes = [kind ? this.clipIn : this.clip]; m.clipShadows = true; } }
      const onSite = p.layer === 'site';
      const mesh = new THREE.Mesh(p.geo, m); mesh.castShadow = p.mat !== 'glass' && !(onSite && p.mat === 'dirt'); mesh.receiveShadow = p.mat !== 'glass'; mesh.frustumCulled = false;
      if (mesh.castShadow) { mesh.customDepthMaterial = this.depth(); }
      mesh.userData = { layer: p.layer, mat: p.mat, noAO: p.mat === 'glass' }; if (p.mat === 'glass') mesh.renderOrder = 2;
      this.house.add(mesh);
    }
    this.finishes(spec.finishes); this.ground();
    const [cx, cy] = this.built.center;
    for (const r of spec.rooms) {
      const shape = new THREE.Shape(r.poly.map((p) => new THREE.Vector2(p[0] - cx, p[1] - cy))); const l = levelOf(spec, r.level);
      const tall = new THREE.ExtrudeGeometry(shape, { depth: l.height, bevelEnabled: false }); tall.rotateX(-Math.PI / 2); const flat = new THREE.ShapeGeometry(shape); flat.rotateX(-Math.PI / 2);
      const body = new THREE.Mesh(tall, new THREE.MeshBasicMaterial({ visible: false })); body.position.y = l.elevation; body.userData = { room: r.id, body: true, noAO: true };
      const glow = new THREE.Mesh(flat, new THREE.MeshBasicMaterial({ color: '#f2862e', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); glow.position.y = l.elevation + 0.13; glow.renderOrder = 3; glow.userData = { room: r.id, noAO: true };
      this.house.add(body, glow); this.picks.push(body, glow);
    }
    const R = this.built.radius + 24; const cam = this.sun.shadow.camera; Object.assign(cam, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 260 }); cam.updateProjectionMatrix();
    this.light(this.inside); this.controls.minDistance = 6; this.controls.maxDistance = this.built.radius * 7;
    if (this.selected && !spec.rooms.some((r) => r.id === this.selected)) this.selected = null;
    this.show(); if (!keep) this.home(false);
  }
  private depthMat?: THREE.MeshDepthMaterial;
  private depth() { return (this.depthMat ??= animate(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }), false)); }

  private lawn?: THREE.Group;
  /** Grass out to the horizon, with real blades near the house on machines that can draw them. */
  private ground() {
    this.lawn?.removeFromParent(); const g = (this.lawn = new THREE.Group()); const [map, bump] = grassTexture(8); const R = 480;
    const geo = new THREE.CircleGeometry(R, 72); const uv = geo.attributes.uv; const pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 14, pos.getY(i) / 14);
    const mat = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.5, roughness: 1, color: '#c9cdb2' });
    // Large soft patches break up the repeat of the picture.
    mat.onBeforeCompile = (s) => {
      s.vertexShader = `varying vec2 vW;\n${s.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n vW = position.xy;');
      s.fragmentShader = `varying vec2 vW;\nfloat h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}\nfloat n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}\n${s.fragmentShader}`
        .replace('#include <map_fragment>', '#include <map_fragment>\n float w = n2(vW*.045)*.6 + n2(vW*.17)*.4; diffuseColor.rgb *= mix(vec3(.74,.8,.66), vec3(1.16,1.12,1.0), w);');
    };
    const lawn = new THREE.Mesh(geo, mat); lawn.rotation.x = -Math.PI / 2; lawn.position.y = GROUND; lawn.receiveShadow = true; g.add(lawn);
    if (this.quality === 'high') {
      reseed(41); const blade = new THREE.BufferGeometry(); const v: number[] = []; const n: number[] = [];
      for (let k = 0; k < 5; k++) { const a = k * 1.26; const x = Math.cos(a) * 0.14; const z = Math.sin(a) * 0.14; const lean = 0.12; v.push(x - 0.022, 0, z, x + 0.022, 0, z, x + Math.cos(a) * lean, 0.3 + (k % 3) * 0.08, z + Math.sin(a) * lean); n.push(0, 1, 0, 0, 1, 0, 0, 1, 0); }
      blade.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); blade.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
      const N = 14000; const inst = new THREE.InstancedMesh(blade, new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 1 }), N); const M = new THREE.Matrix4(); const [cx, cy] = this.built.center; let i = 0; const c = new THREE.Color();
      const paved = this.built.parts.filter((p) => ['drive', 'concrete', 'dirt', 'oak'].includes(p.mat) && (p.layer === 'site' || p.layer === 'base')).flatMap((p) => boxesOf(p.geo));
      for (let tries = 0; i < N && tries < N * 4; tries++) { const a = rnd() * 7; const d = Math.sqrt(rnd()) * (this.built.radius + 34); const x = Math.cos(a) * d; const z = Math.sin(a) * d; if (paved.some((b) => x > b[0] - 0.2 && x < b[2] + 0.2 && z > b[1] - 0.2 && z < b[3] + 0.2) || this.spec.rooms.some((r) => inPoly([x + cx, cy - z], r.poly))) continue; const k = 0.7 + rnd() * 0.9; M.makeRotationY(rnd() * 6).scale(new THREE.Vector3(k, k, k)).setPosition(x, GROUND, z); inst.setMatrixAt(i, M); inst.setColorAt(i, c.setHSL(0.21 + rnd() * 0.05, 0.34 + rnd() * 0.12, 0.17 + rnd() * 0.12)); i++; }
      inst.count = i; inst.receiveShadow = true; inst.userData.noAO = true; g.add(inst);
    }
    this.scene.add(g);
  }

  /** New colors or styles, straight onto the model. */
  finishes(f: Finishes) {
    this.spec = { ...this.spec, finishes: f }; const aniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    for (const k of TINTED) for (const m of [this.mats.get(k), this.mats.get(`${k}@in`)]) if (m) dress(m, k, f, aniso);
    this.touch();
  }
  get current() { return this.spec; }
  get levels() { return this.spec.levels; }
  get filming() { return !!this.film; }

  // ---- What is showing ----
  private show(film = false) {
    const lvl = this.mode.startsWith('level:') ? Number(this.mode.slice(6)) : null; const all = film || this.walking || !!this.tour; const mode = all ? 'house' : this.mode;
    for (const o of this.house.children) {
      const layer = o.userData.layer as string | undefined; if (!layer) continue;
      const [kind, n] = layer.split(':'); const i = kind.startsWith('L') ? Number(kind.slice(1)) : Number(n);
      let on = kind !== 'frame';
      if (mode === 'frame') on = kind === 'frame' || kind === 'site' || (kind === 'base' && o.userData.mat === 'concrete');
      else if (mode === 'noroof') on = kind !== 'frame' && kind !== 'roof' && kind !== 'ceil';
      else if (lvl !== null && !all) on = kind === 'site' || kind === 'base' || (kind.startsWith('L') && i <= lvl) || (kind === 'in' && i <= lvl) || (kind === 'high' && i < lvl) || (kind === 'roof' && i < lvl) || (kind === 'ceil' && i < lvl) || (kind === 'post' && lvl > 0);
      if (film) on = true;
      o.visible = on;
    }
    const l = lvl !== null ? this.spec.levels[lvl] : null;
    if (l && !all) { this.clip.normal.set(0, -1, 0); this.clip.constant = l.elevation + Math.min(5.2, l.height - 1); }
    else if (mode === 'cut') { this.clip.normal.set(0, 0, -1); this.clip.constant = this.built.center[1] - this.slice(); }
    else { this.clip.normal.set(0, -1, 0); this.clip.constant = 1e4; }
    if (mode === 'cut') this.clipIn.copy(this.clip); else this.clipIn.set(new THREE.Vector3(0, -1, 0), 1e4);
    const capped = !all && (!!l || mode === 'cut'); clock.uCap.value = capped ? 1 : 0;
    for (const [k, m] of this.mats) { const side = capped && !k.startsWith('glass') && !k.endsWith('@site') && !(l && k.endsWith('@in')) ? THREE.DoubleSide : THREE.FrontSide; if (m.side !== side) { m.side = side; m.needsUpdate = true; } }
    this.ao.enabled = this.quality === 'high' && mode !== 'cut' && (!film || !!this.fixed); // on screen the film stays fast; the saved one gets it
    const deep = !!l && l.elevation < -2 && !all; if (this.lawn) this.lawn.visible = !deep; for (const o of this.house.children) if (o.userData.layer === 'site' && deep) o.visible = false;
    for (const p of this.picks) if (!p.userData.body) (p.material as THREE.MeshBasicMaterial).opacity = p.userData.room === this.selected && !this.walking && !film ? 0.34 : 0;
    if (!film) clock.uT.value = 1e6;
    this.figure(); this.renderer.shadowMap.needsUpdate = true; this.touch(); this.onMode();
  }
  /** Where to slice the house in half: through the middle, but never along a wall. */
  private slice() {
    const [, y0, , y1] = boundsOf(this.spec.rooms.flatMap((r) => r.poly)); const mid = (y0 + y1) / 2; const lines = this.spec.walls.filter((w) => Math.abs(w.a[1] - w.b[1]) < 0.1).map((w) => w.a[1]);
    return [0, 1, -1, 2, -2, 3, -3, 4, -4].map((d) => mid + d).find((y) => lines.every((l) => Math.abs(l - y) > 0.8)) ?? mid;
  }
  set(mode: Mode) { this.stopFilm(); this.walking = false; this.room.intensity = 0; this.selected = null; this.mode = mode; this.light(false); this.show(); this.home(true); this.onPick(null); }
  /** Corrects a view being re-loaded without moving the camera. */
  select(id: string | null, move = true) {
    this.stopFilm(); const was = this.walking; this.walking = false; this.room.intensity = 0; this.light(false); this.selected = id; const r = this.spec.rooms.find((x) => x.id === id);
    if (r) this.mode = `level:${this.spec.levels.findIndex((l) => l.id === r.level)}`;
    this.show(); if (r && move) this.frameRoom(r); else if (was) this.home(true); this.onPick(id);
  }

  // ---- Camera ----
  /** Room taken by the page's own panels, so the house sits in the middle of what is left. */
  inset(i: Partial<HouseView['insets']>) { Object.assign(this.insets, i); this.resize(); }
  resize() {
    const [w, h] = this.box(); const dpr = this.fixed ? 1 : Math.min(window.devicePixelRatio || 1, this.quality === 'high' ? 2 : 1.5);
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(dpr); this.composer.setSize(w, h); this.lens(); this.touch();
  }
  private fixed: [number, number] | null = null;
  /** The size being drawn: the screen's, or a video's while one is being made. */
  private box(): [number, number] { return this.fixed ?? [this.canvas.clientWidth || 1, this.canvas.clientHeight || 1]; }
  /** Stops the screen and draws at a video's size until endFilm. */
  beginFilm(w: number, h: number, walk = false) { this.set('house'); this.renderer.setAnimationLoop(null); this.fixed = [w, h]; this.controls.enabled = false; if (walk) { this.tour = { start: 0, stops: this.tourStops, at: -1, yaw: 0 }; this.show(); } else { this.film = { start: 0 }; this.show(true); } this.resize(); }
  endFilm() { this.fixed = null; this.stopFilm(); this.resize(); this.set('house'); this.renderer.setAnimationLoop((now) => this.loop(now)); }
  private lens() {
    const [w, h] = this.box(); const i = this.insets; this.camera.aspect = w / h;
    if (this.walking || this.film || this.tour) this.camera.clearViewOffset(); else this.camera.setViewOffset(w, h, (i.right - i.left) / 2, (i.bottom - i.top) / 2, w, h);
    this.camera.updateProjectionMatrix();
  }
  /** How far back to stand so something this wide and tall fits what the panels leave. */
  private back(wide: number, tall: number) {
    const [w, h] = this.box(); const i = this.insets; const t = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * 2;
    return Math.max(tall / (t * Math.max(0.35, (h - i.top - i.bottom) / h)), wide / (t * (w / h) * Math.max(0.35, (w - i.left - i.right) / w)));
  }
  home(move = true) {
    this.walking = false; this.controls.enabled = true; this.camera.fov = 36; this.lens(); const R = this.built.radius; const lvl = this.mode.startsWith('level:') ? this.spec.levels[Number(this.mode.slice(6))] : null;
    const [bx0, by0, bx1, by1] = boundsOf(this.spec.rooms.filter((r) => !lvl || r.level === lvl.id).flatMap((r) => r.poly)); const [cx, cy] = this.built.center;
    const look = lvl ? new THREE.Vector3((bx0 + bx1) / 2 - cx, lvl.elevation, cy - (by0 + by1) / 2) : new THREE.Vector3(0, this.built.top * 0.36, 0);
    const dir = (lvl ? new THREE.Vector3(0, 1, 0.55) : this.mode === 'cut' ? new THREE.Vector3(-0.1, 0.16, 1) : new THREE.Vector3(-0.62, this.mode === 'noroof' ? 0.8 : 0.24, 1)).normalize();
    const d = lvl ? this.back((bx1 - bx0) * 1.12, (by1 - by0) * 1.12) : this.back(R * 2, Math.max(this.built.top * 1.4, R * 1.0)) + R * (this.mode === 'noroof' ? 1.15 : 0.8); this.go(look.clone().addScaledVector(dir, d), look, move);
  }
  private frameRoom(r: HouseRoom) {
    this.camera.fov = 36; this.controls.enabled = true; this.lens(); const [a, b, c, d] = boundsOf(r.poly); const [cx, cy] = this.built.center; const look = new THREE.Vector3((a + c) / 2 - cx, levelOf(this.spec, r.level).elevation + 1, cy - (b + d) / 2);
    this.go(look.clone().addScaledVector(new THREE.Vector3(-0.3, 1, 0.75).normalize(), this.back((c - a) * 1.7 + 4, (d - b) * 1.6 + 5)), look, true);
  }
  private go(p: THREE.Vector3, q: THREE.Vector3, move: boolean) {
    if (!move || reduced()) { this.camera.position.copy(p); this.controls.target.copy(q); this.controls.update(); this.fly = null; }
    else this.fly = { t: 0, for: 0.9, p0: this.camera.position.clone(), p1: p, q0: this.controls.target.clone(), q1: q };
    this.touch();
  }
  private inside = false;
  private light(inside: boolean) {
    this.inside = inside; const l = inside ? IN : OUT; const t = TIMES[this.time];
    this.scene.environmentIntensity = l.env * t.env; this.fill.intensity = l.fill * t.fill; this.renderer.toneMappingExposure = l.exposure * t.exposure;
    this.sun.color.set(t.sun); this.sun.intensity = t.power; (this.dome.material as THREE.ShaderMaterial).uniforms.tint.value.set(t.sky); (this.scene.fog as THREE.Fog).color.set(t.fog);
    const dir = (this.sun.userData.dir as THREE.Vector3).setFromSphericalCoords(1, THREE.MathUtils.degToRad(t.polar), THREE.MathUtils.degToRad(t.turn));
    this.sun.position.copy(dir).multiplyScalar(120);
    // After dark the windows of a lived-in house glow from the street.
    for (const [k, m] of this.mats) if (k.startsWith('glass')) { m.emissive.set('#ffc979'); m.emissiveIntensity = inside ? 0 : t.glow; }
    this.renderer.shadowMap.needsUpdate = true; this.touch();
  }
  setTime(t: Time) { this.time = t; this.light(this.inside); this.onMode(); }

  /** A grown person (5 ft 9 in) standing in the chosen room, or by the front of the house, to judge sizes by. */
  setScale(on: boolean) { this.scale = on; this.figure(); this.renderer.shadowMap.needsUpdate = true; this.touch(); this.onMode(); }
  private figure() {
    if (!this.person) {
      if (!this.scale) return;
      const skin = new THREE.MeshStandardMaterial({ color: '#d98b4a', roughness: 0.75 }); const g = new THREE.Group();
      const add = (geo: THREE.BufferGeometry, x: number, y: number) => { const m = new THREE.Mesh(geo, skin); m.position.set(x, y, 0); m.castShadow = true; g.add(m); };
      add(new THREE.CapsuleGeometry(0.22, 2.3, 4, 10), -0.26, 1.37); add(new THREE.CapsuleGeometry(0.22, 2.3, 4, 10), 0.26, 1.37); add(new THREE.CapsuleGeometry(0.55, 1.35, 6, 14), 0, 3.75); add(new THREE.SphereGeometry(0.42, 18, 14), 0, 5.33);
      this.scene.add((this.person = g));
    }
    const r = this.spec.rooms.find((x) => x.id === this.selected); this.person.visible = this.scale && !this.walking && !this.tour && !this.film;
    if (r) { const [a, b, c, d] = mainRect(r.poly); this.person.position.set((a + c) / 2 - this.built.center[0], levelOf(this.spec, r.level).elevation, this.built.center[1] - (b + d) / 2); }
    else { const [x0, y0, x1] = boundsOf(this.spec.rooms.flatMap((v) => v.poly)); this.person.position.set(x0 + (x1 - x0) * 0.2 - this.built.center[0], 0, this.built.center[1] - y0 + 5); }
  }
  /** Points on the page for the two measurements of a room. */
  sizes(r: HouseRoom) {
    const [a, b, c, d] = mainRect(r.poly); const y = levelOf(this.spec, r.level).elevation + 0.3; const [cx, cy] = this.built.center;
    return [{ feet: c - a, at: this.project((a + c) / 2 - cx, y, cy - b - 0.8) }, { feet: d - b, at: this.project(a + 0.8 - cx, y, cy - (b + d) / 2) }];
  }
  private project(x: number, y: number, z: number) { const v = new THREE.Vector3(x, y, z).project(this.camera); return { x: ((v.x + 1) / 2) * this.canvas.clientWidth, y: ((1 - v.y) / 2) * this.canvas.clientHeight, on: v.z < 1 }; }

  /** The house itself, in metres, for a phone to place in the real world. `size` 1 is life size. */
  forAR(size: number): THREE.Scene {
    const out = new THREE.Scene(); const g = new THREE.Group(); g.scale.setScalar(0.3048 * size);
    this.house.updateMatrixWorld(true);
    for (const o of this.house.children) {
      const layer = (o.userData.layer as string | undefined) ?? ''; if (!layer || layer.startsWith('frame') || layer === 'site' || layer.startsWith('in')) continue; // furniture is unseen from outside and weighs most
      o.traverse((m) => { const mesh = m as THREE.Mesh; if (!mesh.isMesh || (mesh as THREE.InstancedMesh).isInstancedMesh || !(mesh.material as THREE.MeshStandardMaterial).isMeshStandardMaterial) return; const copy = new THREE.Mesh(mesh.geometry, mesh.material); copy.applyMatrix4(mesh.matrixWorld); g.add(copy); });
    }
    out.add(g); return out;
  }

  // ---- The tour ----
  get touring() { return !!this.tour; }
  get tourStops() { return tourStops(this.spec); }
  get tourSeconds() { return tourLength(this.tourStops); }
  playTour() { this.set('house'); this.tour = { start: performance.now(), stops: this.tourStops, at: -1, yaw: 0 }; this.controls.enabled = false; this.fly = null; this.show(); this.visit(0); }
  private visit(t: number) {
    const tour = this.tour!; const { stop, turn, index } = tourAt(tour.stops, t);
    if (index !== tour.at) { tour.at = index; this.selected = stop.room; const { eye, to } = standpoint(this.spec, stop.room); this.stand(eye, to); tour.yaw = this.yaw; this.onPick(stop.room); }
    this.yaw = tour.yaw + (turn - 0.5) * 1.5; this.face();
  }

  /** Stand in a room at eye height. Drag to look, arrow keys or the page's pad to walk. */
  enter(id: string) {
    const r = this.spec.rooms.find((x) => x.id === id); if (!r) return; this.stopFilm(); this.selected = id; this.walking = true; this.controls.enabled = false; this.fly = null; this.show();
    const { eye, to } = standpoint(this.spec, id); this.stand(eye, to); this.onPick(id);
  }
  private stand(eye: [number, number, number], to: [number, number, number]) {
    const [cx, cy] = this.built.center; const e = new THREE.Vector3(eye[0] - cx, eye[2], cy - eye[1]); const t = new THREE.Vector3(to[0] - cx, to[2], cy - to[1]).sub(e);
    this.camera.position.copy(e); this.yaw = Math.atan2(-t.x, -t.z); this.pitch = Math.atan2(t.y, Math.hypot(t.x, t.z)); this.camera.fov = this.camera.aspect < 1 ? 82 : 66; this.lens(); this.light(true); this.face();
  }
  private face() {
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ'); const r = this.here(); if (r) { const [a, b, c, d] = mainRect(r.poly); const l = levelOf(this.spec, r.level); const x = (a + c) / 2 - this.built.center[0]; const y = l.elevation + l.height * 0.8; const z = this.built.center[1] - (b + d) / 2; if (this.room.position.x !== x || this.room.position.y !== y || this.room.position.z !== z || !this.room.intensity) { this.room.position.set(x, y, z); this.renderer.shadowMap.needsUpdate = true; } this.room.intensity = 17; }
    this.touch();
  }
  /** The room the walker is in. */
  here(): HouseRoom | undefined { const p = this.plan(); const z = this.camera.position.y; return this.spec.rooms.find((r) => { const l = levelOf(this.spec, r.level); return z > l.elevation && z < l.elevation + l.height + 1 && inPoly(p, r.poly); }); }
  private plan(): Pt { return [this.camera.position.x + this.built.center[0], this.built.center[1] - this.camera.position.z]; }
  press(key: 'up' | 'down' | 'left' | 'right', down: boolean) { if (down) this.keys.add(key); else this.keys.delete(key); this.touch(); }
  private step(dt: number) {
    if (!this.keys.size) return; const turn = (this.keys.has('left') ? 1 : 0) - (this.keys.has('right') ? 1 : 0); const ahead = (this.keys.has('up') ? 1 : 0) - (this.keys.has('down') ? 1 : 0); this.yaw += turn * dt * 1.7;
    if (ahead) { const p = this.plan(); const level = this.here()?.level ?? this.spec.levels[0].id; const d = ahead * dt * 6; const q = walkTo(this.spec, level, p, [p[0] - Math.sin(this.yaw) * d, p[1] + Math.cos(this.yaw) * d]); this.camera.position.x = q[0] - this.built.center[0]; this.camera.position.z = this.built.center[1] - q[1]; const r = this.here(); if (r && r.id !== this.selected) { this.selected = r.id; this.onPick(r.id); } }
    this.face();
  }

  // ---- Pointer and keys ----
  private input() {
    const el = this.canvas; let from: { x: number; y: number; lx: number; ly: number } | null = null; const ray = new THREE.Raycaster();
    el.addEventListener('pointerdown', (e) => { from = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY }; this.fly = null; if (this.walking) el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => { if (!from || !this.walking) return; this.yaw += (e.clientX - from.lx) * 0.0045; this.pitch = Math.max(-1.1, Math.min(1.1, this.pitch + (e.clientY - from.ly) * 0.0045)); from.lx = e.clientX; from.ly = e.clientY; this.face(); });
    el.addEventListener('pointerup', (e) => {
      const f = from; from = null; if (!f || Math.hypot(e.clientX - f.x, e.clientY - f.y) > 7 || this.walking) return; if (this.film || this.tour) { this.set('house'); return; }
      const b = el.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1), this.camera);
      const lvl = this.mode.startsWith('level:') ? this.spec.levels[Number(this.mode.slice(6))].id : null; const mine = (o: THREE.Object3D) => !lvl || this.spec.rooms.find((r) => r.id === o.userData.room)?.level === lvl;
      const hit = ray.intersectObjects(this.picks.filter((o) => !!o.userData.body === !lvl && mine(o)))[0]; if (hit) this.select(hit.object.userData.room); else if (this.selected) this.select(null, false);
    });
    const map: Record<string, 'up' | 'down' | 'left' | 'right'> = { ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down', ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right' };
    addEventListener('keydown', (e) => { const k = map[e.key]; if (k && this.walking && !(e.target as HTMLElement)?.closest?.('input,textarea')) { this.press(k, true); e.preventDefault(); } }); addEventListener('keyup', (e) => { const k = map[e.key]; if (k) this.press(k, false); }); addEventListener('blur', () => this.keys.clear());
  }

  // ---- Watch it built ----
  /** Seconds the film runs: the build, then a turn around the finished house. */
  get length() { return this.built.total + 6; }
  get steps() { return this.built.steps; }
  play() { this.selected = null; this.walking = false; this.room.intensity = 0; this.light(false); this.mode = 'house'; this.film = { start: performance.now() }; this.controls.enabled = false; this.show(true); this.lens(); this.onPick(null); }
  stopFilm() { if (this.tour) { this.tour = null; this.room.intensity = 0; this.selected = null; this.controls.enabled = true; this.light(false); this.lens(); this.onFilm(0, true); } if (!this.film) return; this.film = null; clock.uT.value = 1e6; this.controls.enabled = true; this.lens(); this.onFilm(0, true); }
  /** Draws the film at one moment. The same moment always gives the same picture, so a film can be exported frame by frame. */
  renderAt(t: number) {
    if (this.tour) { this.visit(t); this.render(); return; }
    if (!this.film) { this.film = { start: 0 }; this.show(true); }
    this.pose(t); this.renderer.shadowMap.needsUpdate = true; this.render();
  }
  private pose(t: number) {
    clock.uT.value = t; const b = this.built; const u = Math.min(1, t / b.total); const end = ease((t - b.total) / 5); this.camera.fov = 36; this.lens(); const dist = this.back(b.radius * 2.05, Math.max(b.top * 1.4, b.radius * 1.1)) * (1.1 - 0.1 * ease(u)) + b.radius * 0.6; const a = -0.95 + ease(u) * 0.75 + end * 1.0; const h = 0.62 - 0.28 * ease(u);
    const look = new THREE.Vector3(0, b.top * (0.2 + 0.16 * ease(u)), 0); this.camera.position.set(Math.sin(a) * dist * Math.cos(h), look.y + Math.sin(h) * dist, Math.cos(a) * dist * Math.cos(h)); this.camera.lookAt(look);
  }

  // ---- Drawing ----
  touch() { this.dirty = true; this.moved = performance.now(); }
  private loop(now: number) {
    const dt = Math.min(0.1, (now - this.last) / 1000); this.last = now;
    if (this.film) { const t = (now - this.film.start) / 1000; if (t >= this.length) { this.set('house'); return; } this.pose(t); this.renderer.shadowMap.needsUpdate = true; this.onFilm(t, false); this.draw(dt); return; }
    if (this.tour) { const t = (now - this.tour.start) / 1000; if (t >= tourLength(this.tour.stops)) { this.set('house'); return; } this.visit(t); this.onFilm(t, false); this.draw(dt); return; }
    if (this.fly) { const f = this.fly; f.t = Math.min(1, f.t + dt / f.for); const k = 1 - (1 - f.t) ** 3; this.camera.position.lerpVectors(f.p0, f.p1, k); this.controls.target.lerpVectors(f.q0, f.q1, k); if (f.t >= 1) this.fly = null; this.touch(); }
    if (this.walking) this.step(dt); else if (this.controls.enabled) this.controls.update();
    // Slow machines drop the soft shading while things move and bring it back when they stop.
    const still = now - this.moved > 180; if (!this.dirty && !(still && !this.fast)) return; this.draw(dt, still);
  }
  private draw(dt: number, still = false) {
    const want = this.ao.enabled; if (this.slow > 12 && !still) { this.ao.enabled = false; this.fast = false; } else this.fast = true;
    this.dirty = false; this.render(); this.ao.enabled = want; if (dt > 0) this.slow = Math.max(0, Math.min(40, this.slow + (dt > 0.042 ? 1 : -0.5))); this.onFrame();
  }
  /** The sky and the haze keep their distance however far back the camera stands. */
  private render() {
    const d = this.camera.position.length(); this.dome.position.copy(this.camera.position); const fog = this.scene.fog as THREE.Fog; fog.near = d + 90; fog.far = d + 400; this.composer.render();
  }
  /** Draws now, whatever the clock says (pictures, tests). */
  now() { this.renderer.shadowMap.needsUpdate = true; this.render(); this.onFrame(); }
  /** What is on screen as a picture. */
  picture(type = 'image/jpeg', q = 0.9) { this.now(); return this.canvas.toDataURL(type, q); }
  /** Where a room's middle is on the page, for its label. */
  screen(r: HouseRoom): { x: number; y: number; on: boolean } {
    const [a, b, c, d] = mainRect(r.poly); const v = new THREE.Vector3((a + c) / 2 - this.built.center[0], levelOf(this.spec, r.level).elevation + 1.2, this.built.center[1] - (b + d) / 2).project(this.camera);
    return { x: ((v.x + 1) / 2) * this.canvas.clientWidth, y: ((1 - v.y) / 2) * this.canvas.clientHeight, on: v.z < 1 };
  }
}
/** The paved patches of the yard, so no grass grows through them. */
function boxesOf(g: THREE.BufferGeometry): [number, number, number, number][] {
  const p = g.attributes.position; const out: [number, number, number, number][] = [];
  for (let i = 0; i + 35 < p.count; i += 36) { const b: [number, number, number, number] = [1e9, 1e9, -1e9, -1e9]; for (let k = 0; k < 36; k++) { b[0] = Math.min(b[0], p.getX(i + k)); b[1] = Math.min(b[1], p.getZ(i + k)); b[2] = Math.max(b[2], p.getX(i + k)); b[3] = Math.max(b[3], p.getZ(i + k)); } out.push(b); }
  return out;
}
