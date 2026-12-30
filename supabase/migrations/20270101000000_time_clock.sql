-- Time clock. Employees ("crew") are kept apart from the team: they are never in team_members, so nothing that shows
-- jobs' money is open to them. Every time is the server's, and every write goes through a function below.
-- A position is stored only for the moment of clocking in and of clocking out.

create table if not exists public.crew (
  worker uuid primary key references auth.users (id) on delete cascade, -- one employer per person
  owner uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  consent_at timestamptz,
  joined_at timestamptz not null default now(),
  check (worker <> owner)
);
create index if not exists crew_owner on public.crew (owner);
create table if not exists public.crew_invites (
  code text primary key,
  owner uuid not null references auth.users (id) on delete cascade,
  name text not null default '',
  expires_at timestamptz not null default now() + interval '7 days'
);
create table if not exists public.crew_sites (
  owner uuid not null references auth.users (id) on delete cascade,
  job_id text not null check (char_length(job_id) <= 80),
  name text not null check (char_length(name) <= 120),
  address text not null default '' check (char_length(address) <= 200),
  lat double precision,
  lng double precision,
  primary key (owner, job_id)
);
create table if not exists public.time_shifts (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  worker uuid not null references auth.users (id) on delete cascade,
  worker_name text not null,
  job_id text not null default '',
  job_name text not null,
  job_address text not null default '',
  job_lat double precision, job_lng double precision,
  started_at timestamptz not null default now(),
  start_lat double precision, start_lng double precision, start_acc double precision,
  ended_at timestamptz,
  end_lat double precision, end_lng double precision, end_acc double precision,
  break_started_at timestamptz,
  break_seconds int not null default 0
);
create unique index if not exists time_shifts_one_open on public.time_shifts (worker) where ended_at is null;
create index if not exists time_shifts_owner on public.time_shifts (owner, started_at desc);

alter table public.crew enable row level security;
alter table public.crew_invites enable row level security;
alter table public.crew_sites enable row level security;
alter table public.time_shifts enable row level security;
revoke all on public.crew, public.crew_invites, public.crew_sites, public.time_shifts from anon, authenticated;
grant select on public.crew_sites, public.time_shifts to authenticated;
grant select on public.time_shifts to anon; -- no policy lets a signed-out visitor see a row
create policy "time shifts: own or my crew" on public.time_shifts for select using (worker = auth.uid() or owner = auth.uid());
create policy "crew sites: my employer or mine" on public.crew_sites for select
  using (owner = auth.uid() or owner = (select c.owner from public.crew c where c.worker = auth.uid()));
grant select (worker, owner) on public.crew to authenticated;
create policy "crew: my own row" on public.crew for select using (worker = auth.uid());

create or replace function public.my_crew() returns jsonb language sql security definer set search_path = public stable as $$
  select case when c.worker is not null then
    jsonb_build_object('role', 'crew', 'name', c.name, 'consented', c.consent_at is not null)
  else
    jsonb_build_object('role', 'boss', 'consented', true,
      'members', coalesce((select jsonb_agg(jsonb_build_object('worker', m.worker, 'name', m.name) order by m.name) from crew m where m.owner = auth.uid()), '[]'::jsonb),
      'invites', coalesce((select jsonb_agg(jsonb_build_object('code', i.code, 'name', i.name)) from crew_invites i where i.owner = auth.uid() and i.expires_at > now()), '[]'::jsonb))
  end
  from (select 1) x left join crew c on c.worker = auth.uid();
$$;

create or replace function public.crew_invite(p_name text) returns text language plpgsql security definer set search_path = public as $$
declare v_code text;
begin
  if auth.uid() is null then raise exception 'Please sign in.'; end if;
  if exists (select 1 from crew where worker = auth.uid()) then raise exception 'You are an employee of another company.'; end if;
  if exists (select 1 from team_members where member = auth.uid()) then raise exception 'Only the owner of the team can add employees.'; end if;
  if (select count(*) from crew where owner = auth.uid()) + (select count(*) from crew_invites where owner = auth.uid() and expires_at > now()) >= 50 then raise exception 'That is the most employees one company can have.'; end if;
  v_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  insert into crew_invites (code, owner, name) values (v_code, auth.uid(), left(coalesce(p_name, ''), 60));
  return v_code;
end $$;
create or replace function public.crew_cancel(p_code text) returns void language sql security definer set search_path = public as $$
  delete from crew_invites where code = p_code and owner = auth.uid();
$$;
create or replace function public.crew_join(p_code text, p_name text) returns void language plpgsql security definer set search_path = public as $$
declare inv crew_invites;
begin
  if auth.uid() is null then raise exception 'Please sign in.'; end if;
  delete from crew_invites where code = upper(trim(p_code)) and expires_at > now() and owner <> auth.uid() returning * into inv;
  if inv.code is null then raise exception 'That code is not right or has expired.'; end if;
  if exists (select 1 from crew where worker = auth.uid()) then raise exception 'You already work for a company. Leave it first.'; end if;
  if exists (select 1 from crew where owner = auth.uid()) then raise exception 'Your account has employees of its own.'; end if;
  if exists (select 1 from team_members where member = auth.uid() or owner = auth.uid()) then raise exception 'This account is on a team. Use another email for the time clock.'; end if;
  insert into crew (worker, owner, name) values (auth.uid(), inv.owner, coalesce(nullif(trim(left(p_name, 60)), ''), nullif(inv.name, ''), 'Employee'));
