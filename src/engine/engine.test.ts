import { describe, expect, it } from 'vitest';
import { demoAI } from './ai';
import { ASSEMBLIES, MATERIAL_BY_ID } from './catalog';
import { applyMarkup, buildEstimate, compareMessage, comparePrice, historyPerSf, priceReason, sizeClass, sizeExplains, type EstimateInput } from './estimator';
import { defaultAnswers, JOB_TYPES } from './jobTypes';
import type { PastJob } from './types';

const base = (over: Partial<EstimateInput> = {}): EstimateInput => ({
  jobTypeId: 'basement', mode: 'detailed', finish: 'mid', answers: defaultAnswers('basement'), customItems: [],
  markupPct: 20, minMarkupPct: 15, salesTaxPct: 10.4, priceBook: { labor: {}, materials: {} }, presets: {}, pastJobs: [],
  ...over,
});

describe('catalog integrity', () => {
  it('every assembly material exists', () => {
    for (const a of ASSEMBLIES) for (const m of a.materials) expect(MATERIAL_BY_ID[m.materialId], `${a.id} -> ${m.materialId}`).toBeTruthy();
  });
  it('every job type scope uses known assemblies and builds with defaults', () => {
    for (const jt of JOB_TYPES) {
      const est = buildEstimate(base({ jobTypeId: jt.id, answers: defaultAnswers(jt.id), mode: jt.detailed ? 'detailed' : 'quick' }));
      if (jt.id !== 'small') expect(est.price, jt.id).toBeGreaterThan(0);
      expect(Number.isFinite(est.total)).toBe(true);
    }
  });
});

describe('golden job: basement ADU conversion to 4 bedrooms', () => {
  // The real job from Oct 27, 2026: 45 LF walls, 5 doors + bifold, 2 showers, 1 toilet, 1 vanity,
  // kitchen, washer, ice maker, 50A range + 30A dryer ~75 ft, 20 lights, 5 switches, 10 outlets, 100 SF tile.
  const est = buildEstimate(base({ answers: { ...defaultAnswers('basement'), foundation: 'basement' } }));
  const mat = (id: string) => est.materials.find((m) => m.materialId === id);

  it('uses 6/3 wire for the 50A range and 10/3 for the dryer', () => {
    expect(mat('wire_63')?.qty).toBe(75);
    expect(mat('wire_103')?.qty).toBe(75);
  });
  it('takes off framing and drywall at realistic quantities', () => {
    expect(mat('stud_2x4x8')?.qty).toBeGreaterThanOrEqual(50);
    expect(mat('stud_2x4x8')?.qty).toBeLessThanOrEqual(70);
    expect(mat('drywall_sheet')?.qty).toBeGreaterThanOrEqual(24);
    expect(mat('drywall_sheet')?.qty).toBeLessThanOrEqual(32);
  });
  it('adds code items a GC would catch', () => {
    expect(mat('bath_fan')?.qty).toBe(2);
    expect(mat('smoke_co')?.qty).toBe(5);
    const ids = est.checks.map((c) => c.id);
    expect(ids).toContain('egress');
    expect(ids).toContain('panel');
    expect(ids).toContain('trench');
  });
  it('totals add up and markup is applied', () => {
    const tradeCost = est.trades.reduce((t, x) => t + x.cost, 0);
    expect(Math.abs(tradeCost - est.cost)).toBeLessThan(1);
    expect(Math.abs(est.price - est.cost * 1.2)).toBeLessThanOrEqual(est.trades.length * 0.5); // whole-dollar rounding per trade
    expect(Math.abs(est.total - est.price * 1.104)).toBeLessThan(1);
    // Materials in the same range as the hand takeoff (~$7.2k before fixtures/cabinets supplied)
    expect(est.materialTotal).toBeGreaterThan(5000);
  });
  it('owner-supplied fixtures and cabinets remove those materials', () => {
    const owner = buildEstimate(base({ answers: { ...defaultAnswers('basement'), fixturesBy: 'owner', cabinetsBy: 'owner' } }));
    expect(owner.materials.find((m) => m.materialId === 'shower_stall')).toBeUndefined();
    expect(owner.materials.find((m) => m.materialId === 'cabinet_lf')).toBeUndefined();
    expect(owner.price).toBeLessThan(est.price);
  });
});

