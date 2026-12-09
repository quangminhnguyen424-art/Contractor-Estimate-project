// The AI budget guard: what a Claude call cost, this month's budget, and who keeps AI once it is spent.
import { describe, expect, it } from 'vitest';

import { budgetAllows, costUsd, monthBudgetUsd, pausedMessage, SONNET_PRICES, usageFrom } from '../../supabase/functions/_shared/aiBudget';

describe('costUsd', () => {
  it('prices input and output tokens per million', () => {
    expect(costUsd({ input_tokens: 1_000_000, output_tokens: 1_000_000 }, SONNET_PRICES)).toBeCloseTo(12, 6);
  });
  it('prices a typical estimate request', () => {
    // 6,000 tokens in, 1,500 out = $0.012 + $0.015
    expect(costUsd({ input_tokens: 6000, output_tokens: 1500 }, SONNET_PRICES)).toBeCloseTo(0.027, 6);
  });
  it('adds cache writes and cache reads at their own prices', () => {
    expect(costUsd({ cache_creation_input_tokens: 1_000_000, cache_read_input_tokens: 1_000_000 }, SONNET_PRICES)).toBeCloseTo(2.7, 6);
  });
  it('is zero for missing, negative or junk numbers', () => {
    expect(costUsd({}, SONNET_PRICES)).toBe(0);
    expect(costUsd({ input_tokens: -5, output_tokens: Number.NaN }, SONNET_PRICES)).toBe(0);
    expect(costUsd(null, SONNET_PRICES)).toBe(0);
  });
});

describe('usageFrom', () => {
  it("reads the usage block from Claude's answer", () => {
    expect(usageFrom('{"content":[],"usage":{"input_tokens":10,"output_tokens":4}}')).toEqual({ input_tokens: 10, output_tokens: 4 });
  });
  it('is null when there is none or the text is not JSON', () => {
    expect(usageFrom('{"error":{"type":"overloaded_error"}}')).toBeNull();
    expect(usageFrom('<html>bad gateway</html>')).toBeNull();
  });
});

describe('monthBudgetUsd', () => {
  it('is the base amount with nobody paying', () => {
    expect(monthBudgetUsd({ base: 25, perPayer: 5, payers: 0 })).toBe(25);
  });
  it('grows with every paying subscriber', () => {
    expect(monthBudgetUsd({ base: 25, perPayer: 5, payers: 12 })).toBe(85);
  });
  it('ignores negative or junk settings', () => {
    expect(monthBudgetUsd({ base: -3, perPayer: Number.NaN, payers: -2 })).toBe(0);
  });
});

describe('budgetAllows', () => {
  it('lets everyone through while there is budget left', () => {
    expect(budgetAllows({ paying: false, spent: 24.99, budget: 25 })).toBe(true);
  });
  it('stops accounts that do not pay once the budget is spent', () => {
    expect(budgetAllows({ paying: false, spent: 25, budget: 25 })).toBe(false);
    expect(budgetAllows({ paying: false, spent: 31.2, budget: 25 })).toBe(false);
  });
  it('never stops a paying account', () => {
    expect(budgetAllows({ paying: true, spent: 500, budget: 25 })).toBe(true);
  });
  it('a budget of zero means the guard is off', () => {
    expect(budgetAllows({ paying: false, spent: 900, budget: 0 })).toBe(true);
  });
});

describe('pausedMessage', () => {
  it('tells a trial account that paying brings AI back', () => {
    expect(pausedMessage('starter')).toMatch(/first payment/);
  });
  it('tells a beta account when it comes back, with no talk of paying', () => {
    const m = pausedMessage('beta');
    expect(m).toMatch(/1st/);
    expect(m).not.toMatch(/pay/i);
  });
});
