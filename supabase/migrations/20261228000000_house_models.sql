-- 3D from drawings: a contractor's house models, how many drawing sets an account has read, and the link a client opens
-- to see the model, try colors and approve it. The PDF itself is never stored.
-- Models have their own table (not the workspace row) so a phone app that does not know them can never drop them on a sync.

create table if not exists public.house_models (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  estimate_id text check (char_length(estimate_id) <= 80),
  spec jsonb not null check (jsonb_typeof(spec) = 'object' and pg_column_size(spec) < 400000),
  notes jsonb not null default '[]' check (jsonb_typeof(notes) = 'array' and pg_column_size(notes) < 60000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists house_models_owner on public.house_models (owner, updated_at desc);
alter table public.house_models enable row level security;
create policy "own house models: read" on public.house_models for select using ((select auth.uid()) = owner);
create policy "own house models: add" on public.house_models for insert with check ((select auth.uid()) = owner);
create policy "own house models: change" on public.house_models for update using ((select auth.uid()) = owner) with check ((select auth.uid()) = owner);
create policy "own house models: remove" on public.house_models for delete using ((select auth.uid()) = owner);

-- One row per drawing set read by the AI. Only the server writes it; the account can see its own.
create table if not exists public.house_reads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  steps jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists house_reads_user on public.house_reads (user_id, created_at desc);
alter table public.house_reads enable row level security;
create policy "own house reads: read" on public.house_reads for select using ((select auth.uid()) = user_id);

-- Counts one step. Without a read it opens a new one if the month has room; with one it adds to it, within the step's
-- limit and for one day. Returns the read's id, or null when a limit is reached. Two calls at once are counted in turn.
create or replace function public.house_read_step(p_user uuid, p_read uuid, p_step text, p_step_limit int, p_month_limit int)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if p_step not in ('sort', 'level', 'outside') then return null; end if;
  perform pg_advisory_xact_lock(hashtext('house_read:' || p_user::text));
  if p_read is null then
    if (select count(*) from house_reads where user_id = p_user and created_at >= date_trunc('month', now())) >= p_month_limit then return null; end if;
    insert into house_reads (user_id, steps) values (p_user, jsonb_build_object(p_step, 1)) returning id into v_id;
    return v_id;
  end if;
  update house_reads set steps = jsonb_set(steps, array[p_step], to_jsonb(coalesce((steps->>p_step)::int, 0) + 1))
   where id = p_read and user_id = p_user and created_at > now() - interval '1 day' and coalesce((steps->>p_step)::int, 0) < p_step_limit
  returning id into v_id;
  return v_id;
end $$;
revoke all on function public.house_read_step(uuid, uuid, text, int, int) from public, anon, authenticated;

-- What a client sees. A copy of the model as it was sent: later changes by the contractor do not alter what was approved.
create table if not exists public.house_shares (
  id uuid primary key default gen_random_uuid(),
  token text not null unique default encode(extensions.gen_random_bytes(18), 'hex'),
  owner uuid not null references auth.users (id) on delete cascade,
  model_id uuid not null references public.house_models (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  company text not null default '' check (char_length(company) <= 120),
  company_phone text check (char_length(company_phone) <= 40),
  spec jsonb not null check (jsonb_typeof(spec) = 'object' and pg_column_size(spec) < 400000),
  status text not null default 'open' check (status in ('open', 'approved', 'cancelled')),
  approval jsonb,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '60 days'
);
create index if not exists house_shares_owner on public.house_shares (owner, model_id, created_at desc);
alter table public.house_shares enable row level security;
create policy "own house shares: read" on public.house_shares for select using ((select auth.uid()) = owner);
create policy "own house shares: add" on public.house_shares for insert
  with check ((select auth.uid()) = owner and status = 'open' and approval is null and approved_at is null
              and exists (select 1 from public.house_models m where m.id = model_id and m.owner = (select auth.uid())));
create policy "own house shares: remove" on public.house_shares for delete using ((select auth.uid()) = owner);
-- The contractor may only close a link; an approval can be written by the client's page and by nothing else.
create policy "own house shares: cancel" on public.house_shares for update using ((select auth.uid()) = owner and status = 'open') with check ((select auth.uid()) = owner and status = 'cancelled');
revoke update on public.house_shares from anon, authenticated;
grant update (status) on public.house_shares to authenticated;

create or replace function public.get_house_share(p_token text)
returns table (title text, company text, company_phone text, spec jsonb, status text, approval jsonb, approved_at timestamptz, expired boolean)
language sql security definer set search_path = public stable as $$
  select s.title, s.company, s.company_phone, s.spec, s.status,
         case when s.status = 'approved' then jsonb_build_object('name', s.approval->>'name', 'finishes', s.approval->'finishes') end, s.approved_at, s.expires_at < now()
  from public.house_shares s where s.token = p_token and s.status <> 'cancelled' limit 1;
$$;

-- The client approves, once, with the colors on their screen. Kept with it: when, from where, and a fingerprint of the model.
create or replace function public.approve_house(p_token text, p_name text, p_finishes jsonb, p_agree boolean)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  n int;
  hdr json := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json;
begin
  if p_agree is not true or coalesce(length(trim(p_name)), 0) < 2 or length(p_name) > 80 then return false; end if;
  if p_finishes is null or jsonb_typeof(p_finishes) <> 'object' or length(p_finishes::text) > 2000 then return false; end if;
  update public.house_shares s
     set status = 'approved', approved_at = now(),
         approval = jsonb_build_object('name', trim(p_name), 'finishes', p_finishes, 'at', now(),
           'ip', split_part(coalesce(hdr->>'x-forwarded-for', ''), ',', 1), 'userAgent', left(coalesce(hdr->>'user-agent', ''), 300),
           'specSha256', encode(extensions.digest(s.spec::text, 'sha256'), 'hex'))
   where s.token = p_token and s.status = 'open' and s.expires_at > now();
  get diagnostics n = row_count;
  return n = 1;
end $$;
revoke all on function public.get_house_share(text) from public;
revoke all on function public.approve_house(text, text, jsonb, boolean) from public;
grant execute on function public.get_house_share(text) to anon, authenticated;
grant execute on function public.approve_house(text, text, jsonb, boolean) to anon, authenticated;