describe('quick mode and price checks', () => {
  it('prices size x preset', () => {
    const est = buildEstimate(base({ jobTypeId: 'adu', mode: 'quick', answers: { sizeSf: 850 }, presets: { adu: { basic: 300, mid: 325, high: 400 } } }));
    expect(est.price).toBe(276250);
    expect(est.lines).toHaveLength(0);
  });
  it('learns $/SF from past jobs and flags outliers', () => {
    const jobs: PastJob[] = [
      { id: '1', jobTypeId: 'bathroom', title: 'A', sizeSf: 40, finish: 'mid', price: 20000, date: '2025-01-01' },
      { id: '2', jobTypeId: 'bathroom', title: 'B', sizeSf: 50, finish: 'mid', price: 25000, date: '2025-02-01' },
    ];
    expect(historyPerSf('bathroom', 'mid', jobs)).toMatchObject({ perSf: 500, count: 2 });
    expect(comparePrice('bathroom', 'mid', 40, 30000, {}, jobs).flag).toBe('high');
    expect(comparePrice('bathroom', 'mid', 40, 20500, {}, jobs).flag).toBe('ok');
    expect(comparePrice('bathroom', 'mid', 40, 10000, {}, jobs).flag).toBe('low');
  });
  it('warns when markup is below the minimum', () => {
    const est = buildEstimate(base({ markupPct: 10 }));
    expect(est.checks[0].id).toBe('margin');
  });
});

