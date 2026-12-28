// @vitest-environment node
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { beforeAll, describe, expect, it } from 'vitest';

// The migration run for real, in a Postgres that lives inside the test: who can see what, and the limits.
const A = '00000000-0000-0000-0000-00000000000a'; const B = '00000000-0000-0000-0000-00000000000b';
let db: PGlite;
const as = async <T = Record<string, unknown>>(who: string | null, sql: string, args: unknown[] = []): Promise<T[]> => db.transaction(async (tx) => {
  await tx.query(`select set_config('request.jwt.claim.sub', $1, true)`, [who ?? '']);
  await tx.exec(`set local role ${who ? 'authenticated' : 'anon'}`);
  return (await tx.query<T>(sql, args)).rows;
});
const server = async <T = Record<string, unknown>>(sql: string, args: unknown[] = []) => (await db.query<T>(sql, args)).rows;
const newModel = async (who: string) => (await as<{ id: string }>(who, `insert into house_models (owner, name, spec) values ($1, 'Test', '{"v":1}') returning id`, [who]))[0].id;
const newShare = async (who: string, model: string) => (await as<{ token: string; id: string }>(who, `insert into house_shares (owner, model_id, title, spec) values ($1, $2, 'Test', '{"v":1}') returning token, id`, [who, model]))[0];

beforeAll(async () => {
  db = new PGlite({ extensions: { pgcrypto } });
  await db.exec(`create schema extensions; create extension pgcrypto with schema extensions; create schema auth;
    create role anon; create role authenticated; create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated; grant execute on function auth.uid() to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    insert into auth.users values ('${A}'), ('${B}');`);
  await db.exec(readFileSync(join(__dirname, '../../supabase/migrations/20261228000000_house_models.sql'), 'utf8'));
}, 60_000);

describe('house models', () => {
  it('an account sees and changes only its own', async () => {
    const id = await newModel(A);
    expect(await as(A, 'select id from house_models where id = $1', [id])).toHaveLength(1);
    expect(await as(B, 'select id from house_models where id = $1', [id])).toHaveLength(0);
    expect(await as(null, 'select id from house_models')).toHaveLength(0);
    expect(await as(B, `update house_models set name = 'x' where id = $1 returning id`, [id])).toHaveLength(0);
    await expect(as(B, `insert into house_models (owner, name, spec) values ($1, 'x', '{}')`, [A])).rejects.toThrow(/row-level security/);
  });
});

describe('counting drawing sets', () => {
  const step = async (read: string | null, name = 'sort', stepLimit = 3, month = 2) => (await server<{ r: string | null }>('select house_read_step($1, $2, $3, $4, $5) r', [B, read, name, stepLimit, month]))[0].r;
  it('stops at the month’s limit, and each read stops at its steps', async () => {
    const one = await step(null); expect(one).toBeTruthy();
    expect(await step(one, 'level', 2)).toBe(one);
    expect(await step(one, 'level', 2)).toBe(one);
    expect(await step(one, 'level', 2)).toBeNull();
    expect(await step(null)).toBeTruthy();
    expect(await step(null)).toBeNull();
  });
  it('another account cannot use a read, nor can the app call it at all', async () => {
    const [{ id }] = await server<{ id: string }>('select id from house_reads where user_id = $1 limit 1', [B]);
    expect((await server<{ r: string | null }>('select house_read_step($1, $2, $3, 9, 9) r', [A, id, 'sort']))[0].r).toBeNull();
    await expect(as(B, `select house_read_step($1, null, 'sort', 9, 9)`, [B])).rejects.toThrow(/permission denied/);
    await expect(as(B, 'insert into house_reads (user_id) values ($1)', [B])).rejects.toThrow(/row-level security/);
  });
});

describe('the client link', () => {
  const see = (token: string) => as<Record<string, any>>(null, 'select * from get_house_share($1)', [token]);
  const approve = async (token: string, name = 'Pat Client', agree = true, finishes = '{"cabinet":"#112233"}') => (await as<{ ok: boolean }>(null, 'select approve_house($1, $2, $3::jsonb, $4) ok', [token, name, finishes, agree]))[0].ok;

  it('opens with its token only, and shows nothing about the account', async () => {
    const s = await newShare(A, await newModel(A));
    const [row] = await see(s.token);
    expect(Object.keys(row).sort()).toEqual(['approval', 'approved_at', 'company', 'company_phone', 'expired', 'spec', 'status', 'title']);
    expect(await see('nope')).toHaveLength(0);
    expect(await as(null, 'select * from house_shares')).toHaveLength(0);
  });
  it('is approved once, with a name and a yes', async () => {
    const s = await newShare(A, await newModel(A));
    expect(await approve(s.token, 'P')).toBe(false);
    expect(await approve(s.token, 'Pat Client', false)).toBe(false);
    expect(await approve(s.token, 'Pat Client', true, '[]')).toBe(false);
    expect(await approve(s.token)).toBe(true);
    expect(await approve(s.token, 'Someone Else')).toBe(false);
    const [mine] = await as<Record<string, any>>(A, 'select status, approval from house_shares where id = $1', [s.id]);
    expect(mine).toMatchObject({ status: 'approved', approval: { name: 'Pat Client', finishes: { cabinet: '#112233' } } });
    expect(mine.approval.specSha256).toMatch(/^[0-9a-f]{64}$/);
    expect((await see(s.token))[0].approval).toEqual({ name: 'Pat Client', finishes: { cabinet: '#112233' } }); // no IP address on the page
  });
  it('the contractor cannot approve for the client, change an approval or alter what was sent', async () => {
    const s = await newShare(A, await newModel(A));
    await expect(as(A, `update house_shares set status = 'approved' where id = $1`, [s.id])).rejects.toThrow(/row-level security/);
    await expect(as(A, `update house_shares set spec = '{}' where id = $1`, [s.id])).rejects.toThrow(/permission denied/);
    await expect(as(A, `insert into house_shares (owner, model_id, title, spec, status) select owner, model_id, title, spec, 'approved' from house_shares where id = $1`, [s.id])).rejects.toThrow(/row-level security/);
    await approve(s.token);
    expect(await as(A, `update house_shares set status = 'cancelled' where id = $1 returning id`, [s.id])).toHaveLength(0);
  });
  it('a closed or old link cannot be approved, and nobody shares another account’s model', async () => {
    const m = await newModel(A); const s = await newShare(A, m); const old = await newShare(A, m);
    await as(A, `update house_shares set status = 'cancelled' where id = $1`, [s.id]);
    expect(await see(s.token)).toHaveLength(0);
    expect(await approve(s.token)).toBe(false);
    await server(`update house_shares set expires_at = now() - interval '1 day' where id = $1`, [old.id]);
    expect((await see(old.token))[0].expired).toBe(true);
    expect(await approve(old.token)).toBe(false);
    await expect(newShare(B, m)).rejects.toThrow(/row-level security/);
  });
});
