import { describe, expect, it } from 'vitest';

import { cleanHouse, deriveWalls, houseBounds, polyArea, rebuild } from './spec';
import { tiny } from './testHouse';
import { panelArea, roofZ, wallPanels, wallTop } from './shape';
import { SAMPLE_HOUSE } from './sample';

describe('the house spec', () => {
  it('derives walls from the rooms: outside once, shared walls once', () => {
    const w = tiny().walls;
    expect(w.filter((x) => x.kind === 'interior')).toHaveLength(1);
    const ext = w.filter((x) => x.kind === 'exterior').reduce((t, x) => t + Math.hypot(x.b[0] - x.a[0], x.b[1] - x.a[1]), 0);
    expect(ext).toBeCloseTo(60);
    expect(w.find((x) => x.kind === 'interior')!.rooms.sort()).toEqual(['a', 'b']);
  });

  it('puts no wall between two rooms that are open to each other', () => {
    const s = rebuild({ ...tiny(), open: [['a', 'b']] });
    expect(s.walls.filter((x) => x.kind === 'interior')).toHaveLength(0);
  });

  it('splits a wall where only part of it is shared', () => {
    const rooms = cleanHouse({
      levels: [{ id: 'L1', name: 'x', elevation: 0, height: 8 }],
      rooms: [{ id: 'a', level: 'L1', name: 'A', poly: [[0, 0], [10, 0], [10, 20], [0, 20]] }, { id: 'b', level: 'L1', name: 'B', poly: [[10, 0], [18, 0], [18, 8], [10, 8]] }],
    })!;
    const at10 = deriveWalls(rooms).filter((w) => w.a[0] === 10 && w.b[0] === 10);
    expect(at10.map((w) => w.kind).sort()).toEqual(['exterior', 'interior']);
  });

  it('attaches every door and window to the wall it sits on', () => {
    const s = tiny();
    expect(s.openings.map((o) => s.walls.find((w) => w.id === o.wall)?.kind)).toEqual(['exterior', 'interior', 'exterior']);
  });

  it('an opening nowhere near a wall is kept but attached to nothing', () => {
    const s = tiny();
    const out = rebuild({ ...s, openings: [{ ...s.openings[0], at: [6, 5] }] });
    expect(out.openings[0].wall).toBeUndefined();
  });

  it('refuses junk and clamps impossible numbers', () => {
    expect(cleanHouse(null)).toBeNull();
    expect(cleanHouse({ levels: [], rooms: [] })).toBeNull();
    const s = cleanHouse({
      levels: [{ id: 'L1', name: 'x', elevation: 0, height: 900 }],
      rooms: [
        { id: 'a', level: 'L1', name: '<b>Bed</b>', type: 'spaceship', poly: [[0, 0], [12, 0], [12, 10], [0, 10]] },
        { id: 'a', level: 'L1', name: 'Same id', poly: [[20, 0], [30, 0], [30, 10], [20, 10]] },
        { id: 'z', level: 'nope', name: 'No level', poly: [[0, 0], [1, 0], [1, 1]] },
        { id: 'n', level: 'L1', name: 'NaN', poly: [[0, 0], ['x', 0], [1, 1]] },
      ],
      roofs: [{ type: 'gable', rect: [0, 0, 20, 10], eave: 8, pitch: 400 }],
      finishes: { siding: { style: 'gold', color: 'red;}' }, cabinet: '#123456' },
    })!;
    expect(s.rooms).toHaveLength(2);
    expect(new Set(s.rooms.map((r) => r.id)).size).toBe(2);
    expect(s.rooms[0].type).toBe('other');
    expect(s.rooms[0].name).not.toMatch(/[<>]/);
    expect(s.levels[0].height).toBeLessThanOrEqual(30);
    expect(s.roofs[0].pitch).toBeLessThanOrEqual(24);
    expect(s.finishes.siding.color).toMatch(/^#[0-9a-f]{6}$/i);
    expect(s.finishes.cabinet).toBe('#123456');
  });

  it('a clean spec cleans to itself', () => {
    const once = cleanHouse(JSON.parse(JSON.stringify(SAMPLE_HOUSE)))!;
    expect(cleanHouse(JSON.parse(JSON.stringify(once)))).toEqual(once);
  });

  it('measures any shape of room', () => {
    expect(polyArea([[0, 0], [10, 0], [10, 10], [5, 10], [5, 5], [0, 5]])).toBe(75);
    expect(houseBounds(tiny())).toEqual([0, 0, 20, 10]);
  });
});

describe('roof and wall shapes', () => {
  it('a gable peaks over the ridge and drops past the eave', () => {
    const [r] = tiny().roofs;
    expect(roofZ(r, 5, 5)).toBeCloseTo(8 + 2.5);
    expect(roofZ(r, 5, 0)).toBeCloseTo(8);
    expect(roofZ(r, 5, -1)).toBeCloseTo(7.5);
  });
  it('hip, shed and flat', () => {
    const r = tiny().roofs[0];
    expect(roofZ({ ...r, type: 'hip' }, 1, 5)).toBeCloseTo(8.5);
    expect(roofZ({ ...r, type: 'shed', high: 'n' }, 1, 10)).toBeCloseTo(13);
    expect(roofZ({ ...r, type: 'flat' }, 1, 10)).toBeCloseTo(8);
  });
  it('an end wall follows the gable, a side wall is level', () => {
    const s = tiny();
    const end = s.walls.find((w) => w.a[0] === 0 && w.b[0] === 0)!;
    const top = wallTop(s, end);
    expect(Math.max(...top.map((p) => p[1]))).toBeCloseTo(10.5);
    expect(top).toHaveLength(3);
    const side = s.walls.find((w) => w.a[1] === 0 && w.b[1] === 0)!;
    expect(wallTop(s, side).every((p) => Math.abs(p[1] - 8) < 1e-6)).toBe(true);
  });
  it('panels cut doors and windows out exactly', () => {
    const s = tiny();
    const front = s.walls.find((w) => w.a[1] === 0 && w.b[1] === 0 && w.rooms.includes('a'))!;
    expect(wallPanels(s, front).reduce((t, p) => t + panelArea(p), 0)).toBeCloseTo(12 * 8 - 21);
    const end = s.walls.find((w) => w.a[0] === 0 && w.b[0] === 0)!;
    expect(wallPanels(s, end).reduce((t, p) => t + panelArea(p), 0)).toBeCloseTo(80 + 0.5 * 10 * 2.5);
  });
  it('a wall under another storey stops at that floor', () => {
    const s = SAMPLE_HOUSE;
    const w = s.walls.find((x) => x.level === 'L1' && x.kind === 'exterior' && x.a[1] === 0 && x.b[1] === 0)!;
    expect(wallTop(s, w).every((p) => p[1] === s.levels[1].elevation)).toBe(true);
  });
});
