import type { Language } from './languages';

/** The page language for a screen reader: the language part of the BCP-47 tag ("vi-VN" gives "vi"). A typed-in language is unknown (""). */
export function pageLangTag(l: Language | null | undefined): string {
  if (!l) return 'en';
  if (l.code.startsWith('x-')) return '';
  return l.code.split('-')[0].toLowerCase();
}

interface PageDoc { documentElement: { lang: string } }

/** Web only: tell the page which language it is in. Does nothing on a phone (no `document`). */
export function applyPageLanguage(l: Language | null | undefined, doc: PageDoc | undefined = (globalThis as { document?: PageDoc }).document): void {
  if (!doc?.documentElement) return;
  doc.documentElement.lang = pageLangTag(l);
}
