// What a screen reader says for a control. A label replaces the words drawn inside the control,
// so it has to carry all of them, already in the user's language.

/** A list row: its title, the line under it and the value on the right ("Backup, This phone only"). */
export const spokenRow = (title: string, sub?: string, right?: string): string =>
  [title, sub, right].filter(Boolean).join(', ');

/** A work-list row: its name, quantity with unit (none for a lump sum) and cost ("Change Demo, 120 SF, $480"). */
export const spokenWork = (name: string, qty: string, unit: string, cost: string): string =>
  ['Change ' + name, unit === 'LS' ? '' : `${qty} ${unit}`, cost].filter(Boolean).join(', ');
