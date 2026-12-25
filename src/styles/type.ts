import type { LEADING_SCALE } from './leading';

/**
 * The type scale, as one list.
 *
 * The same three places have to agree about these names as for spacing, and for
 * the same reason - nobody can import CSS: the `--mdt-font-size-*` declarations
 * in `globals.css`, the `fontSize` key in `tailwind.config.ts`, and the class
 * merger in `src/utils/cn.ts`. This file is what they agree about, and
 * `type.test.ts` fails if `globals.css` drifts from it.
 *
 * NAMED FOR THE JOB, NOT THE VALUE - and this is where type parts company with
 * spacing. The naming law of 2026-12-15 says a token is named for the job it
 * does, and allows numbers only on primitive ramps and "on the spacing scale,
 * where `space-100` is a ratio to the base rather than a position". Spacing
 * earned its numbers because padding has no roles: 8px between a dot and a
 * label is the same 8px between two cards. Type is the opposite. The console's
 * own rulebook already measured the roles (T-09): table cell 12, tabs 12,
 * badges 12, card label 12, breadcrumb 12, button 13, toolbar control 13,
 * sidebar row 14, table header 11, page title 20, card value 24. A scale with
 * roles that visible should name them.
 *
 * THE NAMES ARE NOT NEW. They are the seven proposed in the NextGen Token Spec
 * on 2026-12-15, unchanged, plus the two steps ruled on 2026-12-21. `body` is
 * 13 because T-08 rules 13 the default; `caption` is 11 because T-06 floors the
 * scale there.
 *
 * THE KEYS CARRY THEIR OWN NAMESPACE - `size-body`, not `body` - so the utility
 * reads `mdt-text-size-body`. This is not tidiness. Tailwind's `text-` prefix
 * serves BOTH font size and text colour, and this library already ships
 * `--mdt-text-subtle`, `--mdt-text-danger` and six more colours under it. A
 * bare key would put `mdt-text-caption` (a size) beside `mdt-text-subtle` (a
 * colour) in one namespace with nothing to tell them apart - exactly the
 * ambiguity the spacing scale added `space-` to prevent, arriving by a
 * different door.
 *
 * REM, NOT PX, for the reason spacing is rem: a reader who raises their
 * browser's font size should move the type with it. Tailwind's own size steps
 * are rem too, so three of them name a value this scale also names and the two
 * cannot disagree about pixels. The px figure stays in the comment beside each
 * step, because that is the number a designer says out loud and the number
 * every ruling is written in.
 *
 * NO UTILITY CLASS IS SPELLED OUT IN THIS FILE, and that is not fussiness.
 * Tailwind scans everything under `src/` for class names and cannot tell a
 * comment from code, so a class named in prose emits a REAL rule into the
 * published stylesheet. An earlier draft of this comment did exactly that -
 * caught by counting the utilities in `dist/styles.css` and finding one that
 * nothing used. `spacing.test.ts` carries the same warning for the same reason.
 *
 * NINE STEPS, AND EVERY ONE WAS MEASURED. These are not a designer's ladder;
 * they are what the product writes after the type pass of 2026-12-21/22, when
 * every other size was moved onto them. Nothing below 11 (T-06) - ten ruled places draw smaller
 * and are registered in `docs/foundation/Type.mdx`, none of them a step here - and nothing
 * between the steps.
 *
 * TAILWIND'S OWN STEPS ARE NOT REMOVED. They keep working, because the
 * components hold ~1,900 uses of that form and converting them is not one
 * change.
 *
 * EVERY STEP CARRIES A DEFAULT LEADING (since 2026-12-22), exactly as Tailwind's
 * own size utilities do - `TYPE_LEADING_DEFAULT` below. Until then these tokens
 * set only the size, so swapping one in for a Tailwind step kept the pixels and
 * silently dropped the line height, and no component could migrate. The
 * pairings are the measured ones, and six of them are identical to the Tailwind
 * step they replace, so that rename moves nothing on screen.
 *
 * `size-code` IS THE TENTH NAME AND NOT A TENTH SIZE. It is 12px - the size 67
 * of the console's 98 sized monospace declarations already use - on an 18 line,
 * the leading that text most often sits on. It exists so code has one answer;
 * the face comes from the mono font utility written beside it.
 *
 * Tailwind's ladder also names sizes this scale deliberately does not - 18 and
 * 36 among them - so a component reaching for one of those is writing an
 * off-scale size that no escape scan flags. Same shape of invisibility as the
 * spacing scale's `p-7`. Logged, not fixed here.
 */
export const TYPE_SCALE = {
  'size-caption': '0.6875rem', //       11px <- the floor (T-06); table header, mark initials
  'size-body-small': '0.75rem', //      12px     table cell, tabs, badges, card label, breadcrumb
  'size-body': '0.8125rem', //          13px <- THE DEFAULT (T-08); button, toolbar control
  'size-body-large': '0.875rem', //     14px     sidebar row
  'size-heading-small': '1rem', //      16px     section header, modal title
  'size-heading': '1.25rem', //         20px     page title (T-07)
  'size-display': '1.5rem', //          24px     KPI value, import count (T-07)
  'size-display-large': '1.875rem', //  30px <- ruled 2026-12-21; hero title, the ring figure
  'size-display-xlarge': '2rem', //     32px <- ruled 2026-12-21; the largest sanctioned size
  'size-code': '0.75rem', //            12px     code, ids, hashes - with the mono face (2026-12-22)
} as const;

/**
 * The leading each step takes when nothing else is said. A ladder step from
 * leading.ts, never a literal. Two sizes share a step twice, which is why
 * leading is its own ladder and not a property of size.
 */
export const TYPE_LEADING_DEFAULT = {
  'size-caption': '400', //         11 / 16
  'size-body-small': '400', //      12 / 16
  'size-body': '500', //            13 / 20  (the product's answer, 341 uses; Tabs overrides to 450)
  'size-body-large': '500', //      14 / 20
  'size-heading-small': '600', //   16 / 24
  'size-heading': '700', //         20 / 28
  'size-display': '800', //         24 / 32
  'size-display-large': '900', //   30 / 36
  'size-display-xlarge': '900', //  32 / 36  (Nirav, 2026-12-22: "32 takes 36")
  'size-code': '450', //            12 / 18
} as const satisfies Record<keyof typeof TYPE_SCALE, keyof typeof LEADING_SCALE>;

/** The root font size the rem values above are quoted against, for the comments and the tests. */
export const TYPE_ROOT_PX = 16;

/** Every step name, for the class merger's font-size list. */
export const TYPE_STEPS = Object.keys(TYPE_SCALE) as (keyof typeof TYPE_SCALE)[];

/**
 * The same scale as Tailwind wants it: each step pointing at its custom property
 * rather than at a literal, so a consumer overriding `--mdt-font-size-body`
 * moves every utility built on it.
 */
export const TYPE_UTILITIES = Object.fromEntries(
  TYPE_STEPS.map((step) => [step, `var(--mdt-font-${step})`])
) as Record<keyof typeof TYPE_SCALE, string>;

/**
 * What the Tailwind `fontSize` key is actually given: each step as a pair of
 * its size and its default leading, both as custom properties.
 */
export const TYPE_FONT_SIZE = Object.fromEntries(
  TYPE_STEPS.map((step) => [
    step,
    [TYPE_UTILITIES[step], `var(--mdt-leading-${TYPE_LEADING_DEFAULT[step]})`],
  ])
) as Record<keyof typeof TYPE_SCALE, [string, string]>;
