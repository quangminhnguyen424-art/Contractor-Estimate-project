import { describe, expect, it } from 'vitest';

import { SAMPLE_HOUSE } from './sample';
import { cleanHouse } from './spec';
import { tourAt, tourStops, tourLength } from './tour';

describe('the automatic tour', () => {
  const stops = tourStops(SAMPLE_HOUSE);
  it('visits the rooms a client cares about, living space first, floor by floor', () => {
    const rooms = stops.map((s) => SAMPLE_HOUSE.rooms.find((r) => r.id === s.room)!);
    expect(rooms.some((r) => r.type === 'closet' || r.type === 'stair' || r.type === 'hall')).toBe(false);
    const levels = rooms.map((r) => SAMPLE_HOUSE.levels.findIndex((l) => l.id === r.level));
    expect(levels).toEqual([...levels].sort());
    expect(['entry', 'living']).toContain(rooms[0].type);
    expect(rooms.map((r) => r.type)).toContain('kitchen');
  });
  it('looks around in each room, then moves to the next', () => {
    const a = tourAt(stops, 0); const b = tourAt(stops, a.stop.for * 0.9);
    expect(b.stop).toBe(a.stop); expect(b.turn).toBeGreaterThan(a.turn);
    expect(tourAt(stops, a.stop.for + 0.1).stop).toBe(stops[1]);
    expect(tourAt(stops, 1e6).stop).toBe(stops[stops.length - 1]);
    expect(tourLength(stops)).toBeCloseTo(stops.reduce((n, s) => n + s.for, 0), 6);
  });
});

describe('the house as it is today', () => {
  it('is kept with the new one, one level deep', () => {
    const s = cleanHouse({ ...SAMPLE_HOUSE, before: { ...SAMPLE_HOUSE, name: 'Today', before: SAMPLE_HOUSE } })!;
    expect(s.before?.name).toBe('Today'); expect(s.before?.before).toBeUndefined();
    expect(cleanHouse(SAMPLE_HOUSE)!.before).toBeUndefined();
    expect(cleanHouse({ ...SAMPLE_HOUSE, before: 'junk' })!.before).toBeUndefined();
  });
});