describe('a small or a large job with the right price (backlog 19)', () => {
  const SMALL = 'Normal for a small job: fixed costs are spread over less work.';
  const LARGE = 'Normal for a large job: fixed costs are spread over more work.';
  it('a job is small at 90% of the starting size or less, large at 150% or more', () => {
    expect(sizeClass('bathroom', 40)).toBe('small');
    expect(sizeClass('bathroom', 41)).toBeUndefined();
    expect(sizeClass('bathroom', 60)).toBeUndefined();
    expect(sizeClass('bathroom', 68)).toBe('large');
    expect(sizeClass('flooring', 450)).toBe('small');
    expect(sizeClass('flooring', 500)).toBeUndefined();
    expect(sizeClass('flooring', 900)).toBe('large');
  });
  it('has no size class for a job priced per job, a contractor\'s own type, or a size of 0', () => {
    expect(sizeClass('small', 1)).toBeUndefined();
    expect(sizeClass('ct_fence' as never, 10)).toBeUndefined();
    expect(sizeClass('ct_fence' as never, 1000)).toBeUndefined();
    expect(sizeClass('bathroom', 0)).toBeUndefined();
  });
  it('above the preset on a small job, below it on a large one: the note says it is normal, the flag stays', () => {
    expect(compareMessage(0.21, 300, 'your preset', 'SF', 'small')).toEqual({ flag: 'high', message: `21% above your preset ($300/SF). ${SMALL}` });
    expect(compareMessage(-0.25, 16, 'your preset', 'SF', 'large')).toEqual({ flag: 'low', message: `25% below your preset ($16/SF). ${LARGE}` });
  });
  it('every other pairing reads as before', () => {
    const high = { flag: 'high', message: '21% above your preset ($300/SF). Check scope or quantities.' };
    const low = { flag: 'low', message: '25% below your preset ($16/SF). Make sure nothing is missing.' };
    expect(compareMessage(0.21, 300, 'your preset', 'SF', 'large')).toEqual(high);
    expect(compareMessage(0.21, 300, 'your preset', 'SF')).toEqual(high);
    expect(compareMessage(-0.25, 16, 'your preset', 'SF', 'small')).toEqual(low);
    expect(compareMessage(-0.25, 16, 'your preset', 'SF')).toEqual(low);
    for (const size of ['small', 'large', undefined] as const) {
      expect(compareMessage(0.1, 300, 'your preset', 'SF', size)).toEqual({ flag: 'ok', message: 'In line with your preset ($300/SF).' });
    }
  });
  it('comparePrice uses the new sentences against the preset only, never against past jobs', () => {
    expect(comparePrice('bathroom', 'mid', 40, 40 * 375, {}, []).message).toBe(`25% above your preset ($300/SF). ${SMALL}`);
    expect(comparePrice('flooring', 'mid', 900, 900 * 12, {}, []).message).toBe(`25% below your preset ($16/SF). ${LARGE}`);
    expect(comparePrice('bathroom', 'mid', 45, 45 * 375, {}, []).message).toBe('25% above your preset ($300/SF). Check scope or quantities.');
    const jobs: PastJob[] = [{ id: '1', jobTypeId: 'bathroom', title: 'A', sizeSf: 40, finish: 'mid', price: 12000, date: '2025-01-01' }];
    expect(comparePrice('bathroom', 'mid', 40, 40 * 375, {}, jobs).message).toBe('25% above your average from 1 past job ($300/SF). Check scope or quantities.');
  });
  it('a 40 SF bathroom priced 25% above its preset keeps the small-job sentence after a markup change', () => {
    const bath = (presets: EstimateInput['presets']) => buildEstimate(base({ jobTypeId: 'bathroom', answers: { ...defaultAnswers('bathroom'), sizeSf: 40 }, presets }));
    const perSf = bath({}).comparison.pricePerSf / 1.25;
    const r = bath({ bathroom: { basic: perSf, mid: perSf, high: perSf } });
    expect(r.comparison.flag).toBe('high');
    expect(r.comparison.message).toContain(SMALL);
    const est = { ...r, mode: 'detailed' as const, salesTaxPct: 10.4, markupPct: 20, jobTypeId: 'bathroom' as const };
    const after = applyMarkup(est, 22, 15);
    expect(after.comparison.flag).toBe('high');
    expect(after.comparison.message).toContain(SMALL);
    const jobs: PastJob[] = [{ id: '1', jobTypeId: 'bathroom', title: 'A', sizeSf: 40, finish: 'mid', price: Math.round(perSf * 40), date: '2025-01-01' }];
    const hist = buildEstimate(base({ jobTypeId: 'bathroom', answers: { ...defaultAnswers('bathroom'), sizeSf: 40 }, pastJobs: jobs }));
    const histAfter = applyMarkup({ ...hist, mode: 'detailed' as const, salesTaxPct: 10.4, markupPct: 20, jobTypeId: 'bathroom' as const }, 22, 15);
    expect(histAfter.comparison.message).toContain('Check scope or quantities.');
  });
});

