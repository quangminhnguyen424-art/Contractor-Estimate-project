import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { createElement, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';

import { useCloud } from '@/cloud/CloudProvider';
import { callHouse, closeShare, deleteHouse, listHouses, saveHouse, shareHouse, sharesOf, type HouseShare, type SavedHouse } from '@/cloud/house';
import { dateFmt, qtyFmt } from '@/engine/format';
import { checkHouse, ftDash } from '@/engine/house/check';
import { colorName, colorOf, PARTS } from '@/engine/house/colors';
import { addRoom, patchRoof, setLevelHeight } from '@/engine/house/edit';
import { floorEntries, onePerPage, pickSheets, type Sheet, type SheetKind } from '@/engine/house/read';
import { readPages, sortPages } from '@/engine/house/readPlans';
import { SAMPLE_HOUSE } from '@/engine/house/sample';
import { cleanFinishes, type Finishes, type HouseRoof, type HouseSpec, type Side } from '@/engine/house/spec';
import { houseTakeoff, ownUnitCost, sectionsFromTakeoff } from '@/engine/house/takeoff';
import { jobType } from '@/engine/jobTypes';
import { useLanguage } from '@/i18n';
import { useApp } from '@/store/AppContext';

import { Banner, Button, C, Card, Chip, Field, H2, List, ListRow, Muted, NumberField, Screen, Segmented, Select, TwoPane } from '../kit';
import { confirmAction, notify } from '../notify';
import { shareText } from '../shareText';
import { TAP } from '../tap';
import { Text } from '../text';
import { Feet, HousePlan, RoomEditor } from './HousePlan';
import { pickPlan, type OpenPlan } from './planFile';

interface Open { id?: string; spec: HouseSpec; notes: string[]; sample?: boolean }
const oops = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Try again.');

/** 3D from drawings: the list of models, reading a new set, and the workbench for one model. */
export function House3D() {
  const cloud = useCloud(); const uid = cloud.user?.id; const { aiAllowed } = useApp();
  const [houses, setHouses] = useState<SavedHouse[] | null>(null); const [error, setError] = useState(''); const [open, setOpen] = useState<Open | null>(null); const [plan, setPlan] = useState<OpenPlan | null>(null); const [busy, setBusy] = useState(false);
  const load = useCallback(async () => { if (!uid) return; try { setHouses(await listHouses(uid)); setError(''); } catch (e) { setHouses([]); setError(oops(e)); } }, [uid]);
  useEffect(() => { const t = setTimeout(() => void load(), 0); return () => clearTimeout(t); }, [load]);

  const start = async () => {
    if (!uid) { router.push('/login'); return; }
    if (!aiAllowed) { notify('Studwise AI is off', 'Reading drawings sends the pages you pick to the AI. Turn it on under Settings, Studwise AI.'); return; }
    setBusy(true); try { setPlan(await pickPlan()); } catch (e) { notify('The file did not open', oops(e)); } finally { setBusy(false); }
  };
  if (open) return <Workbench key={open.id ?? 'new'} start={open} uid={uid} others={(houses ?? []).filter((h) => h.id !== open.id)} onClose={() => { setOpen(null); void load(); }} />;
  if (plan) return <PickPages plan={plan} onCancel={() => { plan.close(); setPlan(null); }} onRead={(h) => { plan.close(); setPlan(null); setOpen(h); }} />;
  return (
    <Screen>
      <View style={{ gap: 6 }}>
        <Text style={{ color: C.ink, fontSize: 24, fontWeight: '700', letterSpacing: -0.4 }}>Turn a drawing set into a 3D model</Text>
        <Muted>Studwise reads the floor plans and elevations, you check the rooms and sizes, and your client gets a model they can walk through. The quantities go into your estimate at your own prices.</Muted>
      </View>
      <Button title={busy ? 'Opening the file…' : 'Choose drawings (PDF or photos)'} icon="document-attach" disabled={busy} onPress={() => void start()} />
      <Muted style={{ fontSize: 13 }}>The file stays on this computer. Small pictures of pages without a clear title go to the AI to be sorted, then the pages you confirm go to it to be read. Title blocks can show names and addresses.</Muted>
      <Button kind="secondary" title="Try it with a sample house" icon="cube-outline" onPress={() => setOpen({ spec: SAMPLE_HOUSE, notes: [], sample: true })} />
      {error ? <Banner tone="warn" title="Your models did not load" action={{ label: 'Try again', onPress: () => void load() }}>{error}</Banner> : null}
      {houses?.length ? (
        <>
          <H2>Your models</H2>
          <List>{houses.map((h) => <ListRow key={h.id} icon="cube-outline" title={h.name} sub={`${h.spec.rooms.length} rooms · changed ${dateFmt(h.updatedAt)}`} onPress={() => setOpen({ id: h.id, spec: h.spec, notes: h.notes })} />)}</List>
        </>
      ) : null}
    </Screen>
  );
}

const KINDS: { value: SheetKind; label: string }[] = [{ value: 'floor', label: 'Floor plan' }, { value: 'elevation', label: 'Elevations' }, { value: 'roof', label: 'Roof plan' }, { value: 'section', label: 'Section' }, { value: 'other', label: 'Do not read' }];
const LEVELS = ['Basement', 'First floor', 'Second floor', 'Third floor', 'Loft'];

/** Studwise sorts the pages; the contractor confirms which ones to read before any of the paid reading starts. */
function PickPages({ plan, onRead, onCancel }: { plan: OpenPlan; onRead: (h: Open) => void; onCancel: () => void }) {
  const [sheets, setSheets] = useState<Sheet[] | null>(null); const [read, setRead] = useState<string>(); const [thumbs, setThumbs] = useState<Record<number, string>>({}); const [name, setName] = useState('');
  const [doing, setDoing] = useState('Sorting the pages…'); const [failed, setFailed] = useState(''); const ran = useRef(false);
  const only = (all: Sheet[]) => { const p = pickSheets(all); const keep = [...onePerPage(p.floors), ...p.outside]; return plan.pages.map((pg): Sheet => keep.find((s) => s.n === pg.n) ?? { n: pg.n, kind: 'other' }); };
  useEffect(() => {
    if (ran.current) return; ran.current = true;
    void (async () => {
      try { const r = await sortPages(plan.pages, callHouse); setSheets(only(r.sheets)); setRead(r.read); } catch (e) { setFailed(oops(e)); setSheets(plan.pages.map((p) => ({ n: p.n, kind: 'other' }))); }
      setDoing(''); for (const p of plan.pages) { const d = await p.picture(420).catch(() => ''); if (d) setThumbs((t) => ({ ...t, [p.n]: `data:image/jpeg;base64,${d}` })); }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const set = (n: number, p: Partial<Sheet>) => setSheets((all) => all!.map((s) => (s.n === n ? { ...s, ...p, ...(p.kind === 'floor' && !s.level ? { level: 'First floor' } : {}) } : s)));
  const floors = floorEntries(sheets ?? []); const outside = (sheets ?? []).filter((s) => s.kind !== 'floor' && s.kind !== 'other'); const twice = new Set(floors.map((f) => f.level)).size !== floors.length;
  const go = async () => {
    setFailed(''); setDoing('Reading the drawings…');
    try { const h = await readPages(name.trim() || 'New house', plan.pages, { floors, outside }, callHouse, { read, onStep: (d, t) => setDoing(`Read ${d} of ${t} parts…`) }); onRead({ spec: h.spec, notes: [...h.notes, ...h.issues.filter((i) => /drawing says/.test(i.text)).map((i) => i.text)] }); }
    catch (e) { setFailed(oops(e)); setDoing(''); }
  };
  return (
    <Screen size="sheet" footer={<><Button title={doing || 'Read these pages'} icon="flash" disabled={!!doing || !floors.length || floors.length > 4 || outside.length > 5 || twice} onPress={() => void go()} /><Button kind="secondary" title="Cancel" onPress={onCancel} /></>}>
      <H2>Which pages should Studwise read?</H2>
      <Muted>One dimensioned floor plan for each floor, plus elevations, a section and the roof plan if you have them. Reading takes one to three minutes.</Muted>
      {plan.total > plan.pages.length ? <Banner tone="info" title={`Only the first ${plan.pages.length} pages are shown`}>For a larger set, save the architectural sheets as their own PDF.</Banner> : null}
      {failed ? <Banner tone="warn" title="The drawings were not read">{failed}</Banner> : null}
      {twice ? <Banner tone="warn" title="Two pages are set to the same floor">Pick one plan for each floor.</Banner> : null}
      <Field label="Name for this model" value={name} onChangeText={setName} maxLength={80} placeholder="e.g. Smith addition" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
        {(sheets ?? plan.pages.map((p): Sheet => ({ n: p.n, kind: 'other' }))).map((s) => (
          <View key={s.n} style={{ width: 250, gap: 8, padding: 10, borderRadius: 14, borderWidth: 2, borderColor: s.kind === 'other' ? C.line : C.accent, backgroundColor: C.card }}>
            <View style={{ height: 150, borderRadius: 8, overflow: 'hidden', backgroundColor: C.panel }}>{thumbs[s.n] ? createElement('img', { src: thumbs[s.n], alt: '', style: { width: '100%', height: '100%', objectFit: 'contain' } }) : null}</View>
            <Select<SheetKind> label={`Page ${s.n}`} value={s.kind} options={KINDS} onChange={(kind) => set(s.n, { kind })} />
            {s.kind === 'floor' ? <Select<string> label="Floor" value={s.level ?? 'First floor'} options={[...new Set([...LEVELS, s.level ?? 'First floor'])].map((l) => ({ value: l, label: l }))} onChange={(level) => set(s.n, { level })} /> : null}
            {s.kind === 'floor' ? <Select<string> label="Second plan on this page" value={s.also ?? ''} options={[{ value: '', label: 'None' }, ...[...new Set([...LEVELS, ...(s.also ? [s.also] : [])])].map((l) => ({ value: l, label: l }))]} onChange={(also) => set(s.n, { also: also || undefined })} /> : null}
          </View>
        ))}
      </View>
    </Screen>
  );
}

type Tab = 'rooms' | 'roof' | 'takeoff' | 'share';
/** One model: the 3D view beside what can be done with it. Changes save on their own. */
function Workbench({ start, uid, others, onClose }: { start: Open; uid?: string; others: SavedHouse[]; onClose: () => void }) {
  const { width } = useWindowDimensions(); const wide = width >= 1100;
  const [spec, setSpec] = useState(start.spec); const [notes, setNotes] = useState(start.notes); const [past, setPast] = useState<HouseSpec[]>([]); const [room, setRoom] = useState<string | null>(null); const [tab, setTab] = useState<Tab>('rooms'); const [level, setLevel] = useState(start.spec.levels[0].id);
  const [saved, setSaved] = useState<'saved' | 'saving' | 'off' | string>(start.sample ? 'off' : 'saving'); const id = useRef(start.id); const chain = useRef<Promise<unknown>>(Promise.resolve());
  const change = (next: HouseSpec) => { if (next === spec) return; setPast((p) => [...p.slice(-40), spec]); setSpec(next); if (!next.rooms.some((r) => r.id === room)) setRoom(null); };
  const undo = () => { const last = past[past.length - 1]; if (last) { setPast(past.slice(0, -1)); setSpec(last); } };
  // The sample is only saved when the contractor changes it or sends it; one save at a time, the newest last.
  const save = useCallback(async (s: HouseSpec, n: string[]) => {
    if (!uid) throw new Error('Log in to save this model.');
    const run = chain.current.then(async () => { id.current = await saveHouse(uid, { id: id.current, spec: s, notes: n }); return id.current; }); chain.current = run.catch(() => {}); return run;
  }, [uid]);
  const touched = past.length > 0 || notes !== start.notes || (!start.id && !start.sample);
  useEffect(() => { if (!touched) return; const t = setTimeout(() => { setSaved('saving'); save(spec, notes).then(() => setSaved('saved'), (e: unknown) => setSaved(oops(e))); }, 1200); return () => clearTimeout(t); }, [spec, notes, touched, save]);

  const issues = useMemo(() => checkHouse(spec), [spec]);
  const pick = (r: string | null) => { setRoom(r); if (r) { setTab('rooms'); setLevel(spec.rooms.find((x) => x.id === r)?.level ?? level); } };
  const side = (
    <>
      <Segmented<Tab> value={tab} onChange={setTab} options={[{ value: 'rooms', label: 'Rooms' }, { value: 'roof', label: 'Roof' }, { value: 'takeoff', label: 'Quantities' }, { value: 'share', label: 'Client' }]} />
      {tab === 'rooms' ? (room ? <RoomEditor key={room} spec={spec} id={room} onChange={change} onClose={() => setRoom(null)} /> : <Rooms spec={spec} level={level} setLevel={setLevel} onPick={pick} change={change} />) : null}
      {tab === 'roof' ? <Roof spec={spec} change={change} /> : null}
      {tab === 'takeoff' ? <Takeoff spec={spec} uid={uid} /> : null}
      {tab === 'share' ? <Client spec={spec} uid={uid} save={() => save(spec, notes)} saved={() => id.current} onColors={(f) => change({ ...spec, finishes: f })} /> : null}
    </>
  );
  const main = (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Pressable accessibilityRole="button" onPress={onClose} style={TAP}><Text style={{ color: C.accent, fontWeight: '700' }}>All models</Text></Pressable>
        <View style={{ flex: 1 }}><Field label="" accessibilityLabel="Name for this model" value={spec.name} maxLength={80} onChangeText={(name) => setSpec({ ...spec, name })} onBlur={() => change({ ...spec, name: spec.name.trim() || 'House' })} /></View>
        <Button kind="secondary" title="Undo" icon="arrow-undo" disabled={!past.length} onPress={undo} />
      </View>
      <Muted style={{ fontSize: 13 }}>{saved === 'saved' ? 'Saved' : saved === 'saving' ? 'Saving…' : saved === 'off' ? 'Sample house. It is saved once you change it.' : `Not saved: ${saved}`}</Muted>
      {others.length || spec.before ? (
        <Select<string> label="Before and after: the house as it is today" value={spec.before ? (others.find((h) => h.name === spec.before!.name)?.id ?? 'kept') : ''}
          help="Read the existing drawings as their own model, then pick it here. Your client can flip between the two."
          options={[{ value: '', label: 'None' }, ...(spec.before && !others.some((h) => h.name === spec.before!.name) ? [{ value: 'kept', label: spec.before.name }] : []), ...others.map((h) => ({ value: h.id, label: h.name }))]}
          onChange={(id) => { if (id === 'kept') return; const h = others.find((x) => x.id === id); const { before: _old, ...now } = spec; if (!h) return change(now); const { before: _nested, ...was } = h.spec; change({ ...now, before: { ...was, name: h.name } }); }} />
      ) : null}
      <Viewer spec={spec} room={room} onRoom={pick} onFinishes={(f) => change({ ...spec, finishes: f })} height={wide ? 560 : 520} />
      {issues.length || notes.length ? (
        <Card style={{ backgroundColor: C.warnBg }}>
          <Text style={{ color: C.warnInk, fontWeight: '700' }}>Check these against the drawings</Text>
          {issues.map((i) => <Pressable key={i.id} accessibilityRole="button" onPress={() => i.room && pick(i.room)} style={{ minHeight: 32, justifyContent: 'center' }}><Text style={{ color: C.warnInk, fontSize: 14 }}>{i.text}</Text></Pressable>)}
          {notes.map((n, k) => (
            <View key={`${k}-${n}`} style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}><Text style={{ flex: 1, color: C.warnInk, fontSize: 14, paddingVertical: 6 }}>{n}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="Done with this one" onPress={() => setNotes(notes.filter((_, j) => j !== k))} style={[TAP, { alignItems: 'center' }]}><Text style={{ color: C.warnInk, fontWeight: '700' }}>✓</Text></Pressable></View>
          ))}
        </Card>
      ) : null}
    </>
  );
  const remove = () => confirmAction('Delete this model?', 'The model and its client links go away. Estimates made from it stay.', 'Delete', () => { if (uid && id.current) void deleteHouse(uid, id.current).then(onClose, (e: unknown) => notify('That did not work', oops(e))); });
  return <Screen size="page">{wide ? <TwoPane main={main} side={side} sideWidth={420} /> : <View style={{ gap: 16 }}>{main}{side}</View>}{start.id ? <Button kind="danger" title="Delete this model" style={{ alignSelf: 'flex-start' }} onPress={remove} /> : null}</Screen>;
}

/** The same model page the client sees, in a frame. It lives in its own file so 3D code never slows the app's start. */
function Viewer({ spec, room, onRoom, onFinishes, height }: { spec: HouseSpec; room: string | null; onRoom: (id: string | null) => void; onFinishes: (f: Finishes) => void; height: number }) {
  const frame = useRef<HTMLIFrameElement | null>(null); const [ready, setReady] = useState(false); const { language } = useLanguage(); const lang = (language?.code ?? 'en').slice(0, 2);
  const heard = useRef({ onRoom, onFinishes, room, sent: '' });
  useEffect(() => { heard.current = { ...heard.current, onRoom, onFinishes, room }; });
  const send = useCallback((m: object) => frame.current?.contentWindow?.postMessage({ to: 'studwise-model', ...m }, window.location.origin), []);
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow || e.data?.from !== 'studwise-model') return;
      if (e.data.type === 'ready') { heard.current.sent = ''; setReady(true); }
      if (e.data.type === 'room' && e.data.room !== heard.current.room) heard.current.onRoom(e.data.room ?? null);
      if (e.data.type === 'finishes') { const f = cleanFinishes(e.data.finishes); heard.current.sent = `f${JSON.stringify(f)}`; heard.current.onFinishes(f); }
    };
    window.addEventListener('message', on); return () => window.removeEventListener('message', on);
  }, []);
  useEffect(() => { if (!ready) return; if (heard.current.sent === `f${JSON.stringify(spec.finishes)}`) { heard.current.sent = ''; return; } send({ type: 'house', spec, lang }); }, [ready, spec, lang, send]);
  useEffect(() => { if (ready) send({ type: 'room', room }); }, [ready, room, send]);
  return <View style={{ height, borderRadius: 16, overflow: 'hidden', backgroundColor: '#b9cbd6' }}>{createElement('iframe', { ref: frame, src: '/model.html?embed=1', title: '3D model', allow: 'fullscreen', style: { border: 0, width: '100%', height: '100%' } })}</View>;
}

