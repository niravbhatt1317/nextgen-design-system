import { cn } from '@/utils';

/**
 * The look of the panel's word-and-glyph switch: one word, the exchange glyph after it, and a press that turns the
 * word into the other one. Two places wear it - **And / Or** on the second row, a box of its own, and **Any / All**
 * docked in the front of a value field, where the field's border is its edge - and both take the word, the glyph and
 * their inks from here, so the two cannot drift apart (Nikhil, 2026-12-11: "Reuse that component or its styles, so
 * both look and behave the same: the word's size, weight and colour, the refresh icon with its size and colour, the
 * space between them").
 *
 * Not a public part: nothing outside this folder draws one.
 */

/* the word at 13 / 500 in the label ink, the glyph one step quieter and 6 after it; under the pointer both take the
 * primary ink */
const SWITCH_INK = cn(
  'mdt-inline-flex mdt-cursor-pointer mdt-items-center mdt-gap-space-150',
  'mdt-text-size-body mdt-font-medium mdt-text-neutral-90 mdt-transition-colors hover:mdt-text-primary',
  '[&>svg]:mdt-text-neutral-70 hover:[&>svg]:mdt-text-primary',
  'focus-visible:mdt-outline-none'
);

/** The glyph both switches draw, and its size. */
export const SWITCH_GLYPH = { name: 'refresh-cw', size: 14 } as const;

/** And / Or: a 32 box with corners 8, 8 in. Its edge goes primary under the pointer; the keyboard adds the halo. */
export const SWITCH_BOXED = cn(
  SWITCH_INK,
  'mdt-h-8 mdt-rounded-[8px] mdt-border mdt-border-neutral-30 mdt-bg-background mdt-px-space-200',
  'hover:mdt-border-primary',
  'focus-visible:mdt-border-primary focus-visible:mdt-shadow-[0_0_0_3px_hsl(var(--mdt-primary)/0.08)]'
);

/**
 * The width of the docked switch: 8, the longer word (Any, 25 at 13 / 500), 6, the 14 glyph, 8, and the hairline. It
 * is one width for both words, so the glyph keeps its place and the chips after it do not move on a press. The class
 * below and the value field's dock carry the same number.
 */
export const SWITCH_DOCKED_WIDTH = 62;

/**
 * Any / All docked in a value field: no box of its own. The field's border is its top, left and bottom edge, a
 * hairline in the field's border colour is its right one, and its left corners follow the field's (8, less the 1 of
 * the border). The word stands at the left and the glyph at the right. Under the pointer the part fills with the
 * neutral hover grey; the keyboard draws the focus line inside it.
 */
export const SWITCH_DOCKED = cn(
  SWITCH_INK,
  'mdt-h-full mdt-w-[62px] mdt-shrink-0 mdt-justify-between mdt-rounded-l-[7px] mdt-rounded-r-none',
  'mdt-border-0 mdt-border-r mdt-border-solid mdt-border-neutral-30 mdt-bg-transparent mdt-px-space-200',
  'hover:mdt-bg-neutral-10',
  'focus-visible:mdt-shadow-[inset_0_0_0_1px_hsl(var(--mdt-primary))]'
);
