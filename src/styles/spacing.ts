/**
 * The spacing scale, as one list.
 *
 * Three places need to agree about these names and nobody can import CSS: the
 * `--mdt-space-*` declarations in `globals.css`, the `spacing` key in
 * `tailwind.config.ts` (which turns each one into a utility), and the class
 * merger in `src/utils/cn.ts` (which has to be told they are lengths, or
 * `mdt-p-space-200` and `mdt-p-space-400` both survive a `cn()` call and the
 * browser picks the alphabetical winner - the same defect that rendered a
 * `color="error"` button black). This file is what they agree about, and
 * `spacing.test.ts` fails if `globals.css` drifts from it.
 *
 * NUMBERS, NOT T-SHIRT SIZES, and the number is a RATIO to the 4px base rather
 * than a position in a list. `space-100` is 4px, `space-050` is half of it,
 * `space-200` is twice. That is the one kind of number the naming rule allows a
 * consumer to see (DECISIONS.md, 2026-12-15): a position-number like Carbon's
 * `-01` means a different thing in every family it appears in, but a ratio
 * means the same thing everywhere, and a step can be added between two others
 * without renaming either. `space-250` below is that, already: 10px had 137
 * uses and no name, and it slots in without disturbing anything.
 *
 * THE KEYS CARRY THEIR OWN NAMESPACE - `space-100`, not `100` - so the utility
 * reads `mdt-p-space-100`. It is six characters longer than it could be and that
 * is the point. Tailwind counts its own steps in units of 4px rather than as a
 * percentage, so a bare `mdt-p-100` would read as 400px to anyone who knows
 * Tailwind and as 4px to anyone who knows this scale. Two numeric scales in one
 * namespace is precisely the ambiguity the naming rule exists to prevent, so the
 * prefix buys the one thing worth paying for: there is no sentence in which
 * `mdt-p-space-100` means something other than what it means.
 *
 * SHARING TAILWIND'S BASE MAKES THE TWO READABLE AGAINST EACH OTHER. Because
 * both count in 4px, our number is exactly a hundred times Tailwind's: `p-3`
 * becomes `p-space-300`, `p-0.5` becomes `p-space-050`, `p-16` becomes
 * `p-space-1600`. The digit survives the rename, which matters while ~1,300 uses
 * of the old form are still being migrated one component at a time - the old and
 * new classes read as obvious synonyms rather than as a lookup table.
 *
 * REM, NOT PX, and the values are byte-for-byte the ones Tailwind's own steps
 * compile to - `gap-1` emits `.25rem` and `space-100` is `0.25rem`. That is what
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
 * They are nameable because the ratio to the base is a whole percent: 18 is
 * 225%, 22 is 275%, 28 is 350%. The values with MORE platform demand - 1px (44
 * uses), 5px (35), 3px (32) - are 12.5%, 62.5% and 37.5%, cannot be named on this
 * base, and stay as commented escapes. That split is the rule, not a convenience:
 * see DECISIONS.md, 2026-12-16.
 *
 * THE HAIRLINE IS THE ONE STEP QUOTED IN PX. `space-025` is `1px`, not
 * `0.0625rem`, and that is deliberate. Every 1px use in this library is aligned
 * to a BORDER: `-mdt-mb-px` pulls a tab down so its own border sits ON the
 * strip's hairline, `py-px` sets a table head, `p-[1px]` insets a scrollbar
 * thumb inside a 10px track. A border is one device pixel and does not grow with
 * the reader's font size, so a hairline quoted in rem would drift to 1.25px at a
 * 20px root while the line it aligns to stayed at 1, and a sub-pixel gap renders
 * as 1 or 2 unpredictably. Tailwind makes the same call: `px` is the only one of
 * its spacing steps that is not rem, and matching it keeps the promise made
 * above that our values are byte-for-byte Tailwind's own.
 *
 * 3px and 5px ARE rem, because they are rhythm rather than alignment - they space
 * a mark from its label, and that should grow with the text beside it.
 *
 * The scale's increment widens in regular bands - 1px from 0 to 6, 2px to 24, 4px from 24 to
 * 40, 8px to 48, 16px to 80 - which is what adding 225, 275, 350 and 450 made
 * regular. 450 (36px) joined a day later on the same evidence: 11 uses across 9
 * separate console files, all of them rhythm (`padding: 32px 36px 28px`), where
 * this library's own six uses of 36px are clearance derived from a control's
 * width and will become `calc()` once sizing tokens exist. A rhythm step that
 * happens to equal a clearance value is not a collision; naming the CLEARANCE is
 * what the stopping rule forbids.
 */
export const SPACE_SCALE = {
  'space-0': '0rem', //      0px
  'space-025': '1px', //      1px  <- the hairline; the one px step, see below
  'space-050': '0.125rem', // 2px
  'space-075': '0.1875rem', // 3px <- no Tailwind twin
  'space-100': '0.25rem', //  4px  <- THE BASE
  'space-125': '0.3125rem', // 5px <- no Tailwind twin
  'space-150': '0.375rem', // 6px
  'space-200': '0.5rem', //   8px  <- the busiest value in the library
  'space-250': '0.625rem', // 10px
  'space-300': '0.75rem', //  12px
  'space-350': '0.875rem', // 14px
  'space-400': '1rem', //     16px
  'space-450': '1.125rem', // 18px <- no Tailwind twin; see the note below
  'space-500': '1.25rem', //  20px
  'space-550': '1.375rem', // 22px <- no Tailwind twin
  'space-600': '1.5rem', //   24px
  'space-700': '1.75rem', //  28px
  'space-800': '2rem', //     32px
  'space-900': '2.25rem', //  36px <- no Tailwind twin
  'space-1000': '2.5rem', //   40px
  'space-1200': '3rem', //     48px
  'space-1600': '4rem', //     64px
  'space-2000': '5rem', //    80px
} as const;

/** The root font size the rem values above are quoted against, for the comments and the tests. */
export const ROOT_FONT_PX = 16;

/** Every step name, for the class merger's length list. */
export const SPACE_STEPS = Object.keys(SPACE_SCALE) as (keyof typeof SPACE_SCALE)[];

/**
 * The same scale as Tailwind wants it: each step pointing at its custom
 * property rather than at a literal, so a consumer overriding
 * `--mdt-space-200` moves every utility built on it.
 */
export const SPACE_UTILITIES = Object.fromEntries(
  SPACE_STEPS.map((step) => [step, `var(--mdt-${step})`])
) as Record<keyof typeof SPACE_SCALE, string>;