function Rooms({ spec, level, setLevel, onPick, change }: { spec: HouseSpec; level: string; setLevel: (l: string) => void; onPick: (r: string) => void; change: (s: HouseSpec) => void }) {
  const flagged = new Set(checkHouse(spec).flatMap((i) => (i.room ? [i.room] : []))); const l = spec.levels.find((x) => x.id === level) ?? spec.levels[0];
  return (
    <>
      {spec.levels.length > 1 ? <Segmented<string> value={l.id} onChange={setLevel} options={spec.levels.map((x) => ({ value: x.id, label: x.name }))} /> : null}
      <HousePlan spec={spec} level={l.id} selected={null} flagged={flagged} width={370} onSelect={onPick} />
      <Muted style={{ fontSize: 13 }}>Tap a room to correct its name, size, doors and windows. Yellow rooms need a look.</Muted>
      <Feet key={l.id} label="Ceiling height on this floor" value={l.height} min={6} max={30} onChange={(h) => change(setLevelHeight(spec, l.id, h))} />
      <Button kind="secondary" title="+ Add a room" onPress={() => { const next = addRoom(spec, l.id, `Room ${spec.rooms.length + 1}`, 10, 10); change(next); onPick(next.rooms[next.rooms.length - 1].id); }} />
    </>
  );
}

