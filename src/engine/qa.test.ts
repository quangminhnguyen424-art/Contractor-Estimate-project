// Regression tests for issues found in the independent QA review (Oct 28, 2026).
import { describe, expect, it } from 'vitest';
import { demoAI, guessJobType } from './ai';
import { ASSEMBLY_BY_ID, MATERIAL_BY_ID } from './catalog';
import { applyMarkup, buildEstimate, haulLoads, type EstimateInput } from './estimator';
import { defaultAnswers, JOB_TYPES } from './jobTypes';
import { quoteHtml, quoteSections, quoteWritePrompt, scheduleAmounts } from './quote';
import type { Estimate, FinishLevel, Profile } from './types';

const profile: Profile = {
  companyName: 'Test Co', contactName: 'A', phone: '1', email: 'a@b.c', license: 'X', specialties: [],
  markupPct: 20, minMarkupPct: 15, salesTaxPct: 10.4, quoteValidDays: 30, quoteLanguage: 'en',
  schedule: [{ label: 'Deposit', pct: 10 }, { label: 'Rough', pct: 40 }, { label: 'Finish', pct: 40 }, { label: 'Final', pct: 10 }],
  about: '',
};
const input = (over: Partial<EstimateInput> = {}): EstimateInput => ({
  jobTypeId: 'bathroom', mode: 'detailed', finish: 'mid', answers: defaultAnswers('bathroom'), customItems: [],
  markupPct: 20, minMarkupPct: 15, salesTaxPct: 10.4, priceBook: { labor: {}, materials: {} }, presets: {}, pastJobs: [], ...over,
});
const asEstimate = (r: ReturnType<typeof buildEstimate>, over: Partial<Estimate> = {}): Estimate => ({
  id: 'abc123', createdAt: '2026-10-28T12:00:00Z', updatedAt: '2026-10-28T12:00:00Z', status: 'draft', mode: 'detailed',
  jobTypeId: 'bathroom', title: 'T', clientName: 'C', address: '', description: 'Client is cheap, bump 15%', scopeNote: '',
  photos: [], finish: 'mid', answers: {}, customItems: [], markupPct: 20, salesTaxPct: 10.4, ...r, ...over,
});

describe('money adds up on client documents', () => {
  it('sections, subtotal, tax, total and schedule are consistent for every job type, finish and markup', () => {
    for (const jt of JOB_TYPES) {
      if (jt.id === 'small') continue;
      for (const finish of ['basic', 'mid', 'high'] as FinishLevel[]) {
        for (const markupPct of [0, 12, 15, 20, 27.5, 35]) {
          const mode = jt.detailed ? 'detailed' : 'quick';
          const r = buildEstimate(input({ jobTypeId: jt.id, answers: defaultAnswers(jt.id), finish, markupPct, mode }));
          const est = asEstimate(r, { jobTypeId: jt.id, mode });
          expect(Number.isInteger(est.price)).toBe(true);
          const sections = quoteSections(est, 'en');
          expect(sections.reduce((t, s) => t + s.price, 0)).toBe(est.price);
          for (const s of sections) expect(Number.isInteger(s.price)).toBe(true);
          const sched = scheduleAmounts(est, profile);
          expect(sched.reduce((t, s) => t + s.amount, 0)).toBe(est.price);
          expect(Math.round(est.price) + Math.round(est.tax)).toBe(Math.round(est.total));
        }
      }
    }
  });
});

describe('small jobs', () => {
  it('are always itemized, even if Quick mode is requested', () => {
    const r = buildEstimate(input({ jobTypeId: 'small', mode: 'quick', answers: defaultAnswers('small'), customItems: [{ assemblyId: 'elec_outlet', qty: 3 }] }));
    expect(r.price).toBeGreaterThan(0);
    expect(r.lines).toHaveLength(1);
  });
  it('can bill a supplied fixture', () => {
    const r = buildEstimate(input({ jobTypeId: 'small', answers: {}, customItems: [{ assemblyId: 'install_toilet', qty: 1 }, { assemblyId: 'supply_toilet', qty: 1 }] }));
    expect(r.materials.find((m) => m.materialId === 'toilet')?.qty).toBe(1);
  });
});

