// When the dark "Studwise is learning <language>" note shows.
// Before sign-in (the front door, Log in) the visitor has no account and translation has not started, so the note stays off.

/** `signedIn` is true once the app is past the login gate. */
export function showLearningPill(language: { name: string } | null, progress: { done: number; total: number }, signedIn: boolean): boolean {
  return signedIn && !!language && progress.total > 0 && progress.done < progress.total;
}
