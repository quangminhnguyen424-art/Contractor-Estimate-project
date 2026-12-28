import { describe, expect, it } from 'vitest';

import { tiny } from '../src/engine/house/testHouse';
import { timeline } from './build';
import { walkTo } from './walk';
import { SAMPLE_HOUSE } from '../src/engine/house/sample';

describe('walking through the model', () => {
  const s = tiny();
  it('goes freely across a room', () => expect(walkTo(s, 'L1', [3, 5], [4, 5])).toEqual([4, 5]));
  it('stops at a wall and slides along it', () => {
    expect(walkTo(s, 'L1', [11, 8], [12.5, 8])).toEqual([11, 8]);
    expect(walkTo(s, 'L1', [11, 7.5], [12.5, 8])).toEqual([11, 8]);
  });
  it('passes through a door', () => expect(walkTo(s, 'L1', [11, 5], [13, 5])).toEqual([13, 5]));
  it('does not climb out of a window', () => expect(walkTo(s, 'L1', [16, 9], [16, 11])).toEqual([16, 9]));
});
describe('the build film', () => {
  it('goes up in a real order, storey by storey, with no gaps', () => {
    const t = timeline(SAMPLE_HOUSE); expect(t.map((x) => x.id)).toEqual(['lot', 'foundation', 'walls', 'floor', 'walls', 'rafters', 'siding', 'openings', 'roofing', 'interior', 'yard']);
    t.slice(1).forEach((x, i) => expect(x.at).toBeCloseTo(t[i].at + t[i].for));
  });
});
