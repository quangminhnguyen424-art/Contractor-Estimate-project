// The right model for the job: the small fast model for simple work (picking a job type, translating, short
// write-ups), the strong one for estimates, photos and anything a client reads as a price.
import { afterEach, describe, expect, it, vi } from 'vitest';

import { costUsd, HAIKU_PRICES, modelFor, pricesFor, SONNET_PRICES } from '../../supabase/functions/_shared/aiBudget';
import { CLAUDE_MODEL, CLAUDE_MODEL_FAST, directClaudeAI, pickJobType, type AiTier, type EstimatorAI } from './ai';
import { translateAll, writeDailyLog } from './siteAI';

const env = (o: Record<string, string>) => (k: string) => o[k];

describe('server: modelFor', () => {
  it('uses the fast model only when the app asks for the fast tier', () => {
    expect(modelFor('fast', env({}))).toBe('claude-haiku-5-5');
    expect(modelFor('smart', env({}))).toBe('claude-sonnet-5-5');
    expect(modelFor(undefined, env({}))).toBe('claude-sonnet-5-5');
  });
  it('never takes a model name from the app', () => {
    expect(modelFor('claude-opus-5-5', env({}))).toBe('claude-sonnet-5-5');
    expect(modelFor({ model: 'x' }, env({}))).toBe('claude-sonnet-5-5');
  });
  it('lets the server settings name both models', () => {
    expect(modelFor('fast', env({ AI_MODEL_FAST: 'm-fast' }))).toBe('m-fast');
    expect(modelFor('smart', env({ AI_MODEL: 'm-smart' }))).toBe('m-smart');
  });
});

describe('server: pricesFor', () => {
  it('counts a fast call at the fast model\'s price', () => {
    expect(costUsd({ input_tokens: 1_000_000, output_tokens: 1_000_000 }, pricesFor('fast', env({})))).toBeCloseTo(0.6, 6);
    expect(pricesFor('fast', env({}))).toEqual(HAIKU_PRICES);
  });
  it('counts everything else at the strong model\'s price', () => {
    expect(pricesFor('smart', env({}))).toEqual(SONNET_PRICES);
    expect(pricesFor(undefined, env({ AI_PRICE_IN: '3' })).input).toBe(3);
  });
  it('does not apply the strong model\'s price settings to fast calls', () => {
    expect(pricesFor('fast', env({ AI_PRICE_IN: '3', AI_PRICE_OUT: '15' }))).toEqual(HAIKU_PRICES);
    expect(pricesFor('fast', env({ AI_FAST_PRICE_IN: '0.2' })).input).toBe(0.2);
  });
});

describe('app: which tier each call asks for', () => {
  afterEach(() => vi.unstubAllGlobals());
  const bodies: Record<string, unknown>[] = [];
  const stub = () => {
    bodies.length = 0;
    vi.stubGlobal('fetch', vi.fn(async (_url: string, init: { body: string }) => {
      bodies.push(JSON.parse(init.body));
      return new Response(JSON.stringify({ content: [{ type: 'text', text: '{}' }], stop_reason: 'end_turn' }), { status: 200 });
    }));
  };
  const cloud = { proxyUrl: 'https://x.test/ai', anonKey: 'a', getToken: async () => 't' };

  it('sends the tier to the Studwise server, and no model name', async () => {
    stub();
    await directClaudeAI(cloud).complete('hi', undefined, 50, 'fast');
    expect(bodies[0].tier).toBe('fast');
    expect(bodies[0].model).toBeUndefined();
  });
  it('asks for the strong model by default', async () => {
    stub();
    await directClaudeAI(cloud).complete('hi');
    expect(bodies[0].tier).toBe('smart');
  });
  it('with the contractor\'s own key, picks the model itself', async () => {
    stub();
    await directClaudeAI('sk-test').complete('hi', undefined, 50, 'fast');
    await directClaudeAI('sk-test').complete('hi');
    expect(bodies.map((b) => b.model)).toEqual([CLAUDE_MODEL_FAST, CLAUDE_MODEL]);
  });
  it('reads a past job with the fast model', async () => {
    stub();
    await directClaudeAI(cloud).extractPastJob('kitchen 2019, $42k');
    expect(bodies[0].tier).toBe('fast');
  });

  const spy = () => {
    const tiers: (AiTier | undefined)[] = [];
    const ai = { complete: async (_p: string, _i?: unknown, _m?: number, tier?: AiTier) => { tiers.push(tier); return '["a"]'; } } as unknown as EstimatorAI;
    return { ai, tiers };
  };
  it('picks the job type with the fast model', async () => {
    const { ai, tiers } = spy();
    await pickJobType(ai, 'new roof', [{ id: 'roofing', name: 'Roof replacement' }]);
    expect(tiers).toEqual(['fast']);
  });
  it('translates with the fast model', async () => {
    const { ai, tiers } = spy();
    await translateAll(ai, ['Demo the tub'], 'es');
    expect(tiers).toEqual(['fast']);
  });
  it('writes the daily log with the fast model', async () => {
    const { ai, tiers } = spy();
    await writeDailyLog(ai, { rooms: [], name: 'Job' } as never, '2026-12-24').catch(() => {});
    expect(tiers[0]).toBe('fast');
  });
});
