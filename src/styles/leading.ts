/**
 * The leading (line-height) ladder, as one list.
 *
 * MEASURED, NOT DESIGNED. A census of 8,873 size-and-leading pairs across the
 * console and this library (2026-12-22) found 91% of every pixel leading
 * already on six values - 16, 20, 24, 28, 32, 36 - a 4px rhythm nobody had
 * written down. Atlassian's type tokens, read the same day, use the same six.
 * 18 is the seventh: 183 uses, and a ruled spec in Tabs (13 on an 18 line).
 *
 * NUMBERED LIKE SPACING, and for spacing's reason. A leading step has no role
 * of its own: 16 serves 11 AND 12, 20 serves 13 AND 14, and 18 is tighter than
 * the default under 13 and looser than it under 12. A name borrowed from a size
 * would claim a step belongs to that size, which is the one thing the census
 * disproved. So each step carries the number the spacing scale gives the same
 * value - 400 is 16px in both, 450 is 18px in both - and an exception that
 * turns up later (22 would be 550) already has its name. (Nirav, 2026-12-22.)
 *
 * THESE ARE THE OVERRIDE. Every type step carries its own default leading (see
 * `TYPE_LEADING_DEFAULT` in type.ts), so text taking the default writes no
 * leading at all. A step from this list is written only to depart from it, and
 * ALWAYS AFTER the size: the class merger drops a leading that a size follows,
 * because a size utility sets a line height too.
 *
 * `flat` IS NOT A STEP. It is the ratio 1 - a line exactly as tall as the
 * glyph, for a letter centred in a mark, a digit in a box, a KPI figure. It is
 * the one leading that has to track the font size, so it is the one that stays
 * unitless. Named `flat` because Tailwind already owns `none`.
 *
 * REM, like type and spacing: a reader who raises their browser's font size
 * moves the leading with the type, and the step still lands on the 4px grid.
 *
 * 14 IS THE FLOOR, AND IT IS FOR 11 ONLY. An 11px second line written at ratio
 * 1.2 rendered 13.2; on the 16 line it grew 2.8px a row, and a thirteen-row
 * region list grew 36.6px. 14 is the nearest even line that keeps it tight.
 * Nothing above 11px takes it. (Nirav, 2026-12-23.)
 *
 * As in type.ts, no utility class is spelled out in this file - Tailwind would
 * emit it.
 */
export const LEADING_SCALE = {
  flat: '1', //            the glyph itself - marks, digits in boxes, KPI figures
  '350': '0.875rem', //    14px  the tight second line - 11px text stacked under a label (Nirav, 2026-12-23)
  '400': '1rem', //        16px  default under 11 and 12
  '450': '1.125rem', //    18px  the measured exception - Tabs (13), KPI labels (12), code
  '500': '1.25rem', //     20px  default under 13 and 14
  '600': '1.5rem', //      24px  default under 16
  '700': '1.75rem', //     28px  default under 20
  '800': '2rem', //        32px  default under 24
  '900': '2.25rem', //     36px  default under 30 and 32
} as const;

/** Every step name, in ladder order. */
export const LEADING_STEPS = Object.keys(LEADING_SCALE) as (keyof typeof LEADING_SCALE)[];

/** The steps the class merger cannot recognise by itself - a bare number already reads as a length. */
export const LEADING_NAMED_STEPS = LEADING_STEPS.filter((step) => Number.isNaN(Number(step)));

/** The ladder as Tailwind wants it: each step pointing at its custom property. */
export const LEADING_UTILITIES = Object.fromEntries(
  LEADING_STEPS.map((step) => [step, `var(--mdt-leading-${step})`])
) as Record<keyof typeof LEADING_SCALE, string>;
