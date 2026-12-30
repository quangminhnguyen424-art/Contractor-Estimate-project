-- Accounts that may try 3D from drawings before it is switched on for everyone. Only the server reads it;
-- rows are added by hand. No policy on purpose: signed-in users cannot see or change it.
create table if not exists public.house_testers (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.house_testers enable row level security;
revoke all on public.house_testers from anon, authenticated;

create or replace function public.house_tester(p_user uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.house_testers where user_id = p_user);
$$;
revoke all on function public.house_tester(uuid) from public, anon, authenticated;
grant execute on function public.house_tester(uuid) to service_role;
