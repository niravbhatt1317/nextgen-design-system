# Decisions

Rulings made in this repository, newest first, each with who made it and when.

**Why this file exists.** The design rulebook is `Functional/next-gen-ui/DESIGN-LANGUAGE.md`
on Azure DevOps, and it remains the book of record for anything a part's numbers rest on. But no
session working in this repository can reach it, so rulings made here were living only in pull
request comments — findable by whoever remembered the pull request number, and by nobody else. A
decision nobody can find gets made again differently.

**What belongs here:** a ruling that settles a question someone could reasonably ask again. Not a
bug fix, not a refactor. If the answer is "because Nirav decided so on this date", it goes here.

**What does not:** anything the code already says. A token's value lives in `TOKENS.md`, a missing
one in `MISSING-TOKENS.md`, a capability in `CAPABILITIES.md`. This file is for the _why_.

---

## 2026-12-30

### The shape tokens: radius, border width, opacity, the focus ring and elevation

**Nirav.** Five categories, ruled one at a time between 28 and 30 December, each from a before and
after picture of every place it lands in the library and the console. He would not rule from counts:
"But i want all the before after photos of each usage before taking the deciion." The pages are the
record of what was pictured (Radius Tokens, Radius Odd Corners, Radius Fields Panels Cards, Border
Width Tokens, Opacity Tokens, Focus Ring Tokens, Shadow Tokens, and a Before After page for each).
The one list is `src/styles/shape.ts`.

**Radius.** Seven steps: 0, 4, 6, 8, 10, 12 and fully round. "i like the total tokens you have
suggested." The names are numbered, `--mdt-radius-0 / 100 / 150 / 200 / 250 / 300 / full`: "we have
decidede to go with the Numbered naming." That departs from the rule of 15 December that a token is
named for its job and never its value; it is his choice for radius and it is recorded here so that
nobody "fixes" it.

- **An inner corner has no token.** It is the outer radius less the gap between the two boxes, and
  it is written as that sum where it is used.
- **10 is for anything that floats off a control**, and only that: menus, popovers, the Select,
  Combobox and Command lists, the advanced filter panel, the date panel. The Tooltip stays 8.
- **Fields are 8**, so InputGroup, the OTP boxes, Pagination links, the segmented strip and the
  ToggleGroup tray move from 6. The Dialog moves from 8 to 12.
