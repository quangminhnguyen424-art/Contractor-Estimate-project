// What the contractor attaches to a job for the AI: site photos, and pages of their own site-visit notes (photo or PDF).
import { describe, expect, it } from 'vitest';

import { pickJobType, type EstimatorAI, type ImageInput } from './ai';
import { attachmentBlocks, attachmentLine, hasSiteNotes, noteLabel } from './attachments';

import { planSystem, planUserText } from './workPlan';

const photo: ImageInput = { mediaType: 'image/jpeg', base64: 'AAA', label: 'Photo 1' };
const page: ImageInput = { mediaType: 'image/jpeg', base64: 'BBB', label: noteLabel(1) };
const pdf: ImageInput = { mediaType: 'application/pdf', base64: 'CCC', label: noteLabel(2) };

describe('attachmentBlocks', () => {
  it('sends a photo as a labeled picture', () => {
    expect(attachmentBlocks([photo])).toEqual([
      { type: 'text', text: 'Photo 1:' },
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: 'AAA' } },
    ]);
  });
  it('sends a PDF as a document, not a picture', () => {
    expect(attachmentBlocks([pdf])[1]).toEqual({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: 'CCC' } });
  });
  it('puts the site notes before the photos, whatever order they were added in', () => {
    expect(attachmentBlocks([photo, page]).filter((b) => b.type === 'text').map((b) => b.text)).toEqual(['Site notes 1:', 'Photo 1:']);
  });
  it('numbers a photo that came without a label', () => {
    expect(attachmentBlocks([{ mediaType: 'image/png', base64: 'X' }])[0]).toEqual({ type: 'text', text: 'Photo 1:' });
  });
});

describe('attachmentLine', () => {
  it('is empty with nothing attached', () => {
    expect(attachmentLine([])).toBe('');
  });
  it('lists photos as before', () => {
    expect(attachmentLine([photo])).toBe('1 site photo(s) attached, in this order: Photo 1.\n\n');
  });
  it('says which attachments are the contractor\'s own notes', () => {
    const line = attachmentLine([photo, page, pdf]);
    expect(line).toContain("2 page(s) or file(s) of the contractor's own site-visit notes attached: Site notes 1, Site notes 2 (PDF).");
    expect(line).toContain('1 site photo(s) attached, in this order: Photo 1.');
  });
});

describe('hasSiteNotes', () => {
  it('is true only when a notes page or file is attached', () => {
    expect(hasSiteNotes([photo])).toBe(false);
    expect(hasSiteNotes([photo, pdf])).toBe(true);
  });
});

describe('planning from site notes', () => {
  const req = { jobTypeId: 'flooring' as const, text: '', finish: 'mid' as const, priceBook: { labor: {}, materials: {} }, markupPct: 20, wantVi: false };
  it('tells the AI the notes pages are the contractor\'s words when nothing was typed', () => {
    expect(planUserText(req, attachmentLine([page]), true)).toContain('(nothing typed: the attached site notes are the contractor\'s notes for this job)');
  });
  it('keeps the old wording with no notes attached', () => {
    expect(planUserText(req, '')).toContain('(no notes: use the photos, the type of work and the size)');
  });
  it('has rules for reading site notes', () => {
    const s = planSystem(false);
    expect(s).toContain('Site notes');
    expect(s).toMatch(/cannot read|can't read/i);
    expect(s).toMatch(/sketch/i);
  });
});

describe('looking at photos', () => {
  const s = planSystem(false);
  it('has the AI say what each photo shows before judging it', () => {
    expect(s).toMatch(/what it shows/i);
  });
  it('checks the photos against each other', () => {
    expect(s).toMatch(/same (room|area) .*(more than one|several) photo/i);
  });
  it('flags materials that need testing before they are disturbed', () => {
    expect(s).toMatch(/asbestos/i);
    expect(s).toMatch(/lead/i);
  });
  it('asks for the one extra photo that would change the price', () => {
    expect(s).toMatch(/photo .*would (change|settle)/i);
  });
  it('lets visible conditions add work, marked with the photo it came from', () => {
    expect(s).toMatch(/"from": "Photo/);
  });
});

describe('pickJobType', () => {
  it('shows the site notes to the AI when the contractor typed nothing', async () => {
    let got: ImageInput[] | undefined; let prompt = '';
    const ai = { complete: async (p: string, images?: ImageInput[]) => { prompt = p; got = images; return 'roofing'; } } as unknown as EstimatorAI;
    const id = await pickJobType(ai, '', [{ id: 'roofing', name: 'Roof replacement' }, { id: 'bathroom', name: 'Bathroom remodel' }], [page]);
    expect(id).toBe('roofing');
    expect(got).toEqual([page]);
    expect(prompt).toContain('site notes');
  });
});

describe('answer length', () => {
  it('keeps each note to one short sentence, so a long job still fits in one answer', () => {
    expect(planSystem(false)).toMatch(/one sentence, 30 words at most/);
  });
});
