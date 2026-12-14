// The smallest size a control may have, so it can be hit with a thumb or a gloved finger.
// `hitSlop` only works on the phone app; on the web app the size must be in the style.

export const TAP_MIN = 44;

/** Spread into the style of a small link or icon button. */
export const TAP = { minHeight: TAP_MIN, minWidth: TAP_MIN, justifyContent: 'center' } as const;