- **Two corners are set by eye, not computed:** a ToggleGroup item is 6 ("for ToggleGroup iw ill
  make teh item 6"), and the console's enroll "how" head is 8.
- `--mdt-radius` stays, as another name for `--mdt-radius-200`.

**Border width.** Four, in pixels: none 0, hairline 1, mark 1.5, strong 2. "yes record it as four."
`mark` is only for the ring of a small round mark (a radio, a step disc, a status dot), which is why
the Radio moves from 1 to 1.5. The chosen radio in SelectableCard is redrawn as a filled mark with a
6 pixel dot, where it had been a border thickened until only the middle showed.

**Opacity.** One token per job: disabled 0.5, dimmed 0.65, dragging 0.4, busy 0.6, glyph 0.5. Every
other value a job was written at folds to its token. Hover gets none, and the 36 values inside
drawings and animations stay literal: "fro the 36 drawings and animations, yes leaving as they are."
A disabled field does not fade; it sits on the grey ground with its full ink, as the Input does.

**The focus ring.** In his words, the set is "ring color to be blue only, focus width to be 2px,
focus gap sgould be 2 px ... and last if focus halo".

- **Tokens:** `--mdt-focus-color`, `--mdt-focus-width` (2px), `--mdt-focus-gap` (2px),
  `--mdt-focus-halo` and `--mdt-focus-halo-danger` ("yes give own token ... i am okay with it").
  `--mdt-ring` stays as another name for the colour.
- **Two classes,** `mdt-focus-ring` and `mdt-focus-ring-inset`: "I like the class names." There is
  no token for the inside ring; it is the same gap, negative.
- **Three recipes.** The ring, for everything pressed. The ring inside the edge, for a row, a
  full-width block, a tab, a small button inside a field, a picker in a breadcrumb or heading row,
  and anything an outer ring would be cut on. The field, which takes the primary border and the
  halo and never the ring.
- **A ring is not square by accident.** A part with no corner of its own takes radius 4 for its
  ring; a round glyph standing alone takes the full round; underline tabs stay square.
- **The colour in dark is #008CFF,** the dark value of the interactive blue the light ring already
  uses: "for the ring color in card i like the B (#008CFF)." It was #7186A8.
- **This replaces three earlier rulings:** the Button's own blue-40 edge (2026-09-10) becomes the
  ring; the close box's 1 pixel ring and halo (2026-09-17) becomes the ring, keyboard only as
  before; the toolbar control keeps its hover look (2026-09-04) and gains the ring on top.

**Elevation.** No new token. The six `--mdt-shadow-*` steps keep their names ("Token names: keep
them") and each one that is used gets a job.

- **Flat, none:** cards, rows, bands, boxes, at rest.
- **Raised control, sm:** a switch thumb, the chosen item in a toggle or filled tab, a knob.
- **Floating panel, lg:** menus, popovers, lists, the date panel, toasts, dialogs, drawers.
- **The bulk bar, xl,** alone.
- **On hover:** md for a content card with at least 12 pixels clear around it; sm for a row or a
  card with little in it, for cards stacked tighter than that, and for small controls; never xs,
  which is too faint to see. He set the second half himself: "those card then dont hvae like that
  much of info or ita not expaning or anyhting."
- **This replaces two earlier rulings:** the filled tab chip's typed-in hairline shadow
  (2026-09-17) becomes sm, and the bulk bar's own shadow (2026-08-27) becomes xl. The bar stays
  dark ink.
- This is shadow only. Layering and surface colour were not part of it.

**Nothing left behind.** "i wnaa fix and tokenise wverythign with this pr." Every raw value still in
the library after the first pass was listed in three piles. The ones that already equalled a token
took the token, with no pixel moved. The ones off the scale were pictured and ruled: the ActionCard
takes the inside ring ("for this one we should pick the inside ring"), and "rest i am okay with what
yu have picked" covers the slider thumb, the TreeView row, the InputAction button, the stacked bars
legend, the org switcher tile and search box (7 to 8), the banner tick, the NumberInput step buttons
(3 to 4), the solid Badge dot, the Tooltip hint and the two faded text lines.

- **What stays a raw value, and why:** rules used only by the deprecated "Old" charts; the Avatar
  status ring, which is the avatar's size over 16; opacity inside drawings; edges drawn with a
  shadow; the LeftNav tree-line curve; and the BannerStack shade, a drawing of depth far deeper than
  any step.
- **The class names `rounded-md`, `rounded-lg`, `shadow-md` and their kin are not renamed.** They
  resolve to tokens already, and `button.mdt-rounded-md` gives a button 8, so renaming that class
  would shrink every button to 6.

**Left for the colour work:** a quieter ink for text on a dark tooltip, and the alert value beside a
pinned priority.

## 2026-12-24

### Ten places draw text below 11, and they are a list, not a step

**Nirav.** The floor stays 11 (T-06). Every place the library draws smaller text was photographed
beside the same spot at 11px — 13 shipped places and 8 in stories, found by measuring all 1,131
stories — and ten were kept as they are: "for the storybook some component we have to make an
exceptions like we dont wana change size of font under it. but we are gona maintain an exception and
its list as like how many other font sizes we are gona use and where and whats the purpose of it."

- **10 stays** on the tooltip hint, the phone field's country tile, the upload mark's word, the half gauge's per-cent sign and caption, and the small bars chart's row labels.
  "Lets have it as a 10 only."
- **8.7, 8.2 and 7.4 stay** on the zones gauge's per-cent sign, status word and threshold labels,
  and 7.4 on the segment gauge's end labels. They are 10, 9.5 and 8.5 in a 120-wide drawing shown at
  104, so they are that drawing's scale and not sizes anyone chooses.
- **No token, no utility.** A name would make them reachable. The register in
  `src/docs/foundation/Type.mdx` ("Below the floor") is the whole list, each line in source carries
  its number, and a new row is a ruling.
- **Everything else moves to 11.** "What I not mentioned you can change it to what you have
  proposed": the tree row's value takes 11 on a 16 line, the upload mark draws every type at 10
  (four letters had been 9) under the same exception, and the story-only places — palette labels,
  icon names, demo badges — take 11. The deprecated Sidebar's shortcut badge is left as it is.

### Four font weights, and bold has one job

**Nirav.** Counted first: the console and this library's shipped code write 500 (1,047 times), 600
(920), 400 (231) and 700 (40), and no other weight. "Yes three tokens plus bold as above."

- **`--mdt-font-weight-regular` 400, `-medium` 500, `-semibold` 600, `-bold` 700.** Named for the
  weight, not a role: 500 is a label, a button and a name at once.
- **The classes keep Tailwind's names** and now point at the tokens, so nothing was renamed and
  nothing moved on screen.
- **Bold is for a word made strong inside a sentence, and nothing else.** The console wrote 700 on
  33 lines. Sixteen were titles, labels and monogram tiles in our own screens and moved to 600:
  "Move all 16 to 600." One stays, the word "delete" in "Type delete to confirm". The other sixteen
  are in the ESM journey pages, which copy other products' screens, and are left alone.
- This lifts the hold of 2026-12-22 ("no weight until we decide everything").

### Letter spacing is two tokens, and masked values are not type

**Nirav.** 146 lines across the console and this library set a letter spacing, in ten values. Each
was photographed before and after folding them into two. "Yes fold look right."

- **`--mdt-tracking-tight`, −0.01em:** large figures and titles. −0.02 and −0.025 moved here,
  including Tailwind's own `tight`, which this replaces.
- **`--mdt-tracking-caps`, 0.04em:** uppercase labels. 0.02, 0.05, 0.06, 0.07, 0.08 and 0.1 on
  uppercase text moved here. `Label` had settled on 0.05em on its own; it moves with the rest.
- **Keyboard shortcut hints take `caps`** — they were 0.1em in Command and DropdownMenu. "Okay."
- **Mixed-case text takes no letter spacing.** The few lines at 0.01 and 0.02 lost it.
- **Masked secrets and one-time-code fields keep their wide spacing**, untokenised. It spreads dots
  and digits so they can be counted; it belongs to those parts, not to type. "Okay."
- Nine console lines that no screen draws were left as they are, for the developers.

### 13 × 1.5 → 20 is provisional

**Nirav.** "Looks okay. But just have a track as if everyone don't like we will revert back to its
original value so also kept ref of the previous value." The pair is the value text in detail bands
and drawers; it was 19.5px and is 20. The 85 converted lines, and every other line of the leading
conversion with the ratio it had before, are in `docs/LEADING-CONVERSION-RECORD.md` and the JSON
beside it.

### Text and Heading are built, shaped by what the product measured

**Nirav.** A first design with fixed defaults was tested before anything was built: every text on
the console's 68 pages and this library's 1,131 stories was measured, and three console screens and
six library files were migrated onto a prototype. It fitted 8% of the console's self-styled text.
Sizes and weights matched; colour and line height did not. "Do build now and then again test and
will make that 6 changes again if needed or if any new comes in."

- **Weight and ink default to `inherit`.** Most text sits inside a part that already chose them.
- **The inks are the rulebook's** (C-45 to C-47): `primary` neutral-150, `secondary` neutral-90,
  `muted`, `faint`, `foreground`. No colour was added.
- **`leading` reaches every ladder step, and `inherit`.** A size still brings its own line height.
- **`Text` reaches 16px; `Heading` separates level from size**, is always semibold, and can draw a
  span or div that keeps the heading role.
- **No margin reset except on a paragraph and a heading; refs are forwarded.**
- **Re-tested the same way:** 75% of the console's self-styled text fits with props alone (94% of
  inline-styled, 42% of CSS-class-styled); the same nine files went from 12 conversions without a
  type override to 38.
- **Not for CSS-class screens yet.** Where another stylesheet restyles a class by its ancestor, a
  converted element breaks that page; that needs a change in the console first.

---

### The shipped components write the type tokens, and inherited line heights land on the ladder

Nirav, 2026-12-24, after seeing eight before-and-after pairs: "yes all 8 pairs loks okay we can go
ahead with them".

The rename of Tailwind size steps and typed-in pixel values to the type tokens is not invisible. An
old size class set only the size, and the line height came from the page at 1.5 times it; a type
token sets both. So text that inherited the ratio moves: 13px from 19.5 to 20, 11px from 16.5 to 16,
the 12px tile description from 17.4 to 18, and an 11px avatar letter inside a table cell from 20 to 16. These are the same moves already ruled for the console. The alternative, keeping today's pixels
by writing `leading inherit` at 42 places, was offered and not taken, because it keeps the
off-ladder line heights.

Measured over all 1,131 stories: 985 identical, 146 with a line-height change only, no size, weight
or letter-spacing change, largest shift 2.5px. Stories, docs and deprecated components are not in
this pass.

### The off-scale leftovers in stories and docs move to the nearest step

Nirav, 2026-12-24, after a page showing each value as drawn and on the steps either side: "i will go
woth wha you recommend fro each and do that, except fro the 15px per-cent sign make it 14px."

The rename left values the scale has no step for. All but one were in stories and docs pages, not in
a shipped component. Ruled:

- **18px demo titles → 16** (`size-heading-small`), 19 uses. They are titles inside a card or panel,
  and the library's own Card and Dialog titles are 16.
- **36px in the Typography doc's code samples → 32** (`size-display-xlarge`), 2 uses.
- **15px section headings in the chart colour docs → 16**, 9 uses.
- **Half-pixel sizes round down**: 14.5 → 14, 13.5 → 13, 12.5 → 12, and the 11.5 table header → 11.
  The four 11.5 uses that are monospace token names and hex codes go to 12, the code step.
- **The ring chart's per-cent sign: 15 → 14.** The one shipped value, and the one place the
  recommendation (16) was not taken.
- **Weight 700 on headings → 600**: the 2 inline uses, and the 33 demo headings and figures that
  wore the bold class. Bold keeps its one job. The "B" on the Button group's bold-format button
  stays bold, because bold is what it depicts.

## 2026-12-22

### Leading is its own ladder, numbered like spacing, and every type step carries a default

**Nirav.** Measured first: 8,873 size-and-leading pairs across the console and this library, and
91% of every pixel leading already sat on 16 · 20 · 24 · 28 · 32 · 36. Atlassian's type tokens use
the same six.

- **Each type step sets its own leading.** 11/16, 12/16, 13/20, 14/20, 16/24, 20/28, 24/32, 30/36,
  32/36. "32 takes 36, I am okay with it." 13 takes 20 because the product writes it 341 times.
- **18 is a step, as the override.** Tabs keeps its ruled 13/18 by writing the 18 step after the
  size. It is also the default under code.
- **Override steps are numbered, not named** — `leading-450`, matching `space-450`. Asked what body
  text on an 18 line would be called under role names, the answer was a leading named after
  caption on body text; numbers never claim a size, and a later exception already has its name.
  "Yes okay."
- **`flat` is the ratio 1**, the only unitless leading, for a glyph in a box.
- **A `code` step**: 12/18, with the mono face. "Yes introduce code tokens as well."
- **Ratios go, in product code.** A unitless leading exists for inheritance, and 97% of ours sit
  beside their own font size. The console's `src` and this library convert to ladder steps;
  `mock-ui`, `discovery-pipeline` and `mocks` are not final designs and are left alone.
- **Ratios convert to the nearest step; an exact tie takes the lower one** (2026-12-23). Every
  size-and-ratio pair was shown with before/after pictures of each line it styles, and approved pair
  by pair in the notes on the Ratio Leading Index.
- **14 is a step, for 11px only** (2026-12-23). An 11px second line at ratio 1.2 rendered 13.2; on
  the 16 line each row grew 2.8px and a thirteen-row region list grew 36.6px. "Yes add the 14 step.
  And it covers all 11 × 1.2 and the 11 × 1.3 of only LeftNav." It is `leading-350`, matching
  `space-350`. 13 was not offered: every step is even.
- **24 × 1.25 takes 28, and there is no 30 step** (2026-12-23). "For 24px only use the 28, no need to
  introduce the 30." The 2px taken off the line goes back into the gap under the title, so the
  screen keeps its height.
- **No weight tokens yet.** "No weight until we decide everything."

### Inter and JetBrains Mono lead the font stacks

**Nirav.** "Inter is default", "yes JetBrains Mono first". Both tokens previously led with the
system face, which no known consumer actually rendered. The library still loads no font.

---

## 2026-12-17

### 1px, 3px and 5px join the scale, and the hairline is quoted in px

**Nirav**, once the base change made them nameable: _"the uses are more so it makes a lot of sense,
and it also goes with the rule we decided."_ Both halves are right, and the second is the one worth
recording.

These three were called **local optical corrections** on 16 December and ruled to stay as commented
escapes. That classification was made from this repository alone, where `ScrollArea`'s 1px is two
uses in one component. Measured across the platform they are the three **most** repeated off-scale
values in the system:

|                   | Platform uses | Library | Console |
| ----------------- | ------------- | ------- | ------- |
| 1px → `space-025` | **44**        | 13      | 31      |
| 5px → `space-125` | **35**        | 3       | 32      |
| 3px → `space-075` | **32**        | 5       | 27      |

The rule's first row — _repeated across components means an unnamed concept, so fix the scale_ —
always covered them. Only the measurement was too narrow, and the 8px base made the right answer
unreachable anyway. Twenty-three steps.

**`--mdt-space-025` is quoted in `1px`, not `0.0625rem`, and it is the only step not in rem.**

Every 1px use in this library aligns to a **border**: `-mdt-mb-px` pulls a tab down so its own
border sits ON the strip's hairline (K-Tabs-06), `py-px` sets a table head, `p-[1px]` insets a
scrollbar thumb inside a 10px track. A border is one device pixel and does not grow with the
reader's font size, so a hairline in rem would drift to 1.25px at a 20px root while the line it
aligns to stayed at 1 — and a sub-pixel gap renders as 1 or 2 unpredictably.

Tailwind makes the same call: `px` is the only one of its spacing steps that is not rem. Matching it
keeps the promise the scale already made, that our values are byte-for-byte Tailwind's own.

Measured in the built `dist/styles.css`, which is the whole argument in one table:

| root | `space-025` (1px) | `space-075` (3px) | `space-100` (4px) |
| ---- | ----------------- | ----------------- | ----------------- |
| 16px | 1px               | 3px               | 4px               |
| 20px | **1px**           | 3.75px            | 5px               |
| 24px | **1px**           | 4.5px             | 6px               |

The hairline holds while every rhythm step grows. **3px and 5px are rem** for exactly that reason:
they space a mark from its label and should grow with the text beside it.

A test asserts that **exactly one** step is quoted in px, so a second one cannot arrive quietly.

**Not added: 7px (18 uses), 9px (13), 11px (9).** Nameable now, but each is thinner than the three
above and none has been looked at. The scale is 23 steps and growing it further wants evidence per
step, not a sweep.

---

### The spacing base moves to 4px, and the first ruling on it was wrong

**Nirav**, after asking what a switch would cost in both codebases. This **reverses the ruling of
16 December**, which set the base at 8px. No value changed: every step kept its pixels and took a
new name.

**The first ruling used the wrong criterion.** It chose 8px because 8px has the most uses — 868 on
padding and gap here, ~1,900 across the platform. That is true, and it is an aesthetic point about
which value gets the round number. The structural point is arithmetic:

> A step can be named only when `px / base * 100` is a whole number.
> An **8px base** gives `12.5 × px` — whole only when the pixel count is **even**.
> A **4px base** gives `25 × px` — **always whole**.

**Nine of the platform's fourteen off-scale values are odd numbers.** That was never a coincidence
about taste; it was the base. On 8px, `1px`, `3px` and `5px` — **111 platform uses** — were not
hard to name, they were impossible, and would have stayed impossible forever.

|                       | 8px base               | 4px base          |
| --------------------- | ---------------------- | ----------------- |
| Nameable pixel values | even only              | **every integer** |
| `space-100` means     | 8px, the busiest value | 4px               |
| Unserved demand       | 111 uses, permanently  | ~0                |

**A property nobody predicted:** because Tailwind also counts in 4px, our number is now exactly a
hundred times its own. `p-3` → `p-space-300`, `p-0.5` → `p-space-050`, `p-16` → `p-space-1600`. The
digit survives, which matters while ~1,300 uses of the old form are still to be migrated one
component at a time — the old and new classes read as synonyms rather than as a lookup table. On an
8px base `p-3` became `space-150` and the relationship was invisible.

**It was free exactly once, and this was the moment.** Measured before committing: the console uses
**zero** `mdt-*-space-*` utilities and **zero** `var(--mdt-space-*)`; the committed
`api-baseline.json` contains **no space token**, so the one-way ratchet had nothing to lose; and
released 2.7.1 ships none. 242 occurrences across 12 files, three of them generated. After this
branch merges the same change is a major with both names carried forever.

**The rename had one trap and it was handled.** Thirteen of the new names are also old names
(`space-100` → `space-200`, while `space-200` → `space-400`), so a sequential replace would have
double-applied and silently halved the scale. One atomic pass with a lookup, then the proof: every
one of the twenty tokens was read out of the built `dist/styles.css` before and after, matched
through the map, and **all twenty values are identical**.

**What this gives up.** `space-100` is no longer the value people reach for most; 8px is, and it is
now `space-200`. Atlassian chose 8px deliberately for that reason and the trade is real. Polaris
chose 4px, Tailwind counts in 4px, and the console's own rulebook says the library "counts in
Tailwind's 4px grid" (**S-01**) and proposes a 4px base (**S-03**, open). This closes S-03 in
agreement rather than contradiction — one of the three rulebook conflicts recorded yesterday is now
resolved, and S-03's _base_ was right all along. Only its ten-value set was wrong: that would have
turned 440 on-scale uses into escapes.

**Still not minted: 1px, 3px, 5px.** The base change makes them _nameable_, not automatically
_wanted_. Whether the scale should be 1px-granular at the small end is a separate decision with no
deadline, now that the base no longer forecloses it.

---

### No token decision is made from this repository alone

**Nirav.** Raised as a challenge to the spacing work: _"compare everything, like Storybook and the
product's code, then you make better decisions about the tokenisation every time. Because in
Storybook you might tokenise on the component and whatever has been added at that level, but in the
product you see actual usage and maybe many missing things."_

That is the correct reading and the spacing scale is the evidence for it. Every decision up to
16 December was measured from `src/components` only, and three of them were wrong:

|          | What this repository showed | What the platform showed |
| -------- | --------------------------- | ------------------------ |
| **28px** | invisible                   | **31 uses**              |
| **18px** | 3 uses — a tail             | **31 uses**              |
| **22px** | 4 uses — a tail             | **31 uses**              |

**28px was invisible twice over.** The library writes it as `mdt-p-7`, a real Tailwind step, so no
escape scan ever flagged it — and the scale jumped 24 → 32 straight past it. A value can be missing
from a scale and still be invisible to every check the scale has.

Two structural reasons the library is the wrong place to look:

- **Storybook shows what a component author reached for.** The product shows what someone building
  a screen actually needed, which is a different and larger set.
- **The console writes about eleven times more spacing in hand-authored CSS than in our
  utilities** — 4,896 raw declarations against 434 classes. A scan that reads only `mdt-` classes
  sees almost none of its real demand.

**The rule: before minting, retiring or renaming a token, measure both.** `npm run census:consumer`
does it for spacing — this library beside `Functional/next-gen-ui` at a git ref, read-only, never
checking out or staging, per the rule about that repository. It is local-only and nothing in CI
depends on it, because CI has no console checkout.

The same run also corrected a claim this repository had been repeating: the console is **not** on a
vendored 2.3.0 fork. `origin/staging` depends on `^2.7.1` from the registry. The vendored tarballs
belong to a different application.

---

### Three steps join the spacing scale, and the filter that let them in

**Nirav**, on the evidence above. `--mdt-space-450` (18px), `--mdt-space-550` (22px) and
`--mdt-space-700` (28px). Nineteen steps.

These are **the first steps that name a value Tailwind does not have**. Every earlier step named a
value Tailwind already had, which is what made the original migration a true no-op; these name
values the _product_ had and neither Tailwind nor this library could express.

**The filter is nameability, and it is not a convenience.** A step may join only if its ratio to the
base is a whole percent:

|      | Platform uses | Ratio |                 |
| ---- | ------------- | ----- | --------------- |
| 18px | 31            | 225%  | **added**       |
| 22px | 31            | 275%  | **added**       |
| 28px | 31            | 350%  | **added**       |
| 1px  | 44            | 12.5% | stays an escape |
| 5px  | 35            | 62.5% | stays an escape |
| 3px  | 32            | 37.5% | stays an escape |

The three values with the **most** platform demand are the three that cannot be named. That is the
base doing its job rather than a result to be worked around: a scale whose names stop meaning
anything is worth less than a scale with gaps, and the gaps already have a mechanism — a comment
that cites the number, enforced by `check:tokens:spacing`.

A side effect worth recording: the scale's increment now widens in regular bands — **2px from 0 to
24, 4px from 24 to 40, 8px to 48, 16px to 80**. Adding 225, 275 and 350 is what made it regular.

**Open: 36px.** Nineteen platform uses, nameable as `space-900`, and the two codebases disagree
about what it means — in the console it is rhythm (`padding-left: 36px`, `padding: 32px 36px 28px`),
in this library it is clearance derived from a control's width (`mdt-pr-9` beside the close button,
the addon, the calendar glyph). Same number, two concepts, which is the test that stopped the 36px
token last time. Not minted; Nirav's call.

