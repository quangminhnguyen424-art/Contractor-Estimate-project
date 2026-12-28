import { describe, expect, it } from 'vitest';

import { PALETTE, STYLES } from '../src/engine/house/colors';
import { SAMPLE_HOUSE } from '../src/engine/house/sample';
import { NAMES, placeIn, WORDS } from './words';

describe('the client page in every language', () => {
  it('says everything in each one', () => { for (const l of ['vi', 'es'] as const) for (const [k, v] of Object.entries(WORDS[l])) { expect(v, `${l}.${k}`).toBeTruthy(); if (WORDS.en[k as 'size'].length > 14) expect(v, `${l}.${k}`).not.toBe(WORDS.en[k as 'size']); } });
  it('names every color and style', () => { for (const l of ['vi', 'es'] as const) { for (const p of Object.values(PALETTE)) for (const s of p) expect(NAMES[l][s.name], `${l} ${s.name}`).toBeTruthy(); for (const list of Object.values(STYLES)) for (const s of list!) expect(NAMES[l][s], `${l} ${s}`).toBeTruthy(); } });
  it('translates usual room names and leaves the contractor’s own', () => {
    expect(placeIn('vi', 'Bedroom 2')).toBe('Phòng ngủ 2'); expect(placeIn('es', 'Second floor')).toBe('Segundo piso'); expect(placeIn('vi', 'Meditation hall')).toBe('Meditation hall'); expect(placeIn('en', 'Bath')).toBe('Bath');
    for (const r of SAMPLE_HOUSE.rooms) expect(placeIn('vi', r.name), r.name).not.toBe(r.name === 'Garage' ? '' : r.name.replace('Garage', ''));
  });
});
