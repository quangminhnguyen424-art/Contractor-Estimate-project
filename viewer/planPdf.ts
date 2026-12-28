// Opens a drawing set in the browser: draws its pages as pictures and finds the words on them. The file itself stays on
// this computer; only the pictures and words of the pages that get read are sent on. Loaded by the contractor's screen
// as a separate file, only when someone picks a PDF.
import * as pdfjs from 'pdfjs-dist';

import { withoutContacts } from '../src/engine/house/read';

export interface PlanWord { s: string; x: number; y: number; h: number }
export interface PlanPage {
  n: number; /** The biggest words on the sheet, which hold its title. */ title: string; words: PlanWord[];
  /** A JPEG as base64, its long side at most `long` pixels, of the whole page or a part of it (0 to 1). */
  picture: (long: number, part?: [number, number, number, number]) => Promise<string>;
}
export interface PlanFile { pages: PlanPage[]; total: number; close: () => void }
export const MAX_PAGES = 60;

async function toJpeg(c: HTMLCanvasElement) { const s = c.toDataURL('image/jpeg', 0.82); c.width = c.height = 0; return s.slice(s.indexOf(',') + 1); }
const canvas = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); return { c, g }; };

/** The page title on a sheet is among its largest lettering; the biggest lines come first. */
export function titleOf(words: PlanWord[]): string {
  return [...words].filter((w) => /[a-z]{3}/i.test(w.s)).sort((a, b) => b.h - a.h).slice(0, 14).map((w) => w.s).join(' ').slice(0, 400);
}

async function openPdf(data: ArrayBuffer): Promise<PlanFile> {
  pdfjs.GlobalWorkerOptions.workerSrc = '/plan-pdf-worker.js';
  const doc = await pdfjs.getDocument({ data, enableXfa: false }).promise; const pages: PlanPage[] = [];
  for (let n = 1; n <= Math.min(doc.numPages, MAX_PAGES); n++) {
    const page = await doc.getPage(n); const v = page.getViewport({ scale: 1 }); const text = await page.getTextContent();
    const words = text.items.flatMap((i): PlanWord[] => {
      if (!('str' in i) || !i.str.trim()) return []; const [, , , , tx, ty] = pdfjs.Util.transform(v.transform, i.transform);
      const s = withoutContacts(i.str).trim(); return s ? [{ s, x: Math.round((tx / v.width) * 1000) / 10, y: Math.round((ty / v.height) * 1000) / 10, h: Math.round(Math.hypot(i.transform[2], i.transform[3]) * 10) / 10 }] : [];
    });
    pages.push({
      n, words, title: titleOf(words),
      picture: async (long, part = [0, 0, 1, 1]) => {
        const w = v.width * (part[2] - part[0]); const h = v.height * (part[3] - part[1]); const scale = long / Math.max(w, h); const { c, g } = canvas(w * scale, h * scale);
        await page.render({ canvas: null, canvasContext: g, viewport: page.getViewport({ scale, offsetX: -v.width * part[0] * scale, offsetY: -v.height * part[1] * scale }), background: '#fff' }).promise; page.cleanup(); return toJpeg(c);
      },
    });
  }
  return { pages, total: doc.numPages, close: () => void doc.loadingTask.destroy() };
}
async function openImages(files: File[]): Promise<PlanFile> {
  const pages = await Promise.all(files.slice(0, MAX_PAGES).map(async (f, i): Promise<PlanPage> => {
    const b = await createImageBitmap(f);
    return { n: i + 1, title: '', words: [], picture: async (long, p = [0, 0, 1, 1]) => { const w = b.width * (p[2] - p[0]); const h = b.height * (p[3] - p[1]); const k = Math.min(2, long / Math.max(w, h)); const { c, g } = canvas(w * k, h * k); g.drawImage(b, b.width * p[0], b.height * p[1], w, h, 0, 0, c.width, c.height); return toJpeg(c); } };
  }));
  return { pages, total: files.length, close: () => {} };
}
/** A PDF, or photos of the sheets. */
export async function open(files: File[]): Promise<PlanFile> {
  const pdf = files.find((f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name));
  return pdf ? openPdf(await pdf.arrayBuffer()) : openImages(files.filter((f) => /^image\/(jpeg|png|webp)$/.test(f.type)));
}
(window as unknown as { StudwisePlans: object }).StudwisePlans = { open };
