import { afterEach, describe, expect, it, vi } from 'vitest';
import { directClaudeAI } from './ai';
import { AI_STOP, AiStopError, aiStopSentence } from './aiStop';

// The server says why AI is stopped with a `code`; the app shows its own sentence (which gets translated), never the server's English.
describe('the sentence for a stopped AI', () => {
  it('has one sentence for each known code', () => {
    for (const code of ['ai_budget', 'no_plan', 'free_plan'])
      expect(aiStopSentence(code), code).toBe(AI_STOP[code as 'ai_budget']);
  });
  it('the sentences differ and none is the generic one', () => {
    const s = new Set([AI_STOP.ai_budget, AI_STOP.no_plan, AI_STOP.free_plan, AI_STOP.generic]);
    expect(s.size).toBe(4);
  });
  it('an unknown or missing code gives the generic sentence', () => {
    expect(aiStopSentence('something_new')).toBe(AI_STOP.generic);
    expect(aiStopSentence(undefined)).toBe(AI_STOP.generic);
  });
  it('the paused-trial sentence says what keeps working', () => {
    expect(AI_STOP.ai_budget).toBe('Studwise AI is paused on free trials until the 1st, or until your first payment goes through. Everything else keeps working.');
  });
});

describe('the cloud reply that stops AI', () => {
  afterEach(() => vi.unstubAllGlobals());
  const cloud = { proxyUrl: 'https://x.test/ai', anonKey: 'k', getToken: async () => 'tok' };
  const reply = (status: number, body: unknown) => vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(body), { status })));
  const ask = () => directClaudeAI(cloud).chat([{ role: 'user', content: 'hi' }], 'sys');

  it('keeps the code and shows the app sentence, not the server English', async () => {
    reply(429, { error: 'Studwise AI is paused for the month (server English).', code: 'ai_budget' });
    const e = await ask().catch((x) => x);
    expect(e).toBeInstanceOf(AiStopError);
    expect(e.code).toBe('ai_budget');
    expect(e.message).toBe(AI_STOP.ai_budget);
  });
  it('maps no_plan and free_plan the same way', async () => {
    reply(402, { error: 'Pick a plan (server English).', code: 'no_plan' });
    expect((await ask().catch((x) => x)).message).toBe(AI_STOP.no_plan);
    reply(402, { error: 'Studwise AI is part of Starter (server English).', code: 'free_plan' });
    expect((await ask().catch((x) => x)).message).toBe(AI_STOP.free_plan);
  });
  it('an unknown code never shows the server sentence', async () => {
    reply(402, { error: 'Brand new server English.', code: 'new_reason' });
    const e = await ask().catch((x) => x);
    expect(e).toBeInstanceOf(AiStopError);
    expect(e.message).toBe(AI_STOP.generic);
  });
  it('a reply with no code (a day used up, a busy server) keeps today\'s behaviour', async () => {
    reply(429, { error: "Today's AI limit is used up. It resets tomorrow." });
    const e = await ask().catch((x) => x);
    expect(e).not.toBeInstanceOf(AiStopError);
    expect(e.message).toBe("Today's AI limit is used up. It resets tomorrow.");
  });
});
