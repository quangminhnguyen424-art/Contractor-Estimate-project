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