describe('markup', () => {
  it('quick mode has no margin warning (price comes from $/SF)', () => {
    const r = buildEstimate(input({ jobTypeId: 'adu', mode: 'quick', answers: { sizeSf: 800 }, markupPct: 5 }));
    expect(r.checks.find((c) => c.id === 'margin')).toBeUndefined();
  });
  it('changing markup keeps saved costs and the quoted tax rate', () => {
    const r = buildEstimate(input());
    const est = asEstimate(r, { salesTaxPct: 9 });
    const next = applyMarkup(est, 30, 15);
    expect(next.cost).toBe(est.cost);
    expect(next.price).toBe(next.trades.reduce((t, x) => t + x.price, 0));
    expect(next.tax).toBeCloseTo(next.price * 0.09, 2);
    expect(applyMarkup(est, 10, 15).checks[0].id).toBe('margin');
  });
});

describe('confidentiality', () => {
  it('private job notes, cost and markup never reach the client PDF', () => {
    const r = buildEstimate(input());
    const est = asEstimate(r, { scopeNote: 'Remodel hall bath' });
    const html = quoteHtml(est, profile, 'en');
    expect(html).not.toContain('Client is cheap');
    expect(html).toContain('Remodel hall bath');
    expect(html).not.toMatch(/markup|labor cost|your cost/i);
  });
});

describe('contractor edits the quote', () => {
  it('uses the contractor wording, keeps prices, and can show one total', () => {
    const r = buildEstimate(input());
    const base = asEstimate(r, { scopeNote: 'Original scope' });
    const first = quoteSections(base, 'en')[0];
    const est: Estimate = { ...base, quoteEdits: {
      en: { scopeNote: 'New scope words', sections: { [first.trade]: { title: 'Demo and haul-away', items: ['Remove old tub', '', 'Haul debris'] } },
        exclusions: ['Permit fees', ' '], notes: 'Owner picks tile by Friday.' },
      validDays: 14, prices: 'total' } };
    const s = quoteSections(est, 'en')[0];
    expect(s.title).toBe('Demo and haul-away');
    expect(s.items).toEqual(['Remove old tub', 'Haul debris']);
    expect(s.price).toBe(first.price);
    const html = quoteHtml(est, profile, 'en');
    expect(html).toContain('New scope words');
    expect(html).not.toContain('Original scope');
    expect(html).toContain('Owner picks tile by Friday.');
    expect(html).toContain('14 days');
    expect(html).toContain('<li>Permit fees</li>');
    expect(html).toContain(`<td class="r"></td>`);
    // The Vietnamese quote is untouched by English edits.
    expect(quoteSections(est, 'vi')[0].title).toBe(quoteSections(base, 'vi')[0].title);
  });
});

describe('help me write', () => {
  it('sends the AI the work, never any dollar amount', () => {
    const est = asEstimate(buildEstimate(input()), { scopeNote: 'Remodel hall bath' });
    const trade = quoteSections(est, 'en')[0].trade;
    for (const t of [{ kind: 'scope' as const }, { kind: 'notes' as const }, { kind: 'section' as const, trade }]) {
      const p = quoteWritePrompt(est, 'vi', t, 'khách muốn gạch lớn');
      expect(p).not.toMatch(/\$\s?\d/);
      expect(p).toContain('Vietnamese');
      expect(p).toContain('khách muốn gạch lớn');
    }
  });
});

describe('construction logic', () => {
  it('tiled shower includes a pan, and tile on a wood subfloor gets a membrane', () => {
    const r = buildEstimate(input({ answers: { ...defaultAnswers('bathroom'), foundation: 'crawl' } }));
    const ids = r.lines.map((l) => l.assemblyId);
    expect(ids).toContain('shower_pan');
    expect(ids).toContain('tile_underlayment');
    expect(ids).toContain('elec_20a_circuit');
  });
  it('relocated toilet and vanity do not double-count stops and traps', () => {
    const r = buildEstimate(input({ answers: { ...defaultAnswers('bathroom'), relocate: true, toilets: 1, vanities: 1 } }));
    expect(r.materials.find((m) => m.materialId === 'angle_stop')?.qty).toBe(3);
    expect(r.materials.find((m) => m.materialId === 'trap_15')?.qty).toBe(1);
  });
  it('kitchen has small-appliance and dishwasher circuits; basement kitchenette has countertop and sink', () => {
    const k = buildEstimate(input({ jobTypeId: 'kitchen', answers: defaultAnswers('kitchen') }));
    expect(k.lines.find((l) => l.assemblyId === 'elec_20a_circuit')?.qty).toBe(3);
    const b = buildEstimate(input({ jobTypeId: 'basement', answers: defaultAnswers('basement') }));
    const ids = b.lines.map((l) => l.assemblyId);
    expect(ids).toEqual(expect.arrayContaining(['countertop', 'install_sink', 'supply_kitchen_sink']));
  });
});

