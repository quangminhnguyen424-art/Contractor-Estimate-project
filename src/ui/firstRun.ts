// First run: what the very first screens show before the visitor has chosen anything.
import { BUILT_IN, LANGUAGES, type Language } from '../i18n/languages';

/**
 * The language "Your language" opens in: the phone's own language when the app has it built in
 * (English, Tiếng Việt, Español), English otherwise. Same result as a tap on that row, without the tap.
 */
export function firstRunLanguage(device: Language | null): Language {
  const english = LANGUAGES.find((l) => l.code === 'en-US') ?? LANGUAGES[0];
  return device && BUILT_IN.includes(device.code) ? LANGUAGES.find((l) => l.code === device.code) ?? english : english;
}

export type SignInMode = 'in' | 'up' | 'forgot';

/** The note at the foot of the sheet ("Your account keeps your work backed up…") is true only for someone creating an account. */
export const showsAccountNote = (mode: SignInMode): boolean => mode === 'up';