describe('the small-job sentence has a limit (backlog 28)', () => {
  const SMALL = 'Normal for a small job: fixed costs are spread over less work.';
  const LARGE = 'Normal for a large job: fixed costs are spread over more work.';
  it('sizeExplains: a small job is explained up to 120% of the starting-size price, a large one down to 80%', () => {
    expect(sizeExplains('bathroom', 40, 0.31)).toBe(true);
    expect(sizeExplains('bathroom', 40, 0.4)).toBe(false);
    expect(sizeExplains('bathroom', 40, 3)).toBe(false); // Quality's case: four times the preset
    expect(sizeExplains('bathroom', 20, 1.51)).toBe(true);
    expect(sizeExplains('bathroom', 20, 2)).toBe(false);
    expect(sizeExplains('flooring', 100, 0.8)).toBe(true);
    expect(sizeExplains('flooring', 100, 5.5)).toBe(false);
    expect(sizeExplains('flooring', 1500, -0.26)).toBe(true);
    expect(sizeExplains('flooring', 900, -0.6)).toBe(false);
    expect(sizeExplains('bathroom', 150, -0.58)).toBe(true);
    expect(sizeExplains('bathroom', 68, -0.5)).toBe(false);
  });
  it('sizeExplains is false for a size that is neither small nor large, and for a type with no starting size', () => {
    expect(sizeExplains('bathroom', 50, 0.3)).toBe(false);
    expect(sizeExplains('bathroom', 50, -0.3)).toBe(false);
    expect(sizeExplains('small', 1, 0.3)).toBe(false);
    expect(sizeExplains('ct_fence' as never, 10, 0.3)).toBe(false);
    expect(sizeExplains('bathroom', 0, 0.3)).toBe(false);
  });
  const at = (jobTypeId: Parameters<typeof comparePrice>[0], size: number, perSfFactor: number) => {
    const preset = comparePrice(jobTypeId, 'mid', size, 1, {}, []).presetPerSf as number;
    return comparePrice(jobTypeId, 'mid', size, size * preset * perSfFactor, {}, []);
  };
  it('comparePrice: past the limit the message is the one from before backlog 19', () => {
    expect(at('bathroom', 40, 4).message).toContain('Check scope or quantities.');
    expect(at('bathroom', 40, 4).flag).toBe('high');
    expect(at('bathroom', 40, 1.31).message).toContain(SMALL);
    expect(at('flooring', 900, 0.4).message).toContain('Make sure nothing is missing.');
    expect(at('flooring', 900, 0.4).flag).toBe('low');
    expect(at('flooring', 1500, 0.74).message).toContain(LARGE);
  });
  it('every built-in job keeps the calm sentence where it has it now (the closest cases)', () => {
    for (const [id, size] of [['bathroom', 20], ['flooring', 60], ['kitchen', 70], ['bathroom', 150]] as const) {
      const r = buildEstimate(base({ jobTypeId: id, answers: { ...defaultAnswers(id), sizeSf: size } }));
      const flag = r.comparison.flag;
      if (flag === 'high') expect(r.comparison.message, `${id} ${size}`).toContain(SMALL);
      if (flag === 'low') expect(r.comparison.message, `${id} ${size}`).toContain(LARGE);
      if (flag !== 'ok') expect(r.comparison.message, `${id} ${size}`).not.toContain('Check scope');
    }
  });
  it('a typing mistake: the default bathroom at 40 SF with 400 SF of floor tile reads "Check scope or quantities."', () => {
    const answers = { ...defaultAnswers('bathroom'), sizeSf: 40, floorTileSf: 400 };
    const mistaken = buildEstimate(base({ jobTypeId: 'bathroom', answers }));
    expect(mistaken.comparison.flag).toBe('high');
    expect(mistaken.comparison.message).toContain('Check scope or quantities.');
    const after = applyMarkup({ ...mistaken, mode: 'detailed' as const, salesTaxPct: 10.4, markupPct: 20, jobTypeId: 'bathroom' as const, answers }, 25, 15);
    expect(after.comparison.message).toContain('Check scope or quantities.');
  });
  it('the reasons of backlog 26 are not limited by the size rule', () => {
    const tile = { ...defaultAnswers('flooring'), sizeSf: 320, floorType: 'tile' };
    expect(comparePrice('flooring', 'mid', 320, 320 * 40, {}, [], tile).message).toContain('Tile runs well above');
  });
});

