-- The Ultra plan: everything in Team, 10 people, more drawing sets. Replaces the earlier versions of these rules.
alter table public.plans drop constraint if exists plans_plan_check;
alter table public.plans add constraint plans_plan_check check (plan in ('none', 'free', 'starter', 'pro', 'team', 'ultra'));

create or replace function public.plan_for(p_user uuid)
returns text language plpgsql security definer set search_path = public as $$
declare r public.plans; on_ boolean; o uuid;
begin
  select plans_on into on_ from public.app_settings where id;
  if not coalesce(on_, false) then return 'beta'; end if;
  select owner into o from public.team_members where member = p_user;
  if o is not null then
    return case when public.plan_for(o) in ('team', 'ultra') then public.plan_for(o) else 'free' end;
  end if;
  insert into public.plans (user_id) values (p_user) on conflict (user_id) do nothing;
  select * into r from public.plans where user_id = p_user;
  if r.plan in ('starter', 'pro', 'team', 'ultra')
     and (r.status = 'manual' or (r.status in ('trialing', 'active', 'past_due') and (r.paid_until is null or r.paid_until > now()))) then
    return r.plan;
  end if;
  if r.plan = 'none' then return 'none'; end if;
  return 'free';
end $$;

create or replace function public.create_team_invite(p_email text)
returns text language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c text; seats int;
begin
  if me is null then raise exception 'sign in first'; end if;
  if exists (select 1 from public.team_members where member = me) then raise exception 'You are on another company''s team. Leave it first to make your own.'; end if;
  if public.plan_for(me) not in ('team', 'ultra', 'beta') then raise exception 'Sharing your account needs the Team plan.'; end if;
  p_email := lower(trim(p_email));
  if p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Enter a valid email.'; end if;
  if p_email = lower(coalesce(auth.jwt() ->> 'email', '')) then raise exception 'That is your own email.'; end if;
  delete from public.team_invites where owner = me and (expires_at < now() or email = p_email);
  select (select count(*) from public.team_members where owner = me) + (select count(*) from public.team_invites where owner = me) into seats;
  if seats >= (case when public.plan_for(me) = 'ultra' then 9 else 2 end) then raise exception 'Your team is full. Remove someone or cancel an invite first.'; end if;
  c := upper(encode(extensions.gen_random_bytes(4), 'hex'));
  insert into public.team_invites (code, owner, email) values (c, me, p_email);
  return c;
end $$;

create or replace function public.join_team(p_code text)
returns uuid language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); inv public.team_invites; mail text := lower(coalesce(auth.jwt() ->> 'email', ''));
begin
  if me is null then raise exception 'sign in first'; end if;
  select * into inv from public.team_invites where code = upper(trim(p_code)) and expires_at > now();
  if inv.code is null then raise exception 'That code is not right or has expired. Ask for a new invite.'; end if;
  if inv.email <> mail then raise exception 'This invite is for %. Log in with that email to join.', inv.email; end if;
  if inv.owner = me then raise exception 'That is your own invite.'; end if;
  if exists (select 1 from public.team_members where member = me) then raise exception 'You are already on a team. Leave it first.'; end if;
  if exists (select 1 from public.team_members where owner = me) then raise exception 'Your own account has people on it. Remove them first.'; end if;
  if (select count(*) from public.team_members where owner = inv.owner) >= (case when public.plan_for(inv.owner) = 'ultra' then 9 else 2 end) then raise exception 'That team is full.'; end if;
  insert into public.team_members (member, owner, email) values (me, inv.owner, mail);
  delete from public.team_invites where code = inv.code;
  return inv.owner;
end $$;

create or replace function public.ai_budget_state(p_user uuid)
returns json language sql security definer set search_path = public as $$
  select json_build_object(
    'spent', coalesce((select usd from public.ai_spend where month = date_trunc('month', now())::date), 0),
    'base', s.ai_budget_base,
    'per_payer', s.ai_budget_per_payer,
    'payers', (select count(*) from public.plans p where p.plan in ('starter', 'pro', 'team', 'ultra')
                 and p.status in ('active', 'past_due') and (p.paid_until is null or p.paid_until > now())),
    'paying', exists (select 1 from public.plans p where p.user_id = p_user and p.plan in ('starter', 'pro', 'team', 'ultra')
                 and (p.status = 'manual' or (p.status in ('active', 'past_due') and (p.paid_until is null or p.paid_until > now()))))
  ) from public.app_settings s where s.id;
$$;