const ROOFS: { value: HouseRoof['type']; label: string }[] = [{ value: 'gable', label: 'Gable' }, { value: 'hip', label: 'Hip' }, { value: 'shed', label: 'Shed (one slope)' }, { value: 'flat', label: 'Flat' }];
function Roof({ spec, change }: { spec: HouseSpec; change: (s: HouseSpec) => void }) {
  if (!spec.roofs.length) return <Muted>This model has no roof yet.</Muted>;
  return (
    <>
      {spec.roofs.map((r, i) => (
        <Card key={r.id}>
          <H2>{`Roof ${i + 1}`}</H2><Muted style={{ fontSize: 13 }}>{`Over ${ftDash(r.rect[2] - r.rect[0])} × ${ftDash(r.rect[3] - r.rect[1])}`}</Muted>
          <Select<HouseRoof['type']> label="Shape" value={r.type} options={ROOFS} onChange={(type) => change(patchRoof(spec, r.id, { type, ...(r.type === 'flat' ? { pitch: 6 } : {}) }))} />
          {r.type === 'gable' ? <Segmented<'x' | 'y'> value={r.ridge} onChange={(ridge) => change(patchRoof(spec, r.id, { ridge }))} options={[{ value: 'x', label: 'Ridge left to right' }, { value: 'y', label: 'Ridge front to back' }]} /> : null}
          {r.type === 'shed' ? <Select<Side> label="High side" value={r.high ?? 'n'} options={[{ value: 'n', label: 'Back' }, { value: 's', label: 'Front' }, { value: 'e', label: 'Right' }, { value: 'w', label: 'Left' }]} onChange={(high) => change(patchRoof(spec, r.id, { high }))} /> : null}
          {r.type !== 'flat' ? <NumberField label="Pitch" suffix="in 12" value={r.pitch} max={24} onChange={(pitch) => pitch >= 0.25 && change(patchRoof(spec, r.id, { pitch }))} /> : null}
          <View style={{ flexDirection: 'row', gap: 10 }}><Feet label="Overhang" value={r.overhang} max={8} onChange={(overhang) => change(patchRoof(spec, r.id, { overhang }))} /><Feet label="Wall height under it" value={r.eave} min={1} max={80} onChange={(eave) => change(patchRoof(spec, r.id, { eave }))} /></View>
          <Button kind="danger" title="Remove roof" onPress={() => change({ ...spec, roofs: spec.roofs.filter((x) => x.id !== r.id) })} />
        </Card>
      ))}
    </>
  );
}

