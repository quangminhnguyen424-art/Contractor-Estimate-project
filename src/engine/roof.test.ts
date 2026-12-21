import { describe, expect, it } from 'vitest';

import { ASSEMBLIES, ASSEMBLY_BY_ID, MATERIAL_BY_ID } from './catalog';
import { buildEstimate, type EstimateInput } from './estimator';
import { defaultAnswers } from './jobTypes';
import { measureRoof, pitchFromDeg, roofAnswers, type SolarInsights } from './roof';

const deg = (p12: number) => (Math.atan(p12 / 12) * 180) / Math.PI;
const seg = (az: number, p12: number, m2: number, h = 0) => ({
  azimuthDegrees: az, pitchDegrees: deg(p12), stats: { areaMeters2: m2, groundAreaMeters2: m2 * Math.cos(Math.atan(p12 / 12)) },
  planeHeightAtCenterMeters: h,
});
const place = { address: '1 Test St', lat: 47.3, lng: -122.3 };
const insights = (segs: ReturnType<typeof seg>[]): SolarInsights => ({ imageryDate: { year: 2025, month: 7 }, imageryQuality: 'HIGH', solarPotential: { roofSegmentStats: segs } });

describe('roof from satellite', () => {
  it('reads pitch from degrees', () => {
    expect(pitchFromDeg(26.57)).toBe(6);
    expect(pitchFromDeg(33.69)).toBe(8);
    expect(pitchFromDeg(0)).toBe(0);
  });

  it('a gable roof: two planes facing opposite ways', () => {
    const m = measureRoof(insights([seg(0, 6, 100), seg(180, 6, 100)]), place)!;
    expect(m.shape).toBe('gable');
    expect(m.pitch12).toBe(6);
    expect(m.areaSf).toBe(2153);
    expect(m.squares).toBe(21.5);
    expect(m.wastePct).toBe(10);
    expect(m.orderSquares).toBeGreaterThanOrEqual(23.6);
    expect(m.rakesLf).toBeGreaterThan(0);
    expect(m.hipLf).toBe(0);
    expect(m.imageryDate).toBe('2025-07');
  });

  it('a hip roof: four planes, four directions; a steep one adds waste', () => {
    const m = measureRoof(insights([seg(0, 9, 60), seg(90, 9, 40), seg(180, 9, 60), seg(270, 9, 40)]), place)!;
    expect(m.shape).toBe('hip');
    expect(m.rakesLf).toBe(0);
    expect(m.hipLf).toBeGreaterThan(0);
    expect(m.wastePct).toBe(17);
  });

  it('flat roofs, cut-up roofs, tiny planes and stories', () => {
    expect(measureRoof(insights([seg(0, 0.5, 150)]), place)!.shape).toBe('flat');
    const many = [0, 90, 180, 270, 45, 135, 225, 315].map((az) => seg(az, 7, 30));
    expect(measureRoof(insights([...many, seg(0, 7, 2)]), place)!.shape).toBe('complex');
    const two = measureRoof(insights([seg(0, 6, 80, 108), seg(180, 6, 80, 108)]), { ...place, groundElevationM: 100 })!;
    expect(two.stories).toBe(2);
    expect(two.heightFt).toBe(26);
    expect(measureRoof(insights([]), place)).toBeNull();
  });

  it('fills the roofing questions and prices a full roof', () => {
    const m = measureRoof(insights([seg(0, 9, 100, 104), seg(180, 9, 100, 104)]), { ...place, groundElevationM: 100 })!;
    const answers = { ...defaultAnswers('roofing'), ...roofAnswers(m) };
    expect(answers.sizeSf).toBe(2153);
    expect(answers.pitch).toBe(9);
    const input: EstimateInput = {
      jobTypeId: 'roofing', mode: 'detailed', finish: 'mid', answers, customItems: [], markupPct: 20, minMarkupPct: 15, salesTaxPct: 10.4,
      priceBook: { labor: {}, materials: {} }, presets: {}, pastJobs: [],
    };
    const r = buildEstimate(input);
    const ids = r.lines.map((l) => l.assemblyId);
    for (const id of ['roof_tearoff', 'roof_dumpster', 'roof_shingles', 'roof_ice_water', 'roof_drip_edge', 'roof_ridge_cap', 'roof_steep']) expect(ids).toContain(id);
    expect(ids).not.toContain('roof_very_steep');
    const shingles = r.lines.find((l) => l.assemblyId === 'roof_shingles')!;
    expect(shingles.qty).toBeGreaterThanOrEqual(23.67); // 21.53 sq + 10% waste for a gable
    // $ per square should land in a normal Seattle-area range for a tear-off and re-roof.
    expect(r.total / (2153 / 100)).toBeGreaterThan(550);
    expect(r.total / (2153 / 100)).toBeLessThan(1400);
  });
});