describe('bathroom: what a GC would catch (Product review, Dec 13, 2026)', () => {
  const bath = (over: Record<string, string | number | boolean> = {}, rest: Partial<EstimateInput> = {}) =>
    buildEstimate(input({ answers: { ...defaultAnswers('bathroom'), ...over }, ...rest }));
  const line = (r: ReturnType<typeof buildEstimate>, id: string) => r.lines.filter((l) => l.assemblyId === id);
  const trimKits = (r: ReturnType<typeof buildEstimate>) => r.materials.find((m) => m.materialId === 'shower_trim')?.qty ?? 0;

  it('a tub the contractor supplies comes with its tub and shower trim; owner-supplied has none', () => {
    const mine = bath({ showerType: 'tub', fixturesBy: 'contractor' });
    expect(line(mine, 'supply_shower_trim')).toHaveLength(1);
    expect(line(mine, 'supply_shower_trim')[0].qty).toBe(1);
    expect(line(bath({ showerType: 'tub', fixturesBy: 'owner' }), 'supply_shower_trim')).toHaveLength(0);
  });
  it('tiled shower and shower stall still carry exactly one trim kit', () => {
    expect(trimKits(bath({ showerType: 'tile' }))).toBe(1);
    expect(trimKits(bath({ showerType: 'stall' }))).toBe(1);
    expect(trimKits(bath({ showerType: 'tub' }))).toBe(1);
  });
  it('new baseboard is asked for and priced: 16 LF by default, none at 0', () => {
    const q = JOB_TYPES.find((j) => j.id === 'bathroom')!.questions.find((x) => x.id === 'baseboardLf');
    expect(q).toMatchObject({ label: 'New baseboard', kind: 'number', unit: 'LF', group: 'Finish', default: 16 });
    expect(line(bath(), 'baseboard')[0]?.qty).toBe(16);
    expect(line(bath({ baseboardLf: 0 }), 'baseboard')).toHaveLength(0);
  });
  it('a small bathroom is painted as one small room, not by floor area', () => {
    const small = ASSEMBLY_BY_ID.paint_small_room;
    expect(small).toMatchObject({ name: 'Prime and paint small room (walls, ceiling, trim)', unit: 'EA', trade: 'painting' });
    expect(small.vi.length).toBeGreaterThan(0);
    expect(small.labor).toBe(ASSEMBLY_BY_ID.paint_room.labor * 150);
    const r = bath({ sizeSf: 40 });
    expect(line(r, 'paint_small_room')[0]?.qty).toBe(1);
    expect(line(r, 'paint_room')).toHaveLength(0);
    expect(line(bath({ sizeSf: 149 }), 'paint_small_room')).toHaveLength(1);
  });
  it('150 SF and over is still painted by floor area', () => {
    for (const sizeSf of [150, 220]) {
      const r = bath({ sizeSf });
      expect(line(r, 'paint_room')[0]?.qty).toBe(sizeSf);
      expect(line(r, 'paint_small_room')).toHaveLength(0);
    }
  });
  it("the contractor's own price for the small room wins", () => {
    const r = bath({ sizeSf: 40 }, { priceBook: { labor: { paint_small_room: 425 }, materials: {} } });
    expect(line(r, 'paint_small_room')[0].labor).toBe(425);
  });
  it('the built-in bathroom stays in line with the built-in price per SF at mid finish', () => {
    expect(bath().comparison.flag).toBe('ok');
  });
});

