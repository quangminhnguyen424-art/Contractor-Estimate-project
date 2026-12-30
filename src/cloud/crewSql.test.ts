// @vitest-environment node
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import { beforeAll, describe, expect, it } from 'vitest';

const BOSS = '00000000-0000-0000-0000-00000000000a'; const AN = '00000000-0000-0000-0000-00000000000b';
const OTHER = '00000000-0000-0000-0000-00000000000c'; const MEMBER = '00000000-0000-0000-0000-00000000000d';
let db: PGlite;
const as = async <T = Record<string, unknown>>(who: string | null, sql: string, args: unknown[] = []): Promise<T[]> => db.transaction(async (tx) => {
  await tx.query(`select set_config('request.jwt.claim.sub', $1, true)`, [who ?? '']);
  await tx.exec(`set local role ${who ? 'authenticated' : 'anon'}`);
  return (await tx.query<T>(sql, args)).rows;
});
const one = async <T>(who: string | null, sql: string, args: unknown[] = []) => (await as<{ r: T }>(who, sql, args))[0].r;
const invite = (who: string) => one<string>(who, `select crew_invite('An') as r`);

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`create schema auth; create role anon; create role authenticated; create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated; grant execute on function auth.uid() to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    create table public.team_members (member uuid primary key, owner uuid not null);
    insert into auth.users values ('${BOSS}'), ('${AN}'), ('${OTHER}'), ('${MEMBER}');
    insert into public.team_members values ('${MEMBER}', '${BOSS}');`);
  await db.exec(readFileSync(join(__dirname, '../../supabase/migrations/20270101000000_time_clock.sql'), 'utf8'));
  await as(AN, `select crew_join($1, 'An Tran')`, [await invite(BOSS)]);
}, 60_000);

describe('who is on the crew', () => {
  it('an invite code works once', async () => {
    const code = await invite(BOSS);
    await as(OTHER, `select crew_join($1, 'Binh')`, [code]);
    await expect(as(MEMBER, `select crew_join($1, 'X')`, [code])).rejects.toThrow(/code/);
    await as(OTHER, 'select crew_leave()');
  });
  it('tells each person what they are', async () => {
    expect(await one<{ role: string }>(AN, 'select my_crew() as r')).toMatchObject({ role: 'crew', consented: false });
    const boss = await one<{ role: string; members: { name: string }[] }>(BOSS, 'select my_crew() as r');
    expect(boss.role).toBe('boss'); expect(boss.members.map((m) => m.name)).toEqual(['An Tran']);
  });
  it('a team member or a crew member cannot run a crew of their own', async () => {
    await expect(invite(AN)).rejects.toThrow(/employee/);
    await expect(invite(MEMBER)).rejects.toThrow(/team/);
  });
  it('nobody signed out can do anything', async () => {
    await expect(as(null, 'select my_crew()')).rejects.toThrow(/permission denied/);
    expect(await as(null, 'select * from time_shifts')).toHaveLength(0);
  });
});

describe('clocking in and out', () => {
  const clockIn = (who: string) => as(who, `select clock_in('j1', 'Smith remodel', 47.6, -122.3, 12)`);
  it('needs the person to agree to the location notice first', async () => {
    await expect(clockIn(AN)).rejects.toThrow(/agree/i);
    await as(AN, 'select crew_consent()');
    await clockIn(AN);
  });
  it('allows one open shift at a time', async () => { await expect(clockIn(AN)).rejects.toThrow(/already/i); });
  it('is seen by the worker and the boss, by nobody else', async () => {
    expect(await as(AN, 'select id from time_shifts')).toHaveLength(1);
    expect(await as(BOSS, 'select id from time_shifts')).toHaveLength(1);
    expect(await as(OTHER, 'select id from time_shifts')).toHaveLength(0);
  });
  it('cannot be written or changed directly, so hours are what the server saw', async () => {
    await expect(as(AN, `update time_shifts set started_at = now() - interval '9 hours'`)).rejects.toThrow(/permission denied/);
    await expect(as(BOSS, 'delete from time_shifts')).rejects.toThrow(/permission denied/);
    await expect(as(AN, `insert into time_shifts (owner, worker, worker_name, job_name) values ('${BOSS}', '${AN}', 'x', 'y')`)).rejects.toThrow(/permission denied/);
  });
  it('takes a break and clocks out', async () => {
    await as(AN, 'select clock_break()');
    await db.exec(`update time_shifts set break_started_at = now() - interval '10 minutes'`);
    await as(AN, 'select clock_out(47.61, -122.3, 20)');
    const [s] = await as<{ ended_at: string; break_seconds: number; end_lat: number; break_started_at: null }>(AN, 'select * from time_shifts');
    expect(s.ended_at).toBeTruthy(); expect(s.break_seconds).toBeGreaterThanOrEqual(599); expect(s.end_lat).toBe(47.61); expect(s.break_started_at).toBeNull();
  });
  it('clocks in without a position when the phone gives none', async () => { await as(AN, `select clock_in('j1', 'Smith remodel', null, null, null)`); await as(AN, 'select clock_out(null, null, null)'); });
  it('lets the boss clock in as well', async () => { await as(BOSS, `select clock_in('', 'Shop', null, null, null)`); await as(BOSS, 'select clock_out(null, null, null)'); });
});

describe('job sites', () => {
  it('the boss shares names and addresses with the crew, and only those', async () => {
    await as(BOSS, `select crew_sites_set($1::jsonb)`, [JSON.stringify([{ id: 'j1', name: 'Smith remodel', address: '1 Main St', lat: 47.6, lng: -122.3, total: 99000 }])]);
    const seen = await as(AN, 'select * from crew_sites');
    expect(seen).toHaveLength(1); expect(Object.keys(seen[0]).sort()).toEqual(['address', 'job_id', 'lat', 'lng', 'name', 'owner']);
    expect(await as(OTHER, 'select * from crew_sites')).toHaveLength(0);
    await as(AN, `select crew_sites_set('[]'::jsonb)`); // their own empty list, not the boss's
    expect(await as(BOSS, 'select * from crew_sites')).toHaveLength(1);
  });
  it('a clock-in carries the place of the job, so distance can be checked', async () => {
    await as(AN, `select clock_in('j1', 'Smith remodel', 47.6, -122.3, 5)`);
    const rows = await as<{ job_lat: number | null; job_address: string }>(AN, 'select job_lat, job_address from time_shifts where ended_at is null');
    expect(rows[0]).toEqual({ job_lat: 47.6, job_address: '1 Main St' });
  });
  it('removing someone keeps their past hours for the boss and ends their access to jobs', async () => {
    await as(BOSS, 'select crew_remove($1)', [AN]);
    expect(await as(AN, 'select * from crew_sites')).toHaveLength(0);
    expect((await as(BOSS, 'select id from time_shifts where worker = $1', [AN])).length).toBeGreaterThan(0);
    expect((await as(BOSS, 'select id from time_shifts where ended_at is null'))).toHaveLength(0);
  });
});