const JOBS = ['newbuild', 'adu', 'siding', 'roofing', 'flooring', 'intpaint', 'drywall'];
/** Quantities only. Money comes from the contractor's own price book or the unit price they type; blank stays blank. */
function Takeoff({ spec, uid }: { spec: HouseSpec; uid?: string }) {
  const { priceBook, profile, setDraft, draft } = useApp(); const rows = useMemo(() => houseTakeoff(spec), [spec]); const finish = profile?.work?.finish ?? 'mid';
  const [off, setOff] = useState<Set<string>>(new Set()); const [prices, setPrices] = useState<Record<string, number>>({}); const [job, setJob] = useState('newbuild'); const key = `studwise/house-prices/${uid ?? 'local'}`;
  useEffect(() => { void AsyncStorage.getItem(key).then((s) => { try { const v = JSON.parse(s ?? '{}') as Record<string, unknown>; setPrices(Object.fromEntries(Object.entries(v).filter((e): e is [string, number] => typeof e[1] === 'number' && e[1] > 0))); } catch { /* nothing kept yet */ } }); }, [key]);
  const price = (id: string, v: number) => { const next = { ...prices, [id]: v }; if (!(v > 0)) delete next[id]; setPrices(next); void AsyncStorage.setItem(key, JSON.stringify(next)); };
  const picked = rows.filter((r) => r.fact || !off.has(r.id)); const made = sectionsFromTakeoff(picked, prices, priceBook, finish); const jobs = JOBS.filter((id) => jobType(id).id === id);
  const send = () => {
    const jt = jobType(job); const own = Object.fromEntries(jt.questions.filter((q) => q.custom).map((q) => [q.id, q.default]));
    setDraft({ jobTypeId: job, mode: 'detailed', title: spec.name, clientName: '', address: '', description: 'Quantities measured from the 3D model.', scopeNote: '', photos: [], finish, answers: { ...own, sizeSf: made.sizeSf }, customItems: [], work: made.work, heard: [], aiNotes: made.unpriced ? [`${made.unpriced} lines from the 3D model have no price yet. Open each one and type your cost.`] : [] });
    router.push('/work');
  };
  return (
    <>
      <Muted>Measured from the model, with no waste added. Type your own cost per unit, or leave it blank and price the line in the estimate. Studwise never fills in a price for you.</Muted>
      {[...new Set(rows.map((r) => r.group))].map((g) => (
        <View key={g} style={{ gap: 2 }}>
          <H2 style={{ marginTop: 8 }}>{g}</H2>
          {rows.filter((r) => r.group === g).map((r) => {
            const book = ownUnitCost(r.assemblyId, priceBook, finish); const on = r.fact || !off.has(r.id);
            return (
              <View key={r.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, borderBottomWidth: 1, borderColor: C.line, opacity: on ? 1 : 0.45 }}>
                {r.fact ? null : <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: on }} accessibilityLabel={r.name} onPress={() => setOff((s) => { const n = new Set(s); if (n.has(r.id)) n.delete(r.id); else n.add(r.id); return n; })} style={[TAP, { alignItems: 'center' }]}><View style={{ width: 24, height: 24, borderRadius: 7, borderWidth: 2, borderColor: C.ink, backgroundColor: on ? C.ink : C.card, alignItems: 'center', justifyContent: 'center' }}>{on ? <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 14 }}>✓</Text> : null}</View></Pressable>}
                <View style={{ flex: 1 }}><Text style={{ color: C.ink, fontWeight: '600' }}>{r.name}</Text><Text raw style={{ color: C.ink, fontSize: 15 }}>{`${qtyFmt(r.qty)} ${r.unit}`}</Text><Muted style={{ fontSize: 12 }}>{r.how}</Muted></View>
                {r.fact ? null : <NumberField label={book !== null && !prices[r.id] ? 'Your price book' : `$ per ${r.unit}`} value={prices[r.id] ?? book ?? Number.NaN} max={1000000} onChange={(v) => { if (v !== book) price(r.id, v); }} style={{ width: 112 }} />}
              </View>
            );
          })}
        </View>
      ))}
      <Select<string> label="Type of work" value={job} options={jobs.map((id) => ({ value: id, label: jobType(id).name }))} onChange={setJob} />
      {draft ? <Banner tone="info" title="You have an estimate open">Sending these quantities starts a new one in its place.</Banner> : null}
      <Button title="Send to an estimate" icon="arrow-forward" disabled={!made.work.length} onPress={send} />
      {made.unpriced ? <Muted style={{ fontSize: 13 }}>{`${made.unpriced} lines will wait for your price.`}</Muted> : null}
    </>
  );
}