describe('a price above the preset for a reason the answers give (backlog 26)', () => {
  const TILE = 'Tile runs well above a plank price per SF.';
  const WALLS = 'Finishing the outside walls adds to the price per SF.';
  const SMALL = 'Normal for a small job: fixed costs are spread over less work.';
  const tileFloor = { ...defaultAnswers('flooring'), sizeSf: 320, floorType: 'tile' };
  const walled = { ...defaultAnswers('basement'), perimeterWallLf: 90 };
  it('the reason is tile on the flooring job, outside walls on the basement job, nothing otherwise', () => {
    expect(priceReason('flooring', tileFloor)).toBe('tile');
    expect(priceReason('basement', walled)).toBe('outsideWalls');
    expect(priceReason('flooring', defaultAnswers('flooring'))).toBeUndefined(); // LVP
    expect(priceReason('basement', defaultAnswers('basement'))).toBeUndefined(); // 0 LF
    expect(priceReason('basement', { ...walled, perimeterWallLf: 0 })).toBeUndefined();
    expect(priceReason('kitchen', { ...defaultAnswers('kitchen'), floorType: 'tile' })).toBeUndefined();
    expect(priceReason('bathroom', { ...defaultAnswers('bathroom'), perimeterWallLf: 90 })).toBeUndefined();
    expect(priceReason('flooring', undefined)).toBeUndefined();
    expect(priceReason('flooring', {})).toBeUndefined();
    expect(priceReason('basement', {})).toBeUndefined();
    expect(priceReason('ct_fence' as never, tileFloor)).toBeUndefined();
  });
  it('more than 20% above the preset with a reason: the note names it, the flag stays high', () => {
    expect(compareMessage(1.55, 16, 'your preset', 'SF', undefined, 'tile')).toEqual({ flag: 'high', message: `155% above your preset ($16/SF). ${TILE}` });
    expect(compareMessage(0.3, 150, 'your preset', 'SF', undefined, 'outsideWalls')).toEqual({ flag: 'high', message: `30% above your preset ($150/SF). ${WALLS}` });
  });
  it('a reason from the answers wins over the size class', () => {
    expect(compareMessage(1.55, 16, 'your preset', 'SF', 'small', 'tile').message).toBe(`155% above your preset ($16/SF). ${TILE}`);
    expect(compareMessage(0.3, 150, 'your preset', 'SF', 'small', 'outsideWalls').message).toBe(`30% above your preset ($150/SF). ${WALLS}`);
  });
  it('in line or below reads as before, with or without a reason', () => {
    for (const reason of ['tile', 'outsideWalls'] as const) {
      expect(compareMessage(0.1, 16, 'your preset', 'SF', undefined, reason)).toEqual({ flag: 'ok', message: 'In line with your preset ($16/SF).' });
      expect(compareMessage(-0.25, 16, 'your preset', 'SF', undefined, reason)).toEqual({ flag: 'low', message: '25% below your preset ($16/SF). Make sure nothing is missing.' });
      expect(compareMessage(-0.25, 16, 'your preset', 'SF', 'large', reason).message).toContain('Normal for a large job');
    }
  });
  it('comparePrice names the reason against the preset only, never against past jobs', () => {
    expect(comparePrice('flooring', 'mid', 320, 320 * 40, {}, [], tileFloor).message).toBe(`150% above your preset ($16/SF). ${TILE}`);
    // 75% above on 320 SF is 560 SF of preset price, inside the size limit of backlog 28, so the small-job sentence holds.
    expect(comparePrice('flooring', 'mid', 320, 320 * 28, {}, []).message).toBe(`75% above your preset ($16/SF). ${SMALL}`);
    expect(comparePrice('flooring', 'mid', 320, 320 * 28, {}, [], { ...tileFloor, floorType: 'lvp' }).message).toBe(`75% above your preset ($16/SF). ${SMALL}`);
    const jobs: PastJob[] = [{ id: '1', jobTypeId: 'flooring', title: 'A', sizeSf: 320, finish: 'mid', price: 320 * 16, date: '2025-01-01' }];
    expect(comparePrice('flooring', 'mid', 320, 320 * 40, {}, jobs, tileFloor).message).toBe('150% above your average from 1 past job ($16/SF). Check scope or quantities.');
  });
  it('a 320 SF tile floor at mid finish reads the tile sentence, before and after a markup change', () => {
    const r = buildEstimate(base({ jobTypeId: 'flooring', answers: tileFloor }));
    expect(r.comparison.flag).toBe('high');
    expect(r.comparison.message).toContain(TILE);
    expect(r.comparison.message).not.toContain('Normal for a small job');
    const saved = { ...r, mode: 'detailed' as const, salesTaxPct: 10.4, markupPct: 20, jobTypeId: 'flooring' as const, answers: tileFloor };
    const after = applyMarkup(saved, 25, 15);
    expect(after.comparison.flag).toBe('high');
    expect(after.comparison.message).toContain(TILE);
    // The same floor in plank keeps the sentence it had.
    const plank = buildEstimate(base({ jobTypeId: 'flooring', answers: { ...tileFloor, floorType: 'lvp' } }));
    expect(plank.comparison.message).not.toContain(TILE);
  });
  it('a basement with 90 LF of outside wall to finish reads the outside-wall sentence, before and after a markup change', () => {
    const r = buildEstimate(base({ answers: walled }));
    expect(r.comparison.flag).toBe('high');
    expect(r.comparison.message).toContain(WALLS);
    const after = applyMarkup({ ...r, mode: 'detailed' as const, salesTaxPct: 10.4, markupPct: 20, jobTypeId: 'basement' as const, answers: walled }, 25, 15);
    expect(after.comparison.message).toContain(WALLS);
    // Against the contractor's own past jobs the note is the old one, also after the markup is moved.
    const jobs: PastJob[] = [{ id: '1', jobTypeId: 'basement', title: 'A', sizeSf: 600, finish: 'mid', price: 60000, date: '2025-01-01' }];
    const hist = buildEstimate(base({ answers: walled, pastJobs: jobs }));
    expect(hist.comparison.message).not.toContain(WALLS);
    const histAfter = applyMarkup({ ...hist, mode: 'detailed' as const, salesTaxPct: 10.4, markupPct: 20, jobTypeId: 'basement' as const, answers: walled }, 25, 15);
    expect(histAfter.comparison.message).not.toContain(WALLS);
  });
});

