// Reading a drawing set from start to end: sort the pages, let the contractor confirm them, read each floor and the
// outside, put the house together. `call` is the server; the tests hand in a pretend one.
import { assembleHouse, pickSheets, readLevel, readOutside, sheetFromText, sheetsFromReply, type HouseReading, type LevelReading, type OutsideReading, type Sheet } from './read';
import { boundsOf } from './spec';

export interface PlanPageSource { n: number; title: string; words: { s: string; x: number; y: number }[]; picture: (long: number, part?: [number, number, number, number]) => Promise<string> }
export interface HouseCall { step: 'sort' | 'level' | 'outside'; read?: string; level?: string; pages: { n: number; text: string; images: { media_type: 'image/jpeg'; data: string }[] }[] }
export type CallHouse = (body: HouseCall) => Promise<{ read: string; text: string }>;

const jpeg = (data: string) => ({ media_type: 'image/jpeg' as const, data });
const SMALL = 784; const WHOLE = 2300; const PART = 2300;
/** The sheet in four parts that overlap a little, so a dimension on the seam is whole in one of them. */
const PARTS: [number, number, number, number][] = [[0, 0, 0.54, 0.54], [0.46, 0, 1, 0.54], [0, 0.46, 0.54, 1], [0.46, 0.46, 1, 1]];

/** The words on a sheet with where they are, top to bottom, up to `max` characters. */
export function wordsWithPlaces(p: PlanPageSource, max: number): string {
  const lines = [...p.words].sort((a, b) => a.y - b.y || a.x - b.x).map((w) => `${w.x},${w.y}: ${w.s}`); let out = '';
  for (const l of lines) { if (out.length + l.length + 1 > max) break; out += `${l}\n`; }
  return out.trim();
}

export interface Sorted { sheets: Sheet[]; read?: string }
/** What each page is. Pages whose title says so cost nothing; the fast model looks at the rest. */
export async function sortPages(pages: PlanPageSource[], call: CallHouse): Promise<Sorted> {
  const known: Sheet[] = []; const ask: PlanPageSource[] = [];
  for (const p of pages) { const s = sheetFromText(p.title); if (s) known.push({ n: p.n, ...s }); else ask.push(p); }
  // Titles alone already gave a floor plan and an outside: the unclear pages are not worth paying for.
  const have = pickSheets(known); if (have.floors.length && have.outside.length) return { sheets: [...known, ...ask.map((p): Sheet => ({ n: p.n, kind: 'other' }))].sort((a, b) => a.n - b.n) };
  let read: string | undefined;
  for (let i = 0; i < Math.min(ask.length, 60); i += 20) {
    const some = ask.slice(i, i + 20); const r = await call({ step: 'sort', ...(read ? { read } : {}), pages: await Promise.all(some.map(async (p) => ({ n: p.n, text: p.title.slice(0, 400), images: [jpeg(await p.picture(SMALL))] }))) });
    read = r.read; known.push(...sheetsFromReply(r.text, some.map((p) => p.n)));
  }
  return { sheets: known.sort((a, b) => a.n - b.n), ...(read ? { read } : {}) };
}

export interface Picked { floors: Sheet[]; outside: Sheet[] }
/** Reads the confirmed pages. A floor that fails is reported and the rest of the house still comes back. */
export async function readPages(name: string, pages: PlanPageSource[], picked: Picked, call: CallHouse, opts: { read?: string; onStep?: (done: number, total: number) => void } = {}): Promise<HouseReading> {
  let read = opts.read; const total = picked.floors.length + (picked.outside.length ? 1 : 0); let done = 0; const step = () => opts.onStep?.(++done, total);
  const page = (n: number) => pages.find((p) => p.n === n)!; const levels: LevelReading[] = []; const failed: string[] = []; let firstError: unknown;
  const one = async (s: Sheet) => {
    const p = page(s.n); const level = s.level ?? 'First floor';
    try {
      const images = [await p.picture(WHOLE)]; for (const part of PARTS) images.push(await p.picture(PART, part));
      const r = await call({ step: 'level', ...(read ? { read } : {}), level, pages: [{ n: p.n, text: wordsWithPlaces(p, 14000), images: images.map(jpeg) }] }); read ??= r.read; levels.push(readLevel(r.text, level));
    } catch (e) { firstError ??= e; failed.push(`${level} could not be read (${e instanceof Error ? e.message : 'no answer'}). Add its rooms by hand, or read that page again.`); }
    step();
  };
  const [first, ...rest] = picked.floors; if (!first) throw new Error('Pick a page with a floor plan.');
  await one(first); // opens the read when sorting did not
  await Promise.all(rest.map(one));
  if (!levels.length) throw firstError instanceof Error ? firstError : new Error('No floor plan could be read.');
  let outside: OutsideReading | null = null;
  if (picked.outside.length && read) {
    try {
      const known = levels.map((l) => { const b = boundsOf(l.rooms.flatMap((r) => r.poly)); return `${l.name} ${Math.round(b[2] - b[0])} x ${Math.round(b[3] - b[1])} ft`; }).join('; ');
      const r = await call({ step: 'outside', read, level: known, pages: await Promise.all(picked.outside.slice(0, 5).map(async (s) => ({ n: s.n, text: wordsWithPlaces(page(s.n), 2500), images: [jpeg(await page(s.n).picture(WHOLE))] }))) }); outside = readOutside(r.text);
    } catch (e) { failed.push(`The outside could not be read (${e instanceof Error ? e.message : 'no answer'}). Check the roof and heights.`); }
    step();
  }
  const h = assembleHouse(name, levels, outside); return { ...h, notes: [...failed, ...h.notes] };
}
