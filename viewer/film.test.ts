import { describe, expect, it } from 'vitest';

import { captionAt, filmTimes, fileName } from './film';

const steps = [{ id: 'lot', at: 0, for: 2 }, { id: 'walls', at: 2, for: 3, level: 0 }, { id: 'walls', at: 5, for: 3, level: 1 }];

describe('the video of the house going up', () => {
  it('has one moment per frame, from the first to just before the end', () => {
    const t = filmTimes(2, 30);
    expect(t.length).toBe(60); expect(t[0]).toBe(0); expect(t[59]).toBeCloseTo(59 / 30, 6);
    expect(filmTimes(0.05, 30).length).toBe(2);
  });
  it('names the step being built, and says done after the last one', () => {
    expect(captionAt(steps, 0)).toEqual({ id: 'lot', level: undefined, many: false, done: false });
    expect(captionAt(steps, 6)).toEqual({ id: 'walls', level: 1, many: true, done: false });
    expect(captionAt(steps, 9).done).toBe(true);
  });
  it('makes a file name any computer accepts', () => {
    expect(fileName('Smith: "addition" / 2')).toBe('Smith addition 2.mp4');
    expect(fileName('Nhà Bác Tư')).toBe('Nhà Bác Tư.mp4');
    expect(fileName('  ')).toBe('house.mp4');
  });
});
