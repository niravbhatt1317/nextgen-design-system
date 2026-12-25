/**
 * The font weights, as one list.
 *
 * FOUR, AND THE PRODUCT WRITES NO OTHERS. Counted on 2026-12-24 across the
 * console's `src` and this library's shipped code: 500 is written 1,047 times,
 * 600 920 times, 400 231 times and 700 forty times. Nothing sits between them.
 *
 * NAMED FOR THE WEIGHT, NOT A ROLE, where the sizes are named for a job. A size
 * has one job; a weight does not - 500 is a label, a button, a menu item and a
 * name, and 600 is a title, the active tab and an avatar letter (T-18). A role
 * name would claim a weight for one of them.
 *
 * WHAT EACH IS FOR (T-18, and the ruling of 2026-12-24):
 *   regular   400  reading text and plain rows
 *   medium    500  labels, buttons, menu items, names
 *   semibold  600  titles, section heads, the active tab, the avatar letter
 *   bold      700  ONE job: a word made strong inside a sentence. Never a
 *                  heading - hierarchy comes from size, not weight (T-19).
 *
 * THE UTILITIES KEEP TAILWIND'S NAMES. The components already write the medium,
 * semibold and bold weight utilities about 650 times, and those resolve to these
 * same four numbers. So the keys below are Tailwind's own - including `normal`
 * for 400 - and each now points at a custom property. Nothing is renamed and
 * nothing moves on screen; a theme can now change a weight in one place.
 *
 * NO UTILITY CLASS IS SPELLED OUT IN THIS FILE, for the reason `type.ts` gives:
 * Tailwind scans comments too.
 */
export const WEIGHT_SCALE = {
  regular: '400', //   reading text, plain rows
  medium: '500', //    labels, buttons, menu items, names
  semibold: '600', //  titles, section heads, the active tab
  bold: '700', //      a strong word inside a sentence, and nothing else
} as const;

/** Every weight name, lightest first. */
export const WEIGHT_STEPS = Object.keys(WEIGHT_SCALE) as (keyof typeof WEIGHT_SCALE)[];

/** Tailwind's own key for each weight - `normal` is its word for 400. */
const UTILITY_KEY: Record<keyof typeof WEIGHT_SCALE, string> = {
  regular: 'normal',
  medium: 'medium',
  semibold: 'semibold',
  bold: 'bold',
};

/** The weights as Tailwind wants them: its own keys, each pointing at a custom property. */
export const WEIGHT_UTILITIES: Record<string, string> = Object.fromEntries(
  WEIGHT_STEPS.map((step) => [UTILITY_KEY[step], `var(--mdt-font-weight-${step})`])
);
