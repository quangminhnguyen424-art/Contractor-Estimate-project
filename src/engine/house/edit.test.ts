import { describe, expect, it } from 'vitest';

import { addOpening, addRoom, patchOpening, patchRoof, patchRoom, removeOpening, removeRoom, resizeRoom, setLevelHeight } from './edit';
import { checkHouse } from './check';
import { tiny } from './testHouse';
import { SAMPLE_HOUSE } from './sample';
import { cleanHouse, houseBounds, roomOf } from './spec';
import { roomTakeoff } from './takeoff';

describe('correcting the plan', () => {
  it('making a room wider with the house growing keeps the other rooms their size', () => {
    const s = resizeRoom(tiny(), 'a', 'x', 14, 'grow');
    expect(houseBounds(s)).toEqual([0, 0, 22, 10]);
    expect(roomTakeoff(s, 'b')!.width).toBe(8);
    expect(s.roofs[0].rect).toEqual([0, 0, 22, 10]);
    expect(s.openings.every((o) => o.wall)).toBe(true);
    expect(s.openings.find((o) => o.id === 'w1')!.at).toEqual([18, 10]);
  });
  it('moving the shared wall keeps the house its size', () => {
    const s = resizeRoom(tiny(), 'a', 'x', 14, 'wall');
    expect(houseBounds(s)).toEqual([0, 0, 20, 10]);
    expect(roomTakeoff(s, 'b')!.width).toBe(6);
    expect(s.openings.find((o) => o.id === 'd2')!.at).toEqual([14, 5]);
  });
  it('an outside wall can only grow or shrink the house', () => {
    expect(houseBounds(resizeRoom(tiny(), 'b', 'x', 9, 'wall'))).toEqual([0, 0, 21, 10]);
  });
  it('refuses a size that would swallow another room', () => {
    expect(resizeRoom(tiny(), 'a', 'x', 25, 'wall')).toEqual(tiny());
    expect(resizeRoom(tiny(), 'a', 'x', 0, 'grow')).toEqual(tiny());
  });
  it('a taller storey lifts everything above it', () => {
    const s = setLevelHeight(SAMPLE_HOUSE, 'L1', 10);
    expect(s.levels.map((l) => l.elevation)).toEqual([0, 11]);
    expect(s.roofs.find((r) => r.id === 'main')!.eave).toBe(19);
    expect(s.roofs.find((r) => r.id === 'garage')!.eave).toBeCloseTo(10.6);
  });
  it('a corrected room is marked as checked by the contractor', () => {
    expect(roomOf(patchRoom(tiny(), 'a', { name: 'Den', type: 'office' }), 'a')).toMatchObject({ name: 'Den', type: 'office', from: 'you' });
  });
  it('doors, windows and rooms can be added, changed and removed', () => {
    let s = addOpening(tiny(), 'a', 'window');
    expect(s.openings).toHaveLength(4);
    const added = s.openings[3];
    expect(added.wall).toBeTruthy();
    s = patchOpening(s, added.id, { width: 6 });
    expect(s.openings[3].width).toBe(6);
    expect(removeOpening(s, added.id).openings).toHaveLength(3);
    s = addRoom(tiny(), 'L1', 'Shop', 10, 12);
    expect(s.rooms).toHaveLength(3);
    expect(checkHouse(s).filter((i) => /overlap/i.test(i.text))).toEqual([]);
    expect(removeRoom(s, 'b').rooms.map((r) => r.id)).not.toContain('b');
  });
  it('the roof can be changed', () => {
    expect(patchRoof(tiny(), 'r1', { pitch: 8, type: 'hip' }).roofs[0]).toMatchObject({ pitch: 8, type: 'hip' });
  });
});

describe('what the contractor is asked to check', () => {
  it('nothing on a good plan', () => expect(checkHouse(SAMPLE_HOUSE)).toEqual([]));
  it('rooms on top of each other, a room with no door, a bedroom with no window, a stray window', () => {
    const s = tiny();
    const bad = cleanHouse({ ...s, openings: [{ ...s.openings[2], at: [6, 5] }], rooms: [s.rooms[0], { ...s.rooms[1], poly: [[10, 0], [20, 0], [20, 10], [10, 10]] }] })!;
    const text = checkHouse(bad).map((i) => i.text).join('\n');
    expect(text).toMatch(/overlap/);
    expect(text).toMatch(/no door/);
    expect(text).toMatch(/Bedroom has no window/);
    expect(text).toMatch(/not on a wall/);
  });
  it('a size on the drawing that does not match the model, and an overall size that does not', () => {
    const issues = checkHouse(tiny(), { printed: { a: [13, 10] }, overall: [24, 10] });
    expect(issues.find((i) => i.room === 'a')!.text).toMatch(/13'-0" × 10'-0".*12'-0" × 10'-0"/);
    expect(issues.find((i) => i.id === 'overall')!.text).toMatch(/24'-0".*20'-0"/);
  });
  it('a house with no roof', () => expect(checkHouse({ ...tiny(), roofs: [] }).map((i) => i.text).join()).toMatch(/roof/));
});