describe('roof protection, nails and the small dumpster (backlog 24)', () => {
  const roof = (over: Record<string, string | number | boolean> = {}, jobTypeId: EstimateInput['jobTypeId'] = 'roofing') => buildEstimate({
    jobTypeId, mode: 'detailed', finish: 'mid', answers: { ...defaultAnswers(jobTypeId), ...over }, customItems: [], markupPct: 20, minMarkupPct: 15,
    salesTaxPct: 10.4, priceBook: { labor: {}, materials: {} }, presets: {}, pastJobs: [],
  });
  const ids = (r: ReturnType<typeof roof>) => r.lines.map((l) => l.assemblyId);

  it('the roofing quote starts with the roof protection line and has no floor and wall protection', () => {
    const r = roof({ sizeSf: 2400 });
    expect(r.lines[0].assemblyId).toBe('roof_protection');
    expect(r.lines[0].name).toBe('Protect landscaping, siding and driveway');
    expect(ids(r)).not.toContain('site_protection');
  });
  it('every other job type keeps site_protection and never gets the roof one', () => {
    for (const id of ['flooring', 'kitchen', 'bathroom', 'painting', 'basement'] as const) {
      expect(ids(roof({}, id)), id).toContain('site_protection');
      expect(ids(roof({}, id)), id).not.toContain('roof_protection');
    }
  });
  it('roof_protection is in the price book: EA, general, Vietnamese name, labor equal to site_protection, four heavy tarps', () => {
    const a = ASSEMBLY_BY_ID.roof_protection;
    expect(a.unit).toBe('EA');
    expect(a.trade).toBe('general');
    expect(a.vi).toBe('Bảo vệ cây cảnh, tường ngoài và lối xe');
    expect(a.labor).toBe(ASSEMBLY_BY_ID.site_protection.labor);
    expect(a.materials).toEqual([{ materialId: 'tarp_heavy', perUnit: 4 }]);
    expect(MATERIAL_BY_ID.tarp_heavy.name).toContain('20 x 30');
    expect(MATERIAL_BY_ID.tarp_heavy.price).toBe(2 * MATERIAL_BY_ID.plastic_sheeting.price);
  });
  it('a contractor\'s own price for the protection task still wins', () => {
    const r = buildEstimate({ ...({} as EstimateInput), jobTypeId: 'roofing', mode: 'detailed', finish: 'mid', answers: { ...defaultAnswers('roofing'), sizeSf: 2400 },
      customItems: [], markupPct: 20, minMarkupPct: 15, salesTaxPct: 10.4, priceBook: { labor: { roof_protection: 999 }, materials: {} }, presets: {}, pastJobs: [] });
    expect(r.lines.find((l) => l.assemblyId === 'roof_protection')!.labor).toBe(999);
  });
  it('the shingle task buys 0.06 of a box of nails per square: 2 boxes for 24 squares, and only that task uses the box', () => {
    expect(ASSEMBLY_BY_ID.roof_shingles.materials.find((x) => x.materialId === 'roof_nails')!.perUnit).toBe(0.06);
    expect(ASSEMBLIES.filter((a) => a.id !== 'roof_shingles' && a.materials.some((x) => x.materialId === 'roof_nails'))).toEqual([]);
    const r = roof({ sizeSf: 2400 });
    expect(r.materials.find((x) => x.materialId === 'roof_nails')!.qty).toBe(2);
  });
  it('the 10-yard dumpster is used up to 10 squares times layers, the 30-yard above; the 7-square garage roof gets the small one', () => {
    expect(ASSEMBLY_BY_ID.roof_dumpster_10.materials).toEqual([{ materialId: 'dumpster_10', perUnit: 1 }]);
    expect(MATERIAL_BY_ID.dumpster_10.price).toBeCloseTo(0.6 * MATERIAL_BY_ID.dumpster_30.price, 0);
    const garage = ids(roof({ sizeSf: 700, layers: 1 }));
    expect(garage).toContain('roof_dumpster_10');
    expect(garage).not.toContain('roof_dumpster');
    expect(ids(roof({ sizeSf: 1000, layers: 1 }))).toContain('roof_dumpster_10'); // exactly 10
    expect(ids(roof({ sizeSf: 500, layers: 2 }))).toContain('roof_dumpster_10'); // 5 x 2 = 10
    expect(ids(roof({ sizeSf: 600, layers: 2 }))).toContain('roof_dumpster'); // 6 x 2 = 12
    const big = ids(roof({ sizeSf: 1100, layers: 1 }));
    expect(big).toContain('roof_dumpster');
    expect(big).not.toContain('roof_dumpster_10');
    expect(ids(roof({ sizeSf: 2400, layers: 1 }))).toContain('roof_dumpster');
  });
  it('a roof with no tear-off buys no dumpster at all', () => {
    const none = ids(roof({ sizeSf: 700, layers: 0 }));
    expect(none).not.toContain('roof_dumpster');
    expect(none).not.toContain('roof_dumpster_10');
  });
});
