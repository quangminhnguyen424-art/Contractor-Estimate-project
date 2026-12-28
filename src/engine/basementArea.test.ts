import { describe, expect, it } from 'vitest';
import { buildEstimate, type EstimateInput } from './estimator';
import { defaultAnswers, jobType } from './jobTypes';

const DEFAULT_TOTAL = 59635.87; // measured before the change
const input = (answers: Record<string, number | string | boolean>): EstimateInput => ({
  jobTypeId: 'basement', mode: 'detailed', finish: 'mid', answers, customItems: [],
  markupPct: 20, minMarkupPct: 15, salesTaxPct: 10.4, priceBook: { labor: {}, materials: {} }, presets: {}, pastJobs: [],
});
const lines = (sizeSf?: number) => {
  const a: Record<string, number | string | boolean> = { ...defaultAnswers('basement') };
  if (sizeSf === undefined) delete a.sizeSf; else a.sizeSf = sizeSf;
  return jobType('basement').scope(a);
};
const qty = (l: { assemblyId: string; qty: number }[], id: string) => l.find((x) => x.assemblyId === id)?.qty;

describe('basement area being converted (backlog 30)', () => {
  it('the default job (600 SF) keeps its lines and its total to the dollar', () => {
    const l = lines(600);
    expect(qty(l, 'site_protection')).toBe(1);
    expect(qty(l, 'cleanup_final')).toBe(1);
    expect(buildEstimate(input(defaultAnswers('basement'))).total).toBe(DEFAULT_TOTAL);
  });
  it('site protection and final cleanup scale with the floor above 600 SF', () => {
    for (const [sf, q] of [[300, 1], [600, 1], [601, 2], [1200, 2], [2000, 4]] as const) {
      const l = lines(sf);
      expect(qty(l, 'site_protection'), `${sf} SF`).toBe(q);
      expect(qty(l, 'cleanup_final'), `${sf} SF`).toBe(q);
    }
  });
  it('no other line changes when only the area changes', () => {
    const other = (l: { assemblyId: string; qty: number }[]) => l.filter((x) => !['site_protection', 'cleanup_final'].includes(x.assemblyId));
    expect(other(lines(1200))).toEqual(other(lines(600)));
  });
  it('the price moves with the area answer', () => {
    const at = (sf: number) => buildEstimate(input({ ...defaultAnswers('basement'), sizeSf: sf })).total;
    expect(at(1200)).toBeGreaterThan(at(600));
    expect(at(300)).toBe(at(600));
  });
  it('a saved estimate with no area answer is read as 600 SF', () => {
    expect(lines(undefined)).toEqual(lines(600));
  });
});
