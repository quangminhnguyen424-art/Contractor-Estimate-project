import { describe, expect, it } from 'vitest';

import type { PlanRoom } from '@/engine/types';

import { houseFromRooms } from './fromScan';
import { polyArea } from './spec';

// A 12 x 10 room as the scanner sees it: turned 30 degrees, walls in no particular order.
const turn = (x: number, y: number) => { const a = Math.PI / 6; return [x * Math.cos(a) - y * Math.sin(a) + 7, x * Math.sin(a) + y * Math.cos(a)] as const; };
const wall = (ax: number, ay: number, bx: number, by: number) => { const [x1, y1] = turn(ax, ay); const [x2, y2] = turn(bx, by); return { x1, y1, x2, y2, heightFt: 9 }; };
const scanned: PlanRoom = {
  id: '1', name: 'Bedroom', source: 'scan', lengthFt: 15.4, widthFt: 14.7, heightFt: 9,
  walls: [wall(0, 0, 12, 0), wall(12, 10, 0, 10), wall(12, 0, 12, 10), wall(0, 10, 0, 0)],
  openings: [{ kind: 'door', widthFt: 3, heightFt: 6.7, x1: turn(2, 0)[0], y1: turn(2, 0)[1], x2: turn(5, 0)[0], y2: turn(5, 0)[1] }],
};
const byHand: PlanRoom = { id: '2', name: 'Bath', source: 'manual', lengthFt: 8, widthFt: 5, heightFt: 8, walls: [], openings: [{ kind: 'door', widthFt: 3, heightFt: 6.67 }, { kind: 'window', widthFt: 3, heightFt: 4 }] };

describe('houseFromRooms', () => {
  it('straightens a scanned room and keeps its size and door', () => {
    const h = houseFromRooms([scanned], 'Scan')!;
    expect(polyArea(h.rooms[0].poly)).toBeCloseTo(120, 0);
    expect(h.rooms[0]).toMatchObject({ name: 'Bedroom', type: 'bedroom' });
    expect(h.levels[0].height).toBe(9);
    expect(h.openings).toHaveLength(1);
    expect(h.openings[0].wall).toBeTruthy();
  });
  it('draws a hand-measured room as a rectangle with its doors and windows, beside the others', () => {
    const h = houseFromRooms([scanned, byHand], 'Two')!;
    expect(polyArea(h.rooms[1].poly)).toBeCloseTo(40, 1);
    expect(Math.min(...h.rooms[1].poly.map((p) => p[0]))).toBeGreaterThan(Math.max(...h.rooms[0].poly.map((p) => p[0])));
    expect(h.openings.filter((o) => o.wall)).toHaveLength(3);
  });
  it('gives nothing without rooms', () => { expect(houseFromRooms([], 'x')).toBeNull(); });
});