describe('kitchen: what a GC would catch (Product review, Dec 14, 2026)', () => {
  const kit = (over: Record<string, string | number | boolean> = {}) =>
    buildEstimate(input({ jobTypeId: 'kitchen', answers: { ...defaultAnswers('kitchen'), ...over } }));
  const line = (r: ReturnType<typeof buildEstimate>, id: string) => r.lines.filter((l) => l.assemblyId === id);
  const questions = JOB_TYPES.find((j) => j.id === 'kitchen')!.questions;
  const q = (id: string) => questions.find((x) => x.id === id);

  it('the three new questions sit in Scope, with the old-floor question right after "New flooring"', () => {
    expect(q('removeExisting')).toMatchObject({ label: 'Remove existing flooring', kind: 'yesno', group: 'Scope', default: true });
    expect(q('baseboardLf')).toMatchObject({ label: 'New baseboard', kind: 'number', unit: 'LF', group: 'Scope', default: 20 });
    expect(q('ceilings')).toMatchObject({ label: 'Paint ceilings too', kind: 'yesno', group: 'Scope', default: true });
    const ids = questions.map((x) => x.id);
    expect(ids.indexOf('removeExisting')).toBe(ids.indexOf('floorType') + 1);
  });
  it('the old floor comes out when new tile or LVP goes in, unless the answer is no', () => {
    for (const floorType of ['tile', 'lvp']) {
      const r = kit({ floorType, sizeSf: 160 });
      expect(line(r, 'demo_floor')).toHaveLength(1);
      expect(line(r, 'demo_floor')[0].qty).toBe(160);
      expect(line(kit({ floorType, removeExisting: false }), 'demo_floor')).toHaveLength(0);
    }
    expect(line(kit({ floorType: 'none', removeExisting: true }), 'demo_floor')).toHaveLength(0);
  });
  it('the ceiling is painted by floor area unless the answer is no; the room paint line stays', () => {
    const r = kit({ sizeSf: 160 });
    expect(line(r, 'paint_ceiling')).toHaveLength(1);
    expect(line(r, 'paint_ceiling')[0].qty).toBe(160);
    expect(line(r, 'paint_room')[0].qty).toBe(160);
    const no = kit({ sizeSf: 160, ceilings: false });
    expect(line(no, 'paint_ceiling')).toHaveLength(0);
    expect(line(no, 'paint_room')[0].qty).toBe(160);
  });
  it('new baseboard goes in with a new floor: none at 0 LF or when the floor is kept', () => {
    expect(line(kit({ floorType: 'tile', baseboardLf: 32 }), 'baseboard')[0]?.qty).toBe(32);
    expect(line(kit({ floorType: 'lvp', baseboardLf: 32 }), 'baseboard')[0]?.qty).toBe(32);
    expect(line(kit({ baseboardLf: 0 }), 'baseboard')).toHaveLength(0);
    expect(line(kit({ floorType: 'none', baseboardLf: 32 }), 'baseboard')).toHaveLength(0);
  });
  it('the default kitchen has exactly one of each new line', () => {
    const r = kit();
    expect(line(r, 'demo_floor').map((l) => l.qty)).toEqual([150]);
    expect(line(r, 'paint_ceiling').map((l) => l.qty)).toEqual([150]);
    expect(line(r, 'baseboard').map((l) => l.qty)).toEqual([20]);
  });
  it('the built-in kitchen stays in line with the built-in price per SF at mid finish', () => {
    expect(kit().comparison.flag).toBe('ok');
  });
  it('a saved kitchen re-built with its old answers keeps exactly the lines it had', () => {
    // The answers of a kitchen estimate saved before these questions existed.
    const old = {
      sizeSf: 150, cabinetLf: 24, cabinetsBy: 'contractor', countertopSf: 45, backsplashSf: 30, floorType: 'lvp', foundation: 'crawl',
      dishwasher: true, iceMaker: true, range: 'electric', panelDistanceFt: 40, rangeVent: true, lights: 6, gfci: 5, fixturesBy: 'contractor', yearBuilt: 1990,
    };
    const r = buildEstimate(input({ jobTypeId: 'kitchen', answers: old }));
    expect(r.lines.map((l) => `${l.assemblyId}:${l.qty}`)).toEqual([
      'site_protection:1', 'demo_kitchen:1', 'cabinet_install:24', 'cabinet_supply:24', 'countertop:45', 'tile_backsplash:30', 'lvp_floor:150',
      'floor_transition:2', 'plumb_kitchen_sink:1', 'install_sink:1', 'supply_kitchen_sink:1', 'plumb_dishwasher:1', 'plumb_icemaker:1',
      'elec_range_50a:1', 'elec_run_63:40', 'vent_range_hood:1', 'elec_light:6', 'elec_gfci:5', 'elec_20a_circuit:3', 'elec_switch:2',
      'drywall_patch:2', 'paint_room:150', 'cleanup_final:1',
    ]);
  });
});

