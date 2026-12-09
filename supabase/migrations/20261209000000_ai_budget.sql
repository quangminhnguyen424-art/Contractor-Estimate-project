-- The AI budget guard. The ai function adds what every Claude call cost to this month's row; once the month's
-- budget is spent, accounts that do not pay yet (the beta, free trials) wait for the 1st. Paying accounts keep AI.
-- Budget for a month = ai_budget_base + ai_budget_per_payer × paying subscribers. 0 and 0 = guard off.
--   update public.app_settings set ai_budget_base = 40, ai_budget_per_payer = 5;
-- This month so far:
--   select * from public.ai_spend order by month desc;

alter table public.app_settings add column if not exists ai_budget_base numeric not null default 25;
alter table public.app_settings add column if not exists ai_budget_per_payer numeric not null default 5;

create table if not exists public.ai_spend (
  month date primary key,
  usd numeric not null default 0,
  requests int not null default 0
);
alter table public.ai_spend enable row level security; -- no policies: only the server reads or writes it

create or replace function public.add_ai_spend(p_usd numeric)
returns void language sql security definer set search_path = public as $$
  insert into public.ai_spend (month, usd, requests) values (date_trunc('month', now())::date, greatest(p_usd, 0), 1)
  on conflict (month) do update set usd = public.ai_spend.usd + greatest(p_usd, 0), requests = public.ai_spend.requests + 1;
$$;
revoke all on function public.add_ai_spend(numeric) from public, anon, authenticated;

-- What the guard needs in one call. paying = this account's subscription has been charged (or was given by hand).
-- payers = subscriptions that bring money in now; plans given by hand and free trials do not raise the budget.
create or replace function public.ai_budget_state(p_user uuid)
returns json language sql security definer set search_path = public as $$
  select json_build_object(
    'spent', coalesce((select usd from public.ai_spend where month = date_trunc('month', now())::date), 0),
    'base', s.ai_budget_base,
    'per_payer', s.ai_budget_per_payer,
    'payers', (select count(*) from public.plans p where p.plan in ('starter', 'pro', 'team')
                 and p.status in ('active', 'past_due') and (p.paid_until is null or p.paid_until > now())),
    'paying', exists (select 1 from public.plans p where p.user_id = p_user and p.plan in ('starter', 'pro', 'team')
                 and (p.status = 'manual' or (p.status in ('active', 'past_due') and (p.paid_until is null or p.paid_until > now()))))
  ) from public.app_settings s where s.id;
$$;
revoke all on function public.ai_budget_state(uuid) from public, anon, authenticated;
