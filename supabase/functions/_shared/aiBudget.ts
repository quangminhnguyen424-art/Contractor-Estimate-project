// The AI budget guard. The server adds up what every Claude call really cost this month; once the month's
// budget is spent, accounts that do not pay yet (the beta, free trials) wait for the 1st and paying accounts keep AI.
// The budget is a base amount plus an amount for every paying subscriber, so it grows as the income does.
// No Deno or Supabase imports here: the app's test suite runs this file too.

export type Usage = {
  input_tokens?: number;
  output_tokens?: number;
  cache_creation_input_tokens?: number;
  cache_read_input_tokens?: number;
};

/** US dollars per million tokens. */
export type Prices = { input: number; output: number; cacheWrite: number; cacheRead: number };

/** Claude Sonnet 5.5 list prices (checked December 2026). Change these with the model. */
export const SONNET_PRICES: Prices = { input: 2, output: 10, cacheWrite: 2.5, cacheRead: 0.2 };

/**
 * The prices both functions charge a call at: the listed prices, with input and output replaced by AI_PRICE_IN and
 * AI_PRICE_OUT when those hold a number above zero. `env` is how a setting is read (on the server, `Deno.env.get`).
 */
export function pricesFromEnv(env: (name: string) => string | undefined): Prices {
  const price = (name: string, listed: number): number => {
    const text = (env(name) ?? '').trim();
    const v = text ? Number(text) : Number.NaN;
    return Number.isFinite(v) && v > 0 ? v : listed;
  };
  return { ...SONNET_PRICES, input: price('AI_PRICE_IN', SONNET_PRICES.input), output: price('AI_PRICE_OUT', SONNET_PRICES.output) };
}

/** Claude Haiku 5.5 list prices for prompts up to 100,000 tokens (checked December 2026); every Studwise prompt is far below that. */
export const HAIKU_PRICES: Prices = { input: 0.1, output: 0.5, cacheWrite: 0.125, cacheRead: 0.01 };

type Env = (name: string) => string | undefined;
const isFast = (tier: unknown) => tier === 'fast';

/**
 * The model for a request. The app only says "fast" (simple work: picking a job type, translating, short write-ups)
 * or nothing; it can never name a model, so nobody can make the server run a costlier one.
 */
export function modelFor(tier: unknown, env: Env): string {
  return isFast(tier) ? (env('AI_MODEL_FAST') ?? '').trim() || 'claude-haiku-5-5' : (env('AI_MODEL') ?? '').trim() || 'claude-sonnet-5-5';
}

/** What that model costs, so the month's AI spend counts each call at its own price. */
export function pricesFor(tier: unknown, env: Env): Prices {
  if (!isFast(tier)) return pricesFromEnv(env);
  const price = (name: string, listed: number): number => {
    const v = Number((env(name) ?? '').trim() || Number.NaN);
    return Number.isFinite(v) && v > 0 ? v : listed;
  };
  return { ...HAIKU_PRICES, input: price('AI_FAST_PRICE_IN', HAIKU_PRICES.input), output: price('AI_FAST_PRICE_OUT', HAIKU_PRICES.output) };
}

const n = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : 0);

/** What one Claude call cost, in US dollars. */
export function costUsd(usage: Usage | null | undefined, prices: Prices): number {
  if (!usage) return 0;
  return (
    n(usage.input_tokens) * prices.input +
    n(usage.output_tokens) * prices.output +
    n(usage.cache_creation_input_tokens) * prices.cacheWrite +
    n(usage.cache_read_input_tokens) * prices.cacheRead
  ) / 1_000_000;
}

/** The usage block of Claude's answer, or null when the answer has none. */
export function usageFrom(responseText: string): Usage | null {
  try {
    const u = JSON.parse(responseText)?.usage;
    return u && typeof u === 'object' ? (u as Usage) : null;
  } catch {
    return null;
  }
}

/** This month's AI budget in US dollars. */
export function monthBudgetUsd(s: { base: number; perPayer: number; payers: number }): number {
  return n(s.base) + n(s.perPayer) * Math.floor(n(s.payers));
}

/** Whether this account may use AI now. A budget of 0 switches the guard off. */
export function budgetAllows(s: { paying: boolean; spent: number; budget: number }): boolean {
  if (s.paying || s.budget <= 0) return true;
  return s.spent < s.budget;
}

/** What a stopped account reads. `plan` is what plan_for returned. */
export function pausedMessage(plan: string): string {
  if (plan === 'beta') return 'Studwise AI is resting until the 1st of next month. Everything else keeps working: Quick price, quotes, signing and invoices.';
  return 'Studwise AI is paused for free trials until the 1st of next month, or from your first payment. Everything else keeps working.';
}