describe('LVP on a concrete slab gets a vapor barrier (backlog 5)', () => {
  const build = (jobTypeId: 'flooring' | 'kitchen' | 'basement', over: Record<string, string | number | boolean> = {}, rest: Partial<EstimateInput> = {}) =>
    buildEstimate(input({ jobTypeId, answers: { ...defaultAnswers(jobTypeId), ...over }, ...rest }));
  const qty = (r: ReturnType<typeof buildEstimate>, id: string) => r.lines.filter((l) => l.assemblyId === id).map((l) => l.qty);

  it('is a price-book task of its own, priced from the tile membrane', () => {
    const task = ASSEMBLY_BY_ID.lvp_underlayment;
    expect(task).toMatchObject({ name: 'Underlayment / vapor barrier under LVP', vi: 'Lớp lót / màng chống ẩm dưới sàn LVP', unit: 'SF', trade: 'tile' });
    expect(task.labor).toBeCloseTo(ASSEMBLY_BY_ID.tile_underlayment.labor / 4, 2);
    expect(task.materials).toHaveLength(1);
    expect(task.materials[0].perUnit).toBeCloseTo(1.05, 5); // 5% waste
    const barrier = MATERIAL_BY_ID[task.materials[0].materialId];
    expect(barrier.unit).toBe('SF');
    expect(barrier.price).toBeCloseTo(MATERIAL_BY_ID.uncoupling.price / 6, 2);
  });
  it('flooring job: one line, same SF as the plank, on a slab or a basement slab only', () => {
    for (const foundation of ['slab', 'basement']) {
      const r = build('flooring', { floorType: 'lvp', foundation, sizeSf: 900 });
      expect(qty(r, 'lvp_floor')).toEqual([900]);
      expect(qty(r, 'lvp_underlayment')).toEqual([900]);
    }
    expect(qty(build('flooring', { floorType: 'lvp', foundation: 'crawl', sizeSf: 900 }), 'lvp_underlayment')).toEqual([]);
    for (const foundation of ['slab', 'basement', 'crawl']) {
      expect(qty(build('flooring', { floorType: 'tile', foundation }), 'lvp_underlayment')).toEqual([]);
    }
  });
  it('the line sits right after the plank', () => {
    const ids = build('flooring', { floorType: 'lvp', foundation: 'slab' }).lines.map((l) => l.assemblyId);
    expect(ids.indexOf('lvp_underlayment')).toBe(ids.indexOf('lvp_floor') + 1);
  });
  it('kitchen with LVP: the same line on a slab, none on a crawlspace, with tile or with the floor kept', () => {
    for (const foundation of ['slab', 'basement']) {
      expect(qty(build('kitchen', { floorType: 'lvp', foundation, sizeSf: 160 }), 'lvp_underlayment')).toEqual([160]);
    }
    expect(qty(build('kitchen', { floorType: 'lvp', foundation: 'crawl' }), 'lvp_underlayment')).toEqual([]);
    expect(qty(build('kitchen', { floorType: 'tile', foundation: 'slab' }), 'lvp_underlayment')).toEqual([]);
    expect(qty(build('kitchen', { floorType: 'none', foundation: 'slab' }), 'lvp_underlayment')).toEqual([]);
  });
  it('basement job: LVP in the other rooms always gets it (a basement floor is a slab)', () => {
    expect(qty(build('basement', { lvpSf: 550 }), 'lvp_underlayment')).toEqual([550]);
    expect(qty(build('basement', { lvpSf: 0 }), 'lvp_underlayment')).toEqual([]);
  });
  it("the contractor's own price for the task wins", () => {
    const r = build('flooring', { floorType: 'lvp', foundation: 'slab', sizeSf: 100 }, { priceBook: { labor: { lvp_underlayment: 1.25 }, materials: {} } });
    expect(r.lines.find((l) => l.assemblyId === 'lvp_underlayment')?.labor).toBe(125);
  });
  it('the flooring quote says what is not included: leveling and painting the new baseboard', () => {
    const jt = JOB_TYPES.find((j) => j.id === 'flooring')!;
    expect(jt.exclusions).toEqual(expect.arrayContaining(['Floor leveling beyond minor patching', 'Painting new baseboard (supplied primed)']));
    expect(jt.exclusionsVi).toEqual(expect.arrayContaining(['Cân bằng sàn ngoài việc vá nhỏ', 'Sơn len chân tường mới (đã sơn lót sẵn)']));
    expect(jt.exclusionsVi).toHaveLength(jt.exclusions.length);
  });
  it('the default flooring job (a crawlspace) does not move and stays in line with its built-in price per SF', () => {
    const r = build('flooring');
    expect(qty(r, 'lvp_underlayment')).toEqual([]);
    expect(r.comparison.flag).toBe('ok');
  });
});

