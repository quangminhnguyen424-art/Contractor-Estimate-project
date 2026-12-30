// The model page: the client's link (?t=…), the sample (?sample) and the frame inside the contractor's screen (?embed).
import { colorOf, PALETTE, PARTS, setColor, setStyle, STYLES, type Part } from '../src/engine/house/colors';
import { ftDash } from '../src/engine/house/check';
import { SAMPLE_HOUSE } from '../src/engine/house/sample';
import { cleanFinishes, cleanHouse, type Finishes, type HouseSpec } from '../src/engine/house/spec';
import { roomTakeoff } from '../src/engine/house/takeoff';
import { tourAt } from '../src/engine/house/tour';
import { captionAt, fileName } from './film';
import { HouseView, type Mode } from './view';
import { LANGS, nameIn, placeIn, WORDS, type LangCode, type Words } from './words';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const q = new URLSearchParams(location.search); const token = q.get('t') ?? ''; const embed = q.has('embed');
const cfg = (window as unknown as { BIDWELL_CLOUD?: { url: string; anonKey: string } }).BIDWELL_CLOUD;
let lang: LangCode = pickLang(); let w: Words = WORDS[lang];
let view: HouseView | null = null; let spec: HouseSpec | null = null; let first: Finishes; let tab: 'rooms' | 'colors' = 'rooms';
let share: { title: string; company: string; phone: string; status: string; approval: { name?: string; finishes?: unknown } | null } | null = null;
let locked = false; // an approved design stays as it was approved
let after: HouseSpec | null = null; // set while the house as it is today is showing

function pickLang(): LangCode {
  const want = [q.get('lang'), ...navigator.languages].map((l) => (l ?? '').slice(0, 2).toLowerCase());
  return (want.find((l) => l in WORDS) as LangCode) ?? 'en';
}
function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: (Node | string)[]) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (k.startsWith('aria') || k === 'role') n.setAttribute(k.replace(/^aria(?=[A-Z])/, 'aria-').toLowerCase(), String(v)); else (n as unknown as Record<string, unknown>)[k] = v; }
  n.append(...kids); return n;
}
const say = (title: string, text = '', retry = false) => { $('msg').hidden = false; $('msgTitle').textContent = title; $('msgText').textContent = text; $('retry').hidden = !retry; $('retry').textContent = w.retry; };
const tell = (m: object) => { if (embed && parent !== window) parent.postMessage({ from: 'studwise-model', ...m }, location.origin); };

