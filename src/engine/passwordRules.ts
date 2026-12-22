/** What a new password needs (shown as a checklist while typing). The reset page (public/reset.html) repeats this rule; a test keeps the two equal. */
export const PASSWORD_RULES = [
  { label: 'At least 8 characters', ok: (p: string) => p.length >= 8 },
  { label: '1 uppercase letter', ok: (p: string) => /[A-Z]/.test(p) },
  { label: '1 lowercase letter', ok: (p: string) => /[a-z]/.test(p) },
  { label: '1 number', ok: (p: string) => /\d/.test(p) },
];

export const passwordOk = (p: string): boolean => PASSWORD_RULES.every((r) => r.ok(p));
