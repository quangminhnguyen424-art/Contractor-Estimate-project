// Backlog 20 (doors and trim part): interior painting says what it does about doors and trim.
import { describe, expect, it } from 'vitest';
import { ASSEMBLY_BY_ID } from './catalog';
import { buildEstimate, type EstimateInput } from './estimator';
import { defaultAnswers, JOB_TYPES } from './jobTypes';

const input = (answers: Record<string, string | number | boolean>, rest: Partial<EstimateInput> = {}): EstimateInput => ({
  jobTypeId: 'painting', mode: 'detailed', finish: 'mid', answers: { ...defaultAnswers('painting'), ...answers }, customItems: [],
  markupPct: 20, minMarkupPct: 15, salesTaxPct: 10.4, priceBook: { labor: {}, materials: {} }, presets: {}, pastJobs: [], ...rest,
});
const painting = () => JOB_TYPES.find((j) => j.id === 'painting')!;

describe('interior painting: doors and trim (backlog 20)', () => {
  it('"Doors to paint" is a number question in Scope that defaults to 0', () => {
    expect(painting().questions.find((q) => q.id === 'doors')).toMatchObject({ label: 'Doors to paint', kind: 'number', group: 'Scope', default: 0 });
    expect(defaultAnswers('painting').doors).toBe(0);
  });
  it('with 0 doors (or an old estimate with no answer) the lines are exactly those of today', () => {
    const today = buildEstimate(input({})).lines.map((l) => l.assemblyId);
    expect(today).not.toContain('paint_door');
    const { doors: _doors, ...old } = defaultAnswers('painting');
    expect(buildEstimate({ ...input({}), answers: old }).lines.map((l) => l.assemblyId)).toEqual(today);
  });
  it('paint_door is a price-book task: half the labor of a drywall patch, one fiftieth of a bucket, no primer', () => {
    const d = ASSEMBLY_BY_ID.paint_door;
    expect(d).toMatchObject({ name: 'Paint door and casing, both sides', vi: 'Sơn cửa và nẹp cửa, hai mặt', unit: 'EA', trade: 'painting' });
    expect(d.labor).toBe(ASSEMBLY_BY_ID.drywall_patch.labor / 2);
    expect(d.materials).toEqual([{ materialId: 'paint_5gal', perUnit: 1 / 50 }]);
  });
  it('8 doors: one line of 8, placed after the walls and before the ceilings', () => {
    const r = buildEstimate(input({ doors: 8 }));
    const ids = r.lines.map((l) => l.assemblyId);
    expect(r.lines.filter((l) => l.assemblyId === 'paint_door').map((l) => l.qty)).toEqual([8]);
    expect(ids.indexOf('paint_door')).toBe(ids.indexOf('paint_room') + 1);
    expect(r.lines.find((l) => l.assemblyId === 'paint_room')?.qty).toBe(1200);
  });
  it("the contractor's own price for paint_door wins", () => {
    const r = buildEstimate(input({ doors: 4 }, { priceBook: { labor: { paint_door: 100 }, materials: {} } }));
    expect(r.lines.find((l) => l.assemblyId === 'paint_door')?.labor).toBe(400);
  });
  it('the quote says baseboard, casings and doors are not included unless listed, in Vietnamese too', () => {
    const jt = painting();
    expect(jt.exclusions).toContain('Baseboard, casings and doors unless listed');
    expect(jt.exclusionsVi).toContain('Len chân tường, nẹp và cửa trừ khi có ghi');
    expect(jt.exclusionsVi).toHaveLength(jt.exclusions.length);
  });
  it('paint_room and the primer line are untouched', () => {
    expect(ASSEMBLY_BY_ID.paint_room.materials).toEqual([
      { materialId: 'primer', perUnit: 0.006 }, { materialId: 'paint_5gal', perUnit: 0.0027 }, { materialId: 'caulk', perUnit: 0.01 },
    ]);
  });
});
