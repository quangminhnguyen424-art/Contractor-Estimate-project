// The `house` function without its wiring: who may read a drawing set, the budget guard, the call to Claude and what
// it cost. Everything it touches (sign-in, database, network) is handed in, so the tests run it with nothing real.
import { budgetAllows, costUsd, monthBudgetUsd, modelFor, pausedMessage, pricesFor, usageFrom } from './aiBudget.ts';
import { cors, json } from './http.ts';
import { houseBody, MAX_BODY, readRequest, readsFor, STEPS } from './houseRead.ts';

type Rpc = (name: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown; error: unknown }>;
export interface HouseDeps {
  env: (name: string) => string | undefined;
  /** The signed-in account's id, or null. */
  user: (req: Request) => Promise<string | null>;
  rpc: Rpc;
  fetch: typeof fetch;
  wait?: (ms: number) => Promise<void>;
}
const TIMEOUT_MS = 140_000; // the platform closes a request that says nothing for 150 seconds

export async function handleHouse(req: Request, d: HouseDeps): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const key = d.env('ANTHROPIC_API_KEY') ?? '';
  // Off until the owner switches it on: HOUSE_3D_ON=1 is everyone; until then only the accounts in house_testers.
  const off = () => json({ error: 'Reading drawings is not switched on yet.', code: 'off' }, 503);
  if (!key) return off();
  const user = await d.user(req);
  if (!user) return json({ error: 'Please sign in again.' }, 401);
  if (d.env('HOUSE_3D_ON') !== '1' && (await d.rpc('house_tester', { p_user: user })).data !== true) return off();

  const text = await req.text();
  if (text.length > MAX_BODY) return json({ error: 'That is too much to send at once. Pick fewer pages.' }, 413);
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return json({ error: 'Bad request' }, 400); }
  const r = readRequest(raw);
  if (typeof r === 'string') return json({ error: r }, 400);

  // This is the costliest thing the app does, so any check that fails to answer stops it.
  const plan = await d.rpc('plan_for', { p_user: user });
  if (plan.error) return json({ error: 'Usage check failed. Try again.' }, 500);
  const limit = readsFor(String(plan.data), d.env);
  if (!limit) return json({ error: '3D from drawings is part of Pro and Team.', code: 'plan' }, 402);
  const state = await d.rpc('ai_budget_state', { p_user: user });
  if (state.error || !state.data) return json({ error: 'Usage check failed. Try again.' }, 500);
  const b = state.data as Record<string, unknown>;
  const budget = monthBudgetUsd({ base: Number(b.base), perPayer: Number(b.per_payer), payers: Number(b.payers) });
  if (!budgetAllows({ paying: b.paying === true, spent: Number(b.spent), budget })) return json({ error: pausedMessage(String(plan.data)), code: 'ai_budget' }, 429);

  // The first call opens a read (one of the month's); the later ones belong to it and each step has its own cap.
  const s = STEPS[r.step];
  const step = await d.rpc('house_read_step', { p_user: user, p_read: r.read ?? null, p_step: r.step, p_step_limit: s.perRead, p_month_limit: limit });
  if (step.error) return json({ error: 'Usage check failed. Try again.' }, 500);
  if (typeof step.data !== 'string') return json({ error: r.read ? 'This drawing set was read as many times as it can be. Correct the rest by hand.' : `You have read ${limit} drawing sets this month. It starts again on the 1st.`, code: 'limit' }, 429);
  const read = step.data;

  const body = JSON.stringify(houseBody(r, modelFor(s.tier, d.env)));
  const started = Date.now(); let res: Response | null = null;
  // Busy (429, 529, 5xx) is worth one more try; a timeout is not, it may already have been paid for.
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await (d.wait ?? ((ms) => new Promise<void>((f) => setTimeout(f, ms))))(2000);
    const left = TIMEOUT_MS - (Date.now() - started);
    try {
      res = await d.fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' }, body, signal: AbortSignal.timeout(Math.max(1000, left)) });
    } catch { res = null; break; }
    if (res.status !== 429 && res.status !== 529 && res.status < 500) break;
  }
  if (!res) return json({ error: 'The AI did not answer in time. Try again.', read }, 504);
  const answer = await res.text();
  if (!res.ok) return json({ error: res.status === 429 || res.status >= 500 ? 'The AI is very busy right now. Try again in a minute.' : 'The AI could not read these pages. Try a clearer file.', read }, res.status === 429 || res.status >= 500 ? 503 : 502);
  const usd = costUsd(usageFrom(answer), pricesFor(s.tier, d.env));
  if (usd > 0) await Promise.resolve(d.rpc('add_ai_spend', { p_usd: usd })).catch(() => {});
  let said: { content?: { type: string; text?: string }[]; stop_reason?: string };
  try { said = JSON.parse(answer); } catch { return json({ error: 'The AI could not read these pages. Try again.', read }, 502); }
  if (said.stop_reason === 'max_tokens') return json({ error: 'This sheet has more on it than can be read at once. Pick a page with only one floor plan.', read }, 502);
  if (said.stop_reason === 'refusal') return json({ error: 'The AI would not read these pages. Pick other pages.', read }, 502);
  return json({ read, text: (said.content ?? []).filter((c) => c.type === 'text').map((c) => c.text ?? '').join('') });
}
