import { describe, expect, it } from 'vitest';

import { assembleHouse, feet, floorEntries, onePerPage, pickSheets, readLevel, readOutside, sheetFromText, sheetsFromReply, snapper, withoutContacts } from './read';
import { houseBounds, roomOf } from './spec';

// Answers in the shape the AI is asked for, for a made-up two-storey house (nobody's real plan).
const FIRST = JSON.stringify({
  ceiling: 9, overall: [30, 24],
  rooms: [
    { name: 'Great Room', type: 'living', rect: [0, 0, 17.8, 24], printed: ["17'-6\"", "23'-6\""], sure: true },
    { name: 'Kitchen', type: 'kitchen', rect: [18.2, 0, 30, 14], printed: [11.5, 13.5], sure: true },
    { name: 'Bath', type: 'bath', rect: [18, 14.3, 30, 24], sure: false },
  ],
  open: [['Great Room', 'Kitchen']],
  openings: [
    { kind: 'door', at: [9, 0], width: 3, height: 6.67 }, { kind: 'door', at: [18, 19], width: "2'-8\"", height: 6.67 },
    { kind: 'window', at: [30, 7], width: 4, height: 4, sill: 3 }, { kind: 'window', at: [24, 24], width: 2, height: 2, sill: 5 },
  ],
  stairs: [{ rect: [1, 10, 4, 22], up: 'n' }], porches: [{ name: 'Porch', rect: [4, -6, 14, 0], covered: true }], notes: ['The string along the north wall does not add up.'],
});
const SECOND = JSON.stringify({
  rooms: [{ name: 'Bedroom', type: 'bedroom', rect: [0, 0, 18, 24], sure: true }, { name: 'Loft', type: 'loft', rect: [18, 0, 30, 24], sure: true }],
  openings: [{ kind: 'window', at: [0, 12], width: 5, height: 4, sill: 3 }, { kind: 'door', at: [18, 12], width: 2.67 }],
});
const OUTSIDE = JSON.stringify({
  levels: [{ name: 'First floor', ceiling: 9, floorToFloor: 10.2 }, { name: 'Second floor', ceiling: 8 }],
  roofs: [{ type: 'gable', rect: [0, 0, 30, 24], eave: 18.2, pitch: 8, overhang: 1.5, ridge: 'x' }], siding: { style: 'board' }, roofing: 'metal', notes: [],
});

describe('sorting the sheets', () => {
  it('reads clear titles without AI', () => {
    expect(sheetFromText('A2.1 SECOND FLOOR PLAN 1/4" = 1\'-0"')).toEqual({ kind: 'floor', level: 'Second floor' });
    expect(sheetFromText('A3 EXTERIOR ELEVATIONS')).toEqual({ kind: 'elevation' });
    expect(sheetFromText('S1 FOUNDATION PLAN')).toEqual({ kind: 'other' });
    expect(sheetFromText('E1 ELECTRICAL FLOOR PLAN')).toEqual({ kind: 'other' });
  });
  it('sees two floor plans drawn on one sheet', () => {
    expect(sheetFromText('A2.1 1ST FLOOR PLAN LOFT PLAN')).toEqual({ kind: 'floor', level: 'First floor', also: 'Loft' });
    expect(sheetFromText('LOFT PLAN 1ST FLOOR PLAN')).toEqual({ kind: 'floor', level: 'First floor', also: 'Loft' });
  });
  it('reads each of them, and keeps them on their one page for the screen', () => {
    const sheets = [{ n: 3, kind: 'floor' as const, level: 'First floor', also: 'Loft' }];
    expect(floorEntries(sheets).map((f) => [f.n, f.level])).toEqual([[3, 'First floor'], [3, 'Loft']]);
    expect(pickSheets(sheets).floors.map((f) => [f.n, f.level])).toEqual([[3, 'First floor'], [3, 'Loft']]);
    expect(onePerPage(pickSheets(sheets).floors)).toEqual(sheets);
  });
  it('leaves an unclear page for the AI', () => {
    expect(sheetFromText('')).toBeNull();
    expect(sheetFromText('FLOOR PLAN AND ELEVATIONS')).toBeNull();
  });
  it('keeps only pages that exist and kinds it knows', () => {
    expect(sheetsFromReply('{"pages":[{"n":1,"kind":"floor","level":"Main floor","best":true},{"n":99,"kind":"floor"},{"n":2,"kind":"banana"}]}', [1, 2])).toEqual([{ n: 1, kind: 'floor', level: 'Main floor', best: true }]);
  });
  it('pays to read one plan per storey and a few outside pages', () => {
    const p = pickSheets([
      { n: 5, kind: 'floor', level: 'Second floor' }, { n: 3, kind: 'floor', level: 'First floor' }, { n: 4, kind: 'floor', level: 'First floor', best: true },
      ...[6, 7, 8, 9].map((n) => ({ n, kind: 'elevation' as const })), { n: 10, kind: 'section' }, { n: 11, kind: 'other' },
    ]);
    expect(p.floors.map((f) => f.n)).toEqual([4, 5]);
    expect(p.outside.map((f) => f.n)).toEqual([6, 7, 10]);
  });
});

