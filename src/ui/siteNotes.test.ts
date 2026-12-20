import { describe, expect, it } from 'vitest';

import { noteKind, noteTooBig } from './siteNotes';

describe('noteKind', () => {
  it('takes a PDF by type or by name', () => {
    expect(noteKind('application/pdf', 'visit.pdf')).toBe('pdf');
    expect(noteKind('', 'Visit Notes.PDF')).toBe('pdf');
  });
  it('takes a photo of the notepad', () => {
    expect(noteKind('image/jpeg', 'IMG_1.jpg')).toBe('image');
    expect(noteKind('image/heic', 'IMG_2.HEIC')).toBe('image');
  });
  it('refuses anything else', () => {
    expect(noteKind('application/zip', 'notes.zip')).toBeNull();
    expect(noteKind('text/html', 'page.html')).toBeNull();
  });
});

describe('noteTooBig', () => {
  it('allows up to 6 MB a file', () => {
    expect(noteTooBig(6_000_000)).toBe(false);
    expect(noteTooBig(6_000_001)).toBe(true);
  });
});
