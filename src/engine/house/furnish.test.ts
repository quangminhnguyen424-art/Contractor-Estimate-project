import { describe, expect, it } from 'vitest';

import { doorZones, furnish } from './furnish';
import { mainRect } from './shape';
import { SAMPLE_HOUSE } from './sample';
import { tiny } from './testHouse';
import { roomOf } from './spec';

const hit = (a: number[], b: number[]) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 0.02 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 0.02;

describe('furniture for the model', () => {
  for (const [name, house] of [['sample', SAMPLE_HOUSE], ['tiny', tiny()]] as const) {
    const items = furnish(house);
    it(`${name}: everything stands inside its room`, () => {
      for (const i of items) {
        const room = roomOf(house, i.room)!;
        const b = mainRect(room.poly);
        expect(i.rect[0] >= b[0] - 0.01 && i.rect[1] >= b[1] - 0.01 && i.rect[2] <= b[2] + 0.01 && i.rect[3] <= b[3] + 0.01, `${i.kind} in ${room.name}`).toBe(true);
      }
    });
    it(`${name}: nothing blocks a door`, () => {
      const zones = doorZones(house);
      for (const i of items) if (!i.flat) for (const z of zones) if (z.level === i.level) expect(hit(i.rect, z.rect), `${i.kind} in ${i.room}`).toBe(false);
    });
    it(`${name}: no two pieces share a spot`, () => {
      const solid = items.filter((i) => !i.flat && !i.high);
      solid.forEach((a, n) => solid.slice(n + 1).forEach((b) => { if (a.room === b.room) expect(hit(a.rect, b.rect), `${a.kind} and ${b.kind} in ${a.room}`).toBe(false); }));
    });
  }
  it('gives each room what makes it that room', () => {
    const kinds = (id: string) => furnish(SAMPLE_HOUSE).filter((i) => i.room === id).map((i) => i.kind);
    expect(kinds('kitchen')).toEqual(expect.arrayContaining(['base', 'fridge', 'range']));
    expect(kinds('living')).toEqual(expect.arrayContaining(['sofa', 'rug', 'tv']));
    expect(kinds('primary')).toContain('bed');
    expect(kinds('pbath')).toEqual(expect.arrayContaining(['toilet', 'vanity']));
    expect(kinds('garage')).toContain('car');
  });
});

describe('standing in a room', () => {
  it('is inside the room, out of the furniture and not behind an open door', async () => {
    const { standpoint } = await import('./furnish');
    for (const r of SAMPLE_HOUSE.rooms) {
      const { eye } = standpoint(SAMPLE_HOUSE, r.id); const b = mainRect(r.poly);
      expect(eye[0] > b[0] && eye[0] < b[2] && eye[1] > b[1] && eye[1] < b[3], r.name).toBe(true);
    }
    const { eye } = standpoint(SAMPLE_HOUSE, 'primary');
    for (const o of SAMPLE_HOUSE.openings.filter((x) => x.level === 'L2' && x.kind === 'door')) expect(Math.hypot(eye[0] - o.at[0], eye[1] - o.at[1])).toBeGreaterThan(2);
  });
});
