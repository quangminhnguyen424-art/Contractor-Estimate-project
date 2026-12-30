import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Linking, Platform, Share, View } from 'react-native';

import { useCloud } from '@/cloud/CloudProvider';
import { agreeToLocation, cancelEmployeeInvite, clockBreak, clockIn, clockOut, getShifts, getSites, inviteEmployee, leaveCrew, removeEmployee, setSites, useCrew, type JobSite } from '@/cloud/crew';
import { placeOfAddress, whereAmI } from '@/cloud/where';
import { listJobs } from '@/engine/job';
import { farFromJob, hours, hoursCsv, shiftMap, totalsByWorker, workedMs, type Shift } from '@/engine/timeclock';
import { useApp } from '@/store/AppContext';
import { Badge, Button, C, Card, Field, H2, List, ListRow, Muted, Screen, Select, Stat } from '@/ui/kit';
import { confirmAction, notify } from '@/ui/notify';
import { shareTextFile } from '@/ui/shareFile';
import { Text } from '@/ui/text';

const clock = (iso: string) => new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
/** Monday, 00:00, this week. */
const weekStart = (now = new Date()) => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
const map = (s: Shift) => { const url = shiftMap(s); if (url) void Linking.openURL(url); else notify('No location', 'The phone did not give a position that time.'); };

function ShiftRow({ s, showName }: { s: Shift; showName: boolean }) {
  const far = farFromJob(s);
  return (
    <ListRow title={showName ? `${s.worker_name} · ${s.job_name}` : s.job_name}
      sub={`${day(s.started_at)}, ${clock(s.started_at)} – ${s.ended_at ? clock(s.ended_at) : 'now'}${s.start_lat == null ? ' · no location' : far ? ' · away from the job' : ''}${s.ended_at && s.end_lat == null ? ' · no location at clock out' : ''}`}
      right={`${hours(workedMs(s))} h`} tone={far || s.start_lat == null ? 'warn' : undefined} onPress={() => map(s)} />
  );
}

