# Changelog

## 2.9.0

### Minor Changes

- 596c1ef: Default looks changed. Each of these reaches every consumer on upgrade, so each is named.

  **Keyboard focus**
  - `Button` (and so the Banner's action): the ring, 2px in the focus colour at a 2px gap. It was a blue-40 edge drawn inside the button.
  - The close box of `Dialog` and `Sheet`, and the advanced filter's small buttons: the ring. It was a 1px primary ring with a halo.
  - `Tabs` and the `DatePicker` day: a 2px ring inside the edge, in the focus colour. It was 1px (2px on the day) in blue-40.
  - `Pagination` links: the ring. They drew Tailwind's default blue at 50%.
  - `IconTile`, `Resizable`'s handle, the remove and close marks of `TagPill`, `InlineTags`, `Toast`, `CodeWell`, `Callout` and `Banner`, `InfoTip`, `OverflowCount`, `PhoneInput`'s country button: the ring at a 2px gap. They were at 0 or 1, and two were not in the focus colour.
  - `InputGroup`, the `Combobox` trigger, `OTPInput` and the table pager's page number: a primary border and the field halo. They showed nothing, or only a darker border.
  - `ToolbarButton`: keeps its hover look on focus and gains the ring.
  - `LeftNav`: rows take the ring inside the edge; the rail search focuses as a field.
  - `Slider`: the thumb takes the ring. It was a 3px halo at 35%.
  - `TreeView` rows, the `InputAction` button and `ActionCard`: the ring inside the edge. They were a 1px primary edge, a 1px edge with a halo, and a ring with no gap.
  - The stacked bars chart's legend buttons: the ring at a 2px gap (was 1).

  **Corner radius**
  - `InputGroup`, `OTPInput`, `Pagination` links, the segmented `Radio` strip, the `ToggleGroup` tray: 8 (was 6). A `ToggleGroup` item: 6 (was 4).
  - `Popover`, `HoverCard`, the `Select`, `Combobox` and `Command` lists, the advanced filter panel, the `DateInput` panel: 10 (was 6, 8 or 12).
  - `Dialog`: 12 (was 8).
  - The `LeftNav` org switcher's account tile and search box: 8 (was 7). `NumberInput`'s step buttons: 4 (was 3). The `BannerStack` tick: fully round (was 2).
  - Option rows in `Select`, `Combobox`, `Command` and the advanced filter: 6 (was 4). `DropdownMenu` rows: 6 (was 7). The filled `Tabs` chip: 4 (was 5).

  **Shadow**
  - `Select`, `Combobox`, `HoverCard` and the advanced filter's lists: `lg` (was `md`).
  - The advanced filter panel, the filled `Tabs` chip and the table bulk bar: `lg`, `sm` and `xl`. Each had a typed-in shadow.
  - `Switch` thumb: `sm` (was `lg`).

  **Opacity**
  - Disabled is 0.5 everywhere. It was 0.4 on the bulk bar's buttons, 0.45 on the table pager, the `Stepper`'s disabled step and a full `Upload`, 0.55 on a disabled `RowList` row, and 0.7 on a `FormLabel` beside a disabled field.
  - A disabled `InputGroup`, `OTPInput`, `Combobox` and `Command` input no longer fades. It sits on the grey ground with full ink, as `Input` does.
  - A solid `Badge`'s dot no longer fades (was 0.8). The `Tooltip` hint is 0.65 (was 0.62). `Upload`'s supporting line and a `DropdownMenu` shortcut lose their fade and take the muted ink.
  - `LeftNav`: an "off" row is 0.5 (was 0.4) and a "soon" row 0.65 (was 0.7).

  **Border width**
  - `Radio`: the ring is 1.5px (was 1px).
  - `SelectableCard`: a chosen radio is a filled mark with a 6px dot. It was a border thickened to 5px.

- 596c1ef: Shape tokens: corner radius, border width, opacity and the focus ring.

  Twenty-one new custom properties. Each is permanent from this release:
  - **Radius:** `--mdt-radius-0`, `--mdt-radius-100` (4px), `--mdt-radius-150` (6px), `--mdt-radius-200` (8px), `--mdt-radius-250` (10px), `--mdt-radius-300` (12px), `--mdt-radius-full`.
  - **Border width:** `--mdt-border-width-none`, `--mdt-border-width-hairline` (1px), `--mdt-border-width-mark` (1.5px), `--mdt-border-width-strong` (2px).
  - **Opacity:** `--mdt-opacity-disabled` (0.5), `--mdt-opacity-dimmed` (0.65), `--mdt-opacity-dragging` (0.4), `--mdt-opacity-busy` (0.6), `--mdt-opacity-glyph` (0.5).
  - **Focus:** `--mdt-focus-color`, `--mdt-focus-width` (2px), `--mdt-focus-gap` (2px), `--mdt-focus-halo`, `--mdt-focus-halo-danger`.

  Two new classes, `mdt-focus-ring` and `mdt-focus-ring-inset`, draw keyboard focus outside or inside a part. New utilities: `mdt-rounded-radius-*`, `mdt-border-width-*`, `mdt-opacity-disabled` and its four siblings, `mdt-shadow-focus-halo`, `mdt-shadow-focus-halo-danger` and `mdt-shadow-nudge`.

  `--mdt-radius` and `--mdt-ring` are kept, as other names for `--mdt-radius-200` and `--mdt-focus-color`. Nothing that reads them changes, with one exception: **the focus colour in dark is now #008CFF** (it was #7186A8), so anything painted with `--mdt-ring` in the dark theme turns from grey-blue to the interactive blue.

  Shadow needed no new token; the six `--mdt-shadow-*` steps are unchanged.

## 2.8.1

### Patch Changes

- c6a5cd3: `styles.css` always ships the spacing and type utility classes, whether or not a component in the library still writes them.

  2.8.0 moved the library's own components onto the token-named classes (`mdt-gap-space-150`), and the old-form classes it stopped writing (`mdt-gap-1.5`, `mdt-pt-3`, `mdt-leading-normal` and others) left the stylesheet with them. A product that wrote one lost its padding or gap with no error. The console hit this on 96 uses of 24 classes.

  Now shipped regardless of use: padding, margin and gap in every direction, with `space-x` and `space-y`, for every Tailwind step (`0` to `96`, `px`) and every token step (`space-0` to `space-2000`), margins in their negative form too; and the size, line-height, weight and letter-spacing classes under both their token names and Tailwind's.

  `styles.css` grows from 277 kB to 384 kB (42 kB to 53 kB gzipped). No component changes, no default changes, no new token.

## 2.8.0

### Minor Changes

- f1589bb: AdvancedFilter: **one default changes from 2.7.1**, with the operator that carries Any / All. It has no opt-out.
  - **In a group, the operator column is 132 wide and the value column 222.** They were 106 and 248. At 106 the operator cut "is not empty" short, and it could not hold "is not all of"; 132 reads both whole, so the row does not move when the operator's words change. The 26 came off the value field, which counts its own room: it shows the chips that fit and a "+N" for the rest. A row outside a group is unchanged (operator 140, value 298), and so is the panel's `width` (748).

- f1589bb: AdvancedFilter (the More filters panel): **the operator carries Any / All, and there is no separate control.** The switch that 2.6.0 docked in the front of the value field is gone. On a key marked `many`, the operator offers its own operators while no value or one value is picked. At the second value it turns into its plural form by itself, and its menu offers the plural operators.
  - **The plural set**, each over one line that says what it means: _is any of_ ("Has at least one of the selected"), _is all of_ ("Has every one of the selected"), _is none of_ ("Has none of the selected"), _is not all of_ ("Does not have every one of the selected"). Then a separator and the operators that take no value, _is empty_ and _is not empty_. The current one is ticked.
  - **Which keys.** The ones that showed the switch: a key marked `many`. Every other key keeps its own operators with any number of values, and nothing about it changes.
  - **The filter is what it was.** The plural operators are words, not new operators: a row still carries `op` (`is` / `isnot`) and `match` (`any` / `all`). _is any of_ is `is` + `any`, _is all of_ is `is` + `all`, _is none of_ is `isnot` + `any`, _is not all of_ is `isnot` + `all`. A row with fewer than two values is still handed over without a `match`, and a row nobody moved off Any still carries none. `OPERATORS`, `matchRow`, `showsMatch`, `defaultMatch` and `applyAdvanced` answer what they answered in 2.7.1.
  - **The row keeps its choice while the panel is open.** _is all of_, taken down to one value and back up to two, is _is all of_ again. A simple operator picked by the person with fewer than two values puts it back on Any, also when it is the one already shown. Another key, a removed row and Clear all start on Any. The kept choice never leaves the panel: a filter applied with one value has no `match`, so it opens on Any.
  - **A highlight says the operator changed by itself.** For one second the operator wears a very light blue wash (`blue-10` under its words, `blue-20` at 20% over its edge), up over the first 350ms and out over the rest. It plays each time the count crosses two, either way: a tick, an untick, Select all, Clear, a chip removed. It does not play when the person changes the operator, when the key changes, on the first paint of a saved filter, or on a key without the plural set. A third value ticked while it plays does not start it over. Under reduced motion the wash shows for the second with no fade. The change is also said, in a polite live region: "Operator changed to is any of." The value list stays open and the focus stays where it is.
  - **The value field is plain again**: chips, then a "+N", with nothing in front of them. Its list keeps the header line of 2.6.0 (a count, Select all, Clear) and its thin scrollbar.
  - **What does not change.** An operator that takes no value still takes the values and the `match` with them. Enter on a closed dropdown still applies the panel; Enter in a menu picks.
  - The operator of a `many` key is the panel's own part (`OperatorField`, not exported): the Select's field, option row, tick and picked ground on the same primitive, plus a separator between two sets of options, which the Select's list does not have. The Select itself is not changed. `switchLook` (not exported) is removed; the And / Or switch keeps the classes it always had.
  - No public name is added or removed.

- ba295e1: **Font weight is tokenised.**

  New tokens (4): `--mdt-font-weight-regular` (400), `--mdt-font-weight-medium` (500),
  `--mdt-font-weight-semibold` (600), `--mdt-font-weight-bold` (700).

  `mdt-font-normal`, `mdt-font-medium`, `mdt-font-semibold` and `mdt-font-bold` now read those tokens
  instead of a fixed number. The values are the same, so nothing changes on screen; a theme can now
  set a weight in one place. Ruled by Nirav on 2026-12-24: bold is for a word made strong inside a
  sentence, never a heading.

- ba295e1: **A default changed: the font tokens now name Inter and JetBrains Mono first.**

  `--mdt-font-sans` begins `'Inter', ui-sans-serif, system-ui, …` and `--mdt-font-mono` begins
  `'JetBrains Mono', ui-monospace, …`. Both previously led with the system face.

  This reaches every consumer, so plainly: **if your app loads Inter or JetBrains Mono, text that
  was rendering in the system face will now render in them.** If it loads neither, nothing moves —
  the rest of each stack is unchanged and the library still ships no font file. An app that already
  overrides either token is unaffected.

  Why: the console and Storybook each overrode `--mdt-font-sans` to put Inter in front, so the
  default was not what any known consumer rendered. And with `ui-monospace` leading, a Mac drew
  SF Mono from the token while styles naming JetBrains Mono directly drew that — two mono faces on
  one screen. Ruled by Nirav, 2026-12-22.

- ba295e1: **Line height is tokenised, and every type step now carries one.**

  New tokens (10): `--mdt-leading-flat`, `--mdt-leading-350`, `--mdt-leading-400`, `-450`, `-500`, `-600`, `-700`, `-800`,
  `-900`, and `--mdt-font-size-code`. New utilities: `mdt-leading-350` … `mdt-leading-900`,
  `mdt-leading-flat`, `mdt-text-size-code`.

  **A behaviour changed, on utilities nothing used yet:** each `mdt-text-size-*` utility now sets a
  line height as well as a font size (11/16, 12/16, 13/20, 14/20, 16/24, 20/28, 24/32, 30/36, 32/36).
  They previously set the size alone, which is why no component could migrate onto them. If you
  already wrote one of these utilities in your own code, the text now takes the paired leading;
  write a `mdt-leading-*` step **after** it to choose another.

  `Tabs` and `KpiCard` moved onto the tokens. Neither changed on screen.

- ba295e1: **Letter spacing is tokenised: two values.**

  New tokens (2): `--mdt-tracking-tight` (−0.01em) and `--mdt-tracking-caps` (0.04em). New utility:
  `mdt-tracking-caps`.

  **A default changed:** `mdt-tracking-tight` is now −0.01em; it was Tailwind's −0.025em. If you wrote
  that class in your own code, that text is very slightly looser.

  **Visible in components** (each a fraction of a pixel per letter): uppercase labels in `Label`,
  `TreeSelect`, `TagPicker`, `AdvancedFilter`, `IconTile` and the `PhoneInput` tile now share 0.04em;
  shortcut hints in `Command` and `DropdownMenu` go from 0.1em to 0.04em; `Card` and `Dialog` titles
  from −0.025em to −0.01em. Ruled by Nirav on 2026-12-24 after a before/after picture of every line.

- ba295e1: **The spacing scale becomes tokens** — sixteen steps, `--mdt-space-0` through `--mdt-space-2000`,
  the first non-colour scale minted under the token rulings of 15 December. Added names only; nothing
  removed and nothing renamed.

  **Three more steps on 17 December: `--mdt-space-450` (18px), `--mdt-space-550` (22px) and
  `--mdt-space-700` (28px).** Nineteen steps in all. These are the first that name a value Tailwind
  does not have, and they exist because the scale was measured against the console as well as this
  library: each is used about 31 times across the platform, where the library alone showed 3 or 4.
  28px was invisible from here twice over - the library writes it as `p-7`, a real Tailwind step that
  no escape scan flags, and the scale jumped 24 to 32 straight past it. Added names only.

  **No pixels move.** Every value is byte-for-byte what the Tailwind step it replaces compiles to, and
  Tailwind's own steps are kept rather than replaced, so `mdt-p-2` still works and still means 8px.
  Verified against the published `dist/styles.css` with old classes beside new, in light, in dark, and
  at a 20px root font size.

  **rem, not px**, and that is the load-bearing part: a px scale would compare equal at the default
  font size and then pin every gap in the library while an enlarged reader's text grew around it.

  **The number is a ratio to the 4px base, not a position in a list.** `space-100` is 4px, `space-050`
  is half of it, `space-200` is twice. A position-number cannot take a new step without renaming its
  neighbours; a ratio can. `space-250` is that already — 10px had 137 uses and no name.

  **Utilities carry the namespace**: `mdt-p-space-200`, not `mdt-p-100`. Tailwind's numbers are a
  ratio to 4px and these to 8px, so a bare number would mean 400px to one reader and 8px to another.

  **One default changed, and it is a default rather than a variant:** `src/utils/cn.ts` now declares
  the scale to the class merger. Without it `cn('mdt-p-space-100', 'mdt-p-space-400')` keeps both
  classes and the browser applies the alphabetical winner — the same defect that rendered a
  `color="error"` button black. Consumers calling `cn()` get the fix whether or not they use the new
  utilities; no consumer class behaves differently than before.

  **Badge is migrated** as the proof that a token nothing uses is a token nothing verifies. Its gap and
  padding read `--mdt-space-*` on all three sizes and on the icon-only reset. Its heights and icon
  sizes deliberately did not change: a chip's height is a sizing decision, not a spacing one.

  Also marks spacing done in `MISSING-TOKENS.md`, retiring the superseded 4px-base proposal there, and
  documents the scale in `TOKENS.md`, whose census goes 336 → 352.

  **Three more on 17 December: `--mdt-space-025` (1px), `--mdt-space-075` (3px) and
  `--mdt-space-125` (5px).** Twenty-three steps. These are the three values with the most platform
  demand — 44, 32 and 35 uses — and the 8px base could never have named any of them; the move to a
  4px base is what made them expressible.

  **`--mdt-space-025` is the one step quoted in px rather than rem.** Every 1px use in the library
  aligns to a border — a tab pulled down so its own edge sits on a strip's hairline, a table head's
  vertical padding, a scrollbar thumb inset in a 10px track. A border is one device pixel and does not
  grow with the reader's font size, so a hairline in rem would drift to 1.25px at a 20px root while
  the line it aligns to stayed at 1. Tailwind makes the same call: `px` is the only one of its spacing
  steps that is not rem. 3px and 5px **are** rem, because they are rhythm rather than alignment.

- ba295e1: **Two new components: `Text` and `Heading`.**

  `Text` sets running text on the type scale: `size` picks the step and its line height; `weight`,
  `tone` and `leading` are optional and inherit when left out. `Heading` separates what a title means
  (`level`, h1 to h6) from how big it looks (`size`), and is always semibold.

  New public names: `Text`, `textVariants`, `Heading`, and the types `TextProps`, `TextSize`,
  `TextWeight`, `TextTone`, `TextLeading`, `TextTruncate`, `TextElement`, `HeadingProps`,
  `HeadingSize`, `HeadingLevel`. No existing component changed.

  Shaped by measurement: every text on the console's 68 pages and this library's 1,131 stories was
  compared with a first draft, which fitted 8% of it. This version fits 75% with props alone. Ruled by
  Nirav on 2026-12-24.

- ba295e1: **The type scale is tokenised.** Nine steps — `--mdt-font-size-caption` (11px) through
  `--mdt-font-size-display-xlarge` (32px) — with the utilities `mdt-text-size-*` and the class
  merger told about them. Published tokens 367 → 376.

  Named for the job, not the value: `body` is 13 because the rulebook makes 13 the default, and
  `caption` is 11 because it floors the scale there. Spacing earned ratio-numbers because padding
  has no roles; type has roles the console already measured, so it names them.

  **No component is migrated, deliberately.** Tailwind's size utilities set a line-height as well as
  a size and these tokens set only the size, so swapping one for the other keeps the pixels and
  silently drops the leading. Line height is the next category. Nothing that ships today changes.

### Patch Changes

- ba295e1: The per-cent sign beside the number in the ring chart (`ringOption`, and the ring gauge in
  `KpiCard`) moves from 15px to 14px. 15 was not a step on the type scale; 14 is `size-body-large`.
  The sign still sits on the number's baseline — measured, no offset change was needed.
- ba295e1: The library's own stylesheets now write the spacing tokens: the padding, margin and gap values in
  eleven component CSS files (`left-nav.css`, `chart.css`, `rowList.css` and eight more) read
  `var(--mdt-space-*)` instead of typed-in pixels, and the last old-form spacing classes in `Text`,
  `Heading` and `Tabs` use the token utilities.

  Nothing moves on screen at the usual 16px root: every value converted was already a step on the
  scale. Because the tokens are rem, this spacing now grows with the reader's browser font size, as
  the rest of the library's spacing already did.

- ba295e1: `Card`, `Dialog`, `ConfirmDialog`, `EmptyState` and the Sheet parts now draw their text with `Text`
  and `Heading`. Nothing changes on screen and no tag or attribute changes; the class names on those
  text elements move from Tailwind's size steps to the type tokens.
- ba295e1: The shipped components now write the type tokens instead of Tailwind's size steps and typed-in
  pixel values: 284 size classes, 38 line-height classes, 79 CSS declarations and 38 CSS weights, in
  84 files. Charts read their sizes and weights from `chartType.ts`, which is read off the same
  token lists.

  **This moves some line heights by up to half a pixel per line.** The old classes set only the size
  and the line height came from the page (1.5 times the size); a type token sets both. Text that was
  inheriting that ratio now sits on the ladder:
  - 13px text: 19.5px → 20px (Stepper, Select, Textarea, Input, Popover, Advanced filter, Progress,
    Dropdown menu)
  - 11px text: 16.5px → 16px (avatar letters, row lists, action cards)
  - 12px tile descriptions in `SelectableCard`: 17.4px → 18px
  - an 11px avatar letter inside a table cell: 20px → 16px (the letter is centred in a fixed circle,
    so no pixel changes)

  No size, weight or letter spacing changes. Across all 1,131 stories, 985 are identical and the
  largest shift of any element is 2.5px, at the bottom of a long drawer form.

## 2.7.1

### Patch Changes

- 2cb2b96: **A `BarChart`'s hover now reads one way everywhere in a bar's band.** A caller's `tip` wrote the
  hover on the bar itself, but the space beside the bar (the band that keeps zero and tiny bars
  hoverable) kept the house line. So one chart could say "15:54 · 1 min bin · 16 events" on a bar
  and "15:21 · 0" next to it. Found on the console's Events chart. The band now calls `tip` as
  well, with every series' reading in that band (`y` is `null` where a series has none). A chart
  without `tip` is unchanged.

## 2.7.0

### Minor Changes

- ece3b1d: **Three charts the console still drew by hand now have a library version: `Sparkline`, `SegmentGauge`, and range picking on `BarChart`.** They cover the last six live console charts without an equivalent: the Capacity cell trend, the Health KPI trend with an alert line, the agent-drawer trend with a budget line, the lifecycle space gauge, the Diagnose budget ring, and the Events page histogram's drag-to-select.
  - **`Sparkline`**: a small line with a wash and no axes. `size` is `cell` (28 px tall, for a table), `kpi` (104 × 62, for a card) or `panel` (56 px, for a drawer). It also takes `tone` (`info` | `good` | `warn` | `crit`), a dashed `threshold` in `thresholdTone` (`warn` | `crit`), `scale` (`fit` | `zero`), `dot` for the latest reading, `tip` for a hover line, and `empty` for the words shown when there are no readings.
  - **`SegmentGauge`**: a half ring of parts laid end to end, each `{ value, label, tone?, stand? }`. A `stand` part is drawn wider, to say "this is the one to look at". It also takes a `limit`, drawn as a round-ended tick across the ring (the ring past it stays the plain grey track), a `figure` and `caption` in the hollow, `ends` under a `kpi` gauge, and an optional `legend`. Untoned parts take the blues in order (`chart-info`, then `chart-seq-a-5` down to `-1`).
  - **Both take `hover`, off by default.** On, a `Sparkline` shows the reading under the pointer with its unit ("32%"), and a `SegmentGauge` shows the part under it as "Log slice · 230 of 2,048 (11%)". It is off because these charts sit in table cells and cards that have their own hover and click, and their figures are already printed. Passing `tip` to a `Sparkline` turns its hover on too.
  - **`BarChart` takes `onRange(from, to)` and `range`.** Dragging across the bars reports the first and last bar index. `range` draws a selection and `null` clears it. A chart without `onRange` is unchanged.
  - **`sparkScale(points, scale, threshold)`** is exported: the scale rule `Sparkline` uses, for a caller that draws its own.

  **New public names**, which `check:api` makes permanent once published: `Sparkline`, `SegmentGauge`, `sparkScale`, and the types `SparklineProps`, `SparklineSize`, `SparklineTone`, `SparkScale`, `SegmentGaugeProps`, `SegmentGaugePart`, `SegmentGaugeSize` and `SegmentGaugeTone`.

  **Nothing existing changes in this entry** (the one change to an existing chart is the patch below), **and no new tokens.** The colours the console reached for that the chart palette does not use are mapped to steps we own:
  - warning-icon brown becomes `chart-warn`;
  - `blue-60` becomes `chart-info`;
  - `muted-foreground` becomes `chart-neutral`;
  - the budget ring's info-mixed-with-white shades become `chart-seq-a-5` and `-4`.

  `EChart` now also registers ECharts' brush component, which range picking needs.

### Patch Changes

- ece3b1d: **A stacked `BarChart` rounds only the end of each bar, not every segment.** This changes how every existing stacked bar chart looks. Before, each segment had its own rounded top, which put a notch at every join, so a stack read as separate bars balanced on each other. Now the segments meet square, and only the segment that ends the bar is rounded: the top of a vertical bar, the right-hand end of a horizontal one.

  The ending segment is worked out bar by bar. Where the top series has no reading or a zero, the one beneath it gets the rounding. Bars side by side (not `stacked`) are unchanged.

## 2.6.0

### Minor Changes

- 9b3b84c: Every chart takes **`renderer: 'svg' | 'canvas'`**

  `EChart` already had the prop. Now `LineChart`, `BarChart`, `TrendLine`, `ColumnChart`, `BarList`,
  `StatusBlocks`, `Histogram`, `StackedBars`, `KpiGauge` and `KpiBars` take it as well, and pass it
  to `echarts.init`, the only place ECharts reads it. Changing it on a chart that has already drawn
  throws that chart away and draws it again.

  **No default changed.** A chart you leave alone draws exactly as it did in 2.5.0:
  - `LineChart` and `BarChart` still choose for themselves: `svg` up to `LARGE` readings, `canvas`
    past it. A `renderer` you name now overrides that. Before this, passing one worked at runtime but
    the props type did not declare it, so TypeScript rejected it.
  - Every other chart still draws `svg`.

  **New public names:** the types `ChartRenderer` (`'svg' | 'canvas'`) and `ChartRendererProps`
  (`{ renderer?: ChartRenderer }`), exported from the package root. `ChartRendererProps` is the one
  definition the chart props extend, so the prop's documentation lives in one place.

  Storybook: `New Components/Chart/Renderer` draws all ten charts side by side, with a control that
  switches every one of them between the two renderers.

- a0f1d73: AdvancedFilter (the More filters panel): **Any / All is a one-click switch docked in the front of the value field.** The All / Any field that arrived beside the value once two were picked is gone. The row is Where, key, operator, values and the three-dot action, and no column is added when a second value is picked.
  - **When the switch shows.** Three things must be true: the key is marked `many` (its rows hold several values at once), the operator is _is_ or _is not_, and two or more values are picked. Otherwise the value field is the plain field.
  - **What it is.** The And / Or switch of the second row - the word, the exchange glyph, one press to turn it - without a box of its own: the field's border is its edge and a hairline is its right side. It is one width for Any and All, so the glyph and the chips do not move on a press. Enter and Space turn it; no list opens. A hint says what the word means under the operator, and its name says the choice and what a press does. It fades in while the chips slide over, and out while they slide back (200ms; nothing under reduced motion, and nothing on the first paint of a saved filter). It stands between the operator and the value in the tab order.
  - **The value field** shows at most two chips and a "+N", and only as many chips as the room that is left can hold. Its list opens on one header line: a count ("3 selected", "All 9 selected", "9 values") and two actions that are always there, **Select all** and **Clear**. Select all is disabled when everything is picked, Clear when nothing is. The list stays open, and where it was scrolled, through every pick, through both actions and through a press on the switch.
  - **Four defaults change from 2.5.0** with it: what `defaultMatch` and `showsMatch` answer, whether a `match` is read on a key whose rows hold one value, and the panel's `width`. They are named in their own changeset.
  - **What does not change.** `FilterRow.match`, its two values and its place in the filter. The panel still drops it when fewer than two values are left, when the operator stops taking values and when the key changes.
  - _is empty_ and _is not empty_ draw no value control. A disabled "—" field stood there.
  - Enter on the value field opens its list; Enter in the list toggles the option it is on; Enter on the switch turns it; Enter on a chip's ✕ removes the chip. None of them applies the panel.
  - The value field is the panel's own part (`ValueField`, not exported), built from the Select's field, pills and option rows, the ghost Button, the Tooltip and the ScrollArea's bar. Its list is a multi-select listbox: Up and Down walk the two actions and the options. The switch's look is shared with And / Or in `switchLook` (not exported); the And / Or keeps the classes it always had. The Select itself is not changed.
  - Storybook: each AdvancedFilter story is drawn in its own frame on the Docs page, because six open panels in one document swallowed the press meant for each other's door. A story's door reopens it on the story's default. New stories: `OneValueKeys` and `MatchInAGroup`.

- a0f1d73: AdvancedFilter: **four defaults change from 2.5.0**, with the Any / All switch that replaces the All / Any field. None of them has an opt-out.
  - **`defaultMatch` is `'any'` for every key and operator** (Nikhil, 2026-12-11: "Default is Any"). In 2.5.0 it was `'all'` for _is_ on a `many` key. A row with two or more values on a `many` key and no `match` of its own was read as All in 2.5.0 and is read as Any now. A row that carries its `match` keeps its meaning.
  - **`showsMatch` is true only for a `many` key** (is / is not, two or more picked). In 2.5.0 it was true for every key with a list of options.
  - **A `match` on a key whose rows hold one value is not read**: such a row always means any of the picked values. In 2.5.0 `match: 'all'` was read there, and passed a row only when every picked value was the same one.
  - **The panel's default `width` is 748.** It was 656, and 748 while the All / Any field showed. The value column is 298, and the width no longer changes with what is picked.

## 2.5.0

### Minor Changes

- 9408f55: ButtonGroup gets `variant="split"`, the console's split button: one filled action and its menu, joined, with a hairline seam so the two read as two targets.
- 9408f55: Card gets two new options: `surface="borderless"`, a tint with no border (neutral-20) that shows on the page and on a tinted area, and `padding="medium"`, a 16 inset for cards that repeat in a stack. `CollapsibleCard` evens its header at 16 on `medium`.
- 9408f55: Card's defaults change, and every existing Card picks this up. The corner goes from 8 to 12, the rule for cards in the console, which until now patched it on with a class. The `filled` and `outline` edge and the lines inside a card are now one colour, neutral-20 (#ECF1F9 / #1D2A3E), where `--mdt-border` drew #CAD3E2 in light. The header's sentence moves from `muted-foreground` to neutral-90, and the footer's note to neutral-60.
- 3d0df24: `BarList` moves onto the engine, and its bars go on one scale

  `BarList` is now drawn by ECharts, prop for prop the chart it replaces. The hand-rolled one is
  kept as `BarListOld` (Storybook: `Deprecated/Bar list Old`) for anything not ready to move; the
  new one takes the name, so no import changes.

  **One behaviour deliberately changed. The old bars were not on a shared scale.** Each row is its
  own CSS grid and its value cell is `auto`, so a row with a shorter count got a wider track and drew
  a longer bar for the same reading — measured at 420px, `702` of `1,086` drew 69.6% of the longest
  bar where it is 64.6% of it, and `58` drew 6.1% where it is 5.3%. The engine version puts every bar
  on one scale. A consumer reading bar lengths will see the short rows get slightly shorter; the
  numbers beside them have not moved.

  What else the move brings, both inherited from `EChart`:
  - **The keyboard works.** Arrow keys walk the rows, Enter opens one, Escape lets go, and each step
    says the same words the hover does. The original drew a button per row; the engine draws one
    `<svg>`, so this had to be given back deliberately.
  - **The hover is unchanged** — one pill, the caller's own `tip`, and the whole row washed from its
    label to its share, as `.mdt-chart-bar:hover` does it.

  `ColumnChart`, which moved onto the engine in the previous release, gains the Storybook page it
  should have had: `New Components/Chart/Column chart`.

  **`EChart` gains two things any chart can use:**
  - **An option function is now handed the host's measured width** as its second argument, and is
    re-run whenever that width changes. It is for geometry that is neither a pixel nor a ratio of the
    whole — a bar list's label column is `minmax(64px, 34%)`, so its plot edge is a measurement. The
    width is `0` before the host is laid out; treat that as "not measured yet".
  - **A `style` prop no longer drops the chart's height.** `style` was spread after `{{ height }}`, so
    a caller passing any style at all collapsed the chart to nothing. They now merge, height first.

- 3d0df24: **The chart layer gets its second theme: Calm.** Eighteen new tokens, and the mechanism that makes a
  chart theme switchable at all.

  `data-chart-theme="calm"` on any ancestor of a chart repoints every `--mdt-chart-categorical-*` and
  `--mdt-chart-seq-*` slot inside it at Calm's own values. **No component changed and no component
  gained a prop** — the switch is eighteen aliases in `globals.css`. The Default theme needs no
  attribute, which is what keeps it the default, so **nothing an existing consumer renders changes
  colour**.

  New token names (all additive; nothing renamed or dropped):
  - `--mdt-chart-calm-1` … `-8` — the eight series slots: clay, fern, sand, steel, teal, mauve, olive,
    iris
  - `--mdt-chart-calm-seq-a-1` … `a-5` — magnitude, clay
  - `--mdt-chart-calm-seq-b-1` … `b-5` — magnitude, teal

  Calm holds chroma between 0.095 and 0.118 in OKLch across all eight, so no series shouts over its
  neighbours. The cost is stated rather than hidden: the worst of the 28 pairs measures **ΔE 14.1**
  against the 15 normal-vision floor, chosen on 2026-12-10 after a six-colour set that does clear the
  floor was offered and declined. Colour-blind separation is 9.0, better than the Default theme's 7.1,
  and every value clears 3:1 on its own surface in both themes.

  Dark is the light set lifted by a constant **+0.138** in OKLab lightness — not the Default theme's
  +0.08. The constant belongs to the theme, not the system. At +0.08 the set clears the 3:1 mark floor
  on `--mdt-card` (`#07101F`) by 0.02 at mauve and fails it on `--mdt-surface-raised` (`#172336`),
  where fern, steel and mauve measure 2.74, 2.90 and 2.50:1 — and charts sit on both surfaces.

  Documented on **Foundation → Colors → Charts → Themes**, which paints the switch live: two rows of
  identical markup, one attribute apart.

  **The Charts page was rewritten at the same time.** It had become a record of how the colours were
  derived rather than a guide to using them. It is now seven short pages — Overview, Series, Scales,
  Status, Themes, Furniture, Gaps — opening with a table of which kind of colour answers which kind
  of question, and the three rules in plain words. The measurements moved to `TOKENS.md` and
  `DECISIONS.md`; none were lost. **Story IDs changed**, so links into this page need updating:
  `--the-marks` is now `--overview`.

- 3d0df24: The chart layer gets a series palette: the Default theme, first of three.

  **Twenty-five new token names, five new colour values.** `--mdt-chart-categorical-1…8` answer
  "which one" — identity, never a verdict — alongside the ten `--mdt-chart-*` colours that already
  answer "how good" and "how much". Three of the eight are steps we already ship (`indigo-60`,
  `magenta-50`, `lime-60`), named so a chart never reaches for a raw ramp step; five are new values,
  placed where the Category families leave the wheel empty.

  Two rules ship with them, both on the Storybook Charts page: **assign in order, never cycle**, and
  **never mix these with `chart-good` / `warn` / `crit`**, which stay reserved.

  Also new: `--mdt-chart-quiet` and `--mdt-chart-neutral`, which name the two grey jobs the charts were
  painting from `neutral-40` and `neutral-50` directly — same values, so nothing moves a pixel — and
  `--mdt-chart-seq-b-1…5`, a second magnitude scale at the rust hue. `--mdt-chart-seq-a-1…5` alias the
  existing `s1`…`s5`, which keep their names.

  **No default changed.** Every existing token keeps its value; the four `chart.css` rules that moved
  onto `chart-quiet` and `chart-neutral` resolve to the same two ramp steps they always did. This is
  additive.

  Ruled by Nirav on 2026-12-10, with Calm and Lively to follow — see `DECISIONS.md`.

- 3d0df24: **Charts keep air above their largest reading, and a bar list's two numbers line up.** Both asked
  for by Nirav on 2026-12-11, looking at the rendered charts.

  **`EChart` gains `headroom`** (default `0.15`). Without it the tallest mark is exactly as tall as
  the plot — it reads as clipped rather than as the biggest, and anything drawn above a mark is
  pushed into the same strip of air, where a column's count and a marker's word landed on each
  other. It applies to every **value** axis, on x as well as y, so a bar list gets the same buffer at
  its right edge that a column chart gets at its top.

  An axis that names its own `max` keeps it: that is a scale someone chose, not a data ceiling — a
  trend line reading 0 to 60% means 60, not 69. A chart that wants the buffer simply leaves its top
  to the data. Exported as `withHeadroom` and `HEADROOM` for anyone building an option by hand.

  **`BarList` splits its value cell into two columns** — the count right-aligned, the share
  left-aligned in a column of its own width. It was one right-aligned phrase, so a short share pushed
  its count left and the counts wandered: `1,086` and `1` ended up nowhere near each other. **This is
  a visual change to a shipped component.** The markup gains one span (`mdt-chart-bar__n` around the
  count) and the share column's width is `--mdt-chart-share-col`, overridable for a list of longer
  shares.

- 3d0df24: `Histogram` moves onto the engine, and an empty bar becomes something you can ask about

  The plot is now drawn by ECharts. The hand-rolled component is kept as `HistogramOld` (Storybook:
  `Deprecated/Histogram Old`); the new one takes the name, so no import changes. The axis words under
  the plot stay DOM, as they are in the original — they are siblings of the plot, not part of it.

  **One behaviour deliberately changed.** The hover, the click and the keyboard now belong to the
  whole bin rather than to its bar, so a bar with **no members** can be hovered and chosen —
  "nothing is over budget" is an answer, and the hand-rolled chart disables exactly that bar because
  a bar of height 0 has nothing to aim at.

  Verified against the original in a browser on four shapes — CPU against 5%, memory against 350MB,
  a set entirely within budget, and a wide card. Every bar's x, y, width and height match, including
  both floors: 3px for a bar within the budget, 4px past it.

  The binning arithmetic moves to `histogramBins.ts` so the two versions cannot drift apart while
  both exist. It is internal — nothing new is exported.

  **`EChart` gains a mouse click, which fixes a regression in the two charts already migrated.**
  `onStep` fired only from the keyboard, so `ColumnChart` and `BarList` looked clickable and did
  nothing where the charts they replace are trees of `<button>`s. A click on a mark now means what
  Enter on it means. Only the series answering the hover is listened to; the others are `silent`.

- 3d0df24: **Every engine chart hovers the way the hand-rolled ones do.** Found by Nirav on 2026-12-11,
  looking at the rendered charts rather than at the options.

  **Tooltips now appear at all.** ECharts builds its components from the OPTION, not from the theme,
  so a chart whose option had no `tooltip` key got no tooltip component and the design system's
  pill, arrow, placement and wording never ran. `EChart` now adds one unless the caller says
  `tooltip: { show: false }`. If you were passing your own `tooltip`, nothing changes.

  **The pill is the house pill**: dark surface, 8px corner, an arrow that points at what it
  describes and flips under the chart when the window has no room above. One line, rounded —
  a hover was printing `98.2326507847976`.

  **`pillOverBand` is new.** A full-height band is a whole category, not a reading inside one, so
  its pill sits at a constant height clear of the chart instead of ten pixels above the band's top,
  where a marker's word or an axis label lives.

  **`graphic` works now.** `GraphicComponent` is registered, so a chart can draw a colour key or a
  note beside its plot. Nothing rendered before and nothing warned — the same silent shape as a
  missing `tooltip` or `visualMap`.

  **A changed default: `BarChart`'s bars no longer answer the pointer themselves.** The band behind
  each category does, so a bar reading 0 is still hoverable and clickable — which it was not, since
  a mark is only hoverable where it is drawn. Two live marks gave two tooltips, in two places,
  worded differently. If you relied on `mouseover` firing from the bar series itself, it now fires
  from the band; `onPick` is unaffected and still hands back your own reading.

  **A multi-series hover carries each series' colour.** Four names and four numbers said nothing
  about which line was which; the swatch beside each row is the same mark the legend uses, and it
  is the only thing tying a reading back to its line. A single-series hover is unchanged — its
  title already names the line.

  **`ChartPalette` gains `muted`** — `--mdt-muted`, the ground under something with no reading at
  all. It is a step lighter than `chart-quiet`, and using `quiet` for it made every empty cell on a
  heat map read as though it held something.

  Everything above was verified in a browser. The traps behind each one are written down in
  `docs/echarts-notes.md`, because none of them is findable from the symptom.

- 3d0df24: **Charts can be read with a keyboard, and `ColumnChart` is the first to move onto the engine.**

  **The keyboard.** `EChart` takes `steps`, and with it the chart becomes focusable: arrow keys walk
  the marks, Home and End jump to the ends, Enter or Space chooses one, Escape lets go. Each step
  shows the same pill the pointer shows and says the same words into a live region — read back out
  of the pill, so what a screen reader hears and what is on screen cannot drift apart.

  This existed to be solved. The hand-rolled charts draw a button per mark and the engine draws one
  `<svg>`, so every migration was costing a chart its keyboard — five focusable marks to none. It is
  the one thing the move cost that was not cosmetic.

  **A steppable chart is `role="application"`, not `role="img"`**, announced with
  `aria-roledescription="chart"`. `img` would lose the keys: a screen reader in browse mode claims
  the arrows before the handler sees them. A chart with no `steps` stays a picture and is no tab
  stop, which is right for one nobody can act on.

  **`ColumnChart` is now drawn by the engine.** Prop for prop the same component — `cols`, `tone`,
  `fill`, `marker` are unchanged and no calling code moves. What changes is underneath:
  - **a column reading ZERO can be asked about.** A band behind every column carries the hover and
    the click, where the hand-rolled chart disables that column because a bar of height 0 has
    nothing to aim at. The engine does more than the original here, not less.
  - the keyboard above, with `onPick` on the chosen column.

  **The previous one is `ColumnChartOld`**, under `Deprecated` in Storybook. It is exported and
  nothing of it is gone — the ratchet turns one way — but new work takes `ColumnChart`.

  4,779 tests pass; coverage 95.30 / 91.86 / 94.93 / 96.88. `ColumnChart` 100 / 96.87 / 100 / 100,
  `EChart` 97.58 / 92.40 / 100 / 100.

- 3d0df24: `KpiGauge` and `KpiBars` move onto the engine, and four hand-drawn SVGs leave the library

  The KpiCard's four charts — the half gauge, the zones gauge, the full health ring and the reading
  bars — are now drawn by ECharts. The hand-drawn components are kept as `KpiGaugeOld` and
  `KpiBarsOld`; the new ones take the names, so no import changes.

  **This removes four inline `<svg>` elements from shipped code.** The library's own icon rule allows
  exactly two (`Icon` and `Spinner`) and calls anything else a defect, for a reason that applies here:
  a chart drawn by hand cannot be restyled, measured or themed by anything but the stylesheet that
  drew it.

  **Held to the originals by a pixel diff, not by eye.** Eleven cases, both themes, at 2× device
  scale: the reading bars differ by **zero pixels**, and the worst of the rest is 1.4% — the
  antialiasing of a curved stroke and of 8px text. The bars' own 1.4px drift, which the likeness page
  had recorded as a cost of the engine's layout model, is gone: the chart draws one whole pixel past
  its right edge and gives it back with a margin, so the plot is exactly n pitches wide and the
  footprint is unchanged.

  **Hover is opt-in, and now actually is.** A new `tip` prop gives a chart words; without one it shows
  no pill at all. That needed `tooltip: { show: false }` rather than nothing — `EChart` gives an
  option with no tooltip an empty one so the theme's pill applies, and an empty tooltip on a gauge is
  still a tooltip, which ECharts fills with its own "name: value". With a `tip` the reading bars also
  gain a band per reading and the arrow keys.

  The four options live in `kpiOptions.ts`, apart from the components that render them: each is a
  page of measured geometry and the components are a handful of lines. It is internal — nothing new
  is exported beyond the two component names.

  The hand-drawn charts' own tests moved with them, into `KpiChartsOld.test.tsx`: every one reaches
  for a `.kpi-ring-fill` or a `.kpi-zones-dot` and asserts an attribute on it, which is a test of that
  drawing rather than of the chart's contract.

- 3d0df24: `StackedBars` moves onto the engine, and a segment keeps its floor

  The bars are now drawn by ECharts. The hand-rolled component is kept as `StackedBarsOld`
  (Storybook: `Deprecated/Stacked bars Old`); the new one takes the name, so no import changes.

  **The card, the legend switch, the numbers under the bars, the rules behind them and the column
  beside them stay DOM** — only the plot moved. The rules in particular: they run across the track
  only, and the plot is the whole card, so an axis's own `splitLine` would have carried them back
  under the row names.

  **A segment keeps its floor**, which is what this chart most needed. `min-width: 2px`, or 4 for a
  segment that follows another, so a count of one is still a mark rather than nothing. The engine has
  no `min-width`, so the floor is worked out in the reading's own units from the plot's measured
  width, and a count of **none** draws nothing at all rather than the hairline a zero-width bordered
  rect leaves behind.

  Verified against the original in a browser: the card's height, the track's position and width, every
  segment's x, y, width and height, the row wash's box, the legend switching a colour off and the
  scale rescaling with it — at full counts, at tiny ones, with and without the column beside, light
  and dark.

  One thing the engine cannot match exactly. The 2px of page between segments is a `background-clip`
  in the stylesheet, clipped off **one** side of each segment; the engine's nearest equivalent is a
  1px border, which is centred on the edge it is drawn on. Between segments the two agree exactly; at
  the bar's two ends the engine paints half a pixel short.

  `ChartPalette` gains **`rowWash`** (`--mdt-secondary`). A stacked row's hover is `secondary` where
  every other chart's row is `accent`; both are carried rather than one quietly standing in for the
  other, because the difference is in the console's own stylesheet and picking a winner here would
  change a colour nobody asked to change.

  The scale arithmetic moves to `stackedScale.ts` so the two versions cannot drift apart while both
  exist. It is internal — nothing new is exported.

- 3d0df24: `StatusBlocks` moves onto the engine, and stops being 90 tab stops

  The block row is now drawn by ECharts. The hand-rolled component is kept as `StatusBlocksOld`
  (Storybook: `Deprecated/Status blocks Old`); the new one takes the name, so no import changes.

  **The legend, the axis words and the note stay DOM**, because they were never part of the chart —
  in the original they are siblings of the block row inside the same component. They remain text a
  screen reader reads and find-in-page finds.

  **One behaviour deliberately changed, and it is an improvement.** The original gives every block
  its own tab stop, so a 90-block history is 90 stops for a keyboard user to get past, each one
  opening a tooltip. The engine version is a single stop: arrow keys walk the periods, Home and End
  jump to the ends, Escape lets go, and each step says the same words the hover does.

  Resting, the two rows are pixel for pixel the same — verified in a browser at 6, 24, 48 and 90
  blocks, at 300 and 720px wide, light and dark: the row's height and width, every block's x, y,
  width and height, and where the gaps close from 4 to 2.

  One thing the engine cannot match exactly. `.mdt-chart-block:hover` draws an `outline`, which sits
  wholly outside the box and takes no space; a border is a stroke centred on the edge it is drawn on.
  So the hovered block's ring eats 1px of the block where the CSS one eats none. It affects the
  hovered block only, and the plot is given the room so nothing is clipped.

- 3d0df24: **`LineChart` and `BarChart` handle any amount of data.** Asked for by Nirav on 2026-12-11 — "I
  want that level of component", the kind an enterprise product can hand a quarter of a million
  readings to.

  A chart of forty bars and a chart of 250,000 readings are the same picture and completely
  different problems. Left alone the second one builds a DOM node per mark, animates all of them and
  locks the tab. **The component now decides how to draw what it is given**, so the caller does not
  have to know:

  | readings    | how it draws                                                |
  | ----------- | ----------------------------------------------------------- |
  | up to 2,000 | one shape per mark, animated — inspectable and crisp        |
  | over 2,000  | a single canvas, no animation                               |
  | over 5,000  | drawn in frames, so the tab stays answerable while it fills |

  A **line** is also thinned with `lttb`, at any size. That matters more than the renderer: it keeps
  the points that make the _shape_ and drops only the ones that would land on a pixel already drawn.
  "Every tenth point" would lose exactly the spike somebody opened the chart to find — measured at
  250,000 readings, all six injected spikes survive. **Bars are never thinned**, because every bar is
  a category somebody asked about.

  Measured in a browser: 250,000 readings paint in about a second beyond page load, on one canvas,
  with zero SVG nodes, and the next animation frame lands in 15ms — the tab is not stuck.

  `EChart` also gains **`renderer`** (`'svg' | 'canvas'`, default `'svg'`), so a chart can be told
  directly rather than through a code edit. SVG stays the default: it is crisp at any zoom and can be
  inspected and measured — the value-column alignment bug on this branch was found by reading
  `text-anchor` off the rendered labels, which a bitmap cannot tell you.

  Exported for anyone building an option by hand: `planFor`, `pointsIn`, `LARGE`,
  `PROGRESSIVE_FROM`, `LoadPlan`.

- 7cd6d07: **New token: `--mdt-divider`** (`mdt-border-divider`) - the hairline that separates, as distinct from
  `--mdt-border`, the edge that outlines a control. It points at `neutral-20` in both themes (#ECF1F9 light,
  #1D2A3E dark), so it adds no colour. Nirav, 2026-12-10: "use the border token if we have border token as
  neutral-20, or introduce one if border token value is diff" - `--mdt-border` is neutral-40, so it is a new name.

  **Changed, with no visible difference:** the fourteen components that wrote `neutral-20` out for their edges and
  lines now read the token - Card, Table and TablePager, TableOld2 and its pager and scope menu, TreeSelect,
  ActionCard, SelectableCard, IconTile, AdvancedFilter, TargetBuilder, KeyValuesBuilder and PathBrowserDialog - and
  the drawer's hairlines with them. Same colour in both themes; restyling the hairline is now one edit, not fourteen.
  Closes "Colour - the hairline has no semantic name" in MISSING-TOKENS.md.

- 3d0df24: **The chart layer gets an engine.** `EChart` draws any ECharts option wearing the design system's
  colours — and it is the first thing in the library that actually paints with the eight series
  colours, which until now were a vocabulary with no speaker.

  **New dependency: `echarts` ^6.1.0.** A direct dependency, so it installs with the package and
  consumers need no extra step. It is **externalised in the build**, so `dist` keeps the import
  rather than a copy — bundling it under `preserveModules` added ~670 files and 3.7MB, and would
  have handed anyone who already uses ECharts a second copy of it.

  **What is new**
  - `EChart` — takes a plain ECharts option and supplies everything the design system owns: the
    eight series colours in token order, the recessive grid and axes, the tooltip surface, the mark
    specs (2px lines, 8px markers, 4px rounded data-ends). Renders as SVG, resizes with its box, and
    repaints itself when `data-theme` or `data-chart-theme` changes — no prop to pass.
  - The token bridge: `readPalette`, `buildTheme`, `readTheme`, `seriesColors`, `scaleColors`,
    `statusColors`, `tokenColor`, `tokenValue`, `SERIES_COUNT`, `SCALE_STEPS`. The only place in the
    chart layer allowed to touch computed styles, because a token's value depends on two attributes
    that can sit on any ancestor.
  - `echarts` is re-exported so an app can `use()` chart types beyond the registered set (line, bar,
    pie, scatter, heatmap, plus grid, tooltip, legend, data-zoom, mark-line and visual-map).

  **What is unchanged.** The seven hand-rolled charts in `src/components/Chart/` and the KPI gauges
  in `KpiCard` are untouched. This adds the capability they do not have — real axes, time scales,
  several series at once, zoom — and migrating them is a separate decision.

  **One thing to know:** the parent must have a width. Height is yours to set; width comes from the
  box, so a shrink-to-fit parent resolves to zero and the chart draws nothing.

- af7b475: AdvancedFilter (the More filters panel) gets an **All / Any** field. Once two or more values are picked on a key with a list of options, one more field arrives beside the value saying how they are read: the row must answer all of them, or any one. The panel is one column wider while a row shows it.
  - `FilterKey.many` marks a key whose rows hold several values at once (tags, teams). Its row value, or what `get` returns, is the list; the matcher reads every value of it (an array used to read as empty), and its field starts on **All** for _is_.
  - Every other key with options starts on **Any**, which is what several picked values always meant, so applied filters return what they did before.
  - `FilterRow.match` (`'all' | 'any'`, type `FilterMatch`) carries the choice. `defaultMatch` and `showsMatch` (also exported as `defaultFilterMatch` and `showsFilterMatch`) give the starting value and whether a row shows the field.
  - DataTable: quick-filter ticks folded into the panel on a `many` key keep meaning any of them.

- 3d0df24: **`LineChart` and `BarChart`: charts a product drops in and feeds data to.** Asked for by Nirav on
  2026-12-11 — "i wana make it as a chart which is reusable, any dev can use and feed data and it
  works live".

  `EChart` is a primitive: it takes a raw ECharts option, so whoever uses it has to know ECharts and
  has to rediscover every trap — the marker needing a second value axis, rich-text `align` being a
  no-op, the comma form HSL, the font that must be named. These two know it for them, and nothing
  about ECharts appears in their props.

  ```tsx
  <LineChart
    spoken="Response time for three services over twelve hours"
    unit="ms"
    series={rows.map((r) => ({ name: r.service, points: r.readings }))}
  />
  ```

  - **Data is plain `{ x, y }` points.** `y: null` leaves a gap rather than drawing through it — a
    quiet hour is not a zero — and the hover writes a gap as nothing, not as a bare unit.
  - **New data updates in place** through `setOption`, so a live feed moves the line instead of
    flashing the whole chart.
  - **Colours are assigned in token order and never cycled.** Past the eighth series they go grey and
    the console says why: two things in one colour is a wrong answer rather than a missing one. A
    series carrying a real verdict can ask for `tone: 'good' | 'warn' | 'crit'`.
  - **Nothing to draw says so** — "Nothing in this scope.", or your own words — instead of an empty
    pair of axes.
  - `LineChart` takes `area`, `smooth`, `zoom` and a `time` or `category` x axis; `BarChart` takes
    `stacked` and `horizontal`.

  The seven hand-rolled charts are untouched.

- 7cd6d07: The side drawer, section by section - Nikhil's Side Drawer spec (2026-11-03 to 2026-11-05), built from the
  library's parts and shown in Storybook under **New Components / Side Drawer** with its sub-pages Header, Header
  section, Footer and Sizes: six stories - three detail drawers (detail view, identity view, tabbed view), a form, a
  wizard and the anatomy - each composed from a header kind, a header section kind, a count of banners, a body kind and
  a size as controls, live on a mock page at true size; the Header and Footer pages show the title row and the footer
  alone. **Foundation / Side drawer structure** is the page beside Page structure: where a drawer's sections go and
  how they behave - the sections table (header 60 · band 58 · banners · header section · tab strip 48 · body · footer
  65), the rules, and twelve live wireframe drawers drawn with the real frame and flat blanks.

  Merged onto 2.4.0, which carries Pranjal's side panel (#189), the row family (#196) and KpiCard's `filled` variant:
  the stories use `RowList`, `KpiCard variant="filled"`, `SheetField` / `SheetFields` and the guard's `leave()` from
  there rather than copies of their own.

  **New, opt-in:**
  - `SheetBody` gains `lead`, `tabs` and `tab`. With a `lead` (the banners and the identity band) the body becomes the
    one scroller the fleet drawers have: the lead scrolls away edge to edge, the `tabs` strip sticks to the top on the
    page's paper with the frame's inset (one hairline, never two), the content is always tall enough for the strip to
    pin, the scrollbar is hidden where a strip pins, and a change of `tab` brings a body scrolled past the strip back
    to it. A `BannerStack` placed in the lead takes the frame's inset as its gutter. Inside a `SheetNavigation` the
    body remembers where each page was scrolled to, so back returns there (`useSheetPageScroll`, exported). Without
    `lead` or `tabs` the body renders exactly as before.
  - `SheetFigures` - a record's standing numbers on the identity's own ground: the library `KpiCard` itself on its
    quiet fill (`variant="filled"`, `size="sm"`), as the console's Users contact card and both fleets' Figures use it -
    two to four figures as its segments sharing the width, the label 12/500 in the secondary ink over the value 13/500
    at text size, a `warning` or `danger` figure keeping its tone on the number (the fleet drawers' FigValue), a figure
    with `onOpen` the card's clickable segment with the card's own hover cue. Four go two by two in the 480 drawer (the
    card wraps, as the collector drawer's does). Goes in `SheetIdentity`'s children.
  - `SheetTitleMenu` - a drawer title that is a choice («Text ▾», the attribute drawers' type): the words read as the
    title with a chevron, the menu lists the options in their groups with glyphs, a tick on the current one and a
    search box at eight or more; ↑ ↓ on the closed title step without opening; `locked` renders plain text.
  - `SheetSwitcher` - the ⇅ title of a page with siblings («Metrics 2/4 ⇅»): the current name with a small count
    (`count={false}` drops it), a list of the siblings on click, ↑ ↓ on the closed title to step through them with
    focus staying put. Goes as the last crumb's label of a `Breadcrumb variant="drawer"`, or alone in `SheetTitle`.
  - Both title choices wear the console's measures (its attribute-type title and its module switcher, read off it
    2026-11-12): the drawer title's 14/600 on a 20 line, a box 32 tall with 8 either side pulled 8 to the left, 6
    before the glyph. `SheetTitleMenu`: a 6 corner, neutral-20 under the pointer and while open, the ▾ 16 in
    neutral-90. `SheetSwitcher`: an 8 corner, the secondary fill under the pointer and while open, the ⇅ 16 in the
    faint ink (#8FA0BD) on a 1.5 line.
  - `SheetContent` gains `container` - where the panel is portalled; a transformed container holds the panel inside
    it (a product shell with its own root, or a gallery showing a drawer inside a mock page).
  - `BannerStack` gains `rotate` (ms; the collector drawer's 10000): every `rotate` ms while collapsed and left alone
    the next notice comes to the front, the new one fading in over the old (400 ms) and the rail's lit tick following;
    never while fanned, pinned, hovered or focused, or while the page is hidden; after the last, back to the worst.
    Off unless given. Ported from the console's BannerStack.jsx (Nikhil, 2026-10-30, the collector drawer).

  **Changed defaults, named:**
  - **The drawer trail has its back button again** (Nikhil, 2026-12-09: "keep the ‹ back arrow", over the
    2026-10-26 trail with no back button in #189). `Breadcrumb variant="drawer"` given `onBack` draws a ghost ‹ and
    a 1 × 16 nick in neutral-30 before the trail, ten apart: the ‹ goes one page up, named "Back to <the page
    before>" (`backLabel`), and every earlier step given an `onSelect` or an `href` is still a way back, named by its
    own words. `SheetNavigationTitle` passes `onBack`, so **every SheetNavigation drawer shows the ‹** on a page
    after the first, and focus lands on it after a push. `onBack` no longer stands in for the step before the last.
    Under the pointer an earlier step's underline is dashed (it was solid), as every line that shows on hover is.
  - **`SheetSection`s are split by a hairline again** (Nikhil, 2026-12-09: "keep my hairline"): `--mdt-divider`, 22
    above and 22 below it, the Users drawer's divider - it was 32 apart with nothing drawn (#189). This is the profile
    drawer's look, and the default. **An object drawer turns it off** with the new `SheetBody dividers={false}`, and
    its sections stand 32 apart with nothing drawn, as before (Nirav, 2026-12-10). The heading, hint and content
    measures are #189's, unchanged.
  - Every other hairline a drawer draws - under `SheetHeader`, under `SheetBand`, under the pinned tab strip, over
    `SheetFooter` - reads the new `--mdt-divider` (neutral-20, the console's `--mdt-border`); it read the library's
    border token, two steps darker.
  - The line under a tab strip - in `SheetBand` or `SheetBody`'s pinned strip - runs edge to edge in the tabs' own
    neutral-30, the strip pulled 1 down so its own line sits on it (the fleet drawers'); it was the strip's inset
    line alone.
  - `SheetBody` draws the console's scrollbar where nothing pins: a 10 bar, the thumb a pill in neutral-20, no track;
    where a strip pins the bar stays hidden.
  - `SheetIdentity`: the name in the heading ink (neutral-150, as the title and the section heads; it was the
    foreground), the lines in the drawers' muted ink (neutral-50, the console's `t.muted`; it was the muted
    foreground), their parts split by a 1 × 14 hairline in neutral-40 (the fleet drawers' line; `metaLine` takes
    `{ rule }`, ActionCard keeps its 10 in neutral-20), whole parts wrapping onto the next line when short of room.
    Inside a `size="sm"` (480) drawer with `actions` the actions drop under the name, so the name keeps its room; at
    md, lg and xl, and without `actions`, nothing changes.

  **In the stories:** the inset follows what the drawer is for - 20 on a record at every width, 24 on a task and
  20 at 480 - as every record drawer of the console has it; the footer's status line is the console's status word,
  12/500 in neutral-90; helper lines are in the faint ink; the stage's scrim closes the drawer, as ✕ and Escape do.
  `Breadcrumb` keeps its "Drawer · three steps" story, now with the ‹.

  **New public names:** `SheetFigures`, `SheetTitleMenu`, `SheetSwitcher`, `useSheetPageScroll`; the types
  `SheetFigure`, `SheetFiguresProps`, `SheetTitleMenuOption`, `SheetTitleMenuProps`, `SheetSwitcherItem`,
  `SheetSwitcherProps`; `SheetBodyProps.lead/tabs/tab/dividers`, `SheetContentProps.container`, `SheetSwitcherProps.count`,
  `BannerStackOwnProps.rotate`. No new tokens.

  Reused: Sheet (the drawer frame), SheetIdentity, SheetSection, SheetField, SheetFields, SheetNavigation,
  Breadcrumb (drawer), BannerStack, Banner, Tabs, Stepper, KpiCard, RowList, ActionCard, SelectableCard, Card, Table,
  Input, Select, Textarea, Checkbox, MotadataSwitch, Form/useForm, CodeWell, ConfirmDialog, DropdownMenu, Popover,
  Command, IconTile, Badge, Button, Icon. Built new, after `npm run find` came back empty: `figures` / `fact strip`
  (SheetFigures), `title menu` (SheetTitleMenu), `switcher` (SheetSwitcher), `sticky tabs` / `scroll away band`
  (SheetBody lead + tabs).

- 3d0df24: **`TrendLine` is now drawn by ECharts.** The first of the seven hand-rolled charts moved onto the
  engine, after Nirav's decision on 2026-12-11: _"i want every chart in the console on one engine."_

  **Nothing to change in your code.** The new one is prop-for-prop identical — `points`, `lo`, `hi`,
  `tone`, `tip`, `axis`, `unit`, `className` all behave as before, including handing the hover back
  to your own `tip` function word for word. A page upgrades by taking the new version.

  The CSS original lives on as **`TrendLineOld`** under Deprecated, so nothing is lost and the two
  can be compared. `check:api` confirms no published name was dropped.

  **One real regression, and it is an accessibility one.** In the CSS version every point was a
  focusable element, so its one-line hover opened from the keyboard. The engine draws a single
  `<svg>` and nothing inside it takes focus — the hover is now pointer-only. If a page relies on
  keyboard access to individual readings, stay on `TrendLineOld` until the chart layer grows a
  keyboard affordance of its own.

  **What it buys:** the hover becomes the engine's crosshair, which reads every series at the hovered
  time rather than one point at a time. That is what makes a second or third line on the same axes
  possible, and it is why this chart was the one worth moving first.

  **`EChart` also gains `onReady`**, handing back the live ECharts instance. Needed wherever the page
  has to drive the chart rather than only describe it — a legend of your own calling
  `dispatchAction`, a click handler bound with `on`. It is called again on every rebuild, because a
  theme change disposes the instance and makes a new one.

### Patch Changes

- 3d0df24: **The Charts page gains the half a token table cannot carry: why these colours, and how to choose
  between them.** Two new sections, modelled on the way Uber's Base documents its data visualisation
  palette.

  **Types of data** — the step before picking a colour at all. Categorical splits into nominal and
  ordinal, numerical into discrete and continuous, each with examples from this product (service,
  priority, open tickets, response time) and the tokens it wants. Plus the two mistakes this
  taxonomy exists to prevent: painting a quantity with series colours, and painting a name with a
  scale.

  **Questions** — why we are not using the brand colours (our primary is black, which is what a
  button wears; our red means destructive), what order to use them in, what to do past eight, why
  status is never borrowed as a ninth series, and how the palette was built. In words, not numbers —
  the measurements stay in `TOKENS.md` and `DECISIONS.md`.

  Documentation only; no token or component changes. The prose lives in a new
  `src/docs/foundation/chartGuide.tsx`, because the stories file was at 847 lines against the
  1000-line limit.

- 3d0df24: `HeatTable` keeps one hover bubble instead of one per cell

  The heat table stays a real `<table>` — that was the ruling, and the engine likeness page now says
  so and stands as the evidence for it. What it does not keep is a Radix tooltip per cell, which was
  the one thing about it that did not scale.

  Measured, before and after, rendering the component at growing sizes:

  | rows | cells | before | after |
  | ---- | ----- | ------ | ----- |
  | 25   | 125   | 42ms   | 11ms  |
  | 50   | 250   | 71ms   | 21ms  |
  | 100  | 500   | 183ms  | 30ms  |
  | 200  | 1,000 | 365ms  | 62ms  |

  The DOM is the same size either way (3,620 nodes at 200 rows); the whole difference is a
  `Tooltip.Root` per cell — a React state machine that existed so that one of them might open. One
  bubble whose **anchor** moves costs the same at any size, and keeps Radix's collision flipping, its
  portal and the design system's own pill.

  Nothing about the hover changes to look at: the bubble opens in the same place, with the same
  words, on pointer and on keyboard focus alike. A cell still names the bubble as its description
  while it is the cell being pointed at, which is what Radix did when the cell was the trigger — the
  id goes on the bubble's text rather than on its container, because Radix puts its own id there.

  `ChartTip` is unchanged and still exported; it remains the right thing for a one-off mark, and the
  seven deprecated `*Old` charts keep using it.

- 3d0df24: A zones gauge with no zones no longer throws

  `<KpiGauge shape="zones" />` without a `zones` prop handed ECharts an **empty** colour list, and the
  engine reads `[i][1]` off that list for every tick — so it threw `Cannot read properties of
undefined (reading '1')` and took the whole page down with it. It now hands over one transparent
  band, which draws the same nothing the hand-drawn version draws and survives.

  The chart tests could not have caught this: `echarts/core` is mocked in them, because jsdom has no
  layout and no SVG measurement, so they assert the option rather than the drawing — and a mocked
  `setOption` accepts anything. The test for this case asserted the empty list and passed.

  So there is now **`npm run check:stories`**, which loads every story in a browser and fails on a
  runtime error. All 137 chart, KPI and Progress pages pass; this gauge was the only one.

  One more thing the fix turned up: with no zones, the hand-drawn gauge paints its dot **raw black** —
  `.kpi-zones-dot` sets a stroke and no fill, so SVG's own default wins — which is a dot you cannot
  see on a dark card. The engine version uses the plain gauge ink instead, the same answer an untoned
  half gauge already gets. Deliberately not copied.

- 3d0df24: A zones gauge with no zones rests on the plain track instead of on nothing

  `<KpiGauge shape="zones" />` without a `zones` prop drew **no ring at all** — a dot floating in
  space above a number, which is not a gauge. The hand-drawn version does the same thing, verified
  side by side: zero paths, zero zones.

  It now rests on the same neutral track the half gauge rests on, so the ring reads as a ring with no
  status on it, which is what no zones means. The dot sits on it.

  This replaces the `transparent` band that stopped it throwing a release ago: that fixed the crash
  and kept the original's empty picture. The crash fix was right, the picture was not.

- 3d0df24: **The Lively chart theme is parked, and the record of why it is blocked was wrong.** No token
  changes: this corrects published documentation and files the finished spec where it can be picked
  up.

  The Charts page's Gaps section said three of Lively's colours were fills-only and that the theme
  also wanted a third magnitude scale. Re-measuring on 2026-12-10 found both claims wrong. It is
  **five of sixteen values**, and **which five depends on the theme** — chartreuse fails in both,
  coral and ice only in light, violet only in dark — so "fills only" is a property of a token _in a
  theme_, a harder thing for the chart layer to express than a flag on a token. The third scale was
  never needed: two is the measured cap for every theme, so Lively is 18 token names carrying 36
  values, the same shape as Calm.

  The eight series colours are final and measured. They are parked at
  `docs/parked/chart-theme-lively.md` with their values in paste-ready form, the contrast and
  separation figures, and the steps to ship — so resuming Lively is implementation, not research.

- 9408f55: The vertical Stepper's tick goes from a 2.5 line to the icon's own 1.75, as the console draws it. Every vertical Stepper picks this up.

## 2.4.0

### Minor Changes

- 92b9450: **Changed default: every button corner is 8.** A `<button>` that uses the medium corner (`mdt-rounded-md`, 6px) now
  gets the full radius, 8px - select and combobox triggers, icon buttons, a banner's close, pager and table buttons.
  Fields, menus, popovers and cards keep their radii; round buttons stay round. Pranjal, 2026-10-28: "8, library
  follows". The console has drawn every library button at 8 since September through its own `button.mdt-rounded-md`
  rule in `global.css`, so the product does not change; the console can delete that rule once it runs this release.
- 959ced7: `Combobox` gains a type-in mode, `search="field"` (Pranjal, 2026-10-21: "input field itself will act as search …
  there should not be two different input field for search and shown results").

  **The field itself is the search box; the list only shows results.** There is one input, not a field plus a second
  search box inside the open list. A click or ArrowDown opens every option; typing narrows them (by label, value or
  description, ignoring case) and lights the first match, so Enter picks it. Escape, Tab or a click elsewhere closes the
  list and keeps the last pick; Escape does not reach the drawer or dialog underneath. Reopening shows the whole list
  again with the pick ticked and its name selected in the field, so typing replaces it.
  - **One-line and two-line options.** An option without a `description` is one line; with one, the description is the
    second line ("353 agents").
  - **The pick reads "label | description".** Closed, the field shows the label, a 1px hairline and the description
    (`env:staging | 353 agents`), or the label alone for a one-line option. `renderValue` still overrides it.
  - **`emptyMessage` can be a function of the query** - `(query) => string` - so it can say `No tag matches "prod-eu"`.
    This works in both modes.
  - `clearable` shows a clear button at rest when something is picked, and a second one while typing that clears only
    the typed text. Disabled options are skipped by the arrow keys and cannot be picked. `name` writes the value into a
    hidden input. In this mode the forwarded ref is the field's `<input role="combobox">`.
  - **Icons and groups.** An option may carry an `icon` (a flag, the plus on a "New ..." row), drawn before its label in
    the list and in the picked field, and a `group`: options of one group sit under its heading, in the order given.
  - `aria-labelledby` names the field when its label is a heading elsewhere on the page. A reopened long list starts
    scrolled to the pick. The error line wears the Select's alert mark.
  - New exported type `ComboboxSearch` (`'list' | 'field'`).

  **No default changes.** `search` defaults to `'list'`, which is the Combobox exactly as before: a button with its own
  search box at the top of the open list.

- 9950f28: Four of the console's hand-made bridges move into the library, so the console can delete them. Three are **changed
  defaults** - no opt-out, every consumer gets them - and one is a new opt-in size.

  **Changed defaults, named:**
  - **The dark neutral badge reads in the reading ink.** `--mdt-badge-neutral-ink` in dark goes from `#8e9fbc` (the
    secondary grey, 4.6:1 on the badge's `#2a3546` fill) to `#cad3e2` (`neutral-130` in dark, 8.2:1). Light already
    reads `neutral-130`, so the light hierarchy now holds in dark; before, every grey badge in dark looked switched off.
    Changed in the colour map (`scripts/dark-theme/tokens.cjs`, the badge tier) and regenerated. Pranjal, 2026-10-17:
    "color still looks dull in badge". Light is unchanged.
  - **A table's row number reads in the cell's own ink**, like every other column: `neutral-130` (`#1D2B3E`, 14.3:1 on
    white; `#CAD3E2` in dark), where it was the faint grey (`#8FA0BD`, 2.65:1). Both the number that swaps to a checkbox
    (`TableSelectionCell`, so every `DataTable`) and the plain one (`TableNumberCell`). **An inert row's number is no
    longer dimmed to 60% either** - its other columns never were. `TableNumberCellProps.inert` is still accepted and now
    changes nothing. Pranjal, 2026-10-15: "serial number ... should have a dark color atleast" and "all columns should
    have same color text".
  - **A `CollapsibleCard`'s header is even top and bottom, open or shut.** It was 20 top / 0 bottom shut (so its words
    sat on the card's lower edge) and 20 / 20 open; it is now 16 / 16 in both states at `padding="normal"`, 14 / 14 at
    `compact`, 0 at `none`, so the title does not move when the card opens. The sides keep the inset (20 / 14 / 0). A
    shut card with a heading and a sentence grows from 67 to 79px; an open one shrinks by 8px. Only `CollapsibleCard`
    changes - a `CardHeader` on a plain `Card` keeps its 20.

  **New, opt-in:** `KpiCard size="sm"` - the number at 16/24 and 600 instead of 24 at 500, for a card that sits beside a
  section's content (Pranjal, 2026-10-15, on the two-column settings pages: "use smaller text so that it doesnt get that
  much attention just enough to show its there"). Only the number changes. A card holding a chart keeps the 24 figure
  whatever it is given, on every segment, because the chart is drawn to that size. The card says which it drew in
  `data-size="md" | "sm"`. Default `md`, so nothing changes until a page asks.

  **New public name:** the type `KpiCardSize` (`'md' | 'sm'`). No new tokens.

  The console bridges these replace, deletable once the console takes this release: `DARK NEUTRAL BADGE INK` and the
  row-number rule (`.tbl .tbl-num.mdt-text-faint`) in `src/styles/global.css`, `QUIETER FIGURES IN THE TWO COLUMNS` in
  `src/features/organizations/settings.css` (the pages pass `size="sm"` instead), and the `.sum-card` header padding in
  `src/features/fleet-new/afm/screens/enroll-flow.css`.

- 5e6139e: Three parts the console built for itself, now in the library (Pranjal, 2026-10-28: "push everything in storybook
  now. Dont leave anything"). Each was read from its console source and ported as it is - the measurements, colours (as
  library tokens), behaviour and words; none redesigned.
  - **`PickCard` (new, SelectableCard folder)** - a choice already made, shown as one card with a "Change" door
    (Shopify's checkout summary; Pranjal's named element, 2026-10-19). The option card's look - 14 in, 12 corners, the
    1.5 edge, the 40 tile in the sunken fill - and the whole card is the button: the selector glyph at rest, the
    underlined "Change" in its place on hover or keyboard focus, the sunken fill on hover. Props: `icon`, `title`,
    `description`, `onChange`, `changeLabel`. From `features/fleet-new/afm/shell/PickCard.tsx` + `pickCard.css`.
  - **`Banner placement="strip"` (new placement)** - the page's notice strip: edge to edge, a hairline under it in the
    tone's own feedback border, at least 44 tall, the glyph 22 in and the actions ending 24 in (the header band's
    insets); its actions stay on its one row (`actionPlacement` defaults to `inline` on a strip only). From
    `features/organizations/Strip.jsx` + `strip.css`, as Collector Fleet and Organization detail draw it.
  - **`useDismissUntilNew` (new hook, Banner folder)** - a notice's ✕ that hides it until something new happens: give
    it the ids the notice is about; dismissing remembers that set (in `localStorage` unless told otherwise) and the
    notice returns as soon as an id outside it appears. From Collector Fleet's "A collector isn't placed in a network
    zone" strip (`cfm/App.tsx`, Pranjal 2026-10-26, option A).

  Also: `SelectableCard`'s three edges moved into a shared file so `PickCard` wears the same ones; `SelectableCard`
  renders exactly as before. The console's organization mark (`ui/OrgMark.jsx`) was already here - it is `Avatar` with
  `logo` (#162) - so nothing was added for it.

  The organization card and the "Needs attention" problem row are not components: each is a `Card` composed with
  `Avatar` / `IconTile` (Pranjal, 2026-10-29: "Problem card, org card, are just card no need for additional component").

  **No default changes.** Every addition is opt-in: `Banner`'s existing placements keep `actionPlacement="auto"`.

  New public names: `PickCard`, `PickCardProps`, `useDismissUntilNew`, `DismissStorage`,
  `DismissUntilNewOptions`, `DismissUntilNewState`; the `BannerPlacement` type gains `'strip'`. No tokens added.

- 9cf48c8: The console's hand-drawn Health charts move into the library (Pranjal, 2026-10-28: "push everything in storybook
  now. Dont leave anything"), each ported from its console source in Agent Fleet and Collector Fleet Health, none
  redesigned.

  **New: a chart palette - ten colour tokens, light and dark.** `--mdt-chart-good`, `--mdt-chart-warn`,
  `--mdt-chart-crit` (a mark's status), `--mdt-chart-info` (a neutral line), `--mdt-chart-bar` (a count bar) and the
  `--mdt-chart-s1` to `--mdt-chart-s5` ramp (lighter is better). They are the Health mock's palette that Pranjal asked
  for on 2026-10-15 ("why are you not using the colors which were given in artifact"), checked for colour-blind readers
  in both themes; the console has carried them in its own token file since. The dark values are in the colour map
  (`scripts/theme-dark.cjs`) and regenerated. The palette grows by ten names: no existing ramp step carries these
  colours (the nearest sit 12 to 54 apart).

  **`KpiGauge` gains two shapes of status** - both opt-in:
  - `shape="zones"` with `zones`, `min` and `max`: the console Health's headline gauge. The half ring split into its
    zones, each faint in its status colour, a dot in the full colour where the value sits, the value and its zone's
    word in the middle ("On target", "Below target"), the ends labelled. Drawn on 120 × 76, shown at the card's 104 × 62.
  - `tone` and `target` on the half gauge: the fill in a status colour from the chart palette, and a tick at the
    "good at" line. A toned gauge keeps one decimal (96.4%) and shows its dot even at 0%.
  - New exported types `KpiGaugeTone` and `KpiGaugeZone`; `KpiGaugeShape` adds `'zones'`.

  **New: `Chart` - seven charts and their one-line hover**, every mark a button or a focusable element:
  - `ChartTip`: the hover on any chart mark. One line, the mark and its value ("6–24h silent · 10 agents"), never a list
    or a breakdown - it takes one string, so a second line cannot creep back (Pranjal, 2026-10-28).
  - `ColumnChart`: one column per group with its count above; `fill`, per-column tones and a dashed `marker`.
  - `BarList`: rows scaled to the biggest with the count and its share; `current`, tones and an optional `track`.
  - `StatusBlocks`: one block per period coloured by threshold, with its legend, axis and the lowest period named.
  - `TrendLine`: a line with its wash, a three-step scale and a hover on every point.
  - `Histogram`: bars a tenth of a budget wide, the budget's dashed line, red past it; `onPick` hands back a bar's
    readings.
  - `HeatTable`: cells shaded against the whole's rate in five steps, with the ramp named under it.
  - `StackedBars`: Module health - one stacked bar per row on a card, a legend that hides and shows a colour, the scale
    following what is shown, and an optional column of figures beside the bars.

  **No default changes.** `KpiGauge` without the new props draws exactly as before; its fill's end point is now written
  to two decimals instead of one (the same drawing to a hundredth of a pixel).

- c23fd8c: Four parts the console built by hand move into the library (Pranjal, 2026-10-28: "push everything in storybook now.
  Dont leave anything"), each read from its console source and not redesigned.
  - **`RequiredMark`** (new) - the red asterisk after the label of a field that must be filled in: 3 off the word in the
    danger red, the star hidden from a screen reader and the word "required" said instead (console `ui/RequiredMark.jsx`,
    2026-10-22). `announce={false}` keeps the star and drops the word, for a field whose control already says it is
    required.
  - **`CopyTip`** (new, in the CopyField family) - wraps any copy control: "Copy" in the library tooltip under the
    pointer, "Copied" for 1.4 s after a press, never a toast (console `ui/CopyTip.jsx`). `hoverTip={false}` for a button
    that already reads "Copy"; `text` may be a function read at the press; `onCopy` after every copy. `CopyField`'s own
    button now goes through it, so the library has one copy mechanism.
  - **`OverflowTip`** (new) - mounted once near the root: anything cut short with "…" or a line clamp shows its whole
    text in the library tooltip on hover; text that fits gets nothing; it stands aside inside a tooltip, on a trigger
    that owns one, and inside `data-no-overflow-tip` (console `ui/OverflowTip.jsx`, 2026-10-15).
  - **`Slider`** (new) - one number between two limits: the name and its hint (or an ⓘ), a sunken panel with the value
    riding on the handle, a flat 8px track and a ruler, the limits named under it. `saved` shows where the saved value
    sits (a yellow mark and a chip that sets it back) and turns the tag the solid ink once moved; `typeable` makes the
    tag the field; `mark`, `aside`, `folded`, `endsOnRuler`, `hideEnds`, `divided`, `disabled` (console
    `organizations/settingsKit.jsx` PolicySlider - Security policy, Create organization, both fleets' Policies and
    Changes). The console's `ui/RangeSlider.jsx` is not what was ported: no page renders it.

  **Changed defaults, named:**
  - **Select, Combobox (both modes) and FormLabel draw their asterisk 3 off the word, not 4** - every field now renders
    the one `RequiredMark`, matching the console and Input / Textarea, which were already at 3.
  - **The asterisk is hidden from a screen reader in every field.** Input, Textarea, Select (single) and
    Combobox `search="field"` already tell a screen reader through `required` / `aria-required`, so the star is
    silent there; a Combobox list trigger, a multi Select and FormLabel say "required" after the label instead. A
    FormLabel's mark was a `<span aria-label="required">`, which most screen readers ignore on a span.
  - **A field's accessible name no longer ends in "\*"** - Combobox `search="field"` was named "Which tag\*"; it is now
    "Which tag", with `aria-required` saying the rest.
  - **`FormDescription` is 12, not 14** - the line under a field, in the muted ink as before, now the size the console
    draws it (the form ladder's "line 12") and the size of the library's own helper line under Input, Select and
    Textarea. Its `color` choices are unchanged.

- a4ddccc: InputAction - an action that rides inside a field, at its right end, behind a hairline that runs from the field's top border to its bottom one: a glyph and a word ("Browse", "Replace", "Copy") on a quiet ghost control, 24 tall, 13/500 in the reading ink, the lightest tint under the pointer, faint and not-allowed while off with the reason on hover. It goes in the Input's `endAdornment`. With `copyText` it is a copy action: a click copies the text, then it reads Copied with a check in the success ink for 1.5s (`copiedLabel`, `copiedDuration`). Ported from the console's credential form (Reference path + Browse, Ronak, 2026-10-09). New export only; no default changes.

  PathBrowserDialog - what Browse opens: a centred 560 dialog with the store's path-list endpoint and its sync line on a card with Sync now, the store's paths in a TreeView, the selected path under it, and Cancel · Use this path. It opens on the path already in the field; a store with no path-list API shows a warning in place of the tree. Ported from the console's credential form (PathBrowserModal). Exported with its PathBrowserSource type; it lives beside InputAction until it moves into Dialog as a variant.

  TreeView - a bordered box of folders that open and shut and items that are picked, 19 in a level so a child's glyph sits under its parent's folder; at most 320 tall, then it scrolls, sideways too for a deep tree. Opens the folders down to the picked value on mount; Enter or Space opens or picks; optional item glyph and the item's value in small mono at the row's end. Expansion is uncontrolled (defaultExpanded) or controlled (expanded + onExpandedChange). Split out of the Browse popup's path tree; exported with its TreeViewNode and TreeViewProps types.

  ActionCard - a fourth face, `compact`: a quiet tinted card (neutral-10, 8 corners, 12 across and 10 down) with a bare 14 glyph by a 12/500 title and its 12 line, and a control on the right - the store endpoint with Sync now from the console's Browse popup. PathBrowserDialog now draws its endpoint card with it. Existing faces unchanged.

  NumberInput `unit` - the unit the number counts ("Seconds", "Minutes", "Hours", "Days", "Months") drawn inside the field at its end, behind a hairline that runs border to border, 13 in the faint ink, 11 from the line and 12 from the edge, in place of the stepper; the arrow keys still step and the digits stop 84 short of the edge. A held field shows the lock, not the unit. Story: Input → Number With Unit. Ported from the console's secret-store form (Connection timeout, Path sync interval). New optional prop; no default changes.

  TargetBuilder - a list of targets built one at a time: a dashed add row on the sunken ground (the type picker 240 wide, the value in mono, Add at the field's 32; a block type takes a text area with Add block, a file type a line with Upload), and above it the targets added in one bordered list - the type's square badge (info for targets, danger for exclusions), the value in 12/500 mono cut with an ellipsis, a 16 pencil and bin, the values aligned on one line. The pencil edits in the row (Enter saves, Escape cancels; a block in a text area, Ctrl+Enter saves). Each kind brings its own `validate` (Add and Save refuse a failing value, the message under the field, live) and `warning`. Ported from the console's network discovery profile Target step (Include targets, Exclusions). Exported with its TargetEntry and TargetKind types.

  Field error lines - a message that wraps keeps its alert mark on the first line instead of centred on both (Input, Textarea, NumberInput, DateInput, Select, Combobox): the line is top-aligned and the 12 mark sits 2 down, centred on the 16 line, and never shrinks. One-line errors look as before.

  TableGroupRow - a title row between a table's rows naming the group under it: the name 12/600 in the label ink, then its details in the faint ink (neutral-50) after a " · ", on the sunken ground, 36 tall, one cell across every column (`colSpan`). A plain row - it never hovers, picks, opens or takes focus; the rows of its group keep their own numbers. Ported from the console's discovery profile Credentials step (the credentials grouped by type, Ronak 2026-10-14); the Table story "With Group Rows" is that step - search, the type filter and the picks live. Exported with its TableGroupRowProps.

  DurationInput - days, hours and minutes in ONE box: the Input's frame with its padding given up to three equal segments, a hairline (neutral-30) between them running border to border, each a bare number (the spin arrows hidden) with its unit word after it, 13 in the faint ink - the NumberInput's `unit` three times over; the box takes the field's focus look (primary border, the 3 halo) while any segment holds the caret, the danger border and red halo on an error, the sunken ground while off. The value is one number of minutes. Hours past 23 and minutes past 59 carry over when the box is left or on Enter ("80 minutes → 1 hour 20 minutes" fading in under the box for a moment); the days are clamped at `maxDays` (999 - 1500 typed reads 999). A press on Hours or Minutes (or ArrowDown) drops the DatePicker's time column under it - Hours 0..23, Minutes every `minuteStep` (5), a typed minute off the step in its place - the caret staying put; a pick lands at once. `parseDuration` and `formatDuration` read and write the words the profiles carry ("5 days 4 hours 45 minutes"); text that names no duration ("No limit", or nothing) parses to `null`, never 0, and `formatDuration(null)` writes `NO_LIMIT` ("No limit"). Story: Input → Number with unit group. Ported from the console's discovery profile Schedule & Notify step (Max runtime, Ronak 2026-10-22/23). Exported with its DurationInputProps.

  TableCheckCell - a checkbox as a cell's value: centred in the cell inside a 28 square that takes the whole click, named for the reader by row and column ("Run failure · Email"); held (disabled) it keeps its tick and refuses the pointer. Ported from the console's Notify matrix (the discovery profile's Schedule & Notify step, NotifyGrid.jsx); the Table story "With Checkbox Columns" is that matrix - Event, then Email · In-app · Webhook, the Auto-provision row held while its switch is on. Exported with its TableCheckCellProps.

- a4ddccc: **New: `KeyValuesBuilder` (New Components → TargetBuilder) - rows of a picked key and the values typed for it; and
  `ChipInput` (New Components → Input) - the field that turns typing into chips.** First drawn as the console's network
  discovery profile Custom ports (Probing & depth step, `wizard/PortRules.jsx`), Ronak 2026-10-15: "user select the
  protocols and then add the port and user can also add the multiple port in the single input also user can add the
  multiple protocols ... it should be in the group so user can understood these are the dependable of each other". Made
  generic at his word (2026-10-26: "this is not only for the custom port we can use other ways also") - custom ports by
  protocol, tags by category, addresses by site: only the props change. ChipInput sits with Input, also his call the same
  day ("that is the part of input").

  `KeyValuesBuilder`:
  - One group on the sunken ground, a row per key: the key picker (224 wide; an option's `hint` shows after its name -
    "SSH (22)"), the values field (a `ChipInput`), the bin. The add button (`addLabel`) under the rows.
  - A key another row holds is left out of the picker; the add button is off while a row has no key or every key is in
    use; a row's values field is off until it has a key; a lone blank row has no bin.
  - `validateValue` checks each value (none by default); `mono` draws the values in mono; `keyLabel` / `valuesLabel` name
    the controls for a screen reader ("Ports for SSH"); `label` and `info` give the group its label and ⓘ.

  `ChipInput`: Enter, a comma or a space adds what is typed; a pasted list adds every value in it; Backspace on an empty
  field takes the last chip back; a duplicate is dropped; a value `validate` refuses stays in the field with the red edge
  and the message under it, so nothing typed is lost.

  New public names: `KeyValuesBuilder`, `KeyValuesBuilderProps`, `KeyValuesOption`, `KeyValuesRow`, `ChipInput`,
  `ChipInputProps`. No new tokens, no changed defaults.

- a4ddccc: KpiCard `variant="filled"` - the drawer's card: the neutral-10 ground and no edge, where `outlined` (the default, unchanged) is the card ground inside the neutral-30 hairline. Everything else is the same on both: the 12px corners, the segments at 12/16, the label 12/500 in neutral-90, the figure, the hairlines between segments 12 clear of the edges in neutral-30, and the click cue (the neutral-20 wash sits one step above the filled ground, so it still shows). A single card or a group takes it alike. Ported from the facts card every drawer draws under its identity band - Users, Service accounts, Teams, Roles, Credential profiles, Secret stores, Discovery profiles and Discovery runs (Ronak, 2026-10-27) - which the console drew by hand on the library card (`background: t.fill; border: none`).

  A text segment sizes to its line: a segment whose value is a node with nothing else on it - no hint, chip or chart - is a line of text, not a figure, so it drops the 98 floor (Pranjal, 2026-09-30, "why is there this empty space in the kpi card in the bottom") and the 174 width floor (Ronak, 2026-10-17, "is this our scrollbar design": four text segments stood 696 wide in a 680 drawer). The console's adapter did both from outside (`.kpi-fit`, `.dp-kpi-tight`, `.cp-kpi-tight`); the card does it now. A number, a string, or any hint keeps both floors, so KPI rows still line up. Stories: KPI Card → Filled, Filled Group.

- 38bc803: `Select` keeps every field and every option on one line (Pranjal, 2026-10-16/17: "we really need to
  set some standard which you cannot break"). The console drew this with two stylesheet stopgaps; the
  library now draws it itself, so the console can delete them.

  **This changes defaults.** No prop changes, but every `Select` looks different without any code
  change:
  - **The closed single field shows the chosen label only.** An option's `description` used to be
    mirrored into the closed field under the value, centred; it now shows only in the open list. The
    value reads from the left on one line and ends in "…" when long. (The old `mdt-truncate` on the
    value never applied: Radix drops a `className` given to `Select.Value`, so the rule now sits on a
    span around it.)
  - **A single option's accessible name is its label only.** The description is announced as the
    option's description (`aria-describedby`) instead of being part of its name, and type-to-find
    matches the label only.
  - **A multi-pick field never grows past its height.** Its picks no longer wrap onto more lines: they
    stay on one line, a pill shrinks to "…", and the "+N" never shrinks. A pill now takes whatever room
    the "+N" leaves - it used to stop 64px short of the row's end. "N selected" and the placeholder
    end in "…" too.
  - **The open list is at least the field's width and grows to fit its longest option, up to 320px**
    (or the window less 16px a side). The multi and searchable lists were held to the field's width,
    so long names wrapped; the single list had no ceiling. A field wider than 320 still gets a list as
    wide as itself.
  - **Every option reads from the left on one line**, ending in "…". Multi options are buttons and
    used to centre their text.
  - **Option text:** the name is 14/500 in the reading ink (`neutral-130`, was the near-black
    foreground at 400); the description is 12 in the new `--mdt-option-subtext` ink with 2px above it
    (was the muted grey, no gap); every option takes 8px above and below, one line or two (was 6).

  **New token:** `--mdt-option-subtext` - `neutral-80` (#5A6D8C, 5.25:1 on white) in light, #7186A8
  (the dark `neutral-60`, 4.9:1 on the dark list) in dark. Read it as
  `mdt-text-[hsl(var(--mdt-option-subtext))]`.

  **Markup a page may have leaned on:** the multi trigger's pick row no longer carries `mdt-flex-wrap`;
  it carries `mdt-select-picks` (a name for the row, no styles), `mdt-flex-nowrap`, `mdt-min-w-0` and
  `mdt-overflow-hidden`. A description line no longer carries `mdt-text-muted-foreground`. Selectors
  written against either - the console's `field-check.cjs` finds multi fields by `mdt-flex-wrap` - need
  updating.

  `SelectOld2` (deprecated) is unchanged.

- 866f405: Every dropdown, list and menu now shows a picked option the same way (Pranjal, 2026-10-21): **the
  picked row sits on the pale `blue-10` ground with its tick on the right** in the row's own ink; the
  row under the pointer or the keyboard takes only the grey `neutral-10` ground and **no tick**; a
  picked row keeps its pale ground under the pointer.

  **This changes defaults.** No prop changes, but these parts look different without any code change:
  - `Select` — the faint grey tick that appeared on an unpicked row under the pointer is gone (the
    16px slot stays, so labels do not move). Multi-select picked rows gain the pale ground. The
    keyboard highlight in the plain single select now takes the grey ground. (A picked row keeps its
    tick under the pointer in every mode — see the entry below.)
  - `SelectOld2` (deprecated) — the same three changes.
  - `Combobox` — the tick moves from the left of the label to the right, and the picked row is pale
    blue instead of the grey it shared with the highlight.
  - `DropdownMenuCheckboxItem` — the tick moves from the left to the right (the 32px reserved on the
    left is now reserved on the right) and a checked row takes the pale ground. The tick stays the
    row's first child, so a consumer hiding it with `[&>span:first-child]:mdt-hidden` (as
    `DataTable`'s quick filters do) still hides it — but **a ticked quick-filter row now also wears
    the pale ground**.
  - `DropdownMenuRadioItem` — the dot on the left becomes a tick on the right, with the pale ground on
    the chosen row.
  - `DataTable` — the Sort menu's active field takes the pale ground; its ↑/↓ stays on the right.
  - `TablePager` / `TablePagerOld2` — the current rows-per-page option takes the pale ground.
  - `TableViewMenuOld` (Group by) and `TableViewSwitcherOld` (saved views) — the picked row takes the
    pale ground; the saved-view tick moves from the left to the right.

  The ground lives in one place, `src/utils/picked-row.ts` (internal, not exported), so the parts
  cannot drift apart again.

- c15bbe2: The side panel (`Sheet` with `layout="drawer"`) and its breadcrumb catch up with the console (Pranjal,
  2026-10-26: "make all breadcrumbs in sidedrawer like this only ... Where first or other options will be
  clickable so no need for back button. Update it in all the sidedrawers", and "actually make the sidedrawer
  heading to be 14px").

  **Three changed defaults, named - no opt-out, every consumer gets them:**
  - **The panel title is 14/600 on a 20 line** (was 16/600 on 24). `SheetTitle` inside `layout="drawer"` only;
    the stack layout's title is unchanged.
  - **The Breadcrumb's `drawer` form is 14 on a 20 line, every visible gap 12** (its boxes 7 apart, the 14
    chevron's own inset making up the rest; was 16/24, 10 apart).
  - **The Breadcrumb's `drawer` form draws no back button and no nick.** It is a real breadcrumb: every step
    before the last that has an `onSelect` (or an `href`) is the way back - the faint ink at rest, the foreground
    and an underline (neutral-60, 3 below the text) under the pointer, a 2 outline in the ring colour on keyboard
    focus - and is named "Back to <step>". Before, only the back button navigated and an item's `onSelect` /
    `href` were ignored in this form. `onBack` keeps working: it is now what the step before the last does when
    that step has nothing of its own, and `backLabel` names that step.

  **A fourth changed default - `SheetSection` takes the console's drawer section** (the fleets' agent and collector
  drawers: `SectionHead` / `Note` / `Rows` / `SectionGap`, Nikhil 2026-10-13, step 309: "remove the dividers"):
  - the heading row is 24 high at least (was 32), 12 to its action (was 10); the heading 14/600 on its 1.5 line in the
    title ink, `neutral-150` (was 20 line, `foreground`);
  - the hint is 12 on a 1.5 line in `neutral-70`, 4 under the heading (was 13/20 in `muted-foreground`, touching it);
  - the content sits 16 under the heading (was 12);
  - **sections stand 32 apart with no line between them** (was a hairline with 20 above and below).

  **Panel pages:** a side panel turns into its next page in place, at the same width, under that breadcrumb.
  - `SheetNavigationTitle` draws the trail with every earlier step a way back to its page (was: a back button,
    one step at a time). After a push the focus lands on the step before the last.
  - `useSheetNavigation()` gains `backTo(depth, { force? })` - back to any earlier page, what a trail step does.
  - `useSheetLeaveGuard` hands its guard a `leave` function (`SheetLeaveGuard`, new type export): call it once the
    person agrees, and the drawer goes where they asked - one step back, or straight to the trail step they
    pressed. A guard that ignores it keeps working; `back({ force: true })` still goes one step.
  - New stories: Drawer "List to page" (the console's Agent Fleet Health "Needs attention": a list whose rows open
    as pages of the same 720 drawer, Close shared in the footer) and Breadcrumb "Drawer · three steps".

- 028ce01: **A picked row keeps its tick while the pointer is on it** (Nirav, 2026-10-21). This completes the
  one selection look: the multi-select used to replace a picked row's tick with a 12px X under the
  pointer, to say that a click there removes the pick.

  **This changes a default.** `Select` and `SelectOld2`, every mode, in any list with picks.

  Taking the tick away under the pointer blanked the "picked" mark on whichever row the mouse was
  on — so running down a list of five picks blanked each one in turn. That is the same fault this
  release removed from unpicked rows, with the roles swapped. The pale `blue-10` ground still says
  "picked" and the row is still a toggle, so **only the cue is gone, not the behaviour**: clicking a
  picked row still removes it, and the pills in the field keep their own ✕, which is where removal is
  genuinely the only job that control has.

  If a flow taught people to look for that X in the list, this is the line to read.

  No public name changes. `deselectable` — the internal flag that existed only to switch the X — is
  removed with it, and it was never exported.

- 19d7cf5: `Popover` is one popover with three variants (Pranjal, 2026-10-29: "create a new popover component with just two
  variant one will be empty card and another will be action menu popover with the rule that there should be divider,
  only one red action, and that red cta should be placed below divider and it should always be at bottom"; "divider can
  be more than one its just divider with red action is mandatory"; "also include quick filter variant as well in
  popover"). Pick it on `<Popover variant>`:
  - **`card`** (the default) - the empty card: `<PopoverContent>`, the overlay surface and nothing else. **Unchanged** -
    every part already on `Popover` (the console's 35, and the library's own Combobox, DateInput, InlineTags, LeftNav,
    DataTable and its panels) keeps working as it was.
  - **`action-menu`** (new) - a ⋯ menu: `<PopoverActionMenu groups danger />`. The rules are the component's: an icon on
    every item (`icon` is required); a divider between groups, as many as the page groups, or none; **at most one red
    action** (`danger`, a single item), **always last, always under a divider**; a label's trailing "…" is dropped; at
    least 224 wide, a floor.
  - **`quick-filter`** (new) - the table toolbar's tick menu: `<PopoverQuickFilter heading options value onValueChange
searchable />` - the heading naming what it filters, an optional search (the cursor starts in it), a checkbox row per
    value, several at once, a tick does not close it; as wide as its longest value up to 380.

  The two menus are menus underneath (the DropdownMenu parts), so they keep arrows, type-to-jump, Escape back to the
  trigger, and `role="menu"` / `menuitem` / `menuitemcheckbox`. Measured against the console: the surface, the Users row
  menu (box, item, red action, divider) and the Users Status quick filter - 46 properties over 7 frames, all equal.

  **`PopoverOld2` (new, Deprecated 2)** - the Popover as it was before today, frozen for side-by-side review under
  "Deprecated 2/Popover Old" (`PopoverOld2`, `PopoverOld2Trigger`, `PopoverOld2Content`, `PopoverOld2Anchor`,
  `PopoverOld2Close`, `popoverOld2Surface`). Nirav sets the removal version.

  New public names: `PopoverActionMenu`, `PopoverQuickFilter`, `PopoverVariant`, `PopoverAction`,
  `PopoverActionMenuProps`, `PopoverQuickFilterOption`, `PopoverQuickFilterProps`, and the `PopoverOld2` family. No
  tokens added. No default changes.

- 20300dd: `DataTable`'s quick-filter menu is now headed, the way the Sort menu is headed.

  **This changes a default.** Every quick-filter menu gains a heading whether or not the page asks for
  one, so a toolbar that has several of them will look different without any code change. The heading
  defaults to the filter's own `label`, which already reads "Filter by status" — so nothing needs
  passing to get the sensible text. **Pass `heading: null` to keep the bare menu.**

  `heading?: ReactNode | null` on `DataTableQuickFilter` overrides it with anything else.

  Asked for by the console (`DESIGN-SYSTEM-GAPS.md`, 2026-10-09): the Sort menu carried a "Sort by"
  label and the quick-filter menu carried nothing, so a page could not say which column a column of
  ticks belonged to. It had reverse-engineered the name off the square's `aria-label` and redrawn it
  with a `::before` in `quickFilterHeading.js`, which that fix can now delete.

  The 11px/600/uppercase heading rules Pranjal set on the Sort menu (2026-09-11: "users … other
  modules sort should look the same") are now one `MENU_HEADING` constant that both menus read, so the
  two cannot drift apart. The Sort menu's own appearance is unchanged — same string, same rules.

  The heading is a `DropdownMenuLabel`, not a tickable row: the menu's checkbox items, its keyboard
  handling and its search box are all untouched.

- 1d34de4: **The console's row family joins the library** (Pranjal, 2026-10-28: "push everything in storybook now. Dont leave
  anything"). Every list that is not a table, on one geometry - ported value for value from the console's
  `src/ui/RowList.jsx` and its CSS layer, which 32 product files use (Users, Teams, Roles, Service accounts, Access
  profiles, Organizations, Agent Fleet's Health, Collector Fleet, Credential profiles).

  New, all in **New Components → RowList**:
  - **`RowList`** - the frame a list of rows sits in: one 1px neutral-20 edge with 8 corners (`bordered={false}` drops
    it), one separator under every row but the last, the table's three row heights (`density` default 54 / two-line /
    compact 36).
  - **`Row`** - one record: `leading`, the text, `actions` at the right end. With `onClick` it is a real button (keyboard,
    focus ring inside the row, the neutral-10 hover); without, a plain block. `selected` (blue-10), `state` dimmed /
    disabled, `disabled`. A press or a key inside `actions` never reaches the row.
  - **`RowTitle`** - a row's name 12/500 over a quiet 11 line, badges beside the name, `mono` for ids; a cut name shows
    in full on hover.
  - **`SelectableRow`** - a pick list's row: the whole row is the label of a library Checkbox or Radio, `control="end"`
    puts the box at the right end (the Add access list), `right` holds a badge or a note.
  - **`LogRow`** - a log line: a glyph, the message with who or why under it, the time at the right.
  - **`KeyValueList` / `KeyValueItem`** - a compact key · value summary on the table's type: one label width per list
    (`labelWidth`, default 150), top-aligned, `separated` lines between rows. The console calls the row `KeyValueRow`; it
    is `KeyValueItem` here so it cannot be mistaken for `KeyValuesRow`, the KeyValuesBuilder's row data type.
  - **`Timeline` / `TimelineItem`** - an audit trail: a 7 dot per event on a 1px rail that ends at the last; the dot's
    `tone` is neutral, success, warning or danger (the console's ok / warn / danger).

  **The fact row is `SheetField`, extended rather than built again.** New, opt-in props: `info` (an InfoTip after the
  label, named "About <label>", or `infoLabel`), `ratio="3:7"` (the agent About's narrow label beside a wide value),
  `align="top"`. New export **`SheetFields`**: the stack the rows sit in, 18 apart (rulebook S-98).

  **Changed defaults, named - `SheetField` now draws as the console's fact row:**
  - **No 32px floor on the row's height.** A text row is as tall as its words (19.5), so a record reads at the console's
    pitch; a row holding a 32 field is still 32.
  - **13 / 1.5 type** for the label and the value (was 13 / 20 - half a pixel).
  - **The value reads in `neutral-150`** (the console's reading ink, `#111C2C` / dark `#CAD3E2`), where it was
    `foreground` (`#070F1D` / dark `#E3E8F2`).
  - **The value is a line of items 6 apart that wraps** (text, a quiet word, badges, pills, a control) instead of a
    block, so "7.4.0 Latest" or two badges sit side by side.

  Nothing in the console uses `SheetField` yet, so no product screen moves.

  **Fact rows follow the Users profile** (Pranjal, 2026-10-28): no gap between the label and the value (`mdt-gap-0`), as `users/ProfileDrawer.jsx` draws them; the fleets' About rows follow the same rule.

- a4ddccc: SelectableCard `layout="tiles"` - the set five to a row at 12 apart (`columns` now takes 4 and 5 too), each card re-flowed around its mark: the mark on top, the name and its one faint word centred under it at the console card's small size (the name 13, corners 10, 12 down and 10 across inside, the parts 8 apart), the dot (15, its chosen ring 4.5) in the top-right corner. A card that is not a tile is untouched. Story: SelectableCard → Logo Tiles - shown with the console's ten providers, the marks each the vendor's own drawing from a CC0 set. Ported from the cloud discovery profile's Provider & connection step (ProviderPicker, Ronak 2026-10-15).

  IconTile `brand` tone - the plate a vendor's mark sits on: white in BOTH themes (the fixed button's fill) under the neutral-20 hairline, a mark given as an `<img alt="">` drawn 32 inside at `size="xl"` (16 / 20 / 24 / 40 at sm / md / lg / 2xl), corners 10 at xl as the console draws them; a vendor with no mark that reads small wears its monogram in black (the ink that stays black in dark, as the plate stays white), 12/600 tracked 0.02em. Existing tones unchanged.

- 113b7c7: Small console rulings move into the library, so the console can delete its stopgaps. All of them are **changed
  defaults** - no opt-out, every consumer gets them.

  **Changed defaults, named:**
  - **`InfoTip`: only the glyph answers the pointer.** On hover, keyboard focus and while its explainer is open, the ⓘ
    no longer draws the sunken step (`--mdt-secondary`) behind its glyph; the glyph alone darkens, neutral-40 to
    neutral-60, as before. The keyboard focus ring is unchanged. Pranjal, 2026-10-27: "i button had a white bg hover?
    thats should not be there. only icon should have hover" - the ground read as a white box, worst on a tinted card.
  - **`InfoTip` shows the help cursor**, the question mark, instead of the pointer (Pranjal, 2026-10-28: every ⓘ
    shows the help cursor; it replaces the pointer ruled at the #162 port).
  - **`IconTile tone="slate"` is a step lighter.** The fill goes from `neutral-30` to `neutral-20` and the glyph from
    `neutral-110` to the secondary ink `neutral-90`, in both themes (light `#ECF1F9` under `#516281`; dark the dark
    values of the same two steps, `#1D2A3E` under `#8E9FBC`). `slate` is the default tone, so **every IconTile that
    names no tone changes too**. The slate `Avatar` is not changed, so a slate tile and a slate avatar side by side no
    longer match. Pranjal, 2026-10-23, on the fleets' Approvals trays: "it is very dark ... use a lighter bg tone for it".
  - **The filled `Tabs` track is 40 tall and its chip 32** (the regular button's height), 4 in at the sides so 4 sit
    above and below each chip. It was a 32 track with a 25 chip at 3.5 in. Corners (8 / 5), the 10 at a chip's sides
    and the 2 between chips are unchanged; every `TabsList type="filled"` grows by 8px. Pranjal, 2026-10-23, option C:
    "in secondary tabs why does most of the paces it looks cramped" (rulebook K-Tabs-09; K-Tabs-10's 26-in-32 is
    superseded). The underline type does not change.
  - **A tab's icon takes the small-icon line.** `TabsTrigger` draws its `icon` at 14, so an `Icon` handed in without a
    size is now told 14 and the stroke ladder gives it 1.75 - before, it drew the 20's 1.5 squeezed to 14, a lighter
    line than every other 14 glyph. The same fix #159 made for `Button` and `ToolbarButton`, through the same shared
    helper; an icon with an explicit size or `strokeWidth` is left as the caller asked. No console tab carries an icon
    today, so no console page changes.
  - The table's own ⋯ menus reach 224 in the table request (pranjal/library-2026-10-28-table), not here.

  No new public names, no new tokens. (The action-menu rules - the one red action last under its divider, an icon on
  every item, the 224 floor - are not written onto `DropdownMenu` here: they are built into the new `Popover`'s
  action-menu variant, pranjal/library-2026-10-29-popover; Pranjal, 2026-10-29.)

  The console bridges these replace, deletable once the console takes this release:
  `THE KIND TILE` bridge in `afm/shell/approvals.css` and `cfm/shell/approvals.css`, the
  `BRIDGE (2026-10-23 ...)` filled-tab rule in `src/styles/global.css`, and, for the table's own two menus, the
  `EVERY ⋯ ACTION MENU IS AT LEAST 224 WIDE` rule in `src/styles/global.css` (it still covers the console's own `mdt-w-48`
  menus until those pass `mdt-min-w-56`).

- e74ac4b: **Every `Stepper` changes how it looks and reacts - in all four layouts, and in `DialogSteps`, which draws it.** These
  are defaults, so nothing opts out. Approved by Pranjal on the Stepper lineup (2026-10-19), built 2026-10-21.

  **Going back keeps your progress.** `reached` - the furthest step got to - now works in `stacked`, `inline` and
  `underline` too (until now only `vertical` read it, and the others ignored it). Go back from step 4 to step 2 and
  nothing is undone: step 3 keeps its tick, the line or bar stays filled up to step 4, step 4 shows as _where you left
  off_ (outlined in primary, its name in full ink), and step 2 keeps its tick inside a "you are here" ring. Leave
  `reached` out and it is `current`, which draws what a strip always drew.

  **Changed defaults, named:**
  - **Hover marks only the disc and the name.** A soft halo round the disc and a dashed underline under the name; the
    grey wash behind the whole step is gone. Keyboard focus now rings the disc, not the whole step.
  - **Nothing moves when steps become clickable.** A clickable step is now exactly the same box as a plain one - the
    button lost its padding. Passing `onStepSelect` used to make the strip taller (underline 34 → 38px, inline
    24 → 32px, stacked 4px more); it no longer does. A page that leaned on that extra height will sit 4-8px tighter.
  - **A finished step reads as finished.** Its name is now in full ink at regular weight (it was in the same quiet ink
    as the steps ahead). The current step stays the heaviest; steps ahead, skipped and disabled stay quiet. A
    description you have been through is in the secondary reading ink (`neutral-90`), one ahead in the quiet ink.
  - **Clickable reaches further.** With `onStepSelect`, every step up to `reached` is clickable except the one you are
    on - not only the finished ones. Without `reached` that is still exactly the finished steps. A step set to
    `skipped` or `disabled` is never clickable; on `vertical` a skipped step used to be.
  - **`vertical`:** the furthest step is now outlined as where you left off (it was a filled tick, and its `data-state`
    was `complete` - it is now `reached`). The rail fills down to that step and no further. Locked steps move from the
    faint ink to the quiet ink, the same as every other layout.
  - **`inline`:** 12px either side of each chevron (it was 4px plus the button's padding before it, 8px after), 8px
    between wrapped rows (was 4px), and every label keeps the room its bold version needs, so the step you are on turning
    bold no longer pushes the steps after it along.
  - **Screen readers** now hear ", done" after a finished step, ", done, you are here" on one you went back to,
    ", where you left off", ", skipped" and ", disabled".

  No new public names, no new tokens. Every existing prop still works.

- 7245f3c: **A `DataTable` can now open already filtered.** `advancedFilter` gains one optional field, `initial`: a filter to
  start with, in the same rows of key · operator · value the More filters panel builds. Asked for by the console
  (2026-10-28): the fleets' Change log has a View button that opens Agents or Collectors narrowed to one tag or one
  network zone, as a real filter the person can edit or clear (Pranjal's pick over filling the search box).

  ```tsx
  advancedFilter={{
    keys,
    initial: { join: 'and', rows: [{ key: 'zone', op: 'is', value: ['Retail core'] }] },
  }}
  ```

  - **It lands exactly as if the person applied it.** The door reads "1 applied", the quick filters are held, and the
    panel opens on that row ready to edit or clear.
  - **Read once, when the table first appears** - the same rule as `initialQuery`. To start over, the page gives the
    table a new `key`.
  - **A pick key's value is a list** (`['Retail core']`); a text key's value is the typed string (`'env:prod'`).

  Nothing changes for a table that does not pass `initial`. No new tokens, no changed defaults.

- 7245f3c: Table: **a cell's second line is the middle grey** (Pranjal, 2026-10-28: he picked "Middle grey" for every table's
  second line, both fleets and IAM / Organizations).

  **This changes a default.** No prop changes, but every `DataTable` cell that stacks a line under its value - a flex
  column (`mdt-flex-col`) whose later child is, or holds, a `mdt-text-neutral-90` line - now draws that line in
  `neutral-60` (`#7186A8`) instead of `neutral-90` (`#516381` light, `#8E9FBC` dark). Light measures 3.7:1 on
  white (dark 5.2:1 on the dark card), under the 4.5 text rule - his pick, measured and shown to him. Only inside a table cell: a drawer row's hint, a menu's or a
  field's second line keep their own ink. The rule lives in `table.css` (`.tbl-cell { --tbl-cell-sub }`); no token or
  public name is added. The console's bridge it replaces, deletable once the console takes this release: `A TABLE'S
SECOND LINE IS THE MIDDLE GREY` (`td { --cell-sub }` and its two selectors) in `src/styles/global.css`.

  Also: `TableAlign` and `TableColumnDef.align` no longer say "numbers sit right". The table never right-aligned on its
  own (`align` defaults to `left`), and the docs now say so: no right-aligned columns, figures included (the console's
  rulebook item 65, 2026-09-12). `align="right"` stays for a caller who names it.

  New stories: Table → "Two-line cells and figures" and "Rows open from a side panel".

- beed766: **Every underline `Tabs` strip changes how it looks - option B.** This is a default, so nothing opts out: every
  `TabsList` of `type="underline"` (the default type), with or without its hairline, draws it. Approved by Pranjal for
  Agent Fleet on 2026-10-14 ("b is the only valid solution ... keep it for agent fleet first I will get it approved than
  we will move it to library"), sent to the library on 2026-10-21.

  **Changed defaults, named:**
  - **Every label sits on the content edge.** The first tab now steps 12px into the margin (an inline-start margin of
    -12px, its own padding), so the first label starts on the same edge as the text under the strip - it used to sit
    12px in. Only the first tab's click area goes into the margin; the strip, its hairline and the tabs after the first
    stay where they were, so the strip is no wider and the hairline does not move. A closable first tab steps out
    together with its close control. A strip whose container has less than 12px of space before it will have the first
    tab's click area clipped or touching that edge - every drawer inset (16, 20, 24) and page band (24) has room.
  - **The active line is the label's width, not the tab's.** The 2px line is now drawn 12px in from each side of the tab,
    under the label (and its icon and count), instead of across the whole tab, with round ends. On a closable tab it ends
    36px in, before the close cross. It still sits on the strip's hairline, in the primary colour, and still fades in
    over 120ms.
  - **How the line is drawn changed.** It is the tab's `::after` now, not its bottom border. The tab keeps a clear 2px
    bottom border so its height is exactly what it was; a page that coloured the active tab's `border-bottom-color` to
    restyle the line will no longer see that colour - restyle the `::after` instead.

  Unchanged: the label sizes and colours, the 24 between labels, the 9 above and 11 below, the bold width each label
  already holds (choosing a tab still moves nothing), the `filled` type, and every prop. No new public names, no new
  tokens.

  The console can now delete its stopgap: `src/features/fleet-new/afm/fleet-tabs.css` and the `afm-tabs-b` /
  `afm-tabs-b-scope` classes in Agent Fleet and Collector Fleet.

- a4ddccc: TreeSelect - a pick from a tree, in a dropdown: groups that fold their items away, the items, and what sits under each item, every level a checkbox. A group's checkbox picks every item under it and its words fold it; an item's words pick it whole and its chevron opens its leaves; a leaf narrows its item to the leaves ticked (the last leaf off drops the item, every leaf on collapses back to the whole). The value is one flat list of ids - an item's id for the whole item, leaf ids for a narrowed one. The search narrows the items by name, line or code and opens every group still holding one; opening the field starts the search afresh and opens the groups that already hold a pick. `nouns` supplies the words it counts with ("2 regions · 6 zones", "6 zones", "No regions selected") and `emptyText` the status line while nothing is picked, so nothing inside knows what it is picking. Built on the library's own parts: the Select trigger (the picks as small square Badges in the code face, "k/N" in blue when narrowed, "+N more" past `maxPills`), a Popover as wide as the field and 320 at least, the Input as the search, the ghost icon Button as the fold, the Checkbox as the pick (the unpicked box on the neutral-40 hairline), Clear all a ghost Button. The rows as the console draws them: 36 tall, 8 in, corners 6, the secondary wash under the pointer; a group's name 11/600 small capitals tracked 0.05em in neutral-90 with a 14 glyph before it and its "picked/all" count in the code face; an item's name 12/500 over its line 11 in the faint ink, its count 11/500 at the right; a leaf's name 12 on a 28 row; the guide lines - the spine 22 in (35 for leaves) on the neutral-20 hairline, a 16 branch into every row, the spine stopping at the last branch. Story: Select → Tree Select - shown with the cloud regions it was ported from. Ported from the cloud discovery profile's Provider & connection step (RegionSelect, Ronak 2026-10-15/16).

### Patch Changes

- 7245f3c: Table: a quick-filter column's heading no longer jumps 1.6 px when the pointer reaches it. The name now gives the
  heading's baseline in both states (it was the glyph at rest and the name under the pointer), so quick-filter headings
  also sit on the same line as every other heading. CSS only (`table.css`, `.tbl-label { align-self: baseline }`); no
  default, token or public name changes.
- 82012e1: **`Select` honours a controlled value cleared back to nothing.** `SelectPrimitive.Root` took its value through a
  `&&` spread, which dropped the prop for `null` and `""` exactly as it did for `undefined`. A field that is being
  controlled and is cleared to `null` therefore left Radix **uncontrolled**, holding its last pick: the trigger read
  the placeholder correctly, but picking that same option again matched Radix's own state and fired nothing. A form
  that clears its picker after each entry could not take the same option twice - `TargetBuilder` met this as "you
  cannot add two targets of the same kind without choosing another kind first".

  The value is now always handed to Radix, with "nothing picked" as the empty string, so this wrapper drives it in
  both modes - which `currentValue` already decided. No API change, no visual change; two regression tests cover the
  re-pick and the placeholder.

- 7245f3c: Table: the action menu rules (Pranjal, 2026-10-27).
  - **Every ⋯ menu is at least 224 wide** - the row ⋯ in `DataTable` and a heading's ⋯ in `TableHead` (were 192,
    `mdt-min-w-48` → `mdt-min-w-56`). Still a floor, not a width: a longer item widens the menu. His words, on the
    collector row menu: "increase the width by a little bit". The quick-filter and Sort menus are not action menus and
    keep their widths.
  - **A row with nothing to do shows no ⋯.** When `rowActions(row)` answers nothing renderable - `null`, `undefined`,
    `false`, `''`, an empty list or an empty fragment - that row draws no ⋯; its Action cell stays, so the columns stay
    aligned. Before, every row drew a ⋯ that opened an empty menu. His words: "do not ever show view in the three dot
    ever. row click already do that. If only view is visible in a table action then remove the full column" (a page whose
    rows never have an action leaves `rowActions` out, as before, and gets no column).

  **Changed defaults, named:** both are visible without any code change. No prop, token or public name changes.

  The console bridges these replace, deletable once the console takes this release: `EVERY ⋯ ACTION MENU IS AT LEAST
224 WIDE` (for the table's menus) and `A ROW WITH NOTHING TO DO SHOWS NO ⋯` (`tr:has([data-row-actions="none"])` and
  the marks it reads) in `src/styles/global.css`.

- 7245f3c: Table: **a row opens on a click inside a side panel or a dialog.** Up to now a row ignored any click whose target sat
  inside `role="dialog"` - the test was meant for a menu or a confirm opened from the row, but it walked past the row and
  also matched the panel the table itself sat in, so every `DataTable` inside a `Sheet` (or any dialog) opened nothing on
  a click while Enter still worked (found by the console 2026-10-26; Agent Fleet and Collector Fleet read the click
  themselves until this ships).

  The row now counts only what is inside it: its own buttons, links, fields, menus, dialogs and `data-no-open` parts are
  left alone as before, and so is anything it opened that is drawn elsewhere in the page (a portaled menu or confirm,
  whose clicks still bubble through the row). No prop, default, token or public name changes.

  The console workarounds this replaces, deletable once the console takes this release: the `rowClick` / `fired` wrappers
  marked "A ROW'S CLICK INSIDE A DRAWER" in `afm/screens/health/AgentListTable.tsx`, `afm/screens/health/ModuleHealth.tsx`,
  `cfm/screens/health/CollectorList.tsx` and `cfm/screens/Unplaced.tsx`.

## 2.3.0

### Minor Changes

- 9d6f8f5: `ActionCard` - the settings row card the console hand-built as `MethodCard` / `.st-method`, now in the library
  (Kevin, 2026-10-13).

  Three faces - `default`, a dashed `add` and an inline `edit` - plus `dim`, a badge and a meta line, and the full title in
  a tooltip when it is cut off. Right-side slots take a switch, a button or a ⋯ menu. The whole card is clickable through
  `onClick` or `href` (`clickable={false}` turns that off) while the controls inside it keep working on their own, so a
  switch in the corner does not also open the card.

- 9d6f8f5: Button gains two looks, taking it from seven to nine (Kevin, 2026-10-13).

  `variant="fixed"` is the outline face that does **not** follow the theme: the same white fill, light border and dark
  label on a light page and a dark one. It runs on seven new `--mdt-fixed-*` tokens - in light they point at the steps
  `outline` already uses, and the dark block repeats those light values rather than inverting them. No new colours.

  `variant="dashed"` is the "+ Add tag" action: a dashed blue edge and label on no fill, going solid over a light blue
  wash under the pointer. It adds no tokens, reusing `--mdt-badge-info-ink` and `-fill`, so dark follows on its own.

  Every existing variant is untouched, including its held-on face.

- 36e1a0e: Twelve parts the console had hand-built, now in the library - ported from their console sources with the same
  look and behaviour, nothing redesigned (Pranjal, 2026-10-13).

  **New:** `OverflowCount` (the quiet "+N" with its hidden values in a tooltip), `AddPill` (the dashed "+ Add" that
  ends a row of tags), `CopyField`, `InfoTip`, `EmptyState`, `BannerStack`, `ConfirmDialog`, `PhoneInput`.

  **Changed, every existing prop still working:** `Badge` (a small badge keeps its 12px icon; icon-only small is a
  20px square), `Avatar` (`status` corner dot, `logo`, `onEdit`), `KpiGauge` (`shape="ring"`, and `bad` turns it
  red), `Sheet` (`size`, `layout="drawer"`, `SheetBand`, `SheetBody`, footer `start`, header `actions`).

  **One "+N" everywhere.** `Table`'s TagList now renders `OverflowCount` instead of its own copy of the same
  markup - the two were drawn identically in one release, which is how a pair starts to drift.

  42 new public names, none dropped.

- 9d6f8f5: **Every dialog in the library changes.** `DialogTitle` drops from 18px to **16/24**, and `DialogHeader` gains a rule
  under it with 14 below the words - except when the header carries tabs, which bring their own underline (Kevin,
  2026-10-13; approved Nirav, 2026-10-14).

  This is a default, not a variant, so nothing opts out. A dialog title and a drawer title are the same thing at the same
  level and now read at the same size, which is how the console draws both.

  `ConfirmDialog` drops its own copy of that styling and inherits it, so the two stop being able to drift apart.

- 9d6f8f5: The drawer grows the parts and the navigation the console's drawers were hand-building (Kevin, 2026-10-13).

  `SheetContent` gains `closeOnOutsideClick`, `closeOnEscape` and `overlay`, and a `width` that takes pixels (`600`) or
  any CSS length (`'40%'`, `'50vw'`); it wins over `size` and never grows past the screen. `modal={false}` on `Sheet`
  keeps the page live beside the panel.

  New parts: `SheetIdentity` (mark, name, status, meta lines, actions), `SheetSection` (heading, hint, action, a hairline
  between sections) and `SheetField` (a 50/50 label - value row that both reads a record and edits it).

  New in-drawer navigation: `SheetNavigation`, `SheetPage`, `SheetNavigationTitle` and `useSheetNavigation()` with
  `push`, `back`, `reset`, `current` and `depth`. Edit swaps the drawer's content in place and the header becomes the
  trail with a back button - "User management › Edit details" - to any depth. `useSheetLeaveGuard` lets a page stop
  back from leaving it, so an unsaved form can ask first.

- 9d6f8f5: `IconTile` gains a `tone="outline"` and a copy behaviour (Kevin, 2026-10-13).

  Give a tile `copyValue` (or an `onClick`) and it becomes a real button: hovering lifts it above the tile it overlaps,
  a bubble shows the value or a `tooltip` with `hint` under it, and a click copies and says `copiedLabel`. Round tiles in
  a row overlap by 6px - only when they are pressable (Nirav, 2026-10-14).

  The table's `ContactChips` is built on this now instead of carrying its own copy of the same chip.

- 9d6f8f5: `SelectableCard` and `SelectableCardGroup` - the console's option card (its `ui/SelectableCard.jsx`), now in the
  library (Kevin, 2026-10-13).

  A radio or a checkbox sits at the top right and the whole card is the control. Arrow keys move through a radio set, and
  a picker inside the body keeps its own presses rather than selecting the card under it. Lays out as a stack, a grid or
  chips.

- 52ab946: InlineTags: the tag picker, and a `popover` variant for table cells.

  **Selected / Suggested, and ticks are a draft.** The picker lists the record's tags under Selected and
  everything else under Suggested - `suggestions` first, then by how many records use each (`counts`).
  Ticking slides a tag between the groups; typing narrows both and offers Create "…" for a word nothing
  matches. The footer counts the draft ("1 to add · 1 to remove") with Cancel and Apply.

  **`onChange` now fires on Apply**, not on every tick - and still at once when a pill's ✕ is pressed with
  the picker closed. Nothing is removed from the API, so a caller that saved on every change still works;
  it is simply called once per Apply instead of once per tag.

  **New props:** `variant` (`inline` | `popover`), `counts`, `trigger`, `emptyLabel`, `label`.
  `suggestions` and `options` keep their names and meanings; suggestions now head the Suggested list
  rather than appearing as dashed chips.

  **The search field is a `combobox`.** It drives a listbox that lives in a popover, so it carries
  `aria-controls` and `aria-activedescendant` - without those the arrow keys move a highlight that only a
  sighted person can follow. A test querying it by the `textbox` role should ask for `combobox` instead;
  it is the same element with the role the pattern requires.

- 9d6f8f5: `useForm` - one form's values, checks and Save rule, for every form in the library (Kevin, 2026-10-13).

  `field(name)` binds an Input or a Select. Save turns on only once something has changed, every required field holds a
  value, and no submit is running; typed back to the start it goes off again. A message waits until the field is left or
  Save is pressed, rather than appearing while someone is still typing, and a submit with a problem puts focus on the
  first field that has one. `required` can be a function of the other values. `reset(values)` makes what was just saved
  the new starting point.

  Five stories, each isolating one of those rules.

### Patch Changes

- b8fd57e: Button and ToolbarButton give an Icon handed in without a size the size they draw it at (16 / 14px), so the stroke
  ladder picks the small-icon line instead of the 20px default the button then squeezed down. DataTable's row actions and
  LeftNav's more button stop pinning a 1.5 line.

  The rule is one shared helper rather than a copy per control, so the next control that squeezes its icon gets it too.
  An icon handed in with an explicit size, or an explicit `strokeWidth`, is left exactly as the caller asked.

## 2.2.0

### Minor Changes

- 544900b: Button destructive: its own fill tokens (`--mdt-destructive-fill`, `-hover`, `-active`, `-foreground`) with a white
  label in both themes - dark keeps the deep reds (#DB132A, white reads 5.1:1) while the red ink for text stays light.
- 544900b: Field labels (Input, Select, DateInput, NumberInput, Textarea) are 13px at weight 500 in the secondary ink - the form
  ladder's label step (Pranjal, 2026-10-11 design picks).
- 544900b: Icon: the stroke ladder - the default line weight follows the size.

  The artwork is a 24-unit viewBox, so the line a person sees is `strokeWidth x size / 24`. One
  number for every size therefore does not give one line: a flat 1.5 draws 2px at `xl` and 0.75px
  at `xs`, and measured at 1x that 0.75px line never exceeds 38% ink - an icon asked for in
  `neutral-110` arrives at about a third of that contrast.

  So the default steps once: **1.75 at 16px and under, 1.5 above.** Written against resolved pixels,
  so a raw `size={14}` follows the same rule as `size="sm"`. Passing `strokeWidth` still overrides it.

  `defaultStrokeFor(size)` is exported, so a surface drawing its own SVG can match the library
  rather than guess.

- 544900b: Icon draws a 1.5 line by default (was 2).

  The console's design review of 2026-10-11 picked the thinner line for every icon. A
  caller that wants the heavier line still passes `strokeWidth={2}`.

- 544900b: Input: Escape empties a field that has a clear action (`onClear`), the same as its ✕; with nothing to clear,
  Escape passes through.

  Select: the search box inside a searchable list is now the library Input, so it gains the same ✕ and Escape
  (with nothing typed, Escape still closes the list).

- 544900b: TagList: the "+N" is quiet muted text (12px) instead of a slate pill - the value wears the badge, the counter does not;
  its bubble still lists the rest on hover and focus.

### Patch Changes

- 544900b: IconTile's blue glyph reads `--mdt-tile-blue-ink`, and a popover opened inside a drawer scrolls.

  The blue tile glyph was blue-60 in both themes; in dark it is now the info badge's ink
  (#7FB2E0), as the 2026-09-28 ruling asked - the bright blue was hard to see on the dark
  tile. A popover portalled out of a drawer or dialog had its wheel and touch scrolling
  swallowed by the dialog's scroll lock (the date picker's time list did not move); the
  popover now stops those events from reaching it.

## 2.1.0

### Minor Changes

- 07b8658: The More filters panel: a close ✕ in its header, a plain "Add filter", and it stays open.

  Values and the operator box wear the reading ink. A press outside no longer closes
  the panel: it glows for one second instead (the new `--mdt-nudge` token - the
  interactive blue in light, the primary in dark); the ways out are the ✕, Apply,
  Clear all, the button that opened it, and Escape. Its height is capped to the room
  below it and the rows scroll inside. The Where and GROUP labels keep 2.0.0's ink.

- 174b7d3: DateInput takes `withTime`; choices are a draft until Apply.

  With `withTime` the value is "YYYY-MM-DDTHH:mm" and the panel adds a time column
  (`timeStep`). Reset clears the draft, Apply saves and closes, Escape or a press
  outside closes without saving. The month title opens a month / year picker.

- 14b6d6a: Fields: a clear ✕, the search placeholder at 13, the picked dropdown row, a searchable single Select.

  Builds on #140 (the typed value in the reading ink at 14/500). Input takes `onClear`
  / `clearLabel`: a ✕ inside the right edge while there is text. A search box (a
  placeholder starting "Search") keeps its placeholder at 13px. Select: in a single
  pick the picked row wears blue-10 and keeps its tick under the pointer, and
  `mode="single" searchable` opens the searchable list. The red required asterisk
  sits 3px after the label, Textarea included. The table pager's page box reads 14
  in the reading ink.

- 39a7902: Input, Select and Textarea: the typed value is reading text again.

  The form ladder (Pranjal, 2026-09-17; the value's ink 2026-09-27): what a person
  typed wears the **reading ink at 14/500** — `neutral-130`, the same as a picked
  Select value — and the placeholder stays **faint at 400**. The small size's text
  goes from 13 to 14; the 32px box is unchanged.

  The console reported this as _"a filled value looks like an empty placeholder"_,
  on every form. It was: value and placeholder sat one weight and one ink apart in
  the same size, so the only thing telling them apart was the words.

  Measured in both themes, in a browser:

  ```
  light   value 14px w500 #1D2B3E    placeholder 14px w400 #8FA0BD
  dark    value 14px w500 #CAD3E2    placeholder 14px w400 #6A7FA0
  ```

  `DateInput` borrows the Input's box, so it moves with it.

  **`size="md"` was never the answer** and is not what changed here: the console's
  fields were always the 32px box, and all three of the differences were in the
  text — size, weight and ink. `md` would have made every field 36px.

- 947bf78: InlineTags: a row of TagPills with a dashed "Add tag" that opens a field in place.

  Suggested tags show under the field while it is open, and earlier tags are listed
  as you type. Each pill keeps its own ✕. The console's Create organization, Edit
  details and organization header already use it; until now it lived only in the
  console as a local copy.

- e9a5515: Stepper takes `layout="vertical"`: the journey set down a rail, as the navigation of a two-column flow.

  A second counter, `reached`, is the furthest step unlocked so far: somebody can go back
  to step 2 and forward again to step 4 without redoing 3. Every unlocked step but the
  current one is clickable; a locked step is faint and says what opens it. `reached` is
  ignored by the horizontal layouts. Nothing changes for `stacked`, `inline` or `underline`.

- 8db4ef1: DataTable: quick filters are disabled, not hidden, while More filters holds a filter.

  The squares stay in the strip with a tooltip, "Set inside More filters while a
  filter is applied". Every search in the table carries a clear ✕. The empty state's
  button reads Clear search, Clear filters or Clear all by what is applied, and the
  blank state sits in the middle of the visible table. Row and heading menus widen
  for a long item. DataTable passes `dockOffset` to the card.

- 77c8864: Tabs: `hairline` on TabsList, the 25px chip, the paper chip, no panel margin.

  `hairline={false}` draws a page band - no line under the tabs, the tabs stretched
  to the band; a drawer band keeps its line, now neutral-30. The filled chip is 25px
  in a track 3.5px in, and the active chip wears the background token so it holds in
  dark. TabsContent has no top margin of its own - the surface decides.

### Patch Changes

- 39a7902: The public API ratchet now covers tokens as well as names.

  `check:api` watched the JavaScript exports and nothing else, which left a token
  free to vanish from `styles.css` with every gate green. A consumer's
  `hsl(var(--mdt-gone))` resolves to nothing and paints no colour rather than
  erroring, so it would have been found by eye, late.

  The console asked whether we had dropped one. Answering took a hand comparison of
  three published tarballs — which is the shape of a question a gate should already
  answer. (We had not: 220 tokens in 0.5.1, 225 in 1.0.0, 278 in 2.0.0, none ever
  removed.)

  952 names and 278 tokens are baselined now. Nothing about the package changes for
  a consumer.

## 2.0.0

### Major Changes

- Dark mode is `[data-theme="dark"]`, and it is the colour map — not a second palette.

  `<html data-theme="dark">` is the switch - the console's since 2026-09-24, so the
  storybook and the console now read one dark theme rather than three. The block is
  generated from the finalised colour map by `scripts/theme-dark.cjs`.

  **`<html class="dark">` keeps working**, and is a migration aid rather than a second
  switch: the generated block carries both selectors and the `dark:` variant matches
  both, so an app on 1.0.0 upgrades without moving its toggle in the same breath as
  everything else here. It goes in 3.0.0. Nothing in this library sets it.

  **Still breaking, for a different reason.** The dark values themselves come from the
  map now, so a theme built against 1.0.0's hand-written dark block will shift - the
  switch survives the upgrade, the exact colours do not.

  Under the map, **every ramp step carries its own dark value** — `blue-10` is `#EBF4FF`
  in light and `#1D3754` in dark, `blue-80` is `#003899` and `#A3CDFF`. A component that
  names a wash and an ink gets a dark wash under a light ink without being told, so the
  `dark:` twins that used to sit beside them are not just redundant, they name the wrong
  end of the ramp. Nineteen were removed across Avatar, Input, Form, Upload, DatePicker,
  AdvancedFilter and Table — each one had begun painting a near-white control on the dark
  page. Nothing changes in light mode.

  `CodeWell surface="dark"` is the one left standing, and it is logged in
  `MISSING-TOKENS.md`: the terminal look needs a ground that deliberately does _not_
  follow the theme, and the palette has no such token yet.

### Minor Changes

- c67fc9f: AdvancedFilter's five helpers are also exported under qualified names.

  `ADVANCED_FILTER_OPERATORS`, `isFilterGroup`, `isFilterComplete`,
  `liveFilterItems` and `matchFilterRow` are aliases of `OPERATORS`, `isGroup`,
  `isComplete`, `liveItems` and `matchRow` - the same functions, not copies.

  The plain names are specific inside `AdvancedFilter.tsx` and vague at the
  package root, where `isComplete` could belong to anything. The qualified forms
  say what they filter. Prefer them in new code; nothing is deprecated, and
  nothing is renamed - renaming a name 1.0.0 published would break every consumer
  of it to tidy a word.

- fcb3ac4: IconTile: a `2xl` size (56, glyph 24, radius 12 when square) - the identity mark at the top of an object drawer, the height of the 56 avatar Users puts there.
- 6cfe5dc: Table: `expand` — the table drives its own morph **by default**, and one row behaves like a thousand

  Until now the Table only _rendered_ a morph value someone else computed. Its own
  documentation said so: "the page decides when, the table only decides how it
  looks. The page also sets the card's height once docked." That left Pranjal's
  rule living in whoever called the table rather than in the table.

  `expand` moves it inside, and it is **on unless you turn it off** — a rule that
  has to be remembered at every call site is a rule that gets forgotten at one of
  them. Every table:
  - takes the full height under the page's dock line **whatever it holds**
  - widens to the page as it reaches that line, and hands the scroll to its rows
  - keeps its pager on screen instead of letting it float up under a short list

  One rule, two consequences, and neither can now be got wrong by a caller: a
  table expands on scroll **even holding a single row**, and a filtered-down list
  does not suddenly behave like a different component.

  The dock line is read from the page rather than typed: the frame's own published
  offset where that is a plain value, otherwise the band heights it is derived
  from — so changing a band height cannot leave the table docking in the wrong
  place. `dockOffset` is there for pages that are not a `PageFrame`.

  ### What the default does not touch

  The default is safe wherever a table lands because it only engages once it has
  actually found a page to fill — a scrolling ancestor, and room under the dock
  line worth taking. A table in a drawer, a modal or a card finds neither, stays
  an ordinary card and keeps its own `maxHeight`, exactly as before.

  A scrolling box that is **taller than the window** does not count as a page
  either. That is a box growing with its content, not a viewport — the gallery's
  own docs page wraps every story in one — and filling it ratchets: the table
  stretches to the box, the box grows to the table, again and again, until every
  table on the page is 8,000px tall. The table skips such a box and keeps looking
  upward, and a page with no real scroller above the table stays an ordinary card.

  `docked` also keeps its exact contract: pass one and the page keeps the job of
  driving the morph, because `expand` stands down unless it is passed explicitly
  alongside. `expand={false}` opts out of everything.

  ### What it does change

  Any table sitting directly in a scrolling page now fills the height under its
  dock line instead of ending where its rows end. That is the point of the change,
  and it is visible on every list at once — including lists nobody had got round
  to switching on.

- a092264: Table: the lead column is one thing with two faces — a checkbox where the table has bulk actions, a row number under a `#` where it does not.
  - `TableLeadHead` / `TableLeadCell` are new. Pass `selectable` and they draw the right face; a page declares whether it acts on many rows and the component does the rest.
  - The heading over the row numbers now shows `#`. It used to be blank by design, which read as a column somebody forgot to label.
  - Story: Table → Pieces → The lead column, both faces side by side.

- 2f7bd74: DataTable: one icon for a quick filter, and pills in its menu.
  - The quick-filter square wears the glyph of the column it filters unless given its own icon, so the strip and the heading always show one mark.
  - `quickFilter.renderOption` draws each value in the menu the way the page asks — Users draws each status as its own Badge, so the menu reads like the column.
  - The Users story's Status mark is the library's own eight-spoke `loader` icon, on the heading and the square alike.

- 2561313: Table: the pager strip only appears when there is something to page.

  `pager="auto"` (the default) draws it once there IS a second page — 25 rows at 25 a page have none, 26 have one — and never while loading or in a blank state, where six disabled controls under an empty table were furniture and the blank state already carries the message. A "Load more" footer likewise goes once everything is loaded. `pager="always"` keeps the strip for a list about to grow; `pager="never"` drops it for a list that shows all it has.

- bb372d7: DataTable: `quickFilter` takes one quick filter or several — each gets its own square and menu in the strip, and a row must satisfy every one that has a tick. A filter's `value` may return several strings; the row passes when any of them is ticked (a service account's home organisation and its reach).
- cd12316: Toolbar and DataTable: three details of the strip, by ruling.
  - **Every quick-filter row carries a checkbox**, on or off, like the Filters panel's rows: a person sees at a glance which values are on and that several can be. The menu's own tick, which only appeared once checked, gives way to the box.
  - **The Filters button wears Tabler's funnel.** A new `funnel` icon joins the set — Tabler's `filter`, inlined — and every Filters button in the library draws it in place of the three lines.
  - **A search box inside a Toolbar wears the strip's border**, the same neutral-30 as a ToolbarButton, so the pair reads as one family of controls.

- 6f3e95b: DataTable: `toolbar` can take the page's own Toolbar element.

  A page with no tab strip keeps the 60px `Toolbar` band as page structure. Hand its element to the table (`toolbar={stripEl}`) and the table draws its own search, Filters, quick filter, Sort and Columns inside it instead of in a strip of its own — every control keeps working, and the page has no copy to keep in step. `true` still draws the table's own strip; `false` still draws none. Use a callback ref or state for the element so the table sees it once it exists.

- 88d5d68: Table: `toolbar={false}` — the table without its own strip above it.

  On a screen with a tab strip the page carries its own toolbar up there, and a second strip on the table would draw search, Filters, Sort and Columns twice. Pass `toolbar={false}` and the page supplies its own `Toolbar` instead; everything inside the card — frozen columns, grips, heading menus, pager — is unchanged. On by default.

- 8a46c01: Table: three rules the card and its columns now keep.
  - **The reshaping runs over the travel the card actually has.** It was measured against a flat 140px, so a card starting 81px above its dock line rested 42% reshaped, corners half flattened before anyone scrolled. Every card now rests at 0 and reaches 1 exactly at the dock line, however far from it it starts.
  - **A declared column width is held to the minimum (120)**, the same floor the resize handle keeps. A page can no longer declare 110 and get it.
  - **Spare width is shared equally among the content columns**, so a wide card shows wider columns rather than a blank run past the last one. The lead, Name and Action columns keep their ruled widths; a card narrower than its columns still scrolls sideways.

### Patch Changes

- 3664287: Banner drops its edge and takes Toast's Tabler glyphs.
  - **No border, in either placement** (Pranjal, 2026-09-28: "in banner we will
    remove the borders"). The tint alone marks the banner out; an outline around
    it was one line too many inside a form card, which is where most banners sit.
    `inline` keeps its rounding, `page` still loses it - there is nothing beside
    an edge-to-edge banner to be rounded against.
  - **The tone glyphs are Tabler's**, the same set Toast moved to on 2026-09-29,
    with the bulb on the blue info banner. Om Vekariya's rule is unchanged: only
    the icon and the tint carry the tone, and the words stay one colour.
  - **The stories moved to New Components/Banner**, with the rest of the parts
    reworked for the console.

  Worth knowing before you place one on a bare page: with the edge gone, the tint
  is all there is, and on white it is faint - 1.03:1 for warning, 1.08:1 at best.
  That is by design on a card, where the card draws the boundary. On a plain page
  the icon and the text are what say a banner is there.

- 856c615: The package can be built on Windows.

  `scripts/build-package.mjs` spawned Tailwind through `npx`. On Windows the
  executable is `npx.cmd`, and since the 2024 argument-injection fix Node refuses
  to spawn a `.cmd` without `shell: true` - so the build stopped before it started,
  and the console had to work around it by hand to package its own copy.

  Tailwind's bin is a plain JavaScript file, so it is now run the way Node runs
  anything: this interpreter, that file. No shell, no `.cmd`, no PATH lookup, and
  the same behaviour on every platform. `shell: true` would also have fixed it, and
  brought the quoting rules of two shells along with it.

- cf12b83: Toast, Tooltip, KpiCard and LeftNav take the console's held-back rulings.
  - **Toast** draws no border (2026-09-29: "we should remove borders from every
    toast") - the tint and the shadow carry the shape. It is as wide as its
    content rather than the full toaster, and a custom icon is fitted to the tone
    glyph's own box, so an oversized one no longer pushes the text off its line.
    The tone glyphs are Tabler's outline set, with the blue info toast on the bulb;
    neutral keeps the information circle.
  - **Tooltip** is 8 at the corners with 12 on every side (2026-10-03).
  - **KpiCard** opens elsewhere, so the gear becomes the external-link glyph at 14.
    The segment no longer shrinks under the pointer - the divider shrank with it -
    and the hover wash moves a step up so it shows on a grey card too.
  - **LeftNav** gives "powered by Motadata" its own grey band at the foot of the
    switcher, with the wordmark in its own colours (2026-10-06).

  Two new semantic tokens, both pointing at ramp steps that already existed:
  `--mdt-overlay-hover` (the hover ground inside a floating panel) and
  `--mdt-tile-blue-ink` (the blue icon tile's glyph, which was unreadable on the
  dark Name tiles).

- ec77b92: IconTile: the tile sizes its own glyph — 14 in the 24px tile, 16 in 32, 20 in 40, 24 in 48. A page no longer has to know the ratio, and an icon that arrives at its default 20px no longer overflows the small tile.
- 95fc40e: Input: the border is neutral-30 (neutral-110 in dark), the same edge as the outline Button and the Toolbar's controls. The Toolbar had been forcing that colour onto any input inside it; an Input anywhere else - a search above a table in a drawer - came out darker (the --mdt-input token, neutral-40).
- bfee256: A published name can no longer leave the package by accident.

  `npm run check:api` compares the built `dist/` against a committed baseline of
  every name the package exports, and fails if one is gone. Added names are free.

  It exists because five of them already did leave. 1.0.0 published `OPERATORS`,
  `isGroup`, `isComplete`, `liveItems` and `matchRow`; the console imported the
  qualified forms, which a pull request had carried and the fold of that pull
  request did not keep. Lint, 3,600 tests and the build were green the whole way,
  and the first anyone knew was every table with More filters failing to load.

  Nothing about the package changes for a consumer - this is a gate, not an API
  change.

- 03c9201: DataTable: the Name column resizes like any content column - drag or arrow keys on its heading, a floor of 160 (nameColumn.minWidth overrides it), the shared 720 ceiling, and the width is remembered under the table's storageKey with the other widths. The lead column (checkbox or row number) and Action stay fixed. useTableColumns gains hasWidth(key).
- 76ca0ab: DataTable: the column resize handle sits fully inside its own heading (12px ending at the boundary line). It used to straddle the boundary, and because every heading is sticky with a z-index the next heading painted over its far half - only about three pixels could be grabbed with the mouse.
- 7e866cc: Table: the table's own toolbar sits flush with the card's edges — the search box starts where the card starts, the last button ends where it ends — is only as tall as its controls, and keeps 16px to the card. A standalone `Toolbar` keeps its 60px band and 24px inset; a table without its own toolbar leaves the spacing to the page's structure.
- d22322a: DataTable: widening one column never narrows another. At rest the content columns share the card's spare width; the first drag freezes every column at its rendered width, after which the elastic tail takes the spare and the table scrolls sideways when the columns outgrow the card. Reset columns brings the sharing back. useTableColumns gains hasAnyWidth and setWidths; TableColGroup takes a tail width.
- c2fcbda: Tabs: the underline row no longer shifts when you change tabs.

  K-Tabs-07 puts the active underline label at 600 while the rest stay at 500, and
  600 is wider - so selecting a tab widened its own label and pushed every tab
  after it sideways. Measured at **1.31px** across the five-tab Underline story,
  and worse than that sounds: the shift is sub-pixel and the browser rounds it
  differently per tab, so the row read as jitter rather than a slide.

  The label now sits in a one-column grid holding the real text and an `::after`
  copy of it fixed at 600 with no height. The column is as wide as the wider of the
  two - always the 600 copy - so the width is identical whether or not the tab is
  active. **1.31px becomes 0.00px**, and the real 500 and 600 weights still render:
  K-Tabs-07 is untouched.
  - **Only `underline`.** The chip holds its label at 500 in every state
    (K-Tabs-11), so reserving a 600 width there would widen every filled tab for a
    weight it never reaches. Filled already measured 0.00px and is unchanged.
  - **Only a string label.** `attr(data-text)` can read nothing else, and
    duplicating an arbitrary node to measure it would run whatever is inside it
    twice. A non-string label passes straight through, exactly as before.
  - **The inactive tabs widen** to their 600 width - +4px across the five in that
    story, absorbed by the row's existing slack. The active tab does not move at
    all, since it was already 600.
  - **Nothing is read twice.** `visibility: hidden` drops the copy from the
    accessibility tree, so the accessible names are unchanged - checked against
    Chrome's own tree, since jsdom renders no pseudo-element and could not tell.

## 1.0.0

### Major Changes

- c74c0ce: **The field, rebuilt against the artifact** (Pranjal, 2026-09-17 and 2026-09-22). `Input`, `Textarea` and `Select` change shape, and two of the changes are breaking.

  **`size` now defaults to `sm` (32px), not `md` (36px).** Every `<Input>`, `<Textarea>` and `<Select>` that does not name a size gets shorter, and its text goes from `text-sm` to 13px. Name `size="md"` to keep the old height.

  Also: corners go `rounded-md` → `rounded-lg`; the border is `neutral-30`; placeholders use the new `faint` ink; a hover border and a focus halo arrive; a disabled field becomes a neutral ground rather than 50% opacity; error messages gain a 12px `alert-circle`; and a required field gets its asterisk.

  **New `locked` prop** on all three — a held field: disabled, with a lock inside where the adornment would sit, and the value truncated rather than wrapped. `Select` also gains `overflowLabel` for folded multi-select pills.

  Two new fields join the family: **`NumberInput`** (its own stepper, the native spinner hidden) and **`DateInput`** (the field's box as a button, opening `DatePicker` below). Both are on the new **Foundation → Field** page alongside the rest.

- c74c0ce: **`Tabs` and `Avatar` on Pranjal's rulings** (2026-09-17). Both are breaking.

  **`Tabs` has two looks, not four.** `TabsVariant = 'default' | 'underline' | 'card' | 'pills'` becomes `TabsType = 'underline' | 'filled'`. **`'default'`, `'card'` and `'pills'` no longer exist** — code passing them stops typechecking. `variant` survives as a deprecated alias of `type`. New: `count` and `countMax` on a trigger, and `ignoreWhenActive`, so clicking the tab you are already on no longer fires `onValueChange`.

  **`Avatar` shows one letter, at every size.** `MAX_INITIALS` goes 2 → 1, so an avatar that read `SJ` now reads `S`. `slate` also leaves the person-tone rotation, which means **every name-derived avatar colour changes**. New `icon` prop for an avatar that carries a glyph rather than a photo or initials.

  Smaller, with them: `Switch` gains a hover on its track; `Radio`'s segmented strip stops clipping and paints the chosen segment's edge; `Dialog` and `Sheet` rebuild their close buttons on a 28px box with a focus-visible halo.

### Minor Changes

- b876fc5: **`AdvancedFilter`** — the "More filters" panel, ported from the console (Pranjal, 2026-09-22).

  A page describes the keys its list can be filtered on; the panel builds rows of **key · operator · value** from them, joined by And or Or, and stacking one level deep into groups with their own join. A key is text, a list of options, or a date, and each offers only the operators it can answer — `contains` for text, `within the last` for a date, neither for a list.

  It comes with the functions that make the value mean something: **`applyAdvanced(rows, value, keys)`** filters a list, **`countConditions(value)`** is the number for the door, and `matchRow`, `liveItems`, `isComplete` and `isGroup` are there for a page that needs to reason about a filter itself. A half-built row is ignored rather than fought, so the list stays usable while someone is still typing.

- c74c0ce: Two new components, ported from the console (Pranjal, 2026-09-22).

  **`Breadcrumb`** — says where you are and offers the way back. Two forms: `page`, a row of chevron-separated crumbs for the header band, and `drawer`, which leads with a back button. Depth, not sequence — a journey with steps still ahead is `Stepper`, and doors you can open in any order are `Tabs`.

  **`DatePicker`** — the calendar on its own: a month grid with `min`/`max` bounds, a today mark, and Clear and Done. Day-only, as `YYYY-MM-DD`; the console's time picker was deliberately left out. `formatDay`, `parseDay`, `toDay` and `MONTHS_SHORT` come with it for callers that need to read or write the day string.

- 1b545cd: Deprecated: `AiMark`, `Callout`, `Item` and `OTPInput`.

  All four still export and behave exactly as before, and are kept until 1.0.0 so callers can move without a breaking release. They move to `Deprecated/` in Storybook and carry an `@deprecated` note saying what to use instead — or saying plainly that nothing replaces them yet, which is the more useful answer when it is the true one.
  - **`Callout` → use `Banner`.** The same tinted message from the same tone table, with six tones against Callout's three and the same `title`, `icon`, `actions` and `onDismiss`. Two components doing one thing is the second way to do it, which this library treats as a defect.
  - **`AiMark` → nothing yet.** `Toast` still draws it for its `ai` tone, so it cannot simply go; that has to move first and nothing has been chosen for it to move to. For the AI treatment in new work the `Button` `ai` variant and the `ai` tone on `Banner` both supply their own mark.
  - **`Item` → nothing; compose the row you need.** Every row that exists here — the dropdown's, the command palette's, the table's — builds its own.
  - **`OTPInput` → nothing.** Length, resend and expiry are rules the sign-in flow owns, not a component library.

- 2256b30: **Deprecated 2** — the seven components this release replaced, kept under their old behaviour so products can move across at their own pace: `InputOld2`, `TextareaOld2`, `SelectOld2`, `AvatarOld2`, `MotadataSwitchOld2`, `TabsOld2` and the `TableOld2` family.

  Each is the component exactly as it was, and each carries an `@deprecated` tag naming its replacement — so an editor strikes the name through and the linter says what to use instead. They appear under **Deprecated 2** in the gallery. The removal version is the design owner's to set.

  **One caveat worth knowing before you rely on them for comparison:** `TableOld2` imports the _current_ `Avatar`, `Input`, `Toolbar` and `Checkbox`, so it renders the old table's structure wearing this release's one-letter avatar and 32px field. It is a snapshot of the table, not of the page around it.

- c74c0ce: The field's tokens, from Pranjal's 2026-09-22 rulings.

  **`--mdt-destructive` now points at red 60 (`#DB132A`) in light mode, so every error border, halo and message changes colour.** This is visible wherever the library shows an error. The light block had pointed at red 65 (`#C72323`) since the first commit while the dark block already used red 60 — so light and dark have disagreed all along, and red 60 is the one in the rulebook (K-Field-10). White text on the fill measures **5.07:1**, down from 5.69:1 but still clear of the 4.5 minimum.

  **`--mdt-faint` is new** — the faint ink for placeholders, resting tab labels, the meta line, and a disabled field's text and lock. It points at `--mdt-neutral-50` in light and `--mdt-neutral-60` in dark, and comes with a `faint` colour in the Tailwind config (`mdt-text-faint`, `mdt-bg-faint`, …). No new colour was added to the palette.

  **Two ramp steps land on their documented hex.** `--mdt-neutral-30` rendered `#E4E9F1` against a documented `#E3E8F2`, and `--mdt-red-60` rendered `#DD132B` against `#DB132A` — one unit off in each case. Both now carry the decimals that make them exact, so the field border matches the ruled value. `--mdt-neutral-50`'s comment also said `#8E9FBC` when the value has always rendered `#8FA0BD`; the comment is corrected.

- 5ee8001: **A quick filter can carry its own search box.** Set `searchable` on a `quickFilter` and its menu gets a named search field at the top, for a list long enough to need finding — the organisation filter, where the options are a tenant's own names rather than a fixed handful (Pranjal, 2026-09-17). Keys stay in the box rather than being swallowed by the menu's type-ahead.

  **The Columns panel reorders by drag.** Pick a row up and it lands in front of whichever row is under the pointer. Dragging is off while the list is filtered — a filtered list is not the order — and a column marked `fixed` neither drags nor takes a drop.

  Menus also size to their longest option now, up to 380px, instead of a fixed width that cut long names off.

## 0.6.0

### Packaging

- The package can be loaded by Node. Both entry points carried `import './x.css'` statements that Rollup preserved from source, so `require('@mtdt/nextgen-design-system')` failed with `SyntaxError: Unexpected token '.'` — CSS being parsed as JavaScript — and anything rendering on the server hit it. 0.5.1 and every release before it shipped that way.

  The seven per-component stylesheets are now folded into `dist/styles.css` instead, appended after the utilities so the cascade is unchanged. **If you import the package but have never imported `@mtdt/nextgen-design-system/styles.css`, do — component rules now arrive only through that file.** It is the import the README, `AGENTS.md` and the migration prompt have always specified.

### Minor Changes

- bb99ce1: IconTile: a `2xl` size (56, glyph 24, radius 12 when square) - the identity mark at the top of an object drawer, the height of the 56 avatar Users puts there.
- 4a13a21: Table: `expand` — the table drives its own morph **by default**, and one row behaves like a thousand

  Until now the Table only _rendered_ a morph value someone else computed. Its own
  documentation said so: "the page decides when, the table only decides how it
  looks. The page also sets the card's height once docked." That left Pranjal's
  rule living in whoever called the table rather than in the table.

  `expand` moves it inside, and it is **on unless you turn it off** — a rule that
  has to be remembered at every call site is a rule that gets forgotten at one of
  them. Every table:
  - takes the full height under the page's dock line **whatever it holds**
  - widens to the page as it reaches that line, and hands the scroll to its rows
  - keeps its pager on screen instead of letting it float up under a short list

  One rule, two consequences, and neither can now be got wrong by a caller: a
  table expands on scroll **even holding a single row**, and a filtered-down list
  does not suddenly behave like a different component.

  The dock line is read from the page rather than typed: the frame's own published
  offset where that is a plain value, otherwise the band heights it is derived
  from — so changing a band height cannot leave the table docking in the wrong
  place. `dockOffset` is there for pages that are not a `PageFrame`.

  ### What the default does not touch

  The default is safe wherever a table lands because it only engages once it has
  actually found a page to fill — a scrolling ancestor, and room under the dock
  line worth taking. A table in a drawer, a modal or a card finds neither, stays
  an ordinary card and keeps its own `maxHeight`, exactly as before.

  A scrolling box that is **taller than the window** does not count as a page
  either. That is a box growing with its content, not a viewport — the gallery's
  own docs page wraps every story in one — and filling it ratchets: the table
  stretches to the box, the box grows to the table, again and again, until every
  table on the page is 8,000px tall. The table skips such a box and keeps looking
  upward, and a page with no real scroller above the table stays an ordinary card.

  `docked` also keeps its exact contract: pass one and the page keeps the job of
  driving the morph, because `expand` stands down unless it is passed explicitly
  alongside. `expand={false}` opts out of everything.

  ### What it does change

  Any table sitting directly in a scrolling page now fills the height under its
  dock line instead of ending where its rows end. That is the point of the change,
  and it is visible on every list at once — including lists nobody had got round
  to switching on.

- bb99ce1: Table: the lead column is one thing with two faces — a checkbox where the table has bulk actions, a row number under a `#` where it does not.
  - `TableLeadHead` / `TableLeadCell` are new. Pass `selectable` and they draw the right face; a page declares whether it acts on many rows and the component does the rest.
  - The heading over the row numbers now shows `#`. It used to be blank by design, which read as a column somebody forgot to label.
  - Story: Table → Pieces → The lead column, both faces side by side.

- bb99ce1: DataTable: one icon for a quick filter, and pills in its menu.
  - The quick-filter square wears the glyph of the column it filters unless given its own icon, so the strip and the heading always show one mark.
  - `quickFilter.renderOption` draws each value in the menu the way the page asks — Users draws each status as its own Badge, so the menu reads like the column.
  - The Users story's Status mark is the library's own eight-spoke `loader` icon, on the heading and the square alike.

- bb99ce1: Table: the pager strip only appears when there is something to page.

  `pager="auto"` (the default) draws it once there IS a second page — 25 rows at 25 a page have none, 26 have one — and never while loading or in a blank state, where six disabled controls under an empty table were furniture and the blank state already carries the message. A "Load more" footer likewise goes once everything is loaded. `pager="always"` keeps the strip for a list about to grow; `pager="never"` drops it for a list that shows all it has.

- bb99ce1: DataTable: `quickFilter` takes one quick filter or several — each gets its own square and menu in the strip, and a row must satisfy every one that has a tick. A filter's `value` may return several strings; the row passes when any of them is ticked (a service account's home organisation and its reach).
- bb99ce1: Toolbar and DataTable: three details of the strip, by ruling.
  - **Every quick-filter row carries a checkbox**, on or off, like the Filters panel's rows: a person sees at a glance which values are on and that several can be. The menu's own tick, which only appeared once checked, gives way to the box.
  - **The Filters button wears Tabler's funnel.** A new `funnel` icon joins the set — Tabler's `filter`, inlined — and every Filters button in the library draws it in place of the three lines.
  - **A search box inside a Toolbar wears the strip's border**, the same neutral-30 as a ToolbarButton, so the pair reads as one family of controls.

- bb99ce1: DataTable: `toolbar` can take the page's own Toolbar element.

  A page with no tab strip keeps the 60px `Toolbar` band as page structure. Hand its element to the table (`toolbar={stripEl}`) and the table draws its own search, Filters, quick filter, Sort and Columns inside it instead of in a strip of its own — every control keeps working, and the page has no copy to keep in step. `true` still draws the table's own strip; `false` still draws none. Use a callback ref or state for the element so the table sees it once it exists.

- bb99ce1: Table: `toolbar={false}` — the table without its own strip above it.

  On a screen with a tab strip the page carries its own toolbar up there, and a second strip on the table would draw search, Filters, Sort and Columns twice. Pass `toolbar={false}` and the page supplies its own `Toolbar` instead; everything inside the card — frozen columns, grips, heading menus, pager — is unchanged. On by default.

- bb99ce1: Table: three rules the card and its columns now keep.
  - **The reshaping runs over the travel the card actually has.** It was measured against a flat 140px, so a card starting 81px above its dock line rested 42% reshaped, corners half flattened before anyone scrolled. Every card now rests at 0 and reaches 1 exactly at the dock line, however far from it it starts.
  - **A declared column width is held to the minimum (120)**, the same floor the resize handle keeps. A page can no longer declare 110 and get it.
  - **Spare width is shared equally among the content columns**, so a wide card shows wider columns rather than a blank run past the last one. The lead, Name and Action columns keep their ruled widths; a card narrower than its columns still scrolls sideways.

### Patch Changes

- bb99ce1: IconTile: the tile sizes its own glyph — 14 in the 24px tile, 16 in 32, 20 in 40, 24 in 48. A page no longer has to know the ratio, and an icon that arrives at its default 20px no longer overflows the small tile.
- bb99ce1: Input: the border is neutral-30 (neutral-110 in dark), the same edge as the outline Button and the Toolbar's controls. The Toolbar had been forcing that colour onto any input inside it; an Input anywhere else - a search above a table in a drawer - came out darker (the --mdt-input token, neutral-40).
- bb99ce1: DataTable: the Name column resizes like any content column - drag or arrow keys on its heading, a floor of 160 (nameColumn.minWidth overrides it), the shared 720 ceiling, and the width is remembered under the table's storageKey with the other widths. The lead column (checkbox or row number) and Action stay fixed. useTableColumns gains hasWidth(key).
- bb99ce1: DataTable: the column resize handle sits fully inside its own heading (12px ending at the boundary line). It used to straddle the boundary, and because every heading is sticky with a z-index the next heading painted over its far half - only about three pixels could be grabbed with the mouse.
- bb99ce1: Table: the table's own toolbar sits flush with the card's edges — the search box starts where the card starts, the last button ends where it ends — is only as tall as its controls, and keeps 16px to the card. A standalone `Toolbar` keeps its 60px band and 24px inset; a table without its own toolbar leaves the spacing to the page's structure.
- bb99ce1: DataTable: widening one column never narrows another. At rest the content columns share the card's spare width; the first drag freezes every column at its rendered width, after which the elastic tail takes the spare and the table scrolls sideways when the columns outgrow the card. Reset columns brings the sharing back. useTableColumns gains hasAnyWidth and setWidths; TableColGroup takes a tail width.

## 0.5.1

### Patch Changes

- f04a714: `PageFrame` is now actually exported.

  It shipped in 0.5.0 and the changelog announced it, but nothing exported it from
  the package root, so `import { PageFrame } from '@mtdt/nextgen-design-system'`
  returned nothing. The bundle entry is `src/index.ts`, and the component was not
  reachable from it, so no part of it reached `dist/` — the release described a
  component nobody could import.

  `PageFrame`, `PageHeader`, `PageHero`, `PageBand` and `PageSurface` are exported
  now, with their prop types and `PageBandVariant`.

  Nothing about the component changed. This is the export line it should have had
  in 0.5.0.

## 0.5.0

### Minor Changes

- 624296d: Button is the merged console's button (10 September 2026). Seven looks — primary, secondary, outline, ghost, destructive, destructiveGhost and link — at three heights of 28, 32 and 36, with 32 the default.

  One text size everywhere, 13/20 at weight 500, and one glyph size everywhere, 16 drawn at a 1.5 stroke. The height is not set directly: it falls out of the 20px line the label sits on, so 6 above and 6 below make 32, 4 and 4 make 28, 8 and 8 make 36. Padding is decided by what meets each edge rather than by the size — 16 against a word, 12 against a glyph — so a button with a leading glyph is 12 on the left and 16 on the right, and the two figures swap when the glyph trails. Icon-only is a square the height of its size. Corner 8 throughout.

  `secondary` is now a quiet fill with no border, which is what separates it from `outline`; together with `primary` that gives three volumes a reader can rank without reading the labels. Hover and press move along the neutral ramp instead of fading the fill, because fading blends a colour toward the page behind it and costs a white label its contrast.

  `loading` wears the disabled face with a spinner on it: in both cases there is nothing for the reader to do, and the turning glyph is what says wait rather than no. It works on an icon-only square too. Keyboard focus lights the button's own edge and lifts its fill, with nothing drawn outside the box, so the mark can never touch a neighbour and the layout never moves. A `link` carries an outbound marker that holds its place at all times and only shows on hover, so a sentence containing one never reflows.

  The previous Button is `ButtonOld`, deprecated, kept until 1.0.0 for everything left out on purpose: the success and AI families, the soft and outlined destructive steps, the extra-small and extra-large heights, the pill, circle and square shapes, elevation, uppercase, ripple, corner badges, shortcut chips and the built-in tooltip. Stories that demonstrate those now import `ButtonOld`.

- 5fce5b1: KpiCard and KpiStrip: the merged console's KPI tile (7 September 2026). One metric on one card (label, rounded number, quiet line, an optional trend chip as a Badge, a chart area pinned right with KpiGauge and KpiBars first), or a group of two to n metrics sharing one card split by inset hairlines. Clickable is a switch per card or segment, off by default, with the console's hover cue. A plain card has a 174px floor and no ceiling; a chart card no floor and 270 natural. KpiStrip is the row: cards grow evenly until the row is full, then it scrolls sideways instead of squeezing, bleeding through the page inset so a cut card is cut at the page edge. Nothing deprecated: the library had no KPI piece; Card and IconTile are untouched.
- 6065087: PageFrame: the default page layout of the merged console

  The layer above the components — where things go, rather than what they look
  like. A navigation rail that never moves sits beside ONE scroll container, and
  that container holds four bands in a fixed order:
  - `PageHeader` (B1) — 60 tall, pinned at 0, always rendered because it is the
    page's fixed anchor. Carries the breadcrumb, never a global control. The one
    band that keeps a hairline.
  - `PageHero` (B2) — the page's single H1 with its badge, supporting line and an
    action cluster of one to three buttons; banners and the KPI strip go in as
    children. Never pinned.
  - `PageBand` (B2t/B3) — 60 tall, pinned at 58. `variant="tabs"` or
    `variant="toolbar"`, and a page renders exactly one of them, never both.
  - `PageSurface` (B4) — a natural-height stack riding the page scroll, never a
    scroller of its own.

  Two things are derived rather than typed, so they cannot drift:
  - `--mdt-thead-top` is calculated from the two band heights, so a table inside
    the frame docks at the right offset without knowing what the bands are.
  - The surface's inset comes from the band actually rendered above it, through a
    CSS sibling rule. Under a toolbar band it is 6 above and 20 below; under a tab
    band it is 16 on both sides, because a tab band ends in the active tab's 2px
    underline and at 6px of air that line and the table's own top edge read as a
    single line.

  The hero hands its action cluster to the header band once it scrolls out of
  view, so the page's main verbs never leave the screen; the hero's own copy stays
  rendered and reachable throughout.

- 8ecb987: Colours: five new families, and a Foundation page that reads itself

  **Five families the palette did not have** — indigo, teal, magenta, cyan and
  lime, 55 shades. Category colours: hues that carry no meaning, so a source chip
  or an avatar never reads as success, warning or danger. Until now they were
  written by hand into chip code because there was nothing here to reach for. The
  anchor shades are exactly the values those chips already painted, so nothing on
  screen moves.

  This is **purely additive**. Not one of the existing 87 shades is touched.

  **Foundation/Colors is rebuilt.** Every swatch is now read live from the running
  stylesheet, so the page cannot drift from the tokens it describes. The page it
  replaces typed out more than a thousand lines of hex by hand and had already
  drifted — several of its values no longer matched what the token resolved to.

  Four short pages instead of one long one:
  - **Palette** — twelve families, 141 shades, click a swatch to copy its token.
  - **What each shade is for** — a stated job per rung, so picking a shade is a
    decision rather than a guess at brightness.
  - **Text on a tint** — each family's published text shade, with its contrast
    measured as the page renders. Red reaches 4.5:1 at -70, most families need
    -80, and yellow and purple have to go to -90.
  - **Where the console and the library disagree** — the 24 token names that paint
    one colour here and another in the console. Still open, and Nirav's call.

  The previous page is kept at **Deprecated/Colors Old** until 1.0.0.

- 23077ed: Tooltip is the merged console's hover bubble on the library's engine (7 September 2026): the console fill and text (neutral-130 with white; neutral-10 with neutral-130 in dark), the library's 6/12 padding, 12/16 type, 10 × 5 arrow, four sides with edge flipping, keyboard focus and screen-reader wiring. A 100ms wait by default, `instant` for chips and counters. Two content pieces from the console: `hint`, a quieter 10px second line, and `items`, a bullet list that scrolls past seven lines. Plain text wraps at `maxWidth` 280 and reads centred. No tones, no sizes. The previous Tooltip is `TooltipOld`, deprecated, kept for side-by-side review until 1.0.0. The Table's ContactChips carry the hint bubble and say "Copied!" after a click; TagList's "+N" lists the rest.

## 0.4.0

### Minor Changes

- fa0191a: **Breaking for anyone using `Badge`.** The name now means the badge ported from the merged console: the same three sizes (20 / 24 / 28px), the console's colours, and no stroke by default. What changed: `emphasis="subtle"` is now `fill` (still the default); `slate` and `inverse` join the tones and `ai` stays; a small badge is text or dot only, so its 12px icon is gone; `palette` takes category colours (LDAP, SCIM…). `max`, `truncate`, the icon-only square and the dot on its own work as before, and `badgeVariants` is still exported. A badge is set by the system and is never removable: a label a person adds and can take away is `TagPill`. Dark mode carries the previous pairings until the console's dark pass. Six console colours have no palette name yet and are flagged in `badge.css`.

  The previous badge is `BadgeOld` (`BadgeOldProps`, `badgeOldVariants`), deprecated and shown under `Deprecated/Badge Old` in Storybook. To keep the old look, rename the import.

  `TagPill` takes the same neutral tint as a neutral `Badge`, so the pair reads as one family, and gains `emphasis="outline"` (a light inset stroke, no fill) on request; fill stays the default and the geometry does not change.

  Inside the library, the sort-order chip in `Table` and `DataTable` steps up from small to medium so the arrow and the rank still travel together in one chip.

- 7f6cc1e: The merged console's foundation colours join the palette as new steps, values untouched (names provisional): `ink-400` #9B9EAA, `ink-500` #727283, `azure-60` #0262DE, `emerald-60` #34A853. In light mode `muted-foreground` now points at `ink-500`, `info` and `ring` at `azure-60`, `success` at `emerald-60`; a new `muted-foreground-subtle` (`ink-400`) covers quiet headings. Dark mode is unchanged. LeftNav New drops its scoped overrides for these and snaps three near-miss values (control border, chip tint, Soon badge fill) to palette steps.

  Flagged for review: `emerald-60` measures 3.06:1 as text on white, under the 4.5 floor, and `success` is used as ink in Badge, Button, Form messages and Icon. `ink-400` is 2.67:1 by design.

- 7f6cc1e: **Breaking for anyone importing `LeftNav`.** The name now means the product navigation ported from the merged console: the workspace rail (account card, search, folder tree, pinned Settings) and beneath it the Settings and Agent Fleet floors reached through the crumb strip. It is exported from the package root as `LeftNav` with `LeftNavTrigger` and its types.

  The previous settings-only navigation is `LeftNavOld` (`LeftNavOldProps`), deprecated and shown under `Deprecated/LeftNav Old` in Storybook; its parts (`LeftNavItem`, `LeftNavGroup`, `DataLeftNav`, `useLeftNavLevels`…) keep their names until the removal pull request. To keep the old look, rename the import; to move, see the LeftNav stories.

- 42c25a0: Table family deprecated: the previous Table, DataTable and their menus, pager, bulk bar and hooks are now TableOld / DataTableOld under Deprecated, kept for side-by-side comparison until the removal pull request. A new Table, the merged console Users table, replaces them.
- 42c25a0: Table is the merged console Users table (7 September 2026): a card with 54px rows under a 40px header; a row-number column that becomes checkboxes on hover, on focus, and everywhere once one row is picked; a select-all scope menu (this page, all matching, a number); headings that sort on click, carry a "⋯" menu, drag to a new place by their grip, insert hidden columns in place, and resize by drag or arrow keys; a bulk bar inside the card; a pager built for hundreds of pages, or a "Load more" footer; loading, nothing-found, no-users-yet and could-not-load states; the console's dark mode through the library tokens. DataTable assembles it with the Toolbar strip: search, Filters with a count and no chips, a quick filter that washes its heading, Sort and Columns. Every pill is Badge; PersonCell, ContactChips and TagList carry the Users cells.
  - `docked` on Table and DataTable: the card becomes the page. Square corners, no side edges, a 24px inset on the end cells, header and pager pinned while the rows scroll inside; a number from 0 to 1 is the in-between while the page scrolls the card to its dock line. The page decides when; the table only decides how it looks.
  - The header checkbox sits on the selection column's axis; the scope chevron hangs off its right edge instead of pushing it left.
  - A picked checkbox is one solid fill: the grey border is drawn only while unchecked.
  - A table without selection keeps its row-number column: the numbers never become checkboxes, and "Row number" is a toggle in the Columns panel (remembered with the layout). In a table with selection the column is locked, since it carries the checkboxes.

- fa0191a: `TagPill` follows the merged console's tag: 28px tall, a 12px left inset, an 8px corner on the square shape (the pill stays round), the same neutral tint as a neutral `Badge`, and an opt-in `emphasis="outline"` (a 1px inset stroke, no fill). The 8px gap before the cross, the hover lift and the plain "Remove" name stay as they were. The cross now draws in a 16px well; an invisible ring keeps its 24 × 24 pointer target.

  The previous tag is `TagPillOld` (`TagPillOldProps`, `tagPillOldVariants`), deprecated and shown under `Deprecated/TagPill Old` in Storybook for side-by-side review.

- 64a8cf0: **Breaking for anyone using `Toolbar`.** The name now means the strip the merged console draws above a list: 60px tall, a 24px inset, 10px between controls, on the page ground, with no sizes. `ToolbarSection` (8px between its controls) and `ToolbarSpacer` stay. The previous general-purpose strip, with its `compact` and `spacious` variants and padding switches, is `ToolbarOld` (`ToolbarOldSection`, `ToolbarOldSpacer`, `toolbarOldVariants`), deprecated and shown under `Deprecated/Toolbar Old`.

  Adds `ToolbarButton`, the 32px control that lives in the strip (Filters, a quick filter, Sort, Columns). One look, four states: rest (white ground, neutral-30 edge, slate glyph and 13px label), hover and keyboard focus (ground lifts to neutral-10, edge turns slate), open (the same as hover; a Radix trigger reports it through `data-state`), and active (white ground, slate edge, plus a `count` Badge 12px after the label capped at 9+, or a `dot` on the top-right corner). Applied filters are never shown as chips.

  `TableToolbar`, `TableToolbarActions` and `TableFilterChips` are deprecated: the strip and `ToolbarButton` replace the first two, and applied filters are never shown as chips. They stay under `Deprecated/Table Toolbar` until the removal pull request. `TableSortMenu` and `TableViewMenu` are unaffected. `DataTable` still renders `TableToolbar` and `TableFilterChips` inside itself; it moves to the new strip with the table port, the next piece of this work.

## 0.3.0

### Minor Changes

- a8dd808: Ship `MIGRATION-PROMPT.md` — a single prompt to paste into a fresh Claude Code session opened in a
  project being migrated onto this design system.

  It assumes the session knows nothing and the person running it has never chosen a component. It
  installs the package, writes the design-system rules into that project's own `CLAUDE.md`, starts a
  `DESIGN-SYSTEM-GAPS.md`, surveys what is already there before touching anything, and then migrates
  one flow at a time with a four-pass verification after each.

  Its firmest rule is the one that keeps a migration reviewable: **behaviour must not change.** No
  route renames, no refactors, no fixing unrelated things on the way past. A migration that also
  refactors cannot be reviewed and cannot be reverted.

## 0.2.0

### Minor Changes

- da42134: Ship `AGENTS.md`, `CAPABILITIES.md` and `capability-catalog.json` in the package.

  `AGENTS.md` is the set of rules an AI coding agent must follow inside a project that consumes this
  system: search the catalogue before building, never invent a colour or a size, import the
  stylesheet, log anything genuinely missing to `DESIGN-SYSTEM-GAPS.md`, and check the work twice
  with grep rather than by eye.

  Point a consuming project's agent at it once and the constraints travel with the version:

  ```
  Follow the rules in node_modules/@mtdt/nextgen-design-system/AGENTS.md
  ```

  The catalogue ships alongside it because a rule to "use the design system's component" is
  unenforceable if there is nothing to check against — an agent with no catalogue guesses from type
  definitions, and guesses that a component is missing.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial project setup with Vite, TypeScript, and Tailwind CSS
- Storybook 8.x configuration with essential addons
- Jest testing setup with React Testing Library
- ESLint and Prettier configuration
- Husky pre-commit hooks with lint-staged
- GitHub Actions CI/CD workflows
- Changesets for version management

### Components

- **Button**: Primary button component with variants (primary, secondary, outline, ghost, destructive, link)
- **Input**: Text input with label, error state, and adornment support
- **Card**: Container component with Header, Title, Description, Content, and Footer
- **Dialog**: Modal dialog built on Radix UI Dialog primitive
- **Dropdown**: Dropdown menu built on Radix UI Dropdown Menu primitive

### Utilities

- `cn()`: Class name utility combining clsx and tailwind-merge

## [0.1.0] - YYYY-MM-DD

### Added

- Initial release
