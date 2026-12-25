/**
 * Letter spacing, as one list.
 *
 * TWO VALUES, NAMED FOR THEIR JOB. Counted on 2026-12-24: 146 lines across the
 * console and this library set a letter spacing, in ten different values, and
 * they were doing two jobs. Every one was photographed before and after the
 * fold (Nirav: "Yes fold look right").
 *
 *   tight  -0.01em  large figures and titles - a KPI value, a hero title, a
 *                   card or dialog heading. Anything tighter moved here.
 *   caps    0.04em  UPPERCASE labels - "Sort by", a group heading, a column
 *                   eyebrow - and keyboard shortcut hints. Every uppercase
 *                   label at another value moved here.
 *
 * Text that is neither takes no letter spacing at all. Small positive spacing
 * on mixed-case text was removed, not tokenised.
 *
 * NOT IN THIS LIST, ON PURPOSE: the wide spacing on masked secrets and
 * one-time-code fields. That spreads dots or digits so they can be counted; it
 * is a property of those two parts, not a type style, and stays where it is.
 *
 * EM, NOT REM, where every other type token is rem: letter spacing is a
 * fraction of the glyph, so it has to follow the font size it sits on.
 *
 * `tight` REPLACES TAILWIND'S OWN KEY OF THE SAME NAME, which was -0.025em.
 * Three places here used it and all three were shown at -0.01em and approved.
 * Tailwind's other keys are left working.
 *
 * NO UTILITY CLASS IS SPELLED OUT IN THIS FILE - Tailwind scans comments too.
 */
export const TRACKING_SCALE = {
  tight: '-0.01em', //  large figures and titles
  caps: '0.04em', //    uppercase labels, shortcut hints
} as const;

/** Both names, tighter first. */
export const TRACKING_STEPS = Object.keys(TRACKING_SCALE) as (keyof typeof TRACKING_SCALE)[];

/** The list as Tailwind wants it: each name pointing at its custom property. */
export const TRACKING_UTILITIES = Object.fromEntries(
  TRACKING_STEPS.map((step) => [step, `var(--mdt-tracking-${step})`])
) as Record<keyof typeof TRACKING_SCALE, string>;
