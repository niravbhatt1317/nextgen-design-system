/**
 * The shape tokens, as one list: corner radius, border width, opacity and the focus ring.
 *
 * Four places have to agree about these names and none of them can import CSS: the `--mdt-*`
 * declarations in `globals.css`, the theme keys in `tailwind.config.ts` (which turn each one into a
 * utility), the class merger in `src/utils/cn.ts` (which has to be told what they are, or two of
 * them survive one `cn()` call and the browser picks the alphabetical winner), and the safelist in
 * `shipped.ts`. This file is what they agree about, and `shape.test.ts` fails when `globals.css`
 * drifts from it.
 *
 * Every value here was ruled by Nirav between 2026-12-28 and 2026-12-30, each from a before and
 * after picture of every place it lands. DECISIONS.md carries his words.
 *
 * Shadow is not in this file because it needed no new token: the six `--mdt-shadow-*` steps already
 * ship. What was ruled for shadow is who takes which step, and that lives in the components.
 */

/**
 * CORNER RADIUS. Seven steps, numbered as spacing is: the number is a ratio to the 4px base, so
 * `radius-200` is 8px exactly as `space-200` is. Nirav chose numbers over job names on 2026-12-29
 * ("we have decidede to go with the Numbered naming"), which departs from the 15 December rule that
 * a token is named for its job. It is his call and it is recorded, not an oversight.
 *
 * Rem, like spacing, and for the same reason: `--mdt-radius` has always been `0.5rem`, so
 * `radius-200` has to be byte-for-byte that or the alias below would not be one.
 *
 * AN INNER CORNER HAS NO TOKEN. A box sitting inside another takes the outer radius minus the gap
 * between them: the 6 on a menu row is the menu's 10 minus its 4 of padding. It is written as that
 * sum where it is used, so the two cannot drift.
 */
export const RADIUS_SCALE = {
  'radius-0': '0',
  'radius-100': '0.25rem', // 4px  - tab chips, tool chips, small marks
  'radius-150': '0.375rem', // 6px  - menu rows, option rows, toggle items
  'radius-200': '0.5rem', // 8px  - fields, buttons, the tooltip, boxes inside a card
  'radius-250': '0.625rem', // 10px - anything that floats off a control: menus, popovers, lists
  'radius-300': '0.75rem', // 12px - cards, the dialog, the bulk bar, stand-alone boxes
  'radius-full': '999px', // pills, circles, count chips, thin bars
} as const;

export type RadiusStep = keyof typeof RADIUS_SCALE;
export const RADIUS_STEPS = Object.keys(RADIUS_SCALE) as RadiusStep[];

/** `{ 'radius-200': 'var(--mdt-radius-200)' }`, so the utility reads `mdt-rounded-radius-200`. */
export const RADIUS_UTILITIES = Object.fromEntries(
  RADIUS_STEPS.map((step) => [step, `var(--mdt-${step})`])
) as Record<RadiusStep, string>;

/**
 * BORDER WIDTH. Four, in px: a border is device pixels and does not grow with the reader's font
 * size, which is the same reason the spacing hairline is the one spacing step quoted in px.
 *
 * `mark` is 1.5px and is only for the ring of a small round mark (a radio, a step disc, a status
 * dot), where 1 reads thin and 2 reads heavy. Connectors, boxes and pills are `hairline`.
 */
export const BORDER_WIDTH_SCALE = {
  'border-width-none': '0',
  'border-width-hairline': '1px',
  'border-width-mark': '1.5px',
  'border-width-strong': '2px',
} as const;

export type BorderWidthStep = keyof typeof BORDER_WIDTH_SCALE;
export const BORDER_WIDTH_STEPS = Object.keys(BORDER_WIDTH_SCALE) as BorderWidthStep[];

/**
 * The Tailwind key drops the leading `border-`, so the utility reads `mdt-border-width-hairline`
 * and not `mdt-border-border-width-hairline`. `width-` stays in the key on purpose: a bare
 * `mdt-border-none` is already Tailwind's `border-style: none`, which is a different thing.
 */
export const BORDER_WIDTH_KEYS = BORDER_WIDTH_STEPS.map((step) => step.replace(/^border-/, ''));
export const BORDER_WIDTH_UTILITIES = Object.fromEntries(
  BORDER_WIDTH_STEPS.map((step) => [step.replace(/^border-/, ''), `var(--mdt-${step})`])
) as Record<string, string>;

/**
 * OPACITY. One token per job, and every other value that job used to be written at folds to it.
 * Hover gets none: a part under the pointer changes colour, it does not fade. Drawings and
 * animations keep their own literal values.
 */
export const OPACITY_SCALE = {
  'opacity-disabled': '0.5', // cannot be used
  'opacity-dimmed': '0.65', // off or inactive, still readable
  'opacity-dragging': '0.4', // the thing left behind while its ghost moves
  'opacity-busy': '0.6', // content that is being refreshed
  'opacity-glyph': '0.5', // an icon, chevron or dot sitting quieter than its text
} as const;

export type OpacityStep = keyof typeof OPACITY_SCALE;
export const OPACITY_STEPS = Object.keys(OPACITY_SCALE) as OpacityStep[];

/** The Tailwind key drops `opacity-`, so the utility reads `mdt-opacity-disabled`. */
export const OPACITY_KEYS = OPACITY_STEPS.map((step) => step.replace(/^opacity-/, ''));
export const OPACITY_UTILITIES = Object.fromEntries(
  OPACITY_STEPS.map((step) => [step.replace(/^opacity-/, ''), `var(--mdt-${step})`])
) as Record<string, string>;

/**
 * THE FOCUS RING. Three numbers; the colour is `--mdt-focus-color`, declared with the colours.
 *
 * There is no token for the inside ring. It is the same gap, negative, and a second number that
 * must always equal the first is a number waiting to disagree. The two classes in `globals.css`
 * (`mdt-focus-ring`, `mdt-focus-ring-inset`) are how a part asks for one or the other.
 *
 * The halo belongs to fields alone. In error it turns red and stronger; that is its own token so a
 * field never has to write the sum by hand.
 */
export const FOCUS_SCALE = {
  'focus-width': '2px',
  'focus-gap': '2px',
  'focus-halo': '0 0 0 3px hsl(var(--mdt-primary) / 0.08)',
  'focus-halo-danger': '0 0 0 3px hsl(var(--mdt-destructive) / 0.14)',
} as const;

export type FocusStep = keyof typeof FOCUS_SCALE;
export const FOCUS_STEPS = Object.keys(FOCUS_SCALE) as FocusStep[];

/** The two classes a part uses to draw keyboard focus. Written by hand in `globals.css`. */
export const FOCUS_CLASSES = ['focus-ring', 'focus-ring-inset'] as const;

/**
 * The halo as box-shadow utilities: `mdt-shadow-focus-halo` and its error twin. They are named keys
 * because Tailwind reads an arbitrary `var()` after `shadow-` as a shadow colour, which compiles and
 * paints nothing.
 */
export const FOCUS_SHADOW_KEYS = ['focus-halo', 'focus-halo-danger'] as const;
