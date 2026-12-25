/**
 * The class lists Text and Heading share: the inks, the leading steps and the
 * truncation modes.
 *
 * Every class is written out in full, because Tailwind finds classes by reading
 * this file as text - a class assembled from parts is never emitted.
 */

/**
 * The inks, named as the rulebook names them (C-45 to C-47). `inherit` writes
 * no colour at all, so the text follows its parent - the default, because most
 * text in the product sits inside a part that already chose its ink.
 */
export const TONE_CLASS = {
  inherit: '',
  primary: 'mdt-text-neutral-150',
  secondary: 'mdt-text-neutral-90',
  muted: 'mdt-text-muted-foreground',
  faint: 'mdt-text-faint',
  foreground: 'mdt-text-foreground',
} as const;

/**
 * The leading ladder, for departing from a size's own line height. `inherit`
 * hands the line height back to the parent - for text inside a table cell or a
 * button, which set their own.
 */
export const LEADING_CLASS = {
  '350': 'mdt-leading-350',
  '400': 'mdt-leading-400',
  '450': 'mdt-leading-450',
  '500': 'mdt-leading-500',
  '600': 'mdt-leading-600',
  '700': 'mdt-leading-700',
  '800': 'mdt-leading-800',
  '900': 'mdt-leading-900',
  flat: 'mdt-leading-flat',
  inherit: 'mdt-leading-[inherit]',
} as const;

/** One line with an ellipsis, or a clamp to two or three lines. */
export const TRUNCATE_CLASS = {
  1: 'mdt-truncate',
  2: 'mdt-line-clamp-2',
  3: 'mdt-line-clamp-3',
} as const;

export type TextTone = keyof typeof TONE_CLASS;
export type TextLeading = keyof typeof LEADING_CLASS;
export type TextTruncate = boolean | 2 | 3;

/** The truncation class for a `truncate` prop: `true` is one line. */
export const truncateClass = (truncate: TextTruncate | undefined): string => {
  if (truncate === undefined || truncate === false) return '';
  return TRUNCATE_CLASS[truncate === true ? 1 : truncate];
};
