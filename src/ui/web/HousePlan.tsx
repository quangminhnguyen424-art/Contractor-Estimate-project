import { useState } from 'react';
import { View } from 'react-native';
import Svg, { G, Line, Polygon, Text as SvgText } from 'react-native-svg';

import { ftDash } from '@/engine/house/check';
import { addOpening, patchOpening, patchRoom, removeOpening, removeRoom, resizeRoom } from '@/engine/house/edit';
import { feet } from '@/engine/house/read';
import { mainRect } from '@/engine/house/shape';
import { along, boundsOf, project, wallLength, type HouseOpening, type HouseSpec, type OpeningKind, type RoomType } from '@/engine/house/spec';
import { roomTakeoff } from '@/engine/house/takeoff';

import { Button, C, Chip, Field, H2, Muted, Segmented, Select } from '../kit';
import { notify } from '../notify';

/** One storey seen from above, the way it will be built. Tap a room to check it. */
export function HousePlan({ spec, level, selected, flagged, width, onSelect }: { spec: HouseSpec; level: string; selected: string | null; flagged: Set<string>; width: number; onSelect: (id: string) => void }) {
  const rooms = spec.rooms.filter((r) => r.level === level); if (!rooms.length) return null;
  const [x0, y0, x1, y1] = boundsOf(rooms.flatMap((r) => r.poly)); const pad = 14; const k = Math.min((width - pad * 2) / (x1 - x0), 460 / (y1 - y0)); const h = (y1 - y0) * k + pad * 2;
  const X = (x: number) => pad + (x - x0) * k; const Y = (y: number) => h - pad - (y - y0) * k;
  return (
    <Svg width={(x1 - x0) * k + pad * 2} height={h} fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
      {rooms.map((r) => {
        const [a, b, c, d] = mainRect(r.poly); const t = roomTakeoff(spec, r.id)!; const on = r.id === selected; const size = Math.max(8, Math.min(13, ((c - a) * k) / Math.max(7, r.name.length * 0.62)));
        return (
          <G key={r.id} onPress={() => onSelect(r.id)} accessibilityLabel={r.name}>
            <Polygon points={r.poly.map((p) => `${X(p[0])},${Y(p[1])}`).join(' ')} fill={on ? '#FBD9B8' : flagged.has(r.id) ? '#FBF0D2' : '#FFFFFF'} stroke="#C9D3CC" strokeWidth={1} />
            {(d - b) * k > 16 && (c - a) * k > 30 ? <SvgText x={X((a + c) / 2)} y={Y((b + d) / 2) + ((d - b) * k > 34 ? -2 : 4)} fontSize={size} fontWeight="700" fill={C.ink} textAnchor="middle">{r.name}</SvgText> : null}
            {(d - b) * k > 34 && (c - a) * k > 62 ? <SvgText x={X((a + c) / 2)} y={Y((b + d) / 2) + 13} fontSize={10.5} fill={C.ink2} textAnchor="middle">{`${ftDash(t.width)} × ${ftDash(t.depth)}`}</SvgText> : null}
          </G>
        );
      })}
      {spec.walls.filter((w) => w.level === level).map((w) => <Line key={w.id} x1={X(w.a[0])} y1={Y(w.a[1])} x2={X(w.b[0])} y2={Y(w.b[1])} stroke={C.ink} strokeWidth={w.kind === 'exterior' ? 5 : 3} strokeLinecap="square" />)}
      {spec.openings.filter((o) => o.level === level && o.wall).map((o) => {
        const w = spec.walls.find((x) => x.id === o.wall)!; const u = project(w, o.at).u; const a = along(w, Math.max(0, u - o.width / 2)); const b = along(w, Math.min(wallLength(w), u + o.width / 2));
        const at = { x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]) };
        return <G key={o.id}><Line {...at} stroke="#FFFFFF" strokeWidth={6} />{o.kind === 'opening' ? null : <Line {...at} stroke={o.kind === 'window' ? '#4B86B4' : C.accent} strokeWidth={o.kind === 'window' ? 3 : 2} />}</G>;
      })}
    </Svg>
  );
}

/** A length typed the way plans write it (12'-6") or as a number (12.5). It is taken when the box is left. */
export function Feet({ label, value, onChange, min = 0, max = 300, help }: { label: string; value: number; onChange: (ft: number) => void; min?: number; max?: number; help?: string }) {
  const [text, setText] = useState(ftDash(value)); const [seen, setSeen] = useState(value); const [bad, setBad] = useState(false);
  if (seen !== value) { setSeen(value); setText(ftDash(value)); setBad(false); }
  const take = () => { const v = feet(text); if (v === undefined || v < min || v > max) { setBad(true); return; } setBad(false); setText(ftDash(v)); if (Math.abs(v - value) > 0.02) onChange(v); };
  return <Field label={label} value={text} onChangeText={setText} onBlur={take} onSubmitEditing={take} help={help} error={bad ? 'Type feet and inches, like 12\'-6"' : null} style={{ flex: 1, minWidth: 110 }} />;
}

const TYPES: { value: RoomType; label: string }[] = [
  { value: 'living', label: 'Living room' }, { value: 'kitchen', label: 'Kitchen' }, { value: 'dining', label: 'Dining room' }, { value: 'bedroom', label: 'Bedroom' }, { value: 'bath', label: 'Bathroom' }, { value: 'laundry', label: 'Laundry' }, { value: 'closet', label: 'Closet' },
  { value: 'hall', label: 'Hall' }, { value: 'entry', label: 'Entry' }, { value: 'office', label: 'Office' }, { value: 'loft', label: 'Loft' }, { value: 'garage', label: 'Garage' }, { value: 'stair', label: 'Stairs' }, { value: 'utility', label: 'Utility room' }, { value: 'other', label: 'Other room' },
];
const KIND: Record<OpeningKind, string> = { door: 'Door', window: 'Window', opening: 'Open passage', garage: 'Garage door' };