describe('basement: a slab under the floor and finished outside walls (backlog 23)', () => {
  const base = (over: Record<string, string | number | boolean> = {}, rest: Partial<EstimateInput> = {}) =>
    buildEstimate(input({ jobTypeId: 'basement', answers: { ...defaultAnswers('basement'), ...over }, ...rest }));
  const qty = (r: ReturnType<typeof buildEstimate>, id: string) => r.lines.filter((l) => l.assemblyId === id).map((l) => l.qty);
  const questions = JOB_TYPES.find((j) => j.id === 'basement')!.questions;
  // The answers a basement estimate held before this item: Crawlspace, and no answer about the outside walls.
  const without = (a: Record<string, string | number | boolean>, key: string) => Object.fromEntries(Object.entries(a).filter(([k]) => k !== key));
  const saved = without({ ...defaultAnswers('basement'), foundation: 'crawl' }, 'perimeterFinish');
  const LINES_BEFORE = [
    'site_protection:1', 'demo_wall:10', 'frame_wall:45', 'frame_opening:6', 'drywall_hang:45', 'drywall_finish:45', 'drywall_patch:2', 'paint_new_wall:45',
    'plumb_shower:2', 'install_shower_stall:2', 'plumb_toilet:1', 'install_toilet:1', 'plumb_vanity:1', 'install_vanity:1',
    'supply_shower_stall:2', 'supply_toilet:1', 'supply_vanity:1', 'plumb_kitchen_sink:1', 'install_sink:1', 'supply_kitchen_sink:1', 'countertop:20',
    'elec_20a_circuit:2', 'plumb_washer:1', 'plumb_icemaker:1', 'plumb_supply_run:15', 'elec_range_50a:1', 'elec_run_63:75', 'elec_dryer_30a:1',
    'elec_run_103:75', 'vent_dryer:1', 'elec_light:20', 'elec_switch:5', 'elec_outlet:10', 'elec_bedroom_circuit:1', 'elec_smoke:5', 'elec_misc:1',
    'vent_bath_fan:2', 'vent_range_hood:1', 'tile_floor:100', 'cabinet_install:12', 'cabinet_supply:12', 'door_interior:5', 'door_bifold:1',
    'baseboard:99', 'cleanup_final:1',
  ];
  const lines = (r: ReturnType<typeof buildEstimate>) => r.lines.map((l) => `${l.assemblyId}:${l.qty}`);

  it('the basement job starts on "Basement slab"; kitchen, bathroom and flooring still start on Crawlspace', () => {
    expect(defaultAnswers('basement').foundation).toBe('basement');
    for (const id of ['kitchen', 'bathroom', 'flooring'] as const) expect(defaultAnswers(id).foundation).toBe('crawl');
  });
  it('the default basement cuts and patches the slab for its drains: 15 LF, the distance to the main drain', () => {
    expect(qty(base(), 'slab_trench')).toEqual([15]);
    expect(qty(base({ drainDistanceFt: 22 }), 'slab_trench')).toEqual([22]);
    expect(qty(base({ foundation: 'crawl' }), 'slab_trench')).toEqual([]);
  });
  it('a saved basement, on Crawlspace or with no foundation answer at all, re-builds with exactly the lines it has today', () => {
    expect(lines(buildEstimate(input({ jobTypeId: 'basement', answers: saved })))).toEqual(LINES_BEFORE);
    expect(lines(buildEstimate(input({ jobTypeId: 'basement', answers: without(saved, 'foundation') })))).toEqual(LINES_BEFORE);
    // Also with outside walls to finish: no answer to the new question means no new paint and no extra baseboard.
    const withWalls = lines(buildEstimate(input({ jobTypeId: 'basement', answers: { ...saved, perimeterWallLf: 90 } })));
    expect(withWalls).toEqual([...LINES_BEFORE.slice(0, 2), 'finish_exterior_wall:90', ...LINES_BEFORE.slice(2)]);
  });
  it('asks "Paint and baseboard on those walls" right after the outside walls, in Walls, yes by default', () => {
    const q = questions.find((x) => x.id === 'perimeterFinish');
    expect(q).toMatchObject({ label: 'Paint and baseboard on those walls', kind: 'yesno', group: 'Walls', default: true });
    const ids = questions.map((x) => x.id);
    expect(ids.indexOf('perimeterFinish')).toBe(ids.indexOf('perimeterWallLf') + 1);
    expect(defaultAnswers('basement').perimeterFinish).toBe(true);
  });
  it('painting one side of a wall is a price-book task at exactly half of both sides', () => {
    const one = ASSEMBLY_BY_ID.paint_wall_one_side;
    const both = ASSEMBLY_BY_ID.paint_new_wall;
    expect(one).toMatchObject({ name: 'Prime and paint new wall (one side)', vi: 'Sơn lót và sơn tường mới (một mặt)', unit: 'LF', trade: 'painting' });
    expect(one.labor).toBe(both.labor / 2);
    expect(one.materials).toEqual(both.materials.map((m) => ({ materialId: m.materialId, perUnit: m.perUnit / 2 })));
  });
  it('90 LF of outside wall, answer yes: 90 LF painted on one side and 90 LF more baseboard', () => {
    const r = base({ perimeterWallLf: 90 });
    expect(qty(r, 'finish_exterior_wall')).toEqual([90]);
    expect(qty(r, 'paint_wall_one_side')).toEqual([90]);
    expect(qty(r, 'paint_new_wall')).toEqual([45]);
    expect(qty(r, 'baseboard')).toEqual([99 + 90]);
    const ids = r.lines.map((l) => l.assemblyId);
    expect(ids.indexOf('paint_wall_one_side')).toBe(ids.indexOf('paint_new_wall') + 1);
  });
  it('answer no, or no outside wall: no such paint line and the baseboard of today', () => {
    for (const r of [base({ perimeterWallLf: 90, perimeterFinish: false }), base({ perimeterWallLf: 0 }), base()]) {
      expect(qty(r, 'paint_wall_one_side')).toEqual([]);
      expect(qty(r, 'baseboard')).toEqual([99]);
    }
  });
  it('outside walls only (no new inside walls): they still get paint and baseboard', () => {
    const r = base({ newWallLf: 0, perimeterWallLf: 60 });
    expect(qty(r, 'paint_wall_one_side')).toEqual([60]);
    expect(qty(r, 'baseboard')).toEqual([60]);
  });
  it("the contractor's own price for painting one side wins", () => {
    const r = base({ perimeterWallLf: 10 }, { priceBook: { labor: { paint_wall_one_side: 20 }, materials: {} } });
    expect(r.lines.find((l) => l.assemblyId === 'paint_wall_one_side')?.labor).toBe(200);
  });
  it('the default basement stays in line with its built-in price per SF at mid finish', () => {
    expect(base().comparison.flag).toBe('ok');
  });
});

