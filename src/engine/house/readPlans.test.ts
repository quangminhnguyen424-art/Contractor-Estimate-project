import { describe, expect, it, vi } from 'vitest';

import { readRequest } from '../../../supabase/functions/_shared/houseRead';
import { readPages, sortPages, wordsWithPlaces, type CallHouse, type HouseCall, type PlanPageSource } from './readPlans';

const READ = '11111111-2222-3333-4444-555555555555';
const page = (n: number, title: string): PlanPageSource => ({ n, title, words: [{ s: "12'-0\"", x: 40, y: 20 }, { s: 'KITCHEN', x: 10, y: 5 }], picture: async () => 'AAAA' });
const FLOOR = JSON.stringify({ ceiling: 8, rooms: [{ name: 'Great room', type: 'living', rect: [0, 0, 20, 16], sure: true }], openings: [{ kind: 'door', at: [10, 0], width: 3 }] });
/** A pretend server that also checks each request the way the real one does. */
const server = (answer: (b: HouseCall) => string) => vi.fn<CallHouse>(async (b) => { const ok = readRequest(b); if (typeof ok === 'string') throw new Error(ok); return { read: READ, text: answer(b) }; });

describe('reading a set from start to end', () => {
  it('a set with clear titles is sorted without paying for it', async () => {
    const call = server(() => '');
    const r = await sortPages([page(1, 'COVER SHEET'), page(2, 'MAIN FLOOR PLAN'), page(3, 'EXTERIOR ELEVATIONS')], call);
    expect(call).not.toHaveBeenCalled();
    expect(r.sheets.map((s) => s.kind)).toEqual(['other', 'floor', 'elevation']);
  });
  it('a scanned set is sorted 20 pages at a time, in one read', async () => {
    const call = server((b) => JSON.stringify({ pages: b.pages.map((p) => ({ n: p.n, kind: p.n === 2 ? 'floor' : 'other', level: 'First floor' })) }));
    const r = await sortPages(Array.from({ length: 25 }, (_, i) => page(i + 1, '')), call);
    expect(call.mock.calls.map(([b]) => [b.pages.length, b.read])).toEqual([[20, undefined], [5, READ]]);
    expect(r.sheets.filter((s) => s.kind === 'floor').map((s) => s.n)).toEqual([2]);
  });
  it('sends a whole sheet and its four parts, with the words and where they are', async () => {
    const call = server(() => FLOOR); const steps: number[] = [];
    const h = await readPages('Test', [page(1, '')], { floors: [{ n: 1, kind: 'floor', level: 'First floor' }], outside: [] }, call, { onStep: (d) => steps.push(d) });
    const sent = call.mock.calls[0][0]; expect(sent.pages[0].images).toHaveLength(5); expect(sent.pages[0].text).toBe("10,5: KITCHEN\n40,20: 12'-0\"");
    expect(h.spec.rooms[0].name).toBe('Great room'); expect(steps).toEqual([1]);
  });
  it('one floor failing does not lose the others', async () => {
    const call = server((b) => (b.level === 'Second floor' ? 'sorry' : b.step === 'outside' ? '{"roofs":[]}' : FLOOR));
    const h = await readPages('Test', [page(1, ''), page(2, ''), page(3, '')], { floors: [{ n: 1, kind: 'floor', level: 'First floor' }, { n: 2, kind: 'floor', level: 'Second floor' }], outside: [{ n: 3, kind: 'elevation' }] }, call);
    expect(h.spec.levels).toHaveLength(1); expect(h.notes[0]).toMatch(/Second floor could not be read/);
    expect(call.mock.calls.at(-1)![0]).toMatchObject({ step: 'outside', level: 'First floor 20 x 16 ft' });
  });
  it('nothing readable is an error with the server’s own words', async () => {
    const call = vi.fn<CallHouse>(async () => { throw new Error('You have read 5 drawing sets this month.'); });
    await expect(readPages('T', [page(1, '')], { floors: [{ n: 1, kind: 'floor' }], outside: [] }, call)).rejects.toThrow(/5 drawing sets/);
  });
  it('words are cut at a whole line', () => expect(wordsWithPlaces(page(1, ''), 20)).toBe('10,5: KITCHEN'));
});