---

## 2026-12-16

### An off-scale spacing value is allowed. Saying nothing about it is not

**Nirav.** Raised while deciding what to do with the 31 arbitrary spacing values left in shipped
components after the scale was minted: _"sometimes to make the element visually better or balanced
I have to add some odd spacing, and that's why those 31 are not following the standard one."_

That is the honest description of what a scale is for, and a system that cannot express it is a
system people route around. So the ruling is not "no arbitrary values". It is:

> **An off-scale value is legitimate. Silence about it is not.** Keep the value, and say in one
> line why it is off scale, citing the number.

Two tests decide which kind of off-scale a value is, and only the second is an optical choice:

|                                                    | What it means                             | What it gets                                                      |
| -------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------- |
| **Repeated** — the same odd value in 3+ components | Not one person's eye. An unnamed concept. | Fix the scale, or name the concept as a tier-3 token              |
| **Local** — one or two uses in one component       | An optical correction, which is real work | The value stays. A comment carries the reason. **Never a token.** |

The measurement that made the split obvious: `3px` appears **5 times across 5 components**, four of
them the gap between a small mark and its text. That is not five judgement calls; it is one missing
name. Against that, `ScrollArea`'s `p-[1px]` — 2 uses, one component, inset so the thumb never
touches the track edge — is exactly the case the first row must not swallow.