async function rpc<T>(name: string, args: object): Promise<T> {
  const r = await fetch(`${cfg!.url}/rest/v1/rpc/${name}`, { method: 'POST', headers: { 'content-type': 'application/json', apikey: cfg!.anonKey, Authorization: `Bearer ${cfg!.anonKey}` }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error(String(r.status));
  return r.json() as Promise<T>;
}

// ---- Start ----
async function start() {
  say(w.loading);
  if (q.has('sample')) return show(SAMPLE_HOUSE);
  if (embed) { addEventListener('message', heard); tell({ type: 'ready' }); return; }
  // Another site must not put a client's link in a frame and trick them into approving.
  if (!token || !cfg?.url || window.top !== window.self) return say(w.gone, w.goneText);
  let rows: { title: string; company: string; company_phone: string | null; spec: unknown; status: string; approval: { name?: string; finishes?: unknown } | null; expired: boolean }[];
  try { rows = await rpc('get_house_share', { p_token: token }); } catch { return say(w.offline, w.offlineText, true); }
  const r = rows[0]; const clean = r && cleanHouse(r.spec);
  if (!r || !clean) return say(w.gone, w.goneText);
  if (r.expired && r.status !== 'approved') return say(w.expired, w.goneText);
  share = { title: r.title, company: r.company, phone: r.company_phone ?? '', status: r.status, approval: r.approval }; locked = r.status === 'approved';
  show(locked && r.approval?.finishes ? { ...clean, finishes: cleanFinishes(r.approval.finishes, clean.finishes) } : clean);
}
function heard(e: MessageEvent) {
  if (e.origin !== location.origin || e.source !== parent || e.data?.to !== 'studwise-model') return;
  const m = e.data as { type: string; spec?: unknown; room?: string; finishes?: unknown; lang?: string; id?: number };
  if (m.lang && m.lang in WORDS) { lang = m.lang as LangCode; w = WORDS[lang]; }
  if (m.type === 'house') { const s = cleanHouse(m.spec); if (s) show(s, !!spec); }
  if (m.type === 'room' && view) view.select(m.room ?? null);
  if (m.type === 'picture' && view) tell({ type: 'picture', id: m.id, data: view.picture() });
}

function show(s: HouseSpec, again = false) {
  spec = s; after = null; labelsFor = ''; if (!again) first = s.finishes;
  if (!view) {
    try { view = new HouseView($<HTMLCanvasElement>('gl')); } catch { return noGl(); }
    view.onPick = (id) => { if (id) tab = 'rooms'; paint(); tell({ type: 'room', room: id }); if (id) $('panel').classList.remove('shut'); };
    view.onFrame = labels; view.onMode = paint;
    view.onFilm = (t, done) => { document.body.classList.toggle('film', !done); $('cap').hidden = done; if (embed) $('tools').hidden = !done; if (!done) caption(t); if (done !== wasDone) { wasDone = done; paintBar(); } };
    addEventListener('resize', fit); $('gl').addEventListener('webglcontextlost', (e) => { e.preventDefault(); say(w.offline, '', true); });
  }
  view.load(s, again); fit(); if (!again) view.home(false); $('msg').hidden = true; paint(); (window as unknown as { studwise: unknown }).studwise = { view, ready: true };
}
/** Leaves room for the panel, so the house is centered in what is left to see. */
function fit() { const phone = innerWidth <= 760; if (embed) { view?.inset({ right: 0, top: 60, bottom: 60 }); return; } view?.inset(phone ? { right: 0, top: 120, bottom: $('panel').classList.contains('shut') ? 60 : Math.min(innerHeight * 0.4, 330) } : { right: 326, top: 40, bottom: 80 }); }
function noGl() {
  say(w.noGl, w.noGlText); const list = $('msgList'); list.hidden = false;
  list.replaceChildren(...spec!.rooms.map((r) => { const t = roomTakeoff(spec!, r.id)!; return el('li', {}, `${placeIn(lang, r.name)}: ${ftDash(t.width)} × ${ftDash(t.depth)}, ${t.floorSf} ${w.sf}`); }));
}

// ---- Panel ----
function paint() {
  if (!view || !spec) return;
  document.documentElement.lang = lang; document.body.classList.toggle('walk', view.walking); document.body.classList.toggle('embed', embed);
  $('title').textContent = share?.title || spec.name; $('by').textContent = share?.company ? `${w.by} ${share.company}` : ''; $('note').textContent = w.note;
  $('gl').setAttribute('aria-label', share?.title || spec.name);
  const lab = $('lang') as HTMLSelectElement; if (!lab.options.length) { lab.append(...LANGS.map(([v, t]) => el('option', { value: v, textContent: innerWidth <= 760 ? v.toUpperCase() : t }))); lab.onchange = () => { lang = lab.value as LangCode; w = WORDS[lang]; labelsFor = ''; paint(); }; } lab.value = lang;
  const ap = $('approve'); ap.hidden = !share; ap.textContent = locked ? `✓ ${w.approvedBy} ${share?.approval?.name ?? ''}` : w.approve; (ap as HTMLButtonElement).disabled = locked; ap.onclick = ask;
  $('tabs').replaceChildren(...(['rooms', 'colors'] as const).map((k) => el('button', { type: 'button', role: 'tab', ariaSelected: tab === k, textContent: w[k], onclick: () => { const p = $('panel'); if (tab === k && innerWidth <= 760) p.classList.toggle('shut'); else p.classList.remove('shut'); tab = k; paint(); fit(); } })));
  $('body').replaceChildren(...(tab === 'colors' ? colors() : view.selected ? room(view.selected) : rooms()));
  // Inside the contractor's screen the rooms are edited beside the frame: here only the colors open, over the model.
  $('panel').hidden = embed && (tab !== 'colors' || view.walking);
  $('tools').hidden = !embed || view.walking || view.filming;
  if (embed) $('tools').replaceChildren(...(view.selected ? [el('button', { type: 'button', className: 'go', textContent: w.inside, onclick: () => view!.enter(view!.selected!) })] : []), el('button', { type: 'button', className: 'pill', ariaPressed: tab === 'colors', textContent: tab === 'colors' ? w.close : w.colors, onclick: () => { tab = tab === 'colors' ? 'rooms' : 'colors'; paint(); } }));
  const walking = view.walking && !view.touring; $('pad').hidden = $('hint').hidden = $('leave').hidden = !walking; $('hint').textContent = w.walkHelp; $('leave').textContent = w.outside; $('leave').onclick = () => view!.set('house'); if (walking) pad(); else { hinted = 0; }
  paintBar(); labels();
}
function rooms(): Node[] {
  return spec!.levels.flatMap((l) => [el('h3', { textContent: placeIn(lang, l.name) }), ...spec!.rooms.filter((r) => r.level === l.id).map((r) => { const t = roomTakeoff(spec!, r.id)!; return el('button', { type: 'button', className: 'room', onclick: () => view!.select(r.id) }, el('span', { textContent: placeIn(lang, r.name) }), el('span', { textContent: t.floorSf ? `${t.floorSf} ${w.sf}` : '' })); })]);
}
function room(id: string): Node[] {
  const t = roomTakeoff(spec!, id); if (!t) return rooms();
  const rows: [string, string][] = [[w.size, `${ftDash(t.width)} × ${ftDash(t.depth)}`], ...(t.floorSf ? [[w.floor, `${t.floorSf} ${w.sf}`] as [string, string]] : []), [w.walls, `${t.wallSf} ${w.sf}`], [w.ceiling, `${t.ceilingSf} ${w.sf}`], [w.height, ftDash(t.ceiling)], [`${w.doors} / ${w.windows}`, `${t.doors} / ${t.windows}`]];
  return [el('h2', { className: 'serif', textContent: placeIn(lang, t.name) }), el('dl', { className: 'facts' }, ...rows.flatMap(([a, b]) => [el('dt', { textContent: a }), el('dd', { textContent: b })])),
    el('p', { className: 'small', textContent: w.approx }), el('div', { style: 'display:flex;gap:8px;margin-top:12px' }, ...(view!.walking ? [] : [el('button', { type: 'button', className: 'go', textContent: w.inside, onclick: () => view!.enter(id) })]), el('button', { type: 'button', className: 'pill', textContent: w.close, onclick: () => view!.set('house') }))];
}
const TITLES: Record<Part, 'siding' | 'roof' | 'floorPart' | 'cabinet' | 'wallPaint' | 'counter' | 'tile'> = { siding: 'siding', roof: 'roof', floor: 'floorPart', cabinet: 'cabinet', wall: 'wallPaint', counter: 'counter', tile: 'tile' };
function colors(): Node[] {
  if (after) return [el('p', { className: 'small', textContent: w.beforeNote })];
  const f = spec!.finishes; const set = (n: Finishes, p: Part, key: string) => { if (locked) return; spec = { ...spec!, finishes: n }; view!.finishes(n); reveal(p); tell({ type: 'finishes', finishes: n }); paint(); (document.querySelector(`[data-k="${key}"]`) as HTMLElement | null)?.focus(); };
  return [...PARTS.flatMap((p) => [
    el('h3', { textContent: `${w[TITLES[p]]}: ${nameIn(lang, PALETTE[p].find((s) => s.hex === colorOf(f, p))?.name ?? '')}`.replace(/: $/, '') }),
    ...(STYLES[p] ? [el('div', { className: 'chips' }, ...STYLES[p]!.map((s) => { const b = el('button', { type: 'button', className: 'chip', ariaPressed: (f as unknown as Record<string, { style: string }>)[p].style === s, disabled: locked, textContent: nameIn(lang, s), onclick: () => set(setStyle(f, p, s), p, `${p}-${s}`) }); b.dataset.k = `${p}-${s}`; return b; }))] : []),
    el('div', { className: 'sw' }, ...PALETTE[p].map((s) => { const i = el('i'); i.style.background = s.hex; const b = el('button', { type: 'button', title: nameIn(lang, s.name), ariaLabel: `${w[TITLES[p]]}: ${nameIn(lang, s.name)}`, ariaPressed: colorOf(f, p) === s.hex, disabled: locked, onclick: () => set(setColor(f, p, s.hex), p, `${p}-${s.hex}`) }, i); b.dataset.k = `${p}-${s.hex}`; return b; })),
  ]), ...(locked ? [] : [el('button', { type: 'button', className: 'pill', style: 'margin-top:16px;width:100%;background:var(--paper);box-shadow:none', textContent: w.reset, onclick: () => set(first, 'siding', 'reset') })])];
}
/** Turns to a view where the change can be seen: a cabinet color means nothing from the street. */
function reveal(p: Part) {
  if (view!.walking) return; const out = view!.mode === 'house' || view!.mode === 'cut';
  if ((p === 'siding' || p === 'roof') && !(view!.mode === 'house')) view!.set('house');
  if (p !== 'siding' && p !== 'roof' && (out || view!.mode === 'frame')) { const where = p === 'cabinet' || p === 'counter' ? 'kitchen' : p === 'tile' ? 'bath' : 'living'; const k = spec!.rooms.find((r) => r.type === where) ?? spec!.rooms[0]; view!.set(`level:${spec!.levels.findIndex((l) => l.id === k.level)}`); }
}

// ---- Views ----
function paintBar() {
  const modes: [Mode, string][] = [['house', w.house], ['noroof', w.noroof], ...spec!.levels.map((_l, i): [Mode, string] => [`level:${i}`, placeIn(lang, spec!.levels[i].name)]), ['cut', w.cut], ['frame', w.frame]];
  const play = el('button', { type: 'button', className: 'view', onclick: () => (view!.filming ? view!.set('house') : view!.play()) }); play.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>'; play.append(view!.filming ? w.stop : w.film);
  $('bar').setAttribute('aria-label', w.views);
  const button = (textContent: string, onclick: () => void, on?: boolean) => el('button', { type: 'button', className: 'view', textContent, onclick, ...(on === undefined ? {} : { ariaPressed: on }) });
  const next = { day: 'evening', evening: 'night', night: 'day' } as const;
  const extra = [
    button(view!.touring ? w.stop : w.tour, () => (view!.touring ? view!.set('house') : view!.playTour())),
    button(w[view!.time], () => { view!.setTime(next[view!.time]); paintBar(); }),
    button(w.person, () => { view!.setScale(!view!.scale); labelsFor = ''; labels(); paintBar(); }, view!.scale),
    ...(spec!.before || after ? [button(after ? w.showAfter : w.showBefore, swap, !!after)] : []),
    ...(document.createElement('a').relList.supports('ar') ? [button(w.ar, () => void openAR())] : []),
    ...(typeof VideoEncoder === 'undefined' ? [] : [button(w.save, chooseVideo)]),
  ];
  $('bar').replaceChildren(...modes.map(([m, t]) => el('button', { type: 'button', className: 'view', ariaPressed: !view!.filming && !view!.touring && view!.mode === m, textContent: t, onclick: () => view!.set(m) })), play, ...extra);
  // The note sits above the buttons, however many rows they take.
  $('note').style.bottom = innerWidth > 760 && !embed ? `${$('bar').offsetHeight + 30}px` : '';
}
/** Flips between the house as it is today and as it will be, from the same spot. */
function swap() {
  if (!view || !spec) return;
  if (after) { spec = after; after = null; } else if (spec.before) { after = spec; spec = spec.before; } else return;
  view.set('house'); view.load(spec, true); labelsFor = ''; paint();
}
// ---- AR ----
function script(src: string) { return new Promise<void>((done, fail) => { const s = el('script', { src }); s.onload = () => done(); s.onerror = () => { s.remove(); fail(new Error(src)); }; document.body.append(s); }); }
async function openAR() {
  const d = $<HTMLDialogElement>('arAsk'); $('arTitle').textContent = w.ar; $('arHelp').textContent = w.arHelp; $('arClose').textContent = w.close; $('arClose').onclick = () => d.close();
  const links = $('arLinks'); links.replaceChildren(el('p', { textContent: w.arMaking })); d.showModal();
  try {
    const win = window as unknown as { studwiseAR?: (s: unknown) => Promise<Blob> }; if (!win.studwiseAR) await script('/ar.js');
    // Two ready links: iPhone only opens AR from a real tap on one.
    const made = await Promise.all([[w.arTable, 1 / 48], [w.arReal, 1]].map(async ([label, size]) => { const a = el('a', { rel: 'ar', className: 'go', href: URL.createObjectURL(await win.studwiseAR!(view!.forAR(size as number))) }); const img = el('img', { alt: '', width: 1, height: 1 }); a.append(img, label as string); return a; }));
    links.replaceChildren(...made);
  } catch (e) { console.error(e); links.replaceChildren(el('p', { textContent: w.saveFailed })); }
}
function chooseVideo() {
  const d = $<HTMLDialogElement>('which'); $('whichTitle').textContent = w.save; $('whichBuild').textContent = w.film; $('whichTour').textContent = w.tour; $('whichNo').textContent = w.cancel;
  $('whichBuild').onclick = () => { d.close(); void saveFilm(false); }; $('whichTour').onclick = () => { d.close(); void saveFilm(true); }; $('whichNo').onclick = () => d.close(); d.showModal();
}
// ---- Video ----
type Maker = typeof import('./filmMake');
function maker(): Promise<Pick<Maker, 'filmSize' | 'makeFilm'>> {
  const win = window as unknown as { studwiseFilm?: Pick<Maker, 'filmSize' | 'makeFilm'> };
  if (win.studwiseFilm) return Promise.resolve(win.studwiseFilm);
  return new Promise((done, fail) => { const s = el('script', { src: '/film.js' }); s.onload = () => done(win.studwiseFilm!); s.onerror = () => { s.remove(); fail(new Error('film.js')); }; document.body.append(s); });
}
async function saveFilm(walk: boolean) {
  if (!view || !spec) return; const d = $<HTMLDialogElement>('making'); const stop = new AbortController(); const bar = $<HTMLProgressElement>('madeSoFar');
  $('makingTitle').textContent = w.saving; $('makingStop').textContent = w.cancel; $('makingStop').onclick = () => stop.abort(); d.oncancel = () => stop.abort(); bar.value = 0; d.showModal();
  const steps = view.steps; const levels = spec.levels;
  const stops = view.tourStops; const rooms = spec.rooms; const seconds = view.tourSeconds;
  const caption = (t: number) => { if (walk) return placeIn(lang, rooms.find((r) => r.id === tourAt(stops, t).stop.room)!.name); const c = captionAt(steps, t); const name = w[`f_${c.id}` as keyof Words]; return c.done ? w.f_done : c.many && c.level !== undefined ? `${name}: ${placeIn(lang, levels[c.level].name)}` : name; };
  const title = share?.title || spec.name; let said = '';
  try {
    const { filmSize, makeFilm } = await maker(); const size = await filmSize(); if (!size) throw new Error('This browser cannot write H.264.');
    const film = await makeFilm(view, $<HTMLCanvasElement>('gl'), size, { walk: walk ? seconds : 0, title, by: share?.company ? `${w.by} ${share.company}` : '', note: w.note, caption }, (k) => { bar.value = k; }, stop.signal);
    if (film) { const url = URL.createObjectURL(film); el('a', { href: url, download: fileName(walk ? `${title} tour` : title) }).click(); setTimeout(() => URL.revokeObjectURL(url), 60_000); said = w.saved; }
  } catch (e) { console.error(e); said = w.saveFailed; }
  d.close(); fit(); paint();
  if (said) { $('hint').textContent = said; $('hint').hidden = false; setTimeout(() => { if (!view!.walking) $('hint').hidden = true; }, 6000); }
}
let labelsFor = ''; let tags: { id: string; n: HTMLElement }[] = [];
/** Room names float over the rooms of a level view, and give way to each other when they would overlap. */
function labels() {
  if (!view || !spec) return; const lvl = view.mode.startsWith('level:') && !view.filming && !view.walking ? spec.levels[Number(view.mode.slice(6))]?.id : null; const key = `${lvl}|${view.selected}|${lang}|${spec.rooms.map((r) => r.id + r.name).join()}`;
  if (key !== labelsFor) { labelsFor = key; const list = lvl ? spec.rooms.filter((r) => r.level === lvl).map((r) => ({ r, t: roomTakeoff(spec!, r.id)! })).sort((a, b) => Number(b.r.id === view!.selected) - Number(a.r.id === view!.selected) || b.t.floorSf - a.t.floorSf) : []; tags = list.map(({ r, t }) => ({ id: r.id, n: el('div', { className: `tag${r.id === view!.selected ? ' on' : ''}` }, placeIn(lang, r.name), el('small', { textContent: t.floorSf ? `${ftDash(t.width)} × ${ftDash(t.depth)}` : '' })) })); $('labels').replaceChildren(...tags.map((t) => t.n)); }
  const chosen = lvl ? spec.rooms.find((r) => r.id === view!.selected && r.level === lvl) : undefined; const marks = chosen ? view.sizes(chosen) : [];
  for (let i = 0; i < 2; i++) { const id = `size${i}`; let n = document.getElementById(id); if (!n) { n = el('div', { id, className: 'size' }); $('labels').parentElement!.append(n); } const m = marks[i]; n.hidden = !m || !m.at.on; if (m) { n.textContent = ftDash(m.feet); n.style.transform = `translate(${m.at.x}px, ${m.at.y}px) translate(-50%, -50%)`; } }
  const used: [number, number, number, number][] = [];
  for (const t of tags) { const r = spec.rooms.find((x) => x.id === t.id); if (!r) continue; const p = view.screen(r); const hw = t.n.offsetWidth / 2 + 3; const hh = t.n.offsetHeight / 2 + 3; const hit = !p.on || used.some((u) => p.x - hw < u[2] && p.x + hw > u[0] && p.y - hh < u[3] && p.y + hh > u[1]); t.n.style.visibility = hit ? 'hidden' : 'visible'; t.n.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-50%)`; if (!hit) used.push([p.x - hw, p.y - hh, p.x + hw, p.y + hh]); }
}
function caption(t: number) {
  const bar = $('cap').querySelector('i') as HTMLElement;
  if (view!.touring) { const r = spec!.rooms.find((x) => x.id === view!.selected); $('cap').querySelector('b')!.textContent = r ? placeIn(lang, r.name) : ''; bar.style.setProperty('--k', String(Math.min(1, t / view!.tourSeconds))); return; }
  const s = [...view!.steps].reverse().find((x) => t >= x.at) ?? view!.steps[0]; const done = t > s.at + s.for && s === view!.steps[view!.steps.length - 1]; const name = w[`f_${s.id}` as keyof Words]; const many = view!.steps.filter((x) => x.id === s.id).length > 1;
  $('cap').querySelector('b')!.textContent = done ? w.f_done : many && s.level !== undefined ? `${name}: ${placeIn(lang, spec!.levels[s.level].name)}` : name; ($('cap').querySelector('i') as HTMLElement).style.setProperty('--k', String(Math.min(1, t / view!.length)));
}
let hinted = 0; let wasDone = true;
function pad() {
  const p = $('pad'); if (!hinted) { hinted = 1; setTimeout(() => { $('hint').hidden = true; }, 5000); } if (p.childElementCount) return;
  const key = (k: 'up' | 'down' | 'left' | 'right', d: string, label: string, col: string) => { const b = el('button', { type: 'button', ariaLabel: label }); b.style.gridArea = col; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`; b.onpointerdown = (e) => { b.setPointerCapture(e.pointerId); view!.press(k, true); }; b.onpointerup = b.onpointercancel = () => view!.press(k, false); b.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') view!.press(k, true); }; b.onkeyup = b.onblur = () => view!.press(k, false); return b; };
  p.append(key('up', 'M12 19V5M5 12l7-7 7 7', w.forward, '1/2'), key('left', 'M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3', w.left, '2/1'), key('down', 'M12 5v14M5 12l7 7 7-7', w.back, '2/2'), key('right', 'M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3', w.right, '2/3'));
}

// ---- Approve ----
function ask() {
  const d = $<HTMLDialogElement>('ask'); $('askTitle').textContent = w.approveTitle; $('askText').textContent = w.approveText; $('askName').textContent = w.name; $('askAgree').textContent = w.agree; $('no').textContent = w.cancel; $('send').textContent = w.send; $('err').textContent = ''; $('no').onclick = () => d.close();
  d.querySelector('form')!.onsubmit = async (e) => {
    e.preventDefault(); const name = $<HTMLInputElement>('who').value.trim(); if (name.length < 2) { $('err').textContent = w.needName; $('who').focus(); return; } if (!$<HTMLInputElement>('yes').checked) { $('err').textContent = w.needAgree; $('yes').focus(); return; }
    const b = $<HTMLButtonElement>('send'); b.disabled = true; b.textContent = w.sending; $('err').textContent = '';
    try { if (!(await rpc<boolean>('approve_house', { p_token: token, p_name: name, p_finishes: spec!.finishes, p_agree: true }))) throw new Error(); locked = true; share = { ...share!, status: 'approved', approval: { name } }; d.close(); paint(); $('hint').textContent = w.thanks; $('hint').hidden = false; setTimeout(() => { if (!view!.walking) $('hint').hidden = true; }, 6000); }
    catch { $('err').textContent = w.failed; } finally { b.disabled = false; b.textContent = w.send; }
  };
  d.showModal(); $('who').focus();
}
$('retry').onclick = () => { if (view) location.reload(); else void start().then(() => $('msgTitle').focus()); };
void start();
