import { clientLang } from '@/ui/ClientLanguage';
import { writeScope } from '@/ui/writeScope';
import { Redirect, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { Text } from '@/ui/text';
import { ASSEMBLIES, TRADE_NAMES } from '@/engine/catalog';
import { laborRate, presetFor } from '@/engine/estimator';
import { money2 } from '@/engine/format';
import { planTotals } from '@/engine/floorplan';
import { FINISH_LABELS, jobType, perUnit } from '@/engine/jobTypes';
import type { AnswerValue, FinishLevel, Question } from '@/engine/types';
import { useApp } from '@/store/AppContext';
import { AiWorking, atLeast, workTime, type WorkJob } from '@/ui/AiWorking';
import { Button, C, Card, Chip, Field, H2, Label, Muted, NumberField, Screen, Segmented, Select } from '@/ui/kit';
import { AiNote } from '@/ui/AiNote';
import { QuestionEditor } from '@/ui/QuestionEditor';
import { FEATURES } from '@/engine/features';
import { RoofSatellite } from '@/ui/RoofSatellite';

export default function Questions() {
  const app = useApp();
  const { draft, setDraft, commitDraft, priceBook, customQuestions, saveQuestions, presets, savePresets } = app;
  const [search, setSearch] = useState('');
  const [working, setWorking] = useState<WorkJob | null>(null);
  const [adding, setAdding] = useState(false);

  const jt = draft ? jobType(draft.jobTypeId) : null;
  const quick = draft?.jobTypeId !== 'small' && (draft?.mode === 'quick' || (jt ? !jt.detailed : false));

  const groups = useMemo(() => {
    if (!jt) return [];
    // Quick estimates only need the size, the year (lead-safe check) and the contractor's own questions.
    const qs = quick ? jt.questions.filter((q) => q.id === 'sizeSf' || q.id === 'yearBuilt' || q.custom) : jt.questions;
    const map = new Map<string, Question[]>();
    for (const q of qs) map.set(q.group ?? 'Details', [...(map.get(q.group ?? 'Details') ?? []), q]);
    return [...map.entries()];
  }, [jt, quick]);

  if (!draft || !jt) return <Redirect href="/new" />;

  // Changing an answer yourself means it's confirmed: drop the "filled by Claude" tag.
  const set = (id: string, v: AnswerValue) => {
    const { [id]: _was, ...aiFilled } = draft.aiFilled ?? {};
    setDraft({ ...draft, answers: { ...draft.answers, [id]: v }, aiFilled });
  };
  const fromPhotos = Object.values(draft.aiFilled ?? {}).filter((s) => s === 'photo').length;
  const setQty = (assemblyId: string, qty: number) => {
    const rest = draft.customItems.filter((i) => i.assemblyId !== assemblyId);
    setDraft({ ...draft, customItems: qty > 0 ? [...rest, { assemblyId, qty }] : rest });
  };
  const qtyOf = (assemblyId: string) => draft.customItems.find((i) => i.assemblyId === assemblyId)?.qty ?? 0;
  const isSmall = draft.jobTypeId === 'small';
  const q = search.trim().toLowerCase();
  const pickable = ASSEMBLIES.filter((a) => !q || a.name.toLowerCase().includes(q) || TRADE_NAMES[a.trade].en.toLowerCase().includes(q));

  const build = async () => {
    if (working) return;
    const editing = !!draft.id;
    // A short "Claude is working" view while the estimate is put together: longer for more detailed jobs.
    const detailed = draft.mode === 'detailed';
    const ms = workTime((detailed ? 2200 : 0) + (draft.plan?.length ?? 0) * 450 + draft.photos.length * 250
      + draft.customItems.length * 250 + Object.keys(draft.answers).length * 40);
    setWorking({
      title: editing ? 'Updating your estimate' : 'Building your estimate',
      steps: [
        'Measuring quantities',
        ...(draft.plan?.length ? [`Using the floor plan (${draft.plan.length} room${draft.plan.length > 1 ? 's' : ''})`] : []),
        detailed ? 'Pricing labor and materials' : `Applying your price${perUnit(jt.unit)}`,
        ...(detailed ? ['Checking code items and permits'] : []),
        'Comparing with your past jobs',
        'Adding markup and tax',
      ],
      ms,
    });
    const started = Date.now();
    const id = commitDraft(draft);
    // Studwise writes the full scope of work for the quote in the background (only if the wording is still its own).
    setTimeout(() => {
      const est = app.snapshot().estimates.find((e) => e.id === id);
      if (est) void writeScope(id, clientLang(est), app, true);
    }, 50);
    await atLeast(started, ms);
    setWorking(null);
    setDraft(null);
    // Editing: the job is already underneath, so just go back to it.
    if (editing && router.canGoBack()) router.back();
    else router.replace(`/job/${id}`);
  };

  return (
    <Screen footer={<Button title={draft.id ? 'Update estimate' : 'Build estimate'} icon="flash" onPress={build}
      disabled={!!working || (isSmall && draft.customItems.length === 0)} />}>
      <AiWorking job={working} />
      <View style={{ gap: 4 }}>
        <H2 raw>{draft.title}</H2>
        <Muted>{jt.name} · {quick ? `Quick (your price${perUnit(jt.unit)})` : 'Detailed'}</Muted>
      </View>

      {draft.aiNotes && draft.aiNotes.length > 0 ? (
        <Card style={{ backgroundColor: C.infoBg, borderColor: C.infoBg }}>
          <Text style={{ fontWeight: '700', color: C.infoInk }}>Studwise noticed</Text>
          {draft.aiNotes.map((n, i) => (
            <AiNote key={`${i}-${n}`} note={n} photos={draft.photos}
              onDismiss={() => setDraft({ ...draft, aiNotes: draft.aiNotes!.filter((_, j) => j !== i) })} />
          ))}
          <Text style={{ color: C.infoInk, fontSize: 12 }}>Tap × on anything that’s wrong. Only what you keep is saved with the estimate.</Text>
        </Card>
      ) : null}

      {draft.heard.length > 0 ? (
        <Card style={{ backgroundColor: C.okBg, borderColor: C.okBg }}>
          <Text style={{ fontWeight: '700', color: C.okInk }}>Filled in for you</Text>
          <Text style={{ color: C.okInk, lineHeight: 20 }}>{draft.heard.join(' · ')}</Text>
          {fromPhotos > 0 ? (
            <Text style={{ color: C.warnInk, fontSize: 13 }}>{fromPhotos} answer{fromPhotos > 1 ? 's' : ''} came from photos. They’re marked below: check them.</Text>
          ) : null}
        </Card>
      ) : (
        <Muted>Answer what you know. Anything you skip uses a standard assumption, and it’s flagged on the estimate.</Muted>
      )}

      {FEATURES.roofSatellite && draft.jobTypeId === 'roofing' ? (
        <RoofSatellite address={draft.address} onUse={(answers, summary, address) => setDraft({
          ...draft,
          answers: { ...draft.answers, ...answers },
          aiFilled: { ...draft.aiFilled, ...Object.fromEntries(Object.keys(answers).map((k) => [k, 'satellite' as const])) },
          scopeNote: draft.scopeNote || summary,
          address: draft.address || address,
          // An estimate measured from satellite is a detailed one.
          mode: 'detailed',
        })} />
      ) : null}

      {draft.jobTypeId === 'roofing' ? null : (
      <Card>
        <H2>Floor plan</H2>
        {draft.plan?.length ? (
          <Muted style={{ fontSize: 13 }}>
            {draft.plan.length} room{draft.plan.length > 1 ? 's' : ''} · {planTotals(draft.plan).floorSf} SF floor · {planTotals(draft.plan).wallSf} SF walls. It goes on the client quote.
          </Muted>
        ) : (
          <Muted style={{ fontSize: 13 }}>For bigger jobs: scan rooms with LiDAR or measure them, and the app draws the plan and fills in the areas.</Muted>
        )}
        <Button kind="ghost" title={draft.plan?.length ? 'Open floor plan' : '+ Scan or measure rooms'} onPress={() => router.push('/floor-plan')} />
      </Card>
      )}

      <Label>Finish level</Label>
      <Segmented<FinishLevel>
        value={draft.finish}
        onChange={(f) => setDraft({ ...draft, finish: f })}
        options={(['basic', 'mid', 'high'] as FinishLevel[]).map((f) => ({ value: f, label: FINISH_LABELS[f].en }))}
      />

      {quick && !isSmall ? (
        <Card>
          <NumberField label={`Your price${perUnit(jt.unit)} · ${FINISH_LABELS[draft.finish].en}`} suffix="$"
            value={presetFor(draft.jobTypeId, draft.finish, presets)}
            onChange={(v) => savePresets({ ...presets, [draft.jobTypeId]: { ...jt.defaultPreset, ...presets[draft.jobTypeId], [draft.finish]: v } })}
            help="Saved for every job of this type. The app compares it with your past jobs." />
        </Card>
      ) : null}

      {groups.map(([group, qs]) => (
        <Card key={group}>
          <H2>{group}</H2>
          {qs.map((qq) => (
            <View key={qq.id} style={{ gap: 4 }}>
              <QuestionInput q={qq} value={draft.answers[qq.id]} onChange={(v) => set(qq.id, v)} />
              {draft.aiFilled?.[qq.id] ? (
                <Text style={{ fontSize: 12, fontWeight: '600', color: draft.aiFilled[qq.id] === 'notes' ? C.okInk : C.warnInk }}>
                  {draft.aiFilled[qq.id] === 'photo' ? '● Filled by Studwise from a photo: check it'
                    : draft.aiFilled[qq.id] === 'satellite' ? '● Measured from satellite: check on site'
                    : draft.aiFilled[qq.id] === 'assumed' ? '● Studwise’s judgment for this job: check it' : '● Filled in from your notes'}
                </Text>
              ) : null}
            </View>
          ))}
        </Card>
      ))}

      <Card>
        <H2>Your own question</H2>
        {adding ? (
          <QuestionEditor onAdd={(q) => {
            saveQuestions(draft.jobTypeId, [...(customQuestions[draft.jobTypeId] ?? []), q]);
            setDraft({ ...draft, answers: { ...draft.answers, [q.id]: q.default } });
            setAdding(false);
          }} />
        ) : (
          <>
            <Muted style={{ fontSize: 13 }}>
              Something you always ask on {jt.name} jobs that isn’t here? Add it once and it’s asked every time. Give it a price and it goes on the quote.
            </Muted>
            <Button kind="ghost" title="+ Add a question" onPress={() => setAdding(true)} />
          </>
        )}
      </Card>

      {isSmall || !quick ? (
        <Card>
          <H2>{isSmall ? 'Add work items' : 'Add extra items'}</H2>
          <Muted>{isSmall ? 'Pick the work from your price book.' : 'Anything not covered by the questions above.'}</Muted>
          <Field label="Search items" value={search} onChangeText={setSearch} placeholder="e.g. outlet, door, tile" />
          {(q || isSmall ? pickable.slice(0, 25) : draft.customItems.map((i) => ASSEMBLIES.find((a) => a.id === i.assemblyId)!))
            .filter(Boolean)
            .map((a) => (
              <View key={a.id} style={{ gap: 2, paddingVertical: 4, borderTopWidth: 1, borderColor: C.lineSoft }}>
                <NumberField label={a.name} suffix={a.unit} value={qtyOf(a.id)} onChange={(n) => setQty(a.id, n)} />
                <Muted style={{ fontSize: 12 }}>{TRADE_NAMES[a.trade].en}{a.labor > 0 ? ` · labor ${money2(laborRate(a.id, priceBook))}/${a.unit}` : ' · materials only'}</Muted>
              </View>
            ))}
          {!isSmall && !q && draft.customItems.length === 0 ? <Muted style={{ fontSize: 13 }}>Search to add items.</Muted> : null}
        </Card>
      ) : null}

      <Card>
        <H2>Scope summary for the client</H2>
        <Muted>Optional. Shown on the quote in your words. Your job notes stay private.</Muted>
        <Field label="Scope summary" multiline value={draft.scopeNote} onChangeText={(v) => setDraft({ ...draft, scopeNote: v })}
          placeholder="e.g. Convert basement into 4 bedrooms with 2 new bathrooms, laundry and kitchenette." />
      </Card>
    </Screen>
  );
}

function QuestionInput({ q, value, onChange }: { q: Question; value: AnswerValue | undefined; onChange: (v: AnswerValue) => void }) {
  const priceHelp = q.price ? (q.kind === 'number' ? `You charge $${q.price} per ${q.unit || 'each'}.` : `Adds $${q.price} if yes.`) : undefined;
  if (q.kind === 'number') {
    const n = typeof value === 'number' ? value : Number(value ?? q.default);
    return <NumberField label={q.label} suffix={q.unit} help={q.help ?? priceHelp} value={Number.isFinite(n) ? n : Number(q.default)} onChange={onChange} />;
  }
  if (q.kind === 'text') {
    return <Field label={q.label} help={q.help} value={typeof value === 'string' ? value : ''} onChangeText={onChange} maxLength={300} />;
  }
  if (q.kind === 'yesno') {
    const on = value === true || value === 'yes';
    return (
      <View style={{ gap: 6 }}>
        <Label>{q.label}</Label>
        <Segmented<'yes' | 'no'> value={on ? 'yes' : 'no'} onChange={(v) => onChange(v === 'yes')}
          options={[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]} />
        {q.help ?? priceHelp ? <Muted style={{ fontSize: 13 }}>{q.help ?? priceHelp}</Muted> : null}
      </View>
    );
  }
  return (
    q.options!.length > 3 ? (
      <Select<string> label={q.label} value={value as string} onChange={onChange} help={q.help} options={q.options!.map((o) => ({ value: o.value, label: o.label }))} />
    ) : (
      <View style={{ gap: 6 }}>
        <Label>{q.label}</Label>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {q.options!.map((o) => <Chip key={o.value} label={o.label} selected={value === o.value} onPress={() => onChange(o.value)} />)}
        </View>
        {q.help ? <Muted style={{ fontSize: 13 }}>{q.help}</Muted> : null}
      </View>
    )
  );
}
