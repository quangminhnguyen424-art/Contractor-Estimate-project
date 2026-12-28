// The colors and styles a client can try on the model. Plain color names, no paint brand: the contractor confirms the
// real product. Names are translated where they are shown.
import { FLOOR_STYLES, ROOFING_STYLES, SIDING_STYLES, type Finishes } from './spec';

export interface Swatch { name: string; hex: string }
const sw = (list: string): Swatch[] => list.split(';').map((x) => { const [name, hex] = x.split(':'); return { name: name.trim(), hex: hex.trim() }; });

export const PALETTE = {
  siding: sw('Warm white:#eceae3;Cream:#e6dcc5;Sand:#cdbfa5;Greige:#b5aea2;Light gray:#c3c7c6;Slate gray:#7b8488;Sage:#97a48c;Forest:#3f5346;Coastal blue:#8ea5b3;Navy:#2f3f52;Barn red:#7d352c;Charcoal:#3c4043'),
  roof: sw('Charcoal:#3b4147;Black:#24272a;Weathered wood:#6d655b;Brown:#58463a;Slate:#59646c;Forest:#35483d;Clay:#8f5b45;Light gray:#9ba0a1'),
  floor: sw('Natural oak:#c49a6c;Honey oak:#b98d5f;White oak:#d6bd99;Walnut:#7c5638;Espresso:#4d372a;Gray wash:#aaa093;Stone:#cfcac0;Slate:#7f8385'),
  cabinet: sw('White:#f4f2ec;Cream:#e8dfcc;Forest:#3f5a4f;Sage:#93a28c;Navy:#2f4058;Fog:#b9bfbf;Charcoal:#3f4346;Natural oak:#bd9466;Walnut:#74503a;Black:#26282a'),
} as const;
export type Part = keyof typeof PALETTE;
export const PARTS = Object.keys(PALETTE) as Part[];
export const STYLES: Partial<Record<Part, readonly string[]>> = { siding: SIDING_STYLES, roof: ROOFING_STYLES, floor: FLOOR_STYLES };

export const colorOf = (f: Finishes, p: Part) => (p === 'cabinet' ? f.cabinet : f[p].color);
export const setColor = (f: Finishes, p: Part, hex: string): Finishes => (p === 'cabinet' ? { ...f, cabinet: hex } : ({ ...f, [p]: { ...f[p], color: hex } } as Finishes));
export const setStyle = (f: Finishes, p: Part, style: string): Finishes => (p === 'cabinet' ? f : ({ ...f, [p]: { ...f[p], style } } as Finishes));
/** "Navy", or the code itself for a color that is not in the list. */
export const colorName = (p: Part, hex: string) => PALETTE[p].find((s) => s.hex.toLowerCase() === hex.toLowerCase())?.name ?? hex;