describe('privacy', () => {
  it('takes contact details off the words before they are sent', () => {
    const t = withoutContacts("FLOOR PLAN 12'-6\" x 10'-0\"\nOWNER: Pat Example\n1234 NE Example Street\n(555) 010-0199 a.b@example.com\n3068");
    expect(t).toContain("12'-6\" x 10'-0\"");
    expect(t).toContain('3068');
    expect(t).not.toMatch(/Pat|Example|555|@/);
  });
});

describe('reading sizes', () => {
  it.each([["12'-6\"", 12.5], ["12' 6\"", 12.5], ["9'", 9], ["10'-3 1/2\"", 10 + 3.5 / 12], ['8.25', 8.25], [7, 7]])('%s', (a, b) => expect(feet(a)).toBeCloseTo(b));
  it.each(['about ten', '', null, Number.NaN])('not a size: %s', (a) => expect(feet(a)).toBeUndefined());
  it('two faces of one wall become one line', () => {
    const f = snapper([0, 0, 17.8, 18.2, 18, 18, 30]);
    expect([f(17.8), f(18.2), f(18), f(30)]).toEqual([18, 18, 18, 30]);
  });
});

describe('putting the house together', () => {
  const build = (o: string | null = OUTSIDE) => assembleHouse('Test', [readLevel(SECOND, 'Second floor'), readLevel(FIRST, 'First floor')], o ? readOutside(o) : null);

  it('stacks the floors and shares the walls', () => {
    const { spec } = build();
    expect(spec.levels.map((l) => [l.name, Math.round(l.elevation * 10) / 10, l.height])).toEqual([['First floor', 0, 9], ['Second floor', 10.2, 8]]);
    expect(houseBounds(spec)).toEqual([0, 0, 30, 24]);
    expect(spec.openings.every((o) => o.wall)).toBe(true);
    expect(spec.walls.filter((w) => w.level === 'L1' && w.kind === 'interior')).toHaveLength(2); // the great room and kitchen are open to each other
    expect(spec.roofs[0]).toMatchObject({ pitch: 8, eave: 18.2 });
    expect(spec.finishes).toMatchObject({ siding: { style: 'board' }, roof: { style: 'metal' } });
  });
  it('gives a covered porch its own roof, high side against the house', () => {
    expect(build().spec.roofs[1]).toMatchObject({ type: 'shed', high: 'n', rect: [4, -6, 14, 0] });
  });
  it('asks the contractor about what was judged by eye, and passes the notes on', () => {
    const r = build();
    expect(r.issues.find((i) => i.room === 'L1r3')!.text).toMatch(/Bath: its size was not printed/);
    expect(r.notes.join()).toMatch(/north wall does not add up/);
    expect(r.issues.some((i) => i.id === 'overall')).toBe(false);
  });
  it('without elevations it says what it assumed', () => {
    const r = build(null);
    expect(r.spec.roofs[0]).toMatchObject({ type: 'gable', pitch: 6 });
    expect(r.notes.join()).toMatch(/roof was not read/);
    expect(r.notes.join()).toMatch(/Second floor: the ceiling height was not found/);
  });
  it('a basement goes below the first floor', () => {
    const r = assembleHouse('T', [readLevel(FIRST, 'First floor'), readLevel(SECOND, 'Basement')], null);
    expect(r.spec.levels.map((l) => l.elevation)).toEqual([-9, 0]);
  });
  it('a page with no rooms is an error the user can act on', () => {
    expect(() => readLevel('{"rooms":[]}', 'x')).toThrow(/Pick a page/);
    expect(() => readLevel('sorry', 'x')).toThrow();
  });
  it('words on a sheet cannot get markup into the model', () => {
    const r = readLevel(JSON.stringify({ rooms: [{ name: '<img src=x onerror=1>', rect: [0, 0, 10, 10] }] }), 'x');
    expect(r.rooms[0].name).not.toMatch(/[<>]/);
    expect(roomOf(assembleHouse('x', [r], null).spec, 'L1r1')!.type).toBe('other');
  });
});