const PART_NAMES = { siding: 'Siding', roof: 'Roof', floor: 'Floor', cabinet: 'Cabinets', wall: 'Wall paint', counter: 'Countertop', tile: 'Bathroom tile' } as const;
function Client({ spec, uid, save, saved, onColors }: { spec: HouseSpec; uid?: string; save: () => Promise<string>; saved: () => string | undefined; onColors: (f: Finishes) => void }) {
  const { profile } = useApp(); const [shares, setShares] = useState<HouseShare[]>([]); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  const load = useCallback(async () => { const id = saved(); if (!uid || !id) return; try { setShares(await sharesOf(uid, id)); setError(''); } catch (e) { setError(oops(e)); } }, [uid, saved]);
  useEffect(() => { const t = setTimeout(() => void load(), 0); return () => clearTimeout(t); }, [load]);
  if (!uid) return <><Muted>Log in to send this model to a client.</Muted><Button title="Log in" onPress={() => router.push('/login')} /></>;
  const make = async () => { setBusy(true); setError(''); try { const id = await save(); const link = await shareHouse(uid, id, spec, { title: spec.name, company: profile?.companyName ?? '', phone: profile?.phone }); await load(); await shareText(link, spec.name); } catch (e) { setError(oops(e)); } finally { setBusy(false); } };
  return (
    <>
      <Muted>Your client opens the model on any phone, tries colors and taps Approve. The link shows the model, its name and your company. It has no prices.</Muted>
      <Button title={busy ? 'Making the link…' : shares.some((s) => s.status === 'open') ? 'Send a new link' : 'Make a client link'} icon="link" disabled={busy} onPress={() => void make()} />
      {shares.some((s) => s.status === 'open') ? <Muted style={{ fontSize: 13 }}>A new link closes the one that is open now. Changes you make here do not reach a link already sent.</Muted> : null}
      {error ? <Banner tone="warn" title="That did not work">{error}</Banner> : null}
      {shares.map((s) => (
        <Card key={s.id}>
          <Text style={{ color: s.status === 'approved' ? C.okInk : C.ink, fontWeight: '700' }}>{s.status === 'approved' ? 'Approved' : 'Waiting for the client'}</Text>
          <Muted style={{ fontSize: 13 }}>{s.status === 'approved' ? `${s.by ?? ''} · ${dateFmt(s.approvedAt ?? s.createdAt)}` : `Sent ${dateFmt(s.createdAt)}`}</Muted>
          {s.finishes ? PARTS.map((p) => <Muted key={p} raw style={{ fontSize: 13 }}>{`${PART_NAMES[p]}: ${colorName(p, colorOf(s.finishes!, p))}${p === 'siding' || p === 'roof' || p === 'floor' ? `, ${s.finishes![p].style}` : ''}`}</Muted>) : null}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {s.finishes ? <Chip label="Use these colors" onPress={() => onColors(s.finishes!)} /> : null}
            {s.status === 'open' ? <><Chip label="Copy link" onPress={() => void shareText(s.link, spec.name)} /><Chip label="Close link" onPress={() => void closeShare(uid, s.id).then(load, (e: unknown) => setError(oops(e)))} /></> : null}
          </View>
        </Card>
      ))}
    </>
  );
}