/** Everything about one room that the drawing reader may have wrong: its name, use, size, doors and windows. */
export function RoomEditor({ spec, id, onChange, onClose }: { spec: HouseSpec; id: string; onChange: (s: HouseSpec) => void; onClose: () => void }) {
  const [mode, setMode] = useState<'wall' | 'grow'>('wall'); const [open, setOpen] = useState<string | null>(null);
  const r = spec.rooms.find((x) => x.id === id); const t = roomTakeoff(spec, id); if (!r || !t) return null;
  const size = (axis: 'x' | 'y', v: number) => { const next = resizeRoom(spec, id, axis, v, mode); if (next === spec) notify('That size does not fit', 'Another room is in the way. Make that room smaller first, or choose “The house grows”.'); else onChange(next); };
  const walls = new Set(spec.walls.filter((w) => w.rooms.includes(id)).map((w) => w.id)); const mine = spec.openings.filter((o) => (o.wall ? walls.has(o.wall) : o.level === r.level));
  const add = (kind: OpeningKind) => { const next = addOpening(spec, id, kind); if (next === spec) notify('No free wall', 'There is no wall in this room long enough for it. Remove or narrow another door or window first.'); else { onChange(next); setOpen(next.openings[next.openings.length - 1].id); } };
  return (
    <View style={{ gap: 12 }}>
      <Field label="Room name" value={r.name} maxLength={48} onChangeText={(name) => onChange(patchRoom(spec, id, { name }))} />
      <Select<RoomType> label="Used as" value={r.type} options={TYPES} onChange={(type) => onChange(patchRoom(spec, id, { type }))} />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Feet label="Width" value={t.width} min={1} onChange={(v) => size('x', v)} />
        <Feet label="Depth" value={t.depth} min={1} onChange={(v) => size('y', v)} />
      </View>
      <Segmented<'wall' | 'grow'> value={mode} onChange={setMode} options={[{ value: 'wall', label: 'Move the wall' }, { value: 'grow', label: 'The house grows' }]} />
      <Muted style={{ fontSize: 13 }}>{mode === 'wall' ? 'The next room gets smaller or bigger. An outside wall changes the house.' : 'The other rooms keep their size and move over.'}</Muted>
      <Chip label="Open to the roof" selected={!!r.vaulted} onPress={() => onChange(patchRoom(spec, id, { vaulted: !r.vaulted }))} />
      <Muted>{`${t.floorSf} SF floor · ${t.wallSf} SF walls · ${t.baseboardLf} LF baseboard`}</Muted>
      <H2>Doors and windows</H2>
      {mine.map((o) => <OpeningRow key={o.id} spec={spec} o={o} open={open === o.id} toggle={() => setOpen(open === o.id ? null : o.id)} onChange={onChange} />)}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Chip label="+ Door" onPress={() => add('door')} /><Chip label="+ Window" onPress={() => add('window')} /><Chip label="+ Open passage" onPress={() => add('opening')} />{r.type === 'garage' ? <Chip label="+ Garage door" onPress={() => add('garage')} /> : null}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button title="Done" style={{ flex: 1 }} onPress={onClose} />
        <Button kind="danger" title="Remove room" disabled={spec.rooms.length < 2} onPress={() => { onChange(removeRoom(spec, id)); onClose(); }} />
      </View>
    </View>
  );
}

function OpeningRow({ spec, o, open, toggle, onChange }: { spec: HouseSpec; o: HouseOpening; open: boolean; toggle: () => void; onChange: (s: HouseSpec) => void }) {
  const w = spec.walls.find((x) => x.id === o.wall); const u = w ? project(w, o.at).u - o.width / 2 : 0; const set = (p: Partial<HouseOpening>) => onChange(patchOpening(spec, o.id, p));
  const L = w ? wallLength(w) : 0; const flat = w ? Math.abs(w.a[1] - w.b[1]) < 0.05 : true;
  return (
    <View style={{ borderTopWidth: 1, borderColor: C.line, paddingTop: 8, gap: 8 }}>
      <Button kind="ghost" title={`${KIND[o.kind]} · ${ftDash(o.width)} × ${ftDash(o.height)}`} style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }} onPress={toggle} />
      {!w ? <Muted style={{ color: C.warnInk, fontSize: 13 }}>This one is not on a wall, so it is not drawn.</Muted> : null}
      {open ? (
        <>
          <Select<OpeningKind> label="What it is" value={o.kind} options={(Object.keys(KIND) as OpeningKind[]).map((value) => ({ value, label: KIND[value] }))} onChange={(kind) => set({ kind })} />
          <View style={{ flexDirection: 'row', gap: 10 }}><Feet label="Width" value={o.width} min={0.5} max={40} onChange={(width) => set({ width })} /><Feet label="Height" value={o.height} min={0.5} max={24} onChange={(height) => set({ height })} /></View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {w ? <Feet label={flat ? 'From the left end' : 'From the bottom end'} value={Math.max(0, u)} max={Math.max(0, L - o.width)} onChange={(v) => set({ at: along(w, v + o.width / 2) })} /> : null}
            {o.kind === 'window' ? <Feet label="Above the floor" value={o.sill} max={20} onChange={(sill) => set({ sill })} /> : null}
          </View>
          <Button kind="danger" title="Remove" onPress={() => onChange(removeOpening(spec, o.id))} />
        </>
      ) : null}
    </View>
  );
}