describe('demo AI edge cases', () => {
  const parse = (t: string, j?: Parameters<typeof demoAI.parseScope>[1]) => demoAI.parseScope(t, j);
  it('handles thousands separators', async () => {
    expect((await parse('Paint about 1,200 sq ft', 'painting')).answers.sizeSf).toBe(1200);
  });
  it('separates removed walls from new walls', async () => {
    const r = await parse('Basement: remove 12 ft of wall, frame 30 ft of new walls', 'basement');
    expect(r.answers).toMatchObject({ demoWallLf: 12, newWallLf: 30 });
  });
  it('dishwasher is not a washer; gas range is not a 50A circuit', async () => {
    const r = await parse('Kitchen with dishwasher and gas range', 'kitchen');
    expect(r.answers.washer).toBeUndefined();
    expect(r.answers).toMatchObject({ dishwasher: true, range: 'gas' });
  });
  it('panel distance is not read as drain distance', async () => {
    const r = await parse('Main panel is 60 feet away', 'basement');
    expect(r.answers.drainDistanceFt).toBeUndefined();
    expect(r.answers.panelDistanceFt).toBe(60);
  });
  it('tub-to-shower conversion with separate wall and floor areas', async () => {
    const r = await parse('Remove tub, replace with tiled walk-in shower, 90 sf shower walls, 40 sf floor', 'bathroom');
    expect(r.answers).toMatchObject({ showerType: 'tile', showerWallSf: 90, floorTileSf: 40 });
    expect(r.answers.sizeSf).toBeUndefined();
  });
  it('owner-supplied cabinets are not fixtures', async () => {
    const r = await parse('Basement, owner supplies cabinets', 'basement');
    expect(r.answers.cabinetsBy).toBe('owner');
    expect(r.answers.fixturesBy).toBeUndefined();
  });
  it('job type guesses', () => {
    expect(guessJobType('Convert tub to walk-in shower')).toBe('bathroom');
    expect(guessJobType('Repaint master bedroom to match hallway')).toBe('painting');
  });
  it('"a" inside words is not a number', async () => {
    const r = await parse('Install pella doors and an area light', 'basement');
    expect(r.answers.doors).toBeUndefined();
  });
  it('past job: Customer is not "custom"; area is not price; pre-tax price preferred', async () => {
    const r = await demoAI.extractPastJob('Customer: Lee\nBathroom remodel\nTotal area 160 sq ft\nContract price $24,000\nSales tax $2,496\nTotal with tax $26,496');
    expect(r.finish).toBeUndefined();
    expect(r.sizeSf).toBe(160);
    expect(r.price).toBe(24000);
  });
});

