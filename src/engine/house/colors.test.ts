import { describe, expect, it } from 'vitest';

import { colorName, colorOf, PALETTE, PARTS, setColor, setStyle, STYLES } from './colors';
import { cleanFinishes, DEFAULT_FINISHES } from './spec';

describe('colors a client can pick', () => {
  it('every one survives being saved', () => {
    for (const p of PARTS) for (const s of PALETTE[p]) expect(colorOf(cleanFinishes(setColor(DEFAULT_FINISHES, p, s.hex)), p)).toBe(s.hex);
    for (const p of PARTS) for (const s of STYLES[p] ?? []) expect((cleanFinishes(setStyle(DEFAULT_FINISHES, p, s)) as never as Record<string, { style: string }>)[p].style).toBe(s);
  });
  it('a new model starts on colors from the list', () => { for (const p of PARTS) expect(colorName(p, colorOf(DEFAULT_FINISHES, p))).not.toMatch(/^#/); });
  it('are named once each', () => { for (const p of PARTS) expect(new Set(PALETTE[p].map((s) => s.name)).size).toBe(PALETTE[p].length); });
  it('changing one part leaves the others', () => {
    const f = setColor(DEFAULT_FINISHES, 'cabinet', '#2f4058');
    expect({ ...f, cabinet: DEFAULT_FINISHES.cabinet }).toEqual(DEFAULT_FINISHES);
    expect(colorName('cabinet', '#2F4058')).toBe('Navy');
    expect(colorName('cabinet', '#123456')).toBe('#123456');
  });
});
