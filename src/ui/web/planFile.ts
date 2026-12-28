// Loads the drawing-set reader (PDF.js, a separate file on the site) the first time someone picks a file.
import type { PlanPageSource } from '@/engine/house/readPlans';

export interface OpenPlan { pages: PlanPageSource[]; total: number; close: () => void }
type Reader = { open: (files: File[]) => Promise<OpenPlan> };
let loading: Promise<Reader> | null = null;
function reader(): Promise<Reader> {
  return (loading ??= new Promise((resolve, reject) => {
    const s = document.createElement('script'); s.src = '/plan-pdf.js';
    s.onload = () => { const r = (window as unknown as { StudwisePlans?: Reader }).StudwisePlans; if (r) resolve(r); else reject(new Error('The plan reader did not start. Reload the page and try again.')); };
    s.onerror = () => { loading = null; s.remove(); reject(new Error('The plan reader could not load. Check your connection and try again.')); };
    document.head.appendChild(s);
  }));
}
export const MAX_PLAN_MB = 80;

/** Lets the user pick a PDF or photos of the sheets. Null when they pick nothing. */
export function pickPlan(): Promise<OpenPlan | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input'); input.type = 'file'; input.accept = 'application/pdf,image/jpeg,image/png,image/webp'; input.multiple = true;
    input.addEventListener('cancel', () => resolve(null));
    input.onchange = () => {
      const files = [...(input.files ?? [])]; if (!files.length) { resolve(null); return; }
      if (files.reduce((t, f) => t + f.size, 0) > MAX_PLAN_MB * 1e6) { reject(new Error('That file is over 80 MB. Send only the floor plans, elevations, sections and roof plan.')); return; }
      reader().then((r) => r.open(files)).then((p) => (p.pages.length ? resolve(p) : reject(new Error('That file has no pages that can be read. Pick a PDF, JPG or PNG.'))))
        .catch((e: unknown) => reject(e instanceof Error && /password/i.test(`${e.name} ${e.message}`) ? new Error('That PDF is locked with a password. Ask for an unlocked copy.') : e instanceof Error && /plan reader|80 MB/.test(e.message) ? e : new Error('That file could not be opened. Pick a PDF, JPG or PNG.')));
    };
    input.click();
  });
}
