import { describe, expect, it } from 'vitest';

import { buildEstimate } from '../estimator';
import type { PriceBook } from '../types';

import { tiny } from './testHouse';
import { SAMPLE_HOUSE } from './sample';
import { houseTakeoff, roomTakeoff, sectionsFromTakeoff, type Quantity } from './takeoff';

const q = (list: Quantity[], id: string) => list.find((x) => x.id === id)?.qty;

describe('measuring the model', () => {
  it('a room, worked out by hand', () => {
    const s = tiny();
    const a = roomTakeoff(s, 'a')!; // 12 x 10 x 8, two doors (3x7 outside, 2.5x6.8 to the bedroom)
    expect(a.floorSf).toBe(120);
    expect(a.ceilingSf).toBe(120);
    expect(a.wallSf).toBe(Math.round(44 * 8 - 21 - 17));
    expect(a.baseboardLf).toBe(Math.round(44 - 5.5));
    expect([a.width, a.depth]).toEqual([12, 10]);
    expect(a).toMatchObject({ doors: 2, windows: 0 });
  });

  it('the whole house, worked out by hand', () => {
    const t = houseTakeoff(tiny());
    expect(q(t, 'floor-area')).toBe(200);
    // Around the outside 60 LF x 8, plus two gable ends 10 x 2.5 / 2, less the door (21) and window (16).
    expect(q(t, 'siding')).toBe(Math.round(480 + 25 - 21 - 16));
    // 22 x 12 in plan with the overhang, on a 6/12 slope (1.118).
    expect(q(t, 'roofing')).toBeCloseTo((22 * 12 * Math.sqrt(1.25)) / 100, 1);
    expect(q(t, 'gutters')).toBe(44);
    expect(q(t, 'ridge')).toBe(22);
    expect(q(t, 'windows')).toBe(1);
    expect(q(t, 'doors-ext')).toBe(1);
    expect(q(t, 'doors-int')).toBe(1);
    expect(q(t, 'int-walls')).toBe(10);
    expect(q(t, 'ext-walls')).toBe(60);
  });

  it('a room open to the roof is measured to the roof, on the walls and the ceiling', () => {
    const s = tiny();
    const v = { ...s, rooms: s.rooms.map((r) => (r.id === 'a' ? { ...r, vaulted: true } : r)) };
    const a = roomTakeoff(v, 'a')!;
    expect(a.wallSf).toBe(Math.round(44 * 8 + 25 - 21 - 17)); // both ends rise to the ridge
    expect(a.ceilingSf).toBe(Math.round(120 * Math.sqrt(1.25)));
  });

  it('roofs that overlap are counted once', () => {
    const s = tiny();
    const twice = { ...s, roofs: [...s.roofs, { ...s.roofs[0], id: 'r2' }] };
    expect(q(houseTakeoff(twice), 'roofing')).toBeCloseTo(q(houseTakeoff(s), 'roofing')!, 0);
  });

  it('a garage floor and a stair opening are not finished floor', () => {
    const t = houseTakeoff(SAMPLE_HOUSE);
    const rooms = SAMPLE_HOUSE.rooms.map((r) => roomTakeoff(SAMPLE_HOUSE, r.id)!);
    const living = rooms.filter((r) => r.type !== 'garage' && !(r.type === 'stair' && r.level === 'L2'));
    expect(q(t, 'floor-area')).toBe(living.reduce((n, r) => n + r.floorSf, 0));
    const floors = t.filter((x) => x.group === 'Floors' && x.id.startsWith('floor-') && x.id !== 'floor-area');
    expect(floors.length).toBeGreaterThan(1);
  });

  it('never carries a price', () => {
    for (const row of houseTakeoff(SAMPLE_HOUSE)) expect(Object.keys(row).some((k) => /price|cost|\$/i.test(k))).toBe(false);
  });
});

describe('sending the quantities to an estimate', () => {
  const est = (work: ReturnType<typeof sectionsFromTakeoff>['work'], priceBook: PriceBook) => buildEstimate({
    jobTypeId: 'newbuild', mode: 'detailed', finish: 'mid', answers: { sizeSf: 200 }, customItems: [], work, markupPct: 0, minMarkupPct: 0, salesTaxPct: 0,
    priceBook, presets: {}, pastJobs: [],
  } as Parameters<typeof buildEstimate>[0]);
  const none: PriceBook = { labor: {}, materials: {} };
  const rows = houseTakeoff(tiny());

  it('without the contractor’s own prices every line has a quantity and no money', () => {
    const r = sectionsFromTakeoff(rows, {}, none, 'mid');
    const items = r.work.flatMap((s) => s.items);
    expect(items.length).toBeGreaterThan(8);
    expect(items.every((i) => i.qty > 0)).toBe(true);
    expect(items.every((i) => !i.assemblyId && !i.hours && !i.materials)).toBe(true);
    expect(r.unpriced).toBe(items.length);
    expect(est(r.work, none).cost).toBe(0);
  });

  it('a unit price the contractor types is used, and nothing else is', () => {
    const siding = q(rows, 'siding')!;
    const r = sectionsFromTakeoff(rows, { siding: 7.5 }, none, 'mid');
    expect(est(r.work, none).cost).toBeCloseTo(siding * 7.5, 2);
    expect(r.unpriced).toBe(r.work.flatMap((s) => s.items).length - 1);
  });

  it('a price-book task is used only when the contractor set its labor and its materials', () => {
    const own: PriceBook = { labor: { door_interior: 180 }, materials: { door_30: 120, knob: 25, casing: 1, shims: 4, finish_nails: 12 } };
    const r = sectionsFromTakeoff(rows, {}, own, 'mid');
    const door = r.work.flatMap((s) => s.items).find((i) => /interior door/i.test(i.name))!;
    expect(door.assemblyId).toBe('door_interior');
    const half = sectionsFromTakeoff(rows, {}, { labor: { door_interior: 180 }, materials: {} }, 'mid');
    expect(half.work.flatMap((s) => s.items).find((i) => /interior door/i.test(i.name))!.assemblyId).toBeUndefined();
  });

  it('total floor area is a fact, not a line of work', () => {
    const r = sectionsFromTakeoff(rows, {}, none, 'mid');
    expect(r.work.flatMap((s) => s.items).some((i) => /total/i.test(i.name))).toBe(false);
    expect(r.sizeSf).toBe(200);
  });
});
