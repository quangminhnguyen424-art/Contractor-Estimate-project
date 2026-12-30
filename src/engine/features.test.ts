import { describe, expect, it } from 'vitest';

import { tryHouse3d } from './features';

const box = (initial: Record<string, string> = {}) => {
  const kept = { ...initial };
  return { getItem: (k: string) => kept[k] ?? null, setItem: (k: string, v: string) => { kept[k] = v; }, removeItem: (k: string) => { delete kept[k]; } };
};

describe('trying 3D before it is switched on for everyone', () => {
  it('stays off for an ordinary visit', () => expect(tryHouse3d('', box())).toBe(false));
  it('is switched on by ?try3d=1 and remembered in that browser', () => {
    const store = box();
    expect(tryHouse3d('?try3d=1', store)).toBe(true);
    expect(tryHouse3d('', store)).toBe(true);
  });
  it('is switched off again by ?try3d=0', () => {
    const store = box({ 'studwise.try3d': '1' });
    expect(tryHouse3d('?try3d=0', store)).toBe(false);
    expect(tryHouse3d('', store)).toBe(false);
  });
  it('stays off where there is no browser storage', () => expect(tryHouse3d('?try3d=1', undefined)).toBe(false));
});
