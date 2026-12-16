/**
 * The spacing scale, as one list.
 *
 * Three places need to agree about these names and nobody can import CSS: the
 * `--mdt-space-*` declarations in `globals.css`, the `spacing` key in
 * `tailwind.config.ts` (which turns each one into a utility), and the class
 * merger in `src/utils/cn.ts` (which has to be told they are lengths, or
 * `mdt-p-space-100` and `mdt-p-space-200` both survive a `cn()` call and the
 * browser picks the alphabetical winner - the same defect that rendered a
 * `color="error"` button black). This file is what they agree about, and
 * `spacing.test.ts` fails if `globals.css` drifts from it.
 *
 * NUMBERS, NOT T-SHIRT SIZES, and the number is a RATIO to the 8px base rather
 * than a position in a list. `space-100` is 8px, `space-050` is half of it,
 * `space-200` is twice. That is the one kind of number the naming rule allows a
 * consumer to see (DECISIONS.md, 2026-12-15): a position-number like Carbon's
 * `-01` means a different thing in every family it appears in, but a ratio
 * means the same thing everywhere, and a step can be added between two others
 * without renaming either. `space-125` below is that, already: 10px had 137
 * uses and no name, and it slots in without disturbing anything.
 *
 * THE KEYS CARRY THEIR OWN NAMESPACE - `space-100`, not `100` - so the utility
 * reads `mdt-p-space-100`. It is four characters longer than it could be and
 * that is the point. Tailwind's own spacing numbers are a ratio to 4px, so a
 * bare `mdt-p-100` would read as 400px to anyone who knows Tailwind and as 8px
 * to anyone who knows our scale. Two numeric scales with different bases in one
 * namespace is precisely the ambiguity the naming rule exists to prevent, so the
 * prefix buys the one thing worth paying for: there is no sentence in which
 * `mdt-p-space-100` means something other than what it means.
 *
 * REM, NOT PX, and the values are byte-for-byte the ones Tailwind's own steps
 * compile to - `gap-1` emits `.25rem` and `space-050` is `0.25rem`. That is what
 * makes converting a component a true no-op rather than nearly one. Quoting the
 * scale in px looked tidier and was wrong: rem grows when a reader raises their
 * browser's font size and px does not, so a px scale would have quietly pinned
 * every gap and padding in the library while the text around it grew. Atlassian's
 * space tokens are rem for this reason. The px figure stays in the comment beside
 * each step, because that is the number a designer says out loud.
 *
 * Tailwind's default steps are NOT removed. `mdt-p-2` keeps working, because the
 * 1,318 uses of that form across the components are not a migration anyone should
 * do in one change - and because every value it names is a value this scale also
 * names, so the two cannot disagree about pixels.
 *
 * THREE STEPS HAVE NO TAILWIND TWIN: 225 (18px), 275 (22px) and 350 (28px). Every
 * other step names a value Tailwind already had; these three name values the
 * PRODUCT already had and neither Tailwind nor this library could express.
 *
 * They were added on 2026-12-17 after measuring the console as well as this
 * repository, which is the only way they became visible. Each is used about 31
 * times across the platform, and the library alone showed 3 or 4 - a tail. The
 * console's own CSS carries the rest: `padding-left: 18px`, `margin: 22px 0 0`,
 * `padding-left: 28px`. 28px was invisible from here for a second reason: the
 * library writes it as `p-7`, a real Tailwind step, so no escape scan ever
 * flagged it, while this scale jumped 24 -> 32 straight past it.
 *
 * They are nameable because the ratio to the 8px base is a whole percent: 18 is
 * 225%, 22 is 275%, 28 is 350%. The values with MORE platform demand - 1px (44
 * uses), 5px (35), 3px (32) - are 12.5%, 62.5% and 37.5%, cannot be named on this
 * base, and stay as commented escapes. That split is the rule, not a convenience:
 * see DECISIONS.md, 2026-12-16.
 *
 * The scale's increment now widens in bands - 2px from 0 to 24, 4px from 24 to 40,
 * 8px to 48, 16px to 80 - which is what adding 225, 275 and 350 made regular.
 */
export const SPACE_SCALE = {
  'space-0': '0rem', //      0px
  'space-025': '0.125rem', // 2px
  'space-050': '0.25rem', //  4px
  'space-075': '0.375rem', // 6px
  'space-100': '0.5rem', //   8px  <- the base
  'space-125': '0.625rem', // 10px
  'space-150': '0.75rem', //  12px
  'space-175': '0.875rem', // 14px
  'space-200': '1rem', //     16px
  'space-225': '1.125rem', // 18px <- no Tailwind twin; see the note below
  'space-250': '1.25rem', //  20px
  'space-275': '1.375rem', // 22px <- no Tailwind twin
  'space-300': '1.5rem', //   24px
  'space-350': '1.75rem', //  28px
  'space-400': '2rem', //     32px
  'space-500': '2.5rem', //   40px
  'space-600': '3rem', //     48px
  'space-800': '4rem', //     64px
  'space-1000': '5rem', //    80px
} as const;

/** The root font size the rem values above are quoted against, for the comments and the tests. */
export const ROOT_FONT_PX = 16;

/** Every step name, for the class merger's length list. */
export const SPACE_STEPS = Object.keys(SPACE_SCALE) as (keyof typeof SPACE_SCALE)[];

/**
 * The same scale as Tailwind wants it: each step pointing at its custom
 * property rather than at a literal, so a consumer overriding
 * `--mdt-space-100` moves every utility built on it.
 */
export const SPACE_UTILITIES = Object.fromEntries(
  SPACE_STEPS.map((step) => [step, `var(--mdt-${step})`])
) as Record<keyof typeof SPACE_SCALE, string>;