**Seven of the fourteen distinct off-scale values land on the exact midpoint between two adjacent
steps** (1, 3, 5, 7, 9, 11, 18, 22). That is the same request made repeatedly by different people:
_a step between the two you gave me._ Granting it would double the scale. It is recorded here so the
next person reads it as evidence rather than as drift.

**Why a comment and not a token.** A published token is permanent — `check:api` is a one-way ratchet
and a name never leaves by accident. A 1px optical nudge does not deserve permanence; a comment does
the same job at zero API surface. This also settles a contradiction in the tier-3 stopping rule of
15 December, which said both _"must resolve to a semantic token, never to a raw value"_ and _"or a
value no semantic token can express"_ — a 1px inset was banned by the first half and permitted by the
second. **Optical corrections never become tokens**, so "never a raw value" stays absolutely true,
and therefore stays checkable.

**This is enforced, not hoped for.** `npm run check:tokens:spacing` fails when an off-scale spacing
value has no comment within reach that cites its number, and it runs in CI. It could be switched on
the day it was written because the count it guards was already zero: all 31 carry their reason as of
today. The day a category reaches zero is the only day locking it is free.

The gate grades _attachment_, never prose. Its first draft only asked whether a comment was nearby,
which in a codebase this commented is not a gate but a formality — a planted `mdt-mt-[13px]` passed
it. Requiring the comment to cite the number is satisfiable in one honest sentence and awkward to
satisfy by accident.

---

### Negative space gets no tokens, because Tailwind already generates them

**Nirav**, who asked for negatives to ship _"so the user knows why we have used that, to give better
context."_ The goal is right; a new set of names is not how to reach it.

Extending Tailwind's `spacing` key already produces the negative utilities from the same token:

```css
.-mdt-ml-space-100 {
  margin-left: calc(var(--mdt-space-100) * -1);
}
```

So `-mdt-ml-space-100` reads _"pull back by the 4px step"_ — the step is named and the minus sign is
the intent. Minting `--mdt-space-negative-050` beside it would be a second name for one value, which
is the defect the reuse rule exists to prevent.

The 40 negative-margin uses in shipped components therefore join the ordinary rename backlog rather
than waiting on a decision. **The context Nirav asked for is a documentation job:** `TOKENS.md` does
not mention negatives at all today, and that is the actual gap.

---

### Spacing migration: the 1,318 come before the 31

**Nirav.** Measured while answering "what should we do about the 31": the escapes are the last 2% and
were never the job.

|                                      | Shipped uses |                                        |
| ------------------------------------ | ------------ | -------------------------------------- |
| Mechanical rename, zero pixels moved | **1,318**    | `mdt-p-3` → `mdt-p-space-300`          |
| Off-scale escapes                    | 31           | 16 real spacing, 15 not spacing at all |

Order: the rename first, component by component; then the 16 genuinely off-scale ones in **one**
review sitting, because they are all midpoints and have no mechanical answer; the other 15 never.

A half-migrated library is safe, which is what makes this incremental. Measured, not assumed:
`cn('mdt-p-3', 'mdt-p-space-300')` resolves to the second, and `mdt-w-3` is not confused with
`mdt-p-space-300`. A consumer passing an old class still correctly overrides a migrated base.

**Fifteen of the 31 are not spacing and must not be tokenised as spacing.** `mdt-pr-[34px]` is the
width of the lock icon that replaces the stepper when a field is `held`; name it with a spacing token
and the name becomes a lie the moment the icon resizes. The same holds for `TreeSelect`'s 21/22/29/35
ladder, which places a spine against a chevron.

**And a correction, because reading the comments disproved the first version of this entry.** It
said 36px was "an unnamed constant used six times for exactly one idea" and the first tier-3 token to
mint. The components say otherwise, in their own words:

|                    | Its 36 is                                                                        |
| ------------------ | -------------------------------------------------------------------------------- |
| `Tabs`, `TabsOld2` | `4` from the edge + the `20` cross + `12` to the label                           |
| `DateInput`        | `12` + the `16` calendar glyph + `8` — and held, `12` + the `14` lock + `8` = 34 |

**Two different derivations that happen to land on the same number.** Welding them to one
`--mdt-control-clearance: 36px` would be a bug waiting for the day the tab cross stops being 20.

So the test before minting a token for any repeated odd value is: **do the repeats share a
derivation, or only a number?** Same number is not same concept, and a token asserts that it is.

What `DateInput` writes in prose is also the right shape in CSS — two steps and a glyph:

```css
padding-right: calc(var(--mdt-space-300) + var(--mdt-icon-md) + var(--mdt-space-200));
```

Which is why none of these is minted today: `--mdt-icon-md` does not exist. **A measurement becomes
expressible when the thing measured gets a token**, not when someone names the total. Sizing tokens
unblock 13 of the 31 escapes without adding one spacing name.

---

### Three things in the console's rulebook that our shipped scale contradicts

**Raised by Claude, for Nirav to carry to the developers.** `rulebook/design-language.json` is the
book of record, this repository must never write to it, and these three now disagree with what we
shipped on 16 December:

| Rule              | Says                                                                        | Now                                                   |
| ----------------- | --------------------------------------------------------------------------- | ----------------------------------------------------- |
| **S-01** BUILT    | "it has no spacing tokens and no custom spacing scale"                      | False since 16 Dec — 16 tokens                        |
| **S-03** OPEN     | proposes `--mdt-space-0…9` on a **4px** base                                | Superseded: we shipped an **8px** base, 868 uses deep |
| **S-33** READ OFF | the grants form's "18 between fields" is **superseded by the field ruling** | `SheetFields` still ships `gap-[18px]`                |

The first two need a line in `DESIGN-LANGUAGE.md` recording that the scale shipped and on what base;
the third is a live question about a component we own. The `SheetFields` comment names S-33 so the
question is visible at the value rather than only here.

---

## 2026-12-15

### Tokens: three tiers, uniform format, and primitives stop being public

**Nirav.** Four questions settled at once, after reading Atlassian, IBM Carbon, Uber Base Web
and the W3C DTCG format from their published packages.

**The model is Atlassian's**, adapted. Two things decided it: its tokens are CSS custom
properties, which is structurally what `globals.css` already is; and it keeps 156 palette
primitives in the build that are **never exposed as variables**, so reaching past the semantic
tier is impossible rather than discouraged. Base Web was ruled out as unusable here — it ships
zero CSS custom properties and its theme is a JavaScript object behind Styletron. Carbon was
ruled out on evidence from its own tracker. DTCG and Style Dictionary buy cross-platform export
we have no use for, and the format has been dormant since it went stable in October 2025.

**Primitives become private.** `--mdt-blue-50`, `--mdt-neutral-90` and the rest stay in the
build and leave the published stylesheet. The console uses primitives 780+ times, so this is a
major. It is also the only thing that makes a second brand theme possible, and the reason the
console types `#cad3e2` by hand nine times is that no semantic name exists for what it means.

**Components get their own tokens — tier 3 — under one stopping rule:**

> A component token must resolve to a semantic token, never to a raw value. It exists only to
> name a relationship a checker must verify, or a value no semantic token can express.

The rule is the whole ruling. Base Web allowed this tier without one and reached 349 component
colour tokens, **131 owned by `Tag` alone**, because every variant × state × part got a name.
Resolving to a semantic token means a component can never smuggle in a colour, and a script can
check it. Variants do not earn tokens; a `fill` and its `ink`, which must hold contrast against
each other, do. This also legitimises the eight tokens currently declared in `chart.css`,
`slider.css` and `pageFrame.css` — today an accident, now tier 3.

**We tokenise spacing, type, motion, radius, border width, opacity and elevation.** Roughly 95%
of the 344 published tokens are colour today; the rest of the system runs on Tailwind defaults
with 916 arbitrary-value escapes where they do not reach.

**The format becomes uniform**, with the boundary stated in one sentence: _every colour token
is a bare HSL triplet; every non-colour token is a finished value with its unit._ Colour stays
a triplet because Tailwind's alpha modifier depends on it and we use that 243 times across 18
tokens. The 24 badge tokens convert from finished colours to triplets; their `fill`/`ink`/`dot`
naming does not change. Seven value shapes with two opposite wrapping rules is what shipped
`--mdt-nudge` as a token that silently painted nothing.