describe('demo AI', () => {
  it('reads the real job description', async () => {
    const r = await demoAI.parseScope(
      'Basement ADU, 3 rooms to 4 bedrooms. 45 ft of new walls, 5 doors and a bifold. Two new showers 3x3, 1 toilet, 1 vanity, washer, ice maker for fridge, range and dryer. Panel is 75 feet away. 20 lights, 5 switches, 10 outlets, 100 sf of tile.',
    );
    expect(r.jobTypeId).toBe('basement');
    expect(r.answers).toMatchObject({
      newWallLf: 45, doors: 5, bifolds: 1, showers: 2, toilets: 1, vanities: 1, bedrooms: 4, newBedrooms: 1,
      lights: 20, switches: 5, outlets: 10, tileSf: 100, panelDistanceFt: 75, foundation: 'basement',
      washer: true, iceMaker: true, range50a: true, dryer30a: true,
    });
    expect(r.answers.sizeSf).toBeUndefined(); // "100 sf of tile" is the tile area, not the project size
  });
  it('still reads a project size when one is given', async () => {
    const r = await demoAI.parseScope('Kitchen remodel about 160 sq ft, 30 sf of tile backsplash', 'kitchen');
    expect(r.answers.sizeSf).toBe(160);
  });
  it('extracts a past job from pasted quote text', async () => {
    const r = await demoAI.extractPastJob('Master bathroom remodel - mid grade\n60 sq ft\nTile shower $12,000\nTotal: $28,500');
    expect(r).toMatchObject({ jobTypeId: 'bathroom', sizeSf: 60, price: 28500, finish: 'mid' });
  });
});
