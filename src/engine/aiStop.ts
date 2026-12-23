// Why Studwise AI is stopped, in the app's own words (so each language gets its own sentence).
// The server sends a `code` with its English sentence; the app keeps the code and never shows the server's English for it.

export const AI_STOP = {
  ai_budget: 'Studwise AI is paused on free trials until the 1st, or until your first payment goes through. Everything else keeps working.',
  no_plan: 'Pick a plan to start your 14-day free trial: Me → Your plan.',
  free_plan: 'Studwise AI is part of Starter, Pro and Team. Your Free plan keeps everything else: Quick price, quotes, signing and invoices.',
  generic: 'Studwise AI is not available right now. Quick price, quotes, signing and invoices keep working.',
} as const;

/** The sentence for a server `code`; a code we do not know (or none) gets the generic one. */
export function aiStopSentence(code: string | undefined | null): string {
  return code === 'ai_budget' || code === 'no_plan' || code === 'free_plan' ? AI_STOP[code] : AI_STOP.generic;
}

/** AI is stopped for a reason the server named: callers show `message` (already the app's sentence) and offer the way out. */
export class AiStopError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(aiStopSentence(code));
    this.code = code;
  }
}