**And the rule that governs all of it:** a token is named for the job it does, never for the
value it holds. `--mdt-border-dark` is unusable because in dark mode the strong border is
lighter than its surface; `--mdt-border-strong` is true in both. This is what retires the
numbered names at the tier a consumer can see — Carbon's own design principal wrote that
`text-01` "only uses numbers to distinguish between roles", and three unfixed off-by-one
defects followed. Numbers stay on primitive ramps, which are ordered scales, and on the spacing
scale, where `space-100` is a ratio to the base rather than a position.

The worked specification is in the **NextGen Token Spec** design-system artifact: the grammar,
the three tiers, the value format, the measured scales and the migration order.

---

### The token system must survive a brand-theme axis

**Nirav.** The platform has one theme today — neutral/monochrome — in two modes. Real themes
are coming (a green, a red, a customer's brand), each with its own light and dark. The
tokenisation has to be ready before the tokens are minted, because retrofitting a theme axis
across 200 tokens is far more expensive than deciding it once per token.

Three axes, not two: **theme** selects which ramp values are in force, **mode** selects light or
dark within them, and the semantic names never change. A new theme should be one generated file
of ramp values and **zero component changes** — which holds only if no component ever names a
primitive, so this and the ruling above are the same ruling seen from two sides.

**Status colours are theme-fixed.** Success, warning and danger vary by mode only, never by
theme: if the brand theme is red, `danger` must still read as danger. Every colour token is
marked theme-varying or theme-fixed as it is minted, and that marking is the generator's input
rather than a note.

Proposed, not yet ruled: splitting `data-theme="dark"` into `data-theme` for the brand and
`data-mode` for light/dark, since "dark" is a mode and the single attribute cannot hold both
once a second theme exists. That is a coordinated change with the console, which owns the
switch, and it is cheap now and expensive later.

### In the More filters panel, the operator carries Any / All: there is no separate control

**Nikhil**, brief of 2026-12-15 (design reference: prototype version F with list option 4): "there
is no separate control. The operator dropdown carries the choice. It offers the simple operators
while no value or one value is selected. At the second value it turns into its plural form, and its
menu offers the plural operators. A brief, very light blue highlight on the operator shows that it
changed." And of what 2.6.0 shipped: "This brief replaces all of it. End state: no separate Any /
All control anywhere in the row or the list."

What that settles, in `AdvancedFilter`:

- **The docked switch of 2026-12-11 is gone**, with `AdvancedFilter/switchLook.ts`. The And / Or
  switch keeps its look, as a private constant again.
- **Two operator sets on a key that offers Any / All.** With no value or one, the key's own
  operators, untouched. With two or more: _is any of_, _is all of_, _is none of_, _is not all of_,
  each over a line that says what it means, then a separator and the operators that take no value.
- **The plural operators are words, not operators of the filter.** A row still carries `op` (is /
  is not) and `match` (any / all): is + any = is any of, is + all = is all of, is not + any = is
  none of, is not + all = is not all of. `OPERATORS`, `FilterRow`, `matchRow`, `showsMatch` and
  `defaultMatch` answer what they answered. "No API change."
- **The row keeps its choice while its field stays the same**: "is all of, dropped to one value and
  grown back to two, comes back as is all of." A simple operator picked by the person in between
  puts it back on Any - also when it is the one already shown. A new field, a removed row and Clear
  all start on Any.
- **The highlight**: one second, on the operator alone, each time its words change by themselves
  (the count crossing two, either way, by any path). Not when the person changes the operator, not
  when the field changes, not on the first paint of a saved filter, never on a key without the
  plural set. It is also said, in a polite live region.
- **The operator is one width for both sets**, so the row does not move when its words change.

**Where the build reads the brief one way, or keeps what was there - told to Nikhil, his to
confirm:**

- **Which keys offer it.** A key marked `many`, the rule `showsMatch` reads since 2.6.0. The brief
  asks for "the same rule the current Any / All dropdown uses" and "Do not hard-code field names";
  this is that rule, and it names no field.
- **The kept choice lives in the open panel, not in the filter.** The brief asks for both "Any /
  All is kept for the row" and "send what is sent today when fewer than two values are selected".
  What is sent today with fewer than two values carries no `match`. So the choice waits beside the
  row while the panel is open and is taken off before the page is handed the filter. A filter
  applied with one value and opened again therefore starts on Any: it never carried the choice.
- **A plural operator writes `match` only where it changes.** A row nobody moved off Any is still
  sent without a `match`, as before.
- **An operator that takes no value still takes the values and the match with them**, as before
  ("Keep whatever happens today to the selected values when an operator that takes no value is
  chosen"). The way back is _is_ or _is not_, then the values; it starts on Any.
- **The highlight's colours are ours**: `blue-10`, the selected row's tint (#EBF4FF as drawn; the
  brief's #eef4fe), under the words, and `blue-20` at 20% over the field's own edge (#D6E3F5 as
  drawn; the brief's #dbe7fc). The brief: "If we have tokens for a light blue this close, such as
  the selected-row tint, use them." No new token.
- **A crossing while a highlight is playing starts it again**; the row drawing again for any other
  reason does not (the brief's "it carries on from where it was. It must not restart" is about a
  third value, which is not a crossing).
- **Enter on the closed operator still applies the panel**, as on every dropdown in it. Space and
  the arrow keys open its menu; Enter inside the menu picks.

**Not ruled, built:**

- The operator of such a key is the panel's own part, `OperatorField` (not exported): the Select's
  field, option row, tick and picked ground on the same primitive, with the one thing the Select's
  list does not have, a separator between two sets of options. `Select` is not changed. A key
  without the plural set keeps the library `Select`.
- In a group the operator column is 132, where it was 106 and cut "is not empty" short; the 26 came
  off the value column (248 to 222). Outside a group nothing moved: the operator was already 140.

---

## 2026-12-13

### Every chart on the engine — and the thing that is not a chart stays what it is

**Nirav.** The migration is done: `ColumnChart`, `BarList`, `StatusBlocks`, `Histogram`,
`StackedBars`, `KpiGauge` (three shapes) and `KpiBars` are drawn by ECharts. Two things are
deliberately NOT, and both were ruled rather than overlooked.

**`HeatTable` stays a real `<table>`.** Its job is lookup — read down a row, across a column, take
a number. Table markup gives a screen reader "Retail stores, Silent, 16" from the headers alone,
and gives everyone text selection and find-in-page; an `<svg>` gives one label for the whole
picture. The engine CAN draw it — `New Components/Chart/The move onto ECharts / The heat table` holds the
proof, kept so nobody has to re-derive it — and drawing it would have cost all three. What it did
get is the engine's lesson without the engine: one hover bubble whose anchor moves, in place of a
Radix tooltip per cell, which took a 200-row table from 365ms to 62ms.

**`ProgressBreakdown` stays as it is.** Structurally it is a stacked bar with one row, which is why
it came up at all. It is not a chart by the test that matters here: no axis, no scale, no hover, no
click, and it is read off its legend rather than off its shape. It was never part of the console's
chart set — it lives in `Progress/`, not `Chart/` — and it already wears semantic tokens, so there
is no theme to unify either. Every other migration paid for itself in hover, in a keyboard, or in a
bug it exposed; this one would pay for nothing.

**The test, for the next one that comes up:** a plot you read for its SHAPE goes on the engine. A
thing you read as a value, or look things up in, does not. If you would reach for Cmd-F in it, it
is a table.

### The KPI charts join the migration queue, and the chart count is nine

**Nirav.** `KpiGauge` (three shapes — `half`, `zones`, `ring`) and `KpiBars` are charts, and they
move onto the engine with the other seven. Until now every plan in this work said "the seven
charts"; it is nine, and the two in `KpiCard/` were the ones nobody was counting.

They are the strongest case in the set for the engine, not the weakest: `zones` reimplements by
hand, in SVG path arithmetic, what a gauge series already does — arcs, zones, a mark where the
value sits, labels at the ends. `KpiBars` is the weakest and is small enough to go last.

Both are exported from the package root, so their names are held by `check:api` and the migration
keeps them.

### A KPI chart's hover is opt-in, not automatic

**Nirav** — "sometime KPI charts get the hover treatment". Not always, and the difference matters:
a KpiCard is frequently a button in its own right, so a per-mark tooltip on the chart inside it
competes with the card's own click rather than helping it.

So the hover arrives the way `tip` and `onPick` already do on the charts in `Chart/` — a prop the
caller passes when the chart is the thing being read, absent when the card is. A chart with no
`tip` stays silent and lets the card take the pointer.

This is the first rule in the chart work that is deliberately NOT uniform across the nine. The
seven in `Chart/` hover because they are the content of their surface; the two in `KpiCard/` sit
inside a surface that may already be interactive.

---

## 2026-12-11

### In the More filters panel, Any / All is a switch docked in the value field, and starts on Any

**Nikhil**, in two briefs on the day. The first took the choice out of the row ("Today a second
dropdown ('Any' / 'All') appears at the end of the row once two values are picked. It shifts the
layout, sits after the values it describes, and is easy to miss") and put it in the value list's
header. The second replaced that the same day: "It moves inside the value field, at the front, the
way a phone number field holds its country code, and it becomes a one-click switch in place of a
dropdown." And of the first build: "This brief replaces all of it. End state: exactly one Any / All
control."

What that settles, in `AdvancedFilter`:

- **No field beside the value.** The All / Any field of 2026-12-09 (Pranjal: "when user selects
  more than 1 tag then another operator will be added in a new field beside the selected tags") is
  gone. The choice it carried, `FilterRow.match`, its place in the filter and what it means are kept.
- **Three conditions.** The switch shows when the key offers it, the operator takes values (is /
  is not) and two or more values are picked: "With one value there is nothing to choose between, so
  there is no switch." Otherwise the value field is the plain field.
- **It is the And / Or switch** ("Reuse that component or its styles, so both look and behave the
  same"), without a box of its own. The look the two share is `AdvancedFilter/switchLook.ts`.
- **It starts on Any** ("Default is Any"; "It resets to Any"). On 2026-12-09 it started on All for
  _is_ on a `many` key, and 2.5.0 (2026-12-13) shipped that. So a row saved on 2.5.0 with several
  values on a `many` key and no `match` of its own was read as All and is read as Any from here; a
  row that carries its `match` keeps its meaning. The console was on 2.3.0 when this was built.
- **The value list's header** is a count, Select all and Clear, "both always there"; each rests
  when it has nothing to do. The first brief's single action is withdrawn.
- **No word between the chips**: the first brief's "or" / "and" is withdrawn ("the chips (no
  joining words between them)").

**Where the build follows the earlier behaviour and not the brief's expectation - told to Nikhil,
his to confirm:**

- **Which keys offer it.** A key marked `many`, whose rows hold several values at once (the first
  brief: "For a field with one value per entry, 'All' can never match"). The second brief asks for
  "the same rule the current Any / All dropdown uses"; that rule was every key with options. The
  narrower one is kept, because both briefs speak of fields that offer it and fields that do not.
- **The choice is dropped when fewer than two values are left**, as the All / Any field dropped
  it, so the filter a page is handed has the shape it had. The second brief expected the choice to
  be kept ("including when the selection drops to one value and grows back") and ruled for exactly
  this: "If the current dropdown behaves differently, keep its behaviour and tell me."

**Not ruled, built:** the panel is 748 wide where the Figma frame is 656: the value column is 298,
so the switch, two chips and a "+N" read whole. The value field counts its own room and holds at
206 too, with one chip and a larger "+N". Told to Nikhil with both builds; his to confirm or send
back.

---

## 2026-12-10

### Charts get three themes, and Default ships first

**Nirav**, 2026-12-10: _"i want to introduce 3 themes for the charts specifically. the default will
be default, then calm and then lively."_ Each theme carries eight series colours and its own
magnitude scales, light and dark. Status stays outside all three and is never themed — an alert is
the same colour whichever theme a dashboard wears.

**Default ships first** because it breaks no existing rule. Calm is next. Lively is last and is
blocked on a capability, not a decision: three of its values are legal as large fills and illegal as
thin marks, and the chart layer has to be able to enforce that split before the tokens exist, or the
tokens are a trap for whoever uses them.

### The series palette: eight, five of them new

The question had been open since the charts landed — nothing in the palette answered "colour six
lines that are only different from each other". Four things were settled on the way to the answer,
and each one reversed something I had asserted earlier:

**A series palette may use one family twice, and judging it on all pairs was wrong at first and
right in the end.** Atlassian's eight come from five hue families and are assigned in order, so they
design to _neighbours_. That is correct for a line chart and wrong for a donut and a legend, where
every colour sits beside every other. Nirav caught this by eye —
_"sometime this both colors look similar, categorical.02 and categorical.04"_ — on the pair that
measured ΔE 11.5, the worst in the set. **All pairs is the bar.** The final eight hold ΔE 15.1.

**Teal and cyan separate by lightness, not hue.** They were the two greyest steps in the Category
set, 44° apart, which is why they collided. Rebuilt as a dark pine and a light cyan, the pair goes
from ΔE 11.5 to 21.3 with both still clearing 3:1.

**The primary five are the five that separate, not one per Category family.** Dropping that symmetry
took the first five from ΔE 11.5 / colour-blind 7.3 to 16.8 / 10.2.

**Dark is not the ramps' dark.** The Category dark generation collapses eleven steps onto four
near-white pastels ΔE 2.1 apart. Dark is the light set lifted a constant +0.08 in OKLab lightness,
with slots 6 and 7 hand-picked.

### The quiet tone is two tokens, because it is two jobs

**Nirav**, earlier in the same thread: _"what if i needed for the quiet colors? bcz both serves diff
use cases."_ A de-emphasised column sits on the card and only has to recede from it. A de-emphasised
stacked segment sits against its neighbours, where the lighter grey disappears instead of reading as
a choice. So `--mdt-chart-quiet` (neutral-40) and `--mdt-chart-neutral` (neutral-50). Same two steps
the charts were already painting; the role is what is named now, and nothing moved a pixel.

### Two magnitude scales per theme, not five

Generating a scale for every family was costed and rejected. At the two steps where hue still does
any work, a plum scale is **ΔE 0.1** from a magenta one and a violet scale is 3.2 from indigo — a
sequential scale spends lightness on magnitude, so hue is all that is left to tell two apart, and
most of our families collapse onto each other. Default gets blue (shipped) plus rust, which separate
by 18.3; a third would drop the worst pair to 13.3.

### A chart theme is an attribute, not a prop

`data-chart-theme="calm"` on any ancestor of a chart repoints every `--mdt-chart-categorical-*` and
`--mdt-chart-seq-*` slot inside it at that theme's own values. **No chart component changes to gain
a theme**, and no component gets a `theme` prop — a prop would have to be threaded through every
chart, every wrapper and every consumer's call site, and a chart nested in a themed dashboard would
need it passed again. The Default theme needs no attribute, which is what makes it the default.

The theme's values are their own tokens (`--mdt-chart-calm-*`), and the attribute block only
aliases. That is what keeps dark mode from needing a nested selector: the Calm tokens already carry
their dark values from the generated block, so one rule serves both themes and nothing has to match
"dark AND calm" on the same element. Scoping literal values under the attribute instead would have
forced `[data-theme='dark'][data-chart-theme='calm']` **and** its descendant form, and taught the
dark generator to write nested selectors.

### Calm accepts ΔE 14.1, under the 15 floor

The Calm theme's worst pair of 28 measures ΔE 14.1 in OKLab, against a normal-vision floor of 15.
**Nirav**, 2026-12-10, having been shown that a six-colour Calm set clears the floor: _"now but i
want to add 8 in the calm too. we can't have like 6 in calm right."_

The floor is not reachable with eight. Calm's whole character is a narrow chroma band — 0.095 to
0.118 in OKLch, which is why nothing in it shouts — and with chroma near-constant, separation has to
come from lightness and hue alone. Eight hues on one chroma ring cannot all clear 15. What is bought
for it: colour-blind separation of 9.0, **better** than Default's 7.1. What is owed for it: a legend
and direct labels, which every chart here already owes.

### The dark lift constant belongs to the theme, not to the system

Default derives its dark set by lifting the light set a constant `+0.08` in OKLab lightness. Calm
uses `+0.138`. The constant is a property of where a theme's light band sits: Calm's bottoms at
L 0.419 against Default's 0.449.

**The two dark surfaces disagree, and that is what settled it.** `--mdt-card` is `#07101F`;
`--mdt-surface-raised`, a card on a card, is `#172336`. Charts appear on both. At `+0.08` Calm
clears the 3:1 mark floor on the card by **0.02** at mauve and **fails on a raised surface**, where
fern, steel and mauve measure 2.74, 2.90 and 2.50:1. A palette that is legal on one of two surfaces
a chart actually sits on is not legal.

**Lifting only the three that failed was measured and rejected.** It clears contrast but pulls mauve
into clay and takes the whole set from ΔE 14.2 to 9.9, which is worse than the problem. Lifting all
eight together keeps the light palette's tonal order — the thing that makes the two themes read as
one family — and holds at ΔE 14.0 and CVD 9.2, measuring 3.85:1 on the card and 3.19:1 on a raised
surface, more headroom than the Default theme's own 3.74 and 3.10.

### Lively is parked, not cancelled — and its blocker is bigger than first written

**Nirav**, 2026-12-10, asked whether to add the third theme now, and on the measurement ruled to
park it where it can be picked up cheaply. The values are final; the spec lives at
[`docs/parked/chart-theme-lively.md`](docs/parked/chart-theme-lively.md).

Two corrections to the entry above, both from re-measuring rather than re-reading:

**It is five values, not three, and the split is per theme.** The original ruling said "three of
its values are legal as large fills and illegal as thin marks". Measured against white in light and
`--mdt-surface-raised` in dark, it is five of sixteen — chartreuse fails in both themes, coral and
ice only in light, violet only in dark. That makes fill-only a property of **a token in a theme**,
not of a token, which is a harder capability than the one scoped. Only four of the eight hues clear
3:1 in both themes, so shipping the passing subset is not a fallback.

**Lively does not need a third magnitude scale.** `MISSING-TOKENS.md` had called the missing
`seq-c` the second half of the blocker, contradicting its own next item — two scales is the
measured cap for every theme. Half the recorded blocker was never real. Lively is 18 token names
carrying 36 values, the same shape as Calm.

**What is not wrong with it: the colours.** Lively separates better than either theme that shipped
— worst normal-vision pair 22.3 in light and 17.3 in dark, against Calm's 14.1, which we knowingly
accepted below the 15 floor. The failure is entirely in how the values meet the surface, and it is
not nudgeable: chartreuse measures 1.48:1 on white and ice 1.50:1, and that near-fluorescent
quality is the theme. Darken the five until they pass and you have re-derived Default.

**Nothing is asking for it.** At the time of parking the console's rulebook had zero open chart
items, and Default and Calm were both still unmerged — so no consumer had used the
`data-chart-theme` mechanism even once.

---

## 2026-11-05

### The card footer's note stays neutral-60, below AA

**Nirav**, on #201: "i am okay with the footer contrast thing bcz what pranjal has made is
perfect." `CardFooter`'s `meta` line draws neutral-60, `#7186A8`, which measures **3.70:1** on a
white card at `text-xs` (12px) — under the 4.5 that WCAG AA needs for text that size. It was
4.72:1 under `muted-foreground`. Dark passes at 5.15, so this is a light-theme-only miss.

Ruled deliberately, not overlooked. Nothing renders it today: `CardFooter meta` appears in Card's
own stories and tests and nowhere else, and the console imports `Card`, `CardBody` and
`CardHeader` but never `CardFooter`. **Do not "fix" this by measuring it again** — a contrast
sweep will find it and read it as a bug. A named screen where the note reads too faint is the
argument for revisiting it.

The header sentence moved the other way in the same change and is a straight improvement:
`muted-foreground` to neutral-90, 4.72 to 6.08.

### Two edge colours, and we live with it for now

**Nirav**, on #201: "we will make it better later." The library draws card and table edges from
neutral-20 and everything else from the semantic `border`. After #201 that is **14 components
against 21**. Card moved camps in that change, and the comment that named the problem — "A
dedicated divider token would say this better" — was deleted with it.

Deferred, with the direction known: the answer is a semantic name for the hairline, not a
primitive repeated in fourteen files. The question is logged in `MISSING-TOKENS.md` under
"Colour — the hairline has no semantic name".

**Made, Nirav, 2026-12-10**, reviewing #206: "use the border token if we have border token as
neutral-20, or introduce one if border token value is diff". It is different (`--mdt-border` is
neutral-40), so the hairline is **`--mdt-divider`** (`mdt-border-divider`), pointing at neutral-20
in both themes - no new colour. The fourteen components and the drawer's hairlines moved onto it in
the same change. A line that separates reads `divider`; an edge that outlines a control reads
`border`.

---

## 2026-10-28

### The ⓘ answers the pointer with its glyph only

**Pranjal**, 2026-10-27: "i button had a white bg hover? thats should not be there. only icon should have hover.
Update this even in the storybook." `InfoTip` draws nothing behind its glyph on hover, focus or while its explainer is
open; neutral-40 darkens to neutral-60 and the keyboard keeps its focus ring. A ground read as a pale box, worst on a
tinted card. Any new ⓘ copies this and never adds a hover background.

### The slate `IconTile` is a step lighter than the slate `Avatar`

**Pranjal**, 2026-10-23, on the fleets' Approvals trays: "it is very dark ... use a lighter bg tone for it". The tile's
slate is `neutral-20` under `neutral-90` (it was `neutral-30` under `neutral-110`), in both themes. The slate avatar is
not part of the ruling and keeps its colours, so "tones match Avatar" now holds for every tone but slate.

### Filled tabs are a 40 track with a 32 chip (option C)

**Pranjal**, 2026-10-23: "in secondary tabs why does most of the paces it looks cramped", then "Option c". The chip is
the regular button's height, 4 in from the track on every side; corners, side padding and the gap between chips are
unchanged. It supersedes the 2026-09-17 32 / 25 at 3.5 in (rulebook K-Tabs-09; K-Tabs-10 superseded).

### Every ⋯ action menu is at least 224 wide

**Pranjal**, 2026-10-27, on a fleet row menu: "increase the width by a little bit" - 192 left the longest item touching
the edge. A floor (`mdt-min-w-56`), not a width, so a longer item still widens the menu (his 2026-10-09 ruling). With
it, from 2026-10-14: an icon on every item, never a "…" on a label, the destructive item last and red after a divider.
A menu of ticks or choices (a quick filter, Sort) is not an action menu and keeps its own width.

All four are **defaults with no opt-out**, named in their changeset (`small-parts-1028`).

### Drawer headings are 14/20, and the drawer crumb has no back button

**Pranjal**, ruled in the console on 2026-10-26 and moved into `SheetTitle` (drawer layout) and the
`Breadcrumb`'s drawer form on 2026-10-28: "make all breadcrumbs in sidedrawer like this only ... Where
first or other options will be clickable so no need for back button. Update it in all the
sidedrawers", then "actually make the sidedrawer heading to be 14px" (it was 16, and 18 before
that). Every drawer heading, its breadcrumb and a heading that opens a menu read 14 on a 20 line.
The crumb is a real breadcrumb: every step before the last is a way back to that page, underlined
under the pointer; the visible gaps are an even 12. A side panel's next page opens in place, at the
same width, under that crumb - never a second drawer over the first.

**This reopens one line of the 2026-10-14 dialog ruling below** ("a dialog title and a drawer title
are the same thing at the same level and should read at the same size"): dialog titles stay 16/24,
in the library and in the console alike, so the two no longer match. Whether dialog titles follow
to 14 is the design owner's call, not settled here.

**The back button comes back - Nikhil, 2026-12-09** ("keep the ‹ back arrow", choosing between his Side
Drawer spec and this ruling when the spec merged onto 2.4.0): the drawer trail reads «‹ | Needs attention ›
Crashing modules». The ‹ goes one page up; every earlier step is still a way back, as ruled above; the
headings and the 14 stay. Pull request `nikhil/side-drawer-spec`, for the design owner's review.
**Accepted by Nirav, 2026-12-10:** "yes we need back button i accept Nikhil's 1st drawer rulings".

### A profile drawer splits its sections by a hairline; an object drawer does not

**Nikhil**, in the console's fleet drawers on 2026-10-13 (step 309: "remove the dividers, and follow the
text herirchy following the design system / storybook"), moved into `SheetSection` on 2026-10-28: a
heading row 24 high, the hint 4 under it, the content 16 under them, sections 32 apart and nothing drawn
between. **Open** until 2026-12-09: the console's IAM Users drawer still split its sections with a hairline
22 above and below, and the two modules disagreed.

**Settled by Nikhil, 2026-12-09** ("keep my hairline", when his Side Drawer spec merged onto 2.4.0): sections
are split by a neutral-20 hairline with 22 above and 22 below it - the Users drawer's divider, which most of
the console's drawers draw. The heading row, the hint and the 16 to the content stay as above. Pull request
`nikhil/side-drawer-spec`, for the design owner's review.

**Nirav, 2026-12-10**, reviewing it: "the hairline between drawer sections, its is exception in some cases.
so we have to go with that flow as well. I think we dont add taht hairline in the Object Drawer, bcz the
conetn is presented in that way. but we need that hairline in the Profile Drawer bcz the content is in that
way." Both stand: **the hairline is the default** (the profile drawer), in `--mdt-divider`, 22 above and
below; **an object drawer turns it off** with `SheetBody dividers={false}`, and its sections stand 32 apart
with nothing drawn - the fleets' 2026-10-13 measure. The body says it once; every `SheetSection` in it
follows.

---

## 2026-10-21

### Every field is one line

**Pranjal**, ruled in the console on 2026-10-16/17 and moved into `Select` on 2026-10-21: "we
really need to set some standard which you cannot break". A closed field shows the chosen label
only - never its description - on one line from the left, ending in "…". A multi-pick never grows
past its height: one pick, then "+N"; the pill shrinks, the "+N" never does. An open list is at
least the field's width and grows to fit its longest option, up to 320; every option reads from the
left on one line. The option's name is 14/500 in the reading ink; its description one step lighter
(`--mdt-option-subtext`: `neutral-80` light, the dark `neutral-60` in dark), 2 below it, never the
faint grey. Showing the full name on hover stays the page's job (the console's `OverflowTip`).

### A picked option looks the same in every list

**Pranjal.** Every dropdown, list and menu marks a pick one way: the picked row on the pale
`blue-10` ground with the tick on the right in the row's own ink; the row under the pointer or the
keyboard on the grey `neutral-10` ground with no tick; a picked row keeps its pale ground under the
pointer. No tick on the left anywhere, and no picked row without the ground.

The ground is one pair of constants in `src/utils/picked-row.ts`: `PICKED_ROW_CLASSES` for a row
whose state is known in code (it goes last in `cn()`, so the merger drops the row's own grey
grounds), `CHECKED_ROW_CLASSES` for a Radix row that stamps `data-state="checked"` (every state is
doubled with the checked selector, so it outranks the grey whatever order the stylesheet prints).

A row that carries a checkbox square instead of a tick (the quick filters) takes the pale ground
too, by the same rule.

### The picked row keeps its tick under the pointer — the X is gone

**Nirav**, closing the question left open above. The multi-select used to swap a picked row's tick
for a 12px X while the pointer was on it, to advertise that a click there removes the pick. It no
longer does: a picked row shows its tick in every state, in every list.

**The reason is the ruling above applied one step further.** That ruling took the faint tick off
unpicked rows because "the grey ground says _here_, the tick says _picked_, and a faint tick on
hover said both at once". The X is the same fault with the roles swapped — it takes the _picked_
mark away precisely when you point at the row, so running the mouse down a list of five picks blanks
each tick in turn. The pale ground already says "picked" and the row is still a toggle, so the X
only ever cost the tick.

It also matches what Pranjal asked for in the first place. His 2026-09-25 words were "why does it
show x icon when hovered on selected one. It should just reselect it again"; keeping the X in the
multi list while removing it from the single list was an inference drawn from that, not part of it.
The console draws no X-on-hover anywhere, so nothing live depended on it.

`deselectable`, the internal flag that existed only to switch the X, is removed with it — fifteen
pass-through lines through `Select.tsx` and its twin. It was never exported and is not in
`scripts/api-baseline.json`, so no published name changes.

### The console's `blue-10` stays overridden, and that is not a drift

**Nirav.** The console paints `--mdt-blue-10` as `214 90% 97%` (#F0F6FE) in its own
`src/styles/global.css:121`; the library holds `213 100% 96%` (#EBF4FF). Since the picked row now
uses that token, the same row is a shade apart in the two repositories. **It stays that way.**

A consumer overriding a token is the theming mechanism working, not a defect to reconcile — which is
worth stating plainly, because it was raised as a mismatch. The measured difference is 5, 2, −1 per
channel and the row's label ink reads 12.89:1 against 13.17:1, so there is nothing to win either
direction.

`blue-10` was named in the submission the **2026-10-14** ruling rejected, but it was not what that
ruling was about — the grounds were the collapsed `neutral-110/-130/-150` and `muted-foreground`
at 2.65:1. So it is the safe member of a rejected bundle, and it is now written up on its own in
`MISSING-TOKENS.md` with what shifts if adopted, which is what that ruling said to do with a console
value we do not take. If the two are ever reconciled it is the console dropping its override.

### Underline tabs: every label on the content edge, the line the label's width (option B)

**Pranjal**, 2026-10-14, on the Agent Fleet tab mock: "b is the only valid solution ... keep it for agent fleet
first I will get it approved than we will move it to library". Sent to the library 2026-10-21 as the underline
default.

The first tab steps 12 into the margin, so every label starts on the edge the text under the strip starts on; the
2px line is drawn 12 in from each side of the tab, under the label, not across the tab. It supersedes two console
rulings from 2026-09-17: K-Tabs-06 (the line spanning "the label plus 12 at both sides") and the half of K-Tabs-08
that put the first label 12 in.

**This is not the pulled strip K-Tabs-08 ruled out.** That moved the whole strip, hairline and all, 12 into the
margin. Here the strip and its hairline stay on the content edge; only the first tab's invisible click area goes
past it. Anyone reading K-Tabs-08 and thinking this was settled the other way: it was, for a different thing.

**A default with no opt-out**, so it has its own changeset (`tabs-labels-on-the-edge`).

## 2026-10-14

### The console's light palette is not adopted — the ramp keeps its steps

**Nirav.** A submission re-pointed eight tokens to the console's values: `neutral-70`,
`neutral-110`, `neutral-150`, `blue-10`, `blue-60`, and `muted-foreground`, `border` and
`feedback-info-bg` with them.

Rejected on two grounds. It collapsed five light ramp steps into three values — `neutral-110`,
`-130` and `-150` all becoming `#1D2A3E`, `blue-60` becoming `azure-60` — so a component that
tells a body ink from a heading ink by picking 110 against 150 silently stops telling them apart.
And `muted-foreground` moved from `ink-500` `#727283` to `#8FA0BD`, which measures **2.65:1 on
white against AA's 4.5:1**, down from 4.72:1. That token sets every piece of secondary text in the
library.

**The dark block already collapses that way** — 110/130/150 are all `#CAD3E2` there today — so the
submission was making light match dark rather than inventing the problem. That argument is real and
is noted. The direction is still wrong: the fix is to give the dark ramp its steps back, not to
flatten light to match.

A console value we do not own goes in `MISSING-TOKENS.md` with its nearest step and what shifts if
adopted. It does not get closed by overwriting the ramp.

### A theme-invariant surface is allowed, for a button

**Nirav.** The seven `--mdt-fixed-*` tokens and `Button variant="fixed"` are approved: a white
fill, light border and dark label that stay the same on a dark page.

They are additive — used only by that variant, with no existing variant's colour changed — and in
light they point at ramp steps `outline` already uses, with the dark block repeating those light
values. Pinning them in `scripts/theme-dark.cjs`'s `explicit` map is the right mechanism.

This is the first thing in the library that does not follow the theme. It is deliberately scoped to
one button. A theme-invariant card or panel is a new question, not a precedent already set.

### Dialog titles are 16/24, and a tabless header carries a rule

**Nirav**, on a change by Kevin. `DialogTitle` drops from 18px to 16/24 and `DialogHeader` gains a
border and 14 below the words, except when it carries tabs, which bring their own underline.

A dialog title and a drawer title are the same thing at the same level and should read at the same
size. `ConfirmDialog` drops its own copy of that styling and inherits it, so the two can no longer
drift.

**This is a default with no opt-out**, so it has its own changeset and led the 2.3.0 upgrade note.
Any future change of this shape does the same.

### Circle `IconTile`s overlap only when they are pressable

**Nirav.** `STACKED` is applied inside the `pressable` branch. Deliberate, not an oversight —
recorded because the comment next to it explains the hover lift rather than the overlap, so it
reads like a bug otherwise.

### `metaLine` stays a function, in `_internal`

**Nirav.** It joins a meta line's parts with a hairline, and it should not become a component.

Both call sites make its parts **direct flex children** of a parent that owns the row, the text size
and the wrapping. A wrapper element would make them grandchildren, so `flex-wrap` would wrap inside
the wrapper and the `min-w-0` truncation chain would break; returning a Fragment to avoid the
wrapper rules out `forwardRef`. It is a formatting helper, like `cn`, and it is already in the
generated catalogue — `npm run find -- separator` answers with it.

### A type is named after the prop it types

**Nirav.** `SelectableCardType` was queried and kept. This library names a type after its prop —
`IconTileTone`/`tone`, `ConfirmDialogTone`/`tone`, `ActionCardVariant`/`variant`,
`SheetLayout`/`layout` — so renaming it alone would make it the one type that does not match. The
prop itself mirrors `<input type="radio">`, which is a better vocabulary than one we would invent.

### A per-person changelog is not a record; changesets are

**Nirav.** A `KEVIN-CHANGES.md` at the repository root was removed. It does not scale past the first
person who adds one, and it duplicates what changesets already do.

What was worth keeping from it is the attribution, and a changeset carries that: name who decided
and when, in the body, the way the existing ones do.

### An approval means the design owner's approval

**Nirav.** `main` requires one approving review, `CODEOWNERS` names the design owner for every path,
and `require_code_owner_reviews` is on.

Five people hold write access. "One approval" without `CODEOWNERS` meant any two of them could clear
a change between themselves, which is not what requiring a review was for.

GitHub does not allow self-approval, so the owner's own pull requests merge through the admin
bypass. That is deliberate, not a gap.

---

## 2026-10-12

### The 27 dot icons stay hollow, for now

**Nirav.** Twenty-seven icons draw their dots as `r="1"` stroked circles, so at the 1.5 default a
hole of radius 0.25 units opens and the dot becomes a tiny ring — sub-pixel at 16–24px, visible at
32px and above. `more-horizontal` is the row-actions menu on every table.

Deferred deliberately, not overlooked. The fix is one rule in `scripts/generate-icons.mjs` beside
the carve-out that keeps `fill` on a child, then a re-cut. Consumers must **not** work around it
locally — no overrides, no substituted icons. A named screen where a dot reads wrong is the argument
for doing it sooner.

---

## 2026-10-08

### Two icon sources, and nothing outside them

**Nirav.** Tabler and Lucide. Tabler is what the console draws and what Toast and Banner take their
tone glyphs from; Lucide is the fallback and still the bulk of the set. If neither has what you
need, say what you looked for — do not quietly substitute, and do not bring in a third set.

See the icon rule in `CLAUDE.md` for how the two are named and why neither is imported as a package.