/** Clock in and out, with the position of those two moments. A boss also sees the crew; an employee (`alone`) only this. */
export function TimeClock({ alone }: { alone?: boolean }) {
  const cloud = useCloud();
  const { estimates, projects, contracts, profile } = useApp();
  const me = cloud.user?.id;
  const { crew, refresh } = useCrew(me);
  const [shifts, setShifts] = useState<Shift[] | null>(null);
  const [sites, setList] = useState<JobSite[]>([]);
  const [job, setJob] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [, setNow] = useState(0);
  const boss = crew?.role === 'boss';

  const load = useCallback(() => {
    getShifts(new Date(Math.min(weekStart().getTime(), Date.now() - 14 * 864e5)).toISOString()).then(setShifts, (e: Error) => setErr(e.message));
    void getSites().then(setList);
    refresh();
  }, [refresh]);
  useEffect(() => { load(); const t = setInterval(() => { setNow((n) => n + 1); load(); }, 60_000); return () => clearInterval(t); }, [load]);

  // The boss's jobs become the list employees choose from: names, addresses and map points, nothing about money.
  const jobs = useMemo(() => (alone ? [] : listJobs(estimates, projects, contracts, profile).filter((j) => j.label !== 'Lost' && j.label !== 'Done').slice(0, 200)), [alone, estimates, projects, contracts, profile]);
  useEffect(() => {
    if (!boss || alone) return;
    let gone = false;
    void (async () => {
      const known = await getSites();
      const out: { id: string; name: string; address: string; lat: number | null; lng: number | null }[] = [];
      let looked = 0;
      for (const j of jobs) {
        const old = known.find((s) => s.job_id === j.key && s.address === j.address && s.lat != null);
        const at = old ? { lat: old.lat, lng: old.lng } : looked++ < 20 ? await placeOfAddress(j.address) : null;
        out.push({ id: j.key, name: j.title || j.client || 'Job', address: j.address, lat: at?.lat ?? null, lng: at?.lng ?? null });
      }
      if (!gone) { await setSites(out); setList(await getSites()); }
    })().catch(() => {});
    return () => { gone = true; };
  }, [boss, alone, jobs]);

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true); setErr(null);
    try { await fn(); load(); } catch (e) { setErr(e instanceof Error ? e.message : 'Something went wrong. Try again.'); } finally { setBusy(false); }
  };

  if (!me) return <Screen><Card style={{ gap: 10 }}><Muted>Log in to use the time clock.</Muted><Button title="Log in" onPress={() => router.push('/login')} /></Card></Screen>;
  if (crew === undefined || (!shifts && !err)) return <Screen><Muted>Checking…</Muted></Screen>;
  if (!crew) return <Screen><Card style={{ gap: 10 }}><Muted>The time clock is not available right now. Check your connection and try again.</Muted><Button title="Try again" onPress={load} /></Card></Screen>;

  const open = shifts?.find((s) => s.worker === me && !s.ended_at);
  const week = (shifts ?? []).filter((s) => Date.parse(s.started_at) >= weekStart().getTime());
  const others = (shifts ?? []).filter((s) => !s.ended_at && s.worker !== me);
  const pick = sites.find((s) => s.job_id === job);
  const share = async (code: string) => {
    const msg = `Clock in for ${profile?.companyName ?? 'our company'} with Studwise AI.\n\n1. Open https://studwise.ai/app/ or the Studwise AI app and create an account\n2. Tap "I’m an employee"\n3. Enter this code: ${code}\n\nThe code works for 7 days.`;
    if (Platform.OS === 'web') { await navigator.clipboard?.writeText(msg).catch(() => {}); notify('Invite copied', 'Paste it in a text or email to them.'); return; }
    await Share.share({ message: msg }).catch(() => {});
  };

  return (
    <Screen>
      {err ? <Text style={{ color: C.danger }}>{err}</Text> : null}
      {crew.role === 'crew' && !crew.consented ? (
        <Card style={{ gap: 10 }}>
          <H2>Your location at clock in and clock out</H2>
          <Muted>When you tap Clock in or Clock out, the app records the time and where your phone is. Your employer sees both. It does not follow you at any other time.</Muted>
          <Button title="I agree" disabled={busy} onPress={() => void run(agreeToLocation)} />
        </Card>
      ) : open ? (
        <Card style={{ gap: 10 }}>
          <Badge label={open.break_started_at ? 'On a break' : 'Clocked in'} tone={open.break_started_at ? 'warn' : 'ok'} />
          <H2 raw>{open.job_name}</H2>
          <Muted>{`Since ${clock(open.started_at)} · ${hours(workedMs(open))} h worked`}</Muted>
          <Button title={open.break_started_at ? 'End break' : 'Start break'} kind="secondary" disabled={busy} onPress={() => void run(clockBreak)} />
          <Button title={busy ? 'Finding your location…' : 'Clock out'} disabled={busy} onPress={() => void run(async () => clockOut(await whereAmI()))} />
        </Card>
      ) : (
        <Card style={{ gap: 10 }}>
          <H2>Clock in</H2>
          <Select<string> label="Job" value={job} onChange={setJob} options={[{ value: '', label: 'Shop or other work' }, ...sites.map((s) => ({ value: s.job_id, label: s.name }))]} />
          {pick?.address ? <Muted raw>{pick.address}</Muted> : null}
          <Button title={busy ? 'Finding your location…' : 'Clock in'} disabled={busy} onPress={() => void run(async () => clockIn({ id: job, name: pick?.name ?? 'Shop or other work' }, await whereAmI()))} />
          <Muted style={{ fontSize: 13 }}>Your location is recorded now and when you clock out.</Muted>
        </Card>
      )}

      {crew.role === 'boss' ? (
        <>
          <H2>Working now</H2>
          {others.length ? <List>{others.map((s) => <ShiftRow key={s.id} s={s} showName />)}</List> : <Muted>Nobody else is clocked in.</Muted>}
          <H2>This week</H2>
          {totalsByWorker(week).map((t) => <Stat key={t.worker} label={t.name} value={`${hours(t.ms)} h`} />)}
          {!week.length ? <Muted>No hours yet this week.</Muted> : null}
          {shifts?.length ? <Button kind="secondary" title="Export hours (CSV)" onPress={() => void shareTextFile(`hours-${new Date().toISOString().slice(0, 10)}.csv`, hoursCsv([...shifts].reverse()), 'text/csv')} /> : null}
          <H2>Employees</H2>
          <Muted>An employee sees only the time clock, never your jobs’ prices.</Muted>
          <List>
            {crew.members.map((m) => <ListRow key={m.worker} title={m.name} right="Remove" onPress={() => confirmAction('Remove this employee?', 'Their past hours stay in your records.', 'Remove', () => void run(() => removeEmployee(m.worker)))} />)}
            {crew.invites.map((i) => <ListRow key={i.code} title={i.name || 'Invited'} sub={`Code ${i.code}`} right="Send" onPress={() => void share(i.code)} />)}
          </List>
          {crew.invites.map((i) => <Button key={i.code} kind="secondary" title={`Cancel code ${i.code}`} onPress={() => void run(() => cancelEmployeeInvite(i.code))} />)}
          <Field label="New employee’s name" value={name} onChangeText={setName} autoCapitalize="words" />
          <Button title="Get an invite code" disabled={busy || !name.trim()} onPress={() => void run(async () => { const code = await inviteEmployee(name.trim()); setName(''); await share(code); })} />
        </>
      ) : null}

      <H2>My recent hours</H2>
      <Stat label="This week" value={`${hours(week.filter((s) => s.worker === me).reduce((n, s) => n + workedMs(s), 0))} h`} />
      <List>{(shifts ?? []).filter((s) => s.worker === me).slice(0, 20).map((s) => <ShiftRow key={s.id} s={s} showName={false} />)}</List>

      {alone ? (
        <View style={{ gap: 8 }}>
          <Button kind="secondary" title="Leave this company" onPress={() => confirmAction('Leave this company?', 'You stop clocking in for them.', 'Leave', () => void run(leaveCrew))} />
          <Button kind="secondary" title="Log out" onPress={() => void cloud.signOut().then((m) => { if (m) notify('Could not log out', m); })} />
        </View>
      ) : null}
    </Screen>
  );
}