end $$;
create or replace function public.crew_consent() returns void language sql security definer set search_path = public as $$
  update crew set consent_at = now() where worker = auth.uid() and consent_at is null;
$$;
-- Leaving or being removed closes an open shift, so it cannot run on for ever.
create or replace function public.crew_end(p_worker uuid, p_owner uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from crew where worker = p_worker and owner = p_owner) then return; end if;
  update time_shifts set ended_at = now(), break_started_at = null where worker = p_worker and owner = p_owner and ended_at is null;
  delete from crew where worker = p_worker and owner = p_owner;
end $$;
create or replace function public.crew_remove(p_worker uuid) returns void language sql security definer set search_path = public as $$
  select crew_end(p_worker, auth.uid());
$$;
create or replace function public.crew_leave() returns void language sql security definer set search_path = public as $$
  select crew_end(auth.uid(), (select owner from crew where worker = auth.uid()));
$$;

-- The boss's list of jobs for the clock: names, addresses and map points. Always the caller's own list.
create or replace function public.crew_sites_set(p_sites jsonb) returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or jsonb_typeof(p_sites) <> 'array' or jsonb_array_length(p_sites) > 300 then raise exception 'Bad request'; end if;
  delete from crew_sites where owner = auth.uid();
  insert into crew_sites (owner, job_id, name, address, lat, lng)
    select distinct on (left(s->>'id', 80)) auth.uid(), left(s->>'id', 80), left(coalesce(s->>'name', ''), 120), left(coalesce(s->>'address', ''), 200), (s->>'lat')::double precision, (s->>'lng')::double precision
      from jsonb_array_elements(p_sites) s where coalesce(s->>'id', '') <> '';
end $$;

create or replace function public.clock_in(p_job text, p_job_name text, p_lat double precision, p_lng double precision, p_acc double precision)
returns uuid language plpgsql security definer set search_path = public as $$
declare c crew; v_owner uuid; v_name text; site crew_sites; v_id uuid;
begin
  if auth.uid() is null then raise exception 'Please sign in.'; end if;
  select * into c from crew where worker = auth.uid();
  if c.worker is not null and c.consent_at is null then raise exception 'Please agree to the location notice first.'; end if;
  v_owner := coalesce(c.owner, auth.uid()); v_name := coalesce(c.name, 'Owner');
  if exists (select 1 from time_shifts where worker = auth.uid() and ended_at is null) then raise exception 'You are already clocked in.'; end if;
  select * into site from crew_sites where owner = v_owner and job_id = p_job;
  insert into time_shifts (owner, worker, worker_name, job_id, job_name, job_address, job_lat, job_lng, start_lat, start_lng, start_acc)
    values (v_owner, auth.uid(), v_name, left(coalesce(p_job, ''), 80), left(coalesce(site.name, p_job_name, 'Work'), 120), coalesce(site.address, ''), site.lat, site.lng, p_lat, p_lng, p_acc)
    returning id into v_id;
  return v_id;
end $$;
-- Starts a break, or ends the one running.
create or replace function public.clock_break() returns void language sql security definer set search_path = public as $$
  update time_shifts set
    break_seconds = break_seconds + case when break_started_at is null then 0 else extract(epoch from now() - break_started_at)::int end,
    break_started_at = case when break_started_at is null then now() end
  where worker = auth.uid() and ended_at is null;
$$;
create or replace function public.clock_out(p_lat double precision, p_lng double precision, p_acc double precision) returns void language sql security definer set search_path = public as $$
  update time_shifts set ended_at = now(), end_lat = p_lat, end_lng = p_lng, end_acc = p_acc,
    break_seconds = break_seconds + case when break_started_at is null then 0 else extract(epoch from now() - break_started_at)::int end,
    break_started_at = null
  where worker = auth.uid() and ended_at is null;
$$;

revoke all on function public.my_crew(), public.crew_invite(text), public.crew_cancel(text), public.crew_join(text, text), public.crew_consent(),
  public.crew_end(uuid, uuid), public.crew_remove(uuid), public.crew_leave(), public.crew_sites_set(jsonb),
  public.clock_in(text, text, double precision, double precision, double precision), public.clock_break(),
  public.clock_out(double precision, double precision, double precision) from public, anon, authenticated;
grant execute on function public.my_crew(), public.crew_invite(text), public.crew_cancel(text), public.crew_join(text, text), public.crew_consent(),
  public.crew_remove(uuid), public.crew_leave(), public.crew_sites_set(jsonb),
  public.clock_in(text, text, double precision, double precision, double precision), public.clock_break(),
  public.clock_out(double precision, double precision, double precision) to authenticated;

-- Lets the app show "3D from drawings" to the accounts trying it (the server still checks every read).
create or replace function public.can_try_3d() returns boolean language plpgsql security definer set search_path = public stable as $$
begin
  if to_regclass('public.house_testers') is null then return false; end if;
  return exists (select 1 from public.house_testers where user_id = auth.uid());
end $$;
revoke all on function public.can_try_3d() from public, anon;
grant execute on function public.can_try_3d() to authenticated;