describe('haul-away loads (backlog 21)', () => {
  const loads = (over: Partial<EstimateInput>) => buildEstimate(input(over)).materials.find((m) => m.materialId === 'haul_load')?.qty;
  const flooring = (sizeSf: number) => loads({ jobTypeId: 'flooring', answers: { ...defaultAnswers('flooring'), sizeSf, floorType: 'lvp', removeExisting: true } });

  it('a remainder under one third of a load rides with the loads before it', () => {
    const cases: [number, number][] = [[0.4, 1], [1, 1], [1.23, 1], [1.3, 1], [1.35, 2], [2.25, 2], [2.5, 3]];
    for (const [raw, want] of cases) expect(haulLoads(raw), `${raw}`).toBe(want);
  });
  it('the default kitchen buys one load, with and without removing the old floor', () => {
    expect(loads({ jobTypeId: 'kitchen', answers: defaultAnswers('kitchen') })).toBe(1);
    expect(loads({ jobTypeId: 'kitchen', answers: { ...defaultAnswers('kitchen'), removeExisting: false } })).toBe(1);
  });
  it('flooring: 500 SF is 1 load, 900 SF is 2, 1,500 SF is 2', () => {
    expect(flooring(500)).toBe(1);
    expect(flooring(900)).toBe(2);
    expect(flooring(1500)).toBe(2);
  });
  it('every other material still rounds up to a whole purchase unit, and lines add up to the materials total', () => {
    for (const over of [
      { jobTypeId: 'kitchen' as const, answers: defaultAnswers('kitchen') },
      { jobTypeId: 'flooring' as const, answers: { ...defaultAnswers('flooring'), sizeSf: 1500 } },
    ]) {
      const r = buildEstimate(input(over));
      for (const m of r.materials) {
        if (m.materialId === 'haul_load') continue;
        expect(m.qty, m.materialId).toBe(Math.max(1, Math.ceil(m.rawQty - 1e-6)));
      }
      expect(Math.abs(r.lines.reduce((t, l) => t + l.materials, 0) - r.materialTotal)).toBeLessThan(0.05 * r.lines.length);
    }
  });
});
