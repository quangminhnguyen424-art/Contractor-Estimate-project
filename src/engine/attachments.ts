// What the contractor attaches to a job for the AI: site photos, and pages of their own site-visit notes
// (a photo of the notepad, or a PDF). The notes are the contractor's words; the photos are evidence to check.
import type { ImageInput } from './ai';

const NOTE = 'Site notes';

/** "Site notes 2": the label that marks an attachment as a page of the contractor's notes. */
export const noteLabel = (n: number) => `${NOTE} ${n}`;
const isNote = (a: ImageInput) => (a.label ?? '').startsWith(NOTE);
const isPdf = (a: ImageInput) => a.mediaType === 'application/pdf';

export const hasSiteNotes = (items: ImageInput[]) => items.some(isNote);

/** Notes first (they say what the job is), then the photos; photos with no label are numbered in order. */
function ordered(items: ImageInput[]): ImageInput[] {
  let n = 0;
  const labeled = items.map((a) => (isNote(a) ? a : { ...a, label: a.label ?? `Photo ${++n}` }));
  return [...labeled.filter(isNote), ...labeled.filter((a) => !isNote(a))];
}

export type Block = { type: 'text'; text: string } | { type: 'image' | 'document'; source: { type: 'base64'; media_type: string; data: string } };

/** The message blocks for Claude: every attachment preceded by its label, so findings can name the right one. */
export function attachmentBlocks(items: ImageInput[]): Block[] {
  return ordered(items).flatMap((a): Block[] => [
    { type: 'text', text: `${a.label}:` },
    { type: isPdf(a) ? 'document' : 'image', source: { type: 'base64', media_type: a.mediaType, data: a.base64 } },
  ]);
}

/** One or two sentences saying what is attached, so the AI knows which pages are notes and which are photos. */
export function attachmentLine(items: ImageInput[]): string {
  if (!items.length) return '';
  const all = ordered(items);
  const notes = all.filter(isNote);
  const photos = all.filter((a) => !isNote(a));
  const parts: string[] = [];
  if (notes.length) parts.push(`${notes.length} page(s) or file(s) of the contractor's own site-visit notes attached: ${notes.map((a) => `${a.label}${isPdf(a) ? ' (PDF)' : ''}`).join(', ')}.`);
  if (photos.length) parts.push(`${photos.length} site photo(s) attached, in this order: ${photos.map((a) => a.label).join(', ')}.`);
  return `${parts.join('\n')}\n\n`;
}
