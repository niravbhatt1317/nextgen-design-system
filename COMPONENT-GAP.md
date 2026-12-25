# Component Gap — merged library vs Storybook

What the four product design systems actually built, checked against what exists in this
Storybook today.

**Source:** the merged comparison library at `design-systems/merged/` — every component from four
systems, matched by type:

| System      | Owner           |
| ----------- | --------------- |
| Org Mgmt    | Om Vekariya     |
| IAM         | Kaivalya Pandit |
| Agent Fleet | Keertan Zala    |
| Credential  | Harshil Thesia  |

**Audited:** 28 July 2026. Foundations (colour, typography, radius/elevation/spacing, icons) are
excluded — this is components only, from Button onwards.

---

## DialogSteps folds into Stepper — done

`Stepper` (#45) and `DialogSteps` (#40) landed hours apart on branches that never saw each other:
two answers to one question, _where am I in a multi-step flow_.

`Stepper` now has an `underline` layout — a full-width rule beneath each label rather than a line
between discs — and `DialogSteps` is a preset of it: that layout, seated in the dialog's gutter and
told not to shrink when the body scrolls. Every rule about how a step _looks_ is `Stepper`'s and is
now the same everywhere: filled disc for settled, outlined for live, a tick once a step is behind
you, a dash for skipped, the states worked out from `current`.

Two things changed by folding it in, both improvements:

- the markup is `Stepper`'s labelled `<nav>` rather than a bare `<ol>`. A labelled landmark can be
  jumped to; a labelled list cannot.
- `DialogSteps` forwards no ref, because `Stepper` takes none — it keeps one of its own to measure
  with. Nothing used it.

**Why it was worth doing at all:** `Dialog` was the only caller, so the migration cost one component
and broke nobody. Left a month, the tick would have been fixed in one of them and not the other,
and nobody would have known which they were looking at.

## Callout — built

Built because `npm run find -- callout banner alert` returned **nothing**, and five of the twelve
dialog reference screens had one: the grouped "Access limits" block, the credential summary, the
rule builder, the auth-method card pair, and the consequence list before a destructive confirm.

`Toast`'s six tones were already the right six colours, so they were lifted into
`src/utils/feedback-tones.ts` and both components now read from there — a seventh tone is one edit
rather than two that drift. `Toast` was refactored onto it with no behaviour change; its 72 tests
pass untouched.

**Banner is still missing.** `COMPONENT-GAP.md` lists it as 4-of-4 and `Callout` does not cover it:
a banner is full width at the top of a page and often dismissible, a callout is inline in the flow
and usually is not. Same tones, different placement and different lifetime. It should be built on
the same `feedback-tones` table when it is.

**The tints came down, in both themes, at the design owner's direction.** Light: every fill is now
its ramp's `05` step, where four of six had been sitting at `10` while `info` sat at `05` — which
is why `info` looked right and the rest looked heavy. Dark: the tone left the fill entirely. Every
dark fill is `neutral-140` and the border and the icon carry the tone, which is the set's own rule
(_"only icon and border carry the tone"_) taken to its conclusion.

That was not a free choice — the ramps have no low-saturation dark step. The `90` steps were
17–20% lightness at up to 100% saturation against a 10% page, and the `100` steps below them are
9–10%, level with the page or darker than it. A fill darker than the page reads as a hole, which
this codebase already shipped once in the dark CodeWell. **That gap is now filled by hand rather than by the palette**, and recorded as such: ten mixed
values, in `MISSING-TOKENS.md` § 11, with what would retire them. Values by Pranjal Gupta, who hit
the same wall drawing Banner on the same day — adopted onto `main` rather than left to collide at
merge.

Both changes move `Toast` too, since the two share the table. Rendered and checked in both.

## Kbd — built, and three callers still to migrate

`Kbd` landed on `nirav/dialog-and-kbd`. It exists because `npm run find -- keyboard shortcut`
turned up **five** drawings of the same idea, none of which knew about the others:

| where                  | what it drew                                                                    |
| ---------------------- | ------------------------------------------------------------------------------- |
| `CommandShortcut`      | bare text, `tracking-widest`, `text-muted-foreground`                           |
| `DropdownMenuShortcut` | the same again, dimmed with `opacity-60` instead of a token                     |
| `Sidebar` search       | a hand-written `<kbd>`, filled and bordered, at `mdt-text-[10px]` — a raw value |
| `DialogSubmitHint`     | the outlined chip inside a dialog's primary button                              |
| a five-way trial       | five more arrangements                                                          |

Two of those are now gone: `DialogSubmitHint` was replaced by `Button`'s `shortcut` prop, and the
trial was deleted once the arrangement was chosen.

**Still to migrate, deliberately not in that branch:** `CommandShortcut`, `DropdownMenuShortcut`
and `Sidebar`'s inline `<kbd>`. All three are _visible_ changes to shipped components — bare
letter-spaced text becomes key caps — so they want their own branch and their own review rather
than arriving as a side effect of a dialog. Migrating `Sidebar` also clears one entry from
`TOKEN-REPORT.md`.

### Button — `shortcut` is a prop, but not yet a documented variant

`Button` already takes `shortcut={['mod', 'enter']}` and draws a `Kbd` from it. What is missing is
that it is **not presented the way the icon slots are**. `Button.stories.tsx` has `WithLeftIcon`
and `WithRightIcon` as first-class stories; there is no `WithShortcut` beside them, and `shortcut`
does not appear in the `argTypes` block, so it has no control in the Storybook panel and no row in
the generated props table.

The effect is that the feature exists and is invisible: a designer browsing `Button` cannot find
it, and cannot try it without editing code. For a library whose whole point is that its catalogue
is the interface, an undocumented prop is close to an absent one.

What it wants, when it is picked up:

- **A story** — `WithShortcut`, sitting directly after `WithRightIcon`, so the three trailing-slot
  options read as one family.
- **An `argTypes` entry** — `control: 'object'` over a `KbdKey[]`, with the named keys listed in
  the description so `'mod'` is discoverable without reading `Kbd`'s source.
- **A note in the variants gallery** that it is a _slot_, not a `variant` value: it composes with
  every variant rather than being one of them, in the same way `leftIcon` does.

Deliberately not done in `nirav/dialog-and-kbd`: that branch's job was to make one `Kbd` exist and
to give `Button` a way to seat it. Documenting `Button`'s own surface is `Button`'s branch.

## The short version

|                                      | Count  |
| ------------------------------------ | ------ |
| Component rows in the merged library | 42     |
| Fully covered in Storybook           | **17** |
| Partially covered                    | **4**  |
| Missing entirely                     | **21** |

**Storybook covers about 40% of what the four teams actually built.**

The gap is not evenly spread. Forms, overlays and navigation are in good shape. **Data display and
feedback are almost empty.**

---

## How to read the priority

The most useful signal in this data: **how many of the four teams independently built the same
thing.** If all four built it without talking to each other, it is not optional.

| Built by | Meaning                              |
| -------- | ------------------------------------ |
| 4 of 4   | Universal need. Build first.         |
| 3 of 4   | Strong need.                         |
| 1–2 of 4 | Product-specific. Probably not core. |

---

## ✅ Covered — 17

| Merged row                       | Built by | Storybook component                                |
| -------------------------------- | -------- | -------------------------------------------------- |
| Button                           | 4        | `Button`, `ButtonGroup`                            |
| Icon button                      | 3        | `Button` (`size="icon"`)                           |
| Field wrapper                    | 3        | `Form` + `FormField` / `FormLabel` / `FormMessage` |
| Text input                       | 2        | `Input`, `InputGroup`                              |
| Select · Search input · Textarea | 3        | `Select`, `Combobox`, `Input`, `Textarea`          |
| Checkbox · Radio · Switch        | 4        | `Checkbox`, `Radio`, `Switch`                      |
| Status pill                      | 4        | `TagPill`                                          |
| Chip / meta pill                 | 4        | `TagPill`                                          |
| Data table                       | 4        | `Table`                                            |
| Pagination bar                   | 1        | `Pagination`                                       |
| Toast                            | 2        | `Toast`                                            |
| Banner / inline alert            | 4        | `Banner`                                           |
| Tabs                             | 3        | `Tabs`                                             |
| Wizard stepper                   | 3        | `Stepper`                                          |
| Sidebar navigation               | 4        | `Sidebar`                                          |
| Menu / popover                   | 3        | `DropdownMenu`, `Popover`, `HoverCard`             |
| Modal                            | 4        | `Dialog`                                           |
| Drawer                           | 3        | `Sheet`                                            |

---

## ⚠️ Partial — 4

Something close exists, but it is not the same component and would need work.

| Merged row                      | Built by | What exists           | What's missing                             |
| ------------------------------- | -------- | --------------------- | ------------------------------------------ |
| Choice chip group               | 2        | `ToggleGroup`         | Chip styling and multi-select behaviour    |
| Segmented control               | 2        | `ToggleGroup`, `Tabs` | The segmented visual treatment             |
| Card · Section header · Divider | 2        | `Separator` only      | **`Card` and section header do not exist** |
| Key-value rows                  | 2        | `Item`                | The label/value pairing layout             |

> **Correction:** an earlier version of this file listed **Radio card** as missing. It is not —
> `Radio` ships `variant: card` and `card-with-radio`, and `Checkbox` ships the same. That was a
> component-level comparison missing a variant-level fact, which is exactly the failure mode the
> next section exists to catch.

> **Worth flagging:** the README's very first example imports `Card`. There is no `Card`
> component. That code does not work.

---

## ❌ Missing — 21

Ordered by how many teams built it.

### Built by all four — build these first

| Merged row          | Notes                                                           |
| ------------------- | --------------------------------------------------------------- |
| **KPI / stat tile** | Every team built one. Dashboards are core to all four products. |

`Banner` was the other one here and is now built — see Covered, above.

### Built by three

| Merged row                     | Notes                              |
| ------------------------------ | ---------------------------------- |
| **Avatar & avatar stack**      | No avatar of any kind in Storybook |
| **Micro-label & count badges** | `TagPill` is not a count badge     |
| **Empty state**                | Nothing exists                     |

### Built by two

| Merged row                 | Notes                                              |
| -------------------------- | -------------------------------------------------- |
| Progress meters & bars     | `Skeleton` and `Spinner` are loading, not progress |
| Code / mono wells          | Font tokens exist; the component does not          |
| Contextual strip           | Inline contextual messaging                        |
| High-risk action gate      | Confirm-before-destructive pattern                 |
| Tag input / removable chip | `TagPill` renders a pill but cannot be typed into  |

### Built by one

| Merged row              |
| ----------------------- |
| Toggle setting row      |
| Test status label       |
| Protocol & store badges |
| Icon tile               |
| Secret dots             |
| Inline editable field   |
| Activity timeline       |
| Tree row                |
| Unsaved changes bar     |
| Page header             |

_(Two further rows — "Zero-drift extraction wins" and "Module component layer" — are audit
findings rather than components, and are not counted.)_

---

## Variant gaps — the component exists, the variant doesn't

A component counting as "covered" does not mean it can do what the four teams needed. These gaps
sit _inside_ components Storybook already has, and they are the easiest kind to miss.

Storybook's variants were read straight out of the CVA definitions
(`node scripts/extract-variants.mjs`) — 26 components, 91 variant groups, 317 values.

### Button — 5 missing variants

| Variant              | Org Mgmt | IAM | Agent Fleet | Credential |    Storybook     |
| -------------------- | :------: | :-: | :---------: | :--------: | :--------------: |
| primary              |    ✅    | ✅  |     ✅      |     ✅     |        ✅        |
| secondary            |    ✅    | ✅  |     ✅      |     ✅     |        ✅        |
| ghost                |    ✅    | ✅  |     ✅      |     ✅     |        ✅        |
| danger / destructive |    ✅    | ✅  |     ✅      |     ✅     |        ✅        |
| link                 |    ✅    |  —  |     ✅      |     —      |        ✅        |
| **ai**               |    ✅    |  —  |     ✅      |     ✅     |        ❌        |
| **tertiary**         |    ✅    |  —  |     ✅      |     ✅     |        ❌        |
| **dangerGhost**      |    ✅    |  —  |     ✅      |     —      |        ❌        |
| **warning**          |    ✅    |  —  |     ✅      |     —      |        ❌        |
| **mono**             |    —     |  —  |     ✅      |     —      |        ❌        |
| outline              |    —     |  —  |      —      |     —      | ✅ _(only here)_ |

**`ai` and `tertiary` were each built by three of four teams independently.** Those are not
product quirks — they are missing from the library.

`ai` is a genuinely distinct treatment (Org Mgmt renders it as `✦ Ask AI`), not a recolour of
`primary`. Given the whole point of this project, an AI action button arguably belongs in the
system regardless of the count.

Storybook is ahead in other directions: `shape` (square/rounded/pill/circle), `elevation` (0–3),
sizes `xs`/`xl`/`icon` and an `active` state appear in none of the four systems.

### TagPill — variants are colours, not meanings

|                  |                                                                       |
| ---------------- | --------------------------------------------------------------------- |
| Storybook        | `default, yellow, blue, green, red, purple, orange, pink, teal, cyan` |
| The four systems | success, warning, danger, info, neutral — **semantic tones**          |

This is the most structurally significant gap in the file. Colour-named variants cannot be
re-themed and carry no meaning: `red` does not tell an AI tool, or a developer, that this is an
error state. IAM's expiry map (`never` / `soon` / `expired`) is called out in its own audit as
"the one fully-tokenized map" — that is the model to copy.

Also missing: **the status dot.** Credential's status pill renders a coloured dot before the
label; `TagPill` has no dot.

### Input

| Variant   | Systems    |      Storybook      |
| --------- | ---------- | :-----------------: |
| invalid   | Credential |  ✅ as `hasError`   |
| with icon | Credential | ✅ via `InputGroup` |
| **mono**  | Credential |         ❌          |

`mono` also appears on Agent Fleet's status pill and table cells — it looks like a system-wide
need for monospaced data display, not a one-off.

### Checkbox · Radio · Switch

Broadly covered, and better than the source systems in one respect: IAM's audit records **four
contradictory disabled treatments** and **three different radio implementations** across its own
codebase. Storybook has one of each, plus `card` variants on both `Checkbox` and `Radio`.

The one gap: `Switch` exposes only `size`. The systems show explicit on/off/disabled states.

---

## What Storybook has that the merged library doesn't

Not everything is a gap in one direction. These exist here and appear in none of the four systems:

| Component                            | Why it matters                       |
| ------------------------------------ | ------------------------------------ |
| `Command`                            | Command palette                      |
| `OTPInput`                           | One-time code entry                  |
| `Tooltip`                            | Notably absent from all four systems |
| `ScrollArea`, `Resizable`            | Layout primitives                    |
| `Container`, `Flex`, `Grid`, `Stack` | Layout system                        |
| `Skeleton`, `Spinner`                | Loading states                       |
| `Toolbar`, `Item`, `Toggle`          | —                                    |
| `Icon`                               | 500+ icons, already tokenised        |

This is real ground already won. The merged library is four product teams' needs; Storybook is a
library. It is reasonable for it to hold primitives none of them named.

---

## Recommended order

| Order | Component                       | Why                                                                 |
| ----- | ------------------------------- | ------------------------------------------------------------------- |
| 1     | **Card** + section header       | Blocks the most other work, and the README already claims it exists |
| 2     | ~~**Banner / Alert**~~ — built  | All four teams built one                                            |
| 3     | **KPI / stat tile**             | All four teams built one                                            |
| 4     | **Avatar** + stack              | Three teams; nothing close exists                                   |
| 5     | **Badge** (count / micro-label) | Three teams; `TagPill` does not cover it                            |
| 6     | **Empty state**                 | Three teams; cheap to build                                         |
| 7     | ~~**Wizard stepper**~~ — built  | Three teams; more involved                                          |
| 8     | Progress                        | Two teams                                                           |

**Cards first.** Almost every other missing component — stat tile, empty state, key-value rows,
activity timeline — sits inside one.

---

## From the table references — a separate source

The 27 real product tables reviewed while building the Table component turned up eight cell
patterns. All eight are now documented as recipes (Storybook → Components → Table → **Cell
Recipes**). Six are built from components that already exist. Two are built against **throwaway
placeholders**, because the pattern is agreed but the component underneath it is missing.

| Pattern                      | Seen in | Placeholder stands in for                                                                                                                    |
| ---------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sparkline / inline chart** | 3 of 27 | A chart component — owns the scale, the empty and single-point cases, and the tones. The recipe draws one polyline and nothing else.         |
| **Media thumbnail**          | 3 of 27 | A thumbnail component — owns the aspect ratio, the loading state, and what happens when the image fails. The recipe draws the fallback only. |

The placeholders live in the stories file, are not exported, and are not in `src/components`. When
the real components land, the two definitions are deleted and the recipes keep working. Until then
a product copying either recipe is copying a stand-in, which is what the **Still missing** story
says on the page itself.

These are **not** counted in the totals at the top of this file, which compare only against the four
product design systems. This is a different source and a smaller claim: three teams' tables wanted
them, not four teams' component libraries.

---

## Searched for, not found

A running log, in the shape of `MISSING-TOKENS.md`: a list of decisions rather than an
inventory. Anything looked for under the reuse rule in `CLAUDE.md` and not found goes here,
**with the words that were searched** — the next person searches with words too, and yours
are evidence about which ones fail.

Add a row when a search comes back empty. Delete it when the thing gets built, and say in
the commit that it did.

| Searched for                                                         | Words used                                                                                                                                                            | Found                                                                                                                                                                                                            | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | When     |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| A thumbnail / media cell                                             | `thumbnail`, `media`, `image`                                                                                                                                         | `Avatar` only, which is a person                                                                                                                                                                                 | Placeholder in the recipe. `Avatar` deliberately not stretched to cover it: one thing, one component.                                                                                                                                                                                                                                                                                                                                                                                                                                               | Jul 2026 |
| A small icon-only button                                             | `icon button`, `iconOnly`                                                                                                                                             | `Button` has `iconOnly`, and it does not work                                                                                                                                                                    | `iconOnly` hides children and takes the glyph as `leftIcon`, which leaves no children — and children are what tell `ButtonProps` from `LinkButtonProps`, so the type then demands an `href`. Worked around with `mdt-w-8 mdt-px-0` in **four** places now. Needs fixing in `Button`.                                                                                                                                                                                                                                                                | Jul 2026 |
| A remove-label on a tag                                              | `TagPill`, `remove`, `dismiss`                                                                                                                                        | `TagPill`                                                                                                                                                                                                        | It hardcodes `aria-label="Remove"`, so a screen reader hears "Remove" for every tag on the page rather than which one. Needs a prop.                                                                                                                                                                                                                                                                                                                                                                                                                | Jul 2026 |
| Give an element the size it is drawn at                              | `clone icon size`, `element size prop`                                                                                                                                | nothing                                                                                                                                                                                                          | Built as `iconAtDrawnSize` in `src/utils/icon-at-drawn-size.ts`. `Button` and `ToolbarButton` both squeeze a size-less `Icon` with `[&_svg]`, which made the stroke ladder read the asked-for size rather than the drawn one. Shared from the start rather than copied per control.                                                                                                                                                                                                                                                                 | Oct 2026 |
| A filled info mark                                                   | `info filled`, `tabler info circle filled`                                                                                                                            | only the outline `info-circle`                                                                                                                                                                                   | `InfoTip` carries the glyph as a private inline `<svg>` (`InfoFilledGlyph`), a **third** file doing what the icon rule allows only `Icon.tsx` and `Spinner.tsx` to do. The fix is `tabler-info-circle-filled` hand-added to the set, the way the other nine Tabler icons were — but a new icon name is public API for good, so it is the design owner's call.                                                                                                                                                                                       | Oct 2026 |
| A two-line table cell (a value over a second line)                   | `two line cell`, `second line`, `cell sub`                                                                                                                            | only the deprecated `TableOld` TwoLine recipe story                                                                                                                                                              | Pages stack the line by hand (a flex column, the second line in `mdt-text-neutral-90`), and since 2026-10-28 the table repaints that line the middle grey itself (`table.css`, `.tbl-cell { --tbl-cell-sub }`), as the console did from its `global.css`. A real part - the console has one, `TwoLineCell` in its own `TableCore.jsx` - would be a new public name, so it is the design owner's call.                                                                                                                                               | Oct 2026 |
| A list of rows that is not a table                                   | `row list`, `list item`, `item`, `selectable row`, `checkbox list`, `radio`, `nav row`, `key value`, `description list`, `label value`, `timeline`, `log`, `activity` | `Item` (deprecated, "no replacement"), `SheetField` (the drawer's label · value row), the table's own rows                                                                                                       | Built the console's row family as `RowList` (Pranjal, 2026-10-28): `RowList`, `Row`, `RowTitle`, `SelectableRow`, `LogRow`, `KeyValueList`, `KeyValueItem`, `Timeline`, `TimelineItem`. The fact row was **not** built again: `SheetField` gained what the console's About tabs use (an ⓘ, a 3 : 7 split, top alignment, a value that holds badges on one line) and `SheetFields` stacks the rows 18 apart. Not ported: the console's `NavRow` (no product page uses it) and `BarRows` (only the retired `/fleet` and `/collector-fleet` pages do). | Oct 2026 |
| Which organization a thing belongs to                                | `organization`, `org card`, `belongs`                                                                                                                                 | `Avatar` (the mark only), `ActionCard` (a settings row with controls)                                                                                                                                            | Composed from `Card` - no component (Pranjal, 2026-10-29: "Problem card, org card, are just card no need for additional component"). The logo mark is `Avatar logo`.                                                                                                                                                                                                                                                                                                                                                                                | Oct 2026 |
| A made choice folded into one card                                   | `selected choice`, `change`, `summary card`                                                                                                                           | nothing                                                                                                                                                                                                          | Built `PickCard` in the `SelectableCard` folder (2026-10-28), wearing the option card's own edges (now shared in `selectableCardEdge.ts`) - it folds from and back to a `SelectableCardGroup`.                                                                                                                                                                                                                                                                                                                                                      | Oct 2026 |
| A problem row in a "Needs attention" list                            | `problem`, `severity`, `list row`, `row`                                                                                                                              | `Item` (deprecated, no severity), table rows                                                                                                                                                                     | Composed from `Card` with an `IconTile` - no component (Pranjal, 2026-10-29: "are just card no need for additional component").                                                                                                                                                                                                                                                                                                                                                                                                                     | Oct 2026 |
| A notice dismissed until something new                               | `dismiss`, `remember dismissed`, `notice`, `strip`                                                                                                                    | `Banner` / `BannerStack` `onDismiss` (no memory), `BannerStack` (a fan, not a single bar)                                                                                                                        | Built `useDismissUntilNew` and `Banner placement="strip"` (2026-10-28). Note: a one-notice `BannerStack` draws the same bar through its own wrapper (it has to morph into the fan); the two are measured equal, and folding the stack's bar onto the strip placement is a follow-up.                                                                                                                                                                                                                                                                | Oct 2026 |
| A slider                                                             | `slider`, `range`, `drag value`                                                                                                                                       | nothing                                                                                                                                                                                                          | Built as `Slider` from the console's policy slider (organizations/settingsKit.jsx PolicySlider), 2026-10-28. Not from `ui/RangeSlider.jsx`, which no console page renders any more.                                                                                                                                                                                                                                                                                                                                                                 | Oct 2026 |
| The full value of cut text on hover                                  | `truncate`, `ellipsis`, `full value`, `line clamp`                                                                                                                    | `CodeWell` and `CopyField` each show their own value; nothing general                                                                                                                                            | Built as `OverflowTip`, mounted once, from the console's `ui/OverflowTip.jsx` (2026-10-28). The Table gap below ("three private implementations and no shared one") is the truncation itself; this is its hover.                                                                                                                                                                                                                                                                                                                                    | Oct 2026 |
| A copy control on its own                                            | `copy`, `clipboard`, `copied`                                                                                                                                         | `CopyField` (a whole field), `CodeWell`, `IconTile` each with their own copy                                                                                                                                     | Built as `CopyTip` in the CopyField folder, and CopyField's button now goes through it (2026-10-28). `CodeWell` ("Copy" turning to "Copied" on the button) and `IconTile` ("Copied!") still copy their own way - two more mechanisms, left for the design owner because each looks different.                                                                                                                                                                                                                                                       | Oct 2026 |
| A required mark for a hand-drawn label                               | `required`, `asterisk`                                                                                                                                                | `FormLabel required`, and five fields drawing their own star at 3 or 4 off the word                                                                                                                              | Built as `RequiredMark`; Input, Textarea, Select, Combobox and FormLabel all render it now, at the console's 3 (2026-10-28).                                                                                                                                                                                                                                                                                                                                                                                                                        | Oct 2026 |
| A drawer's header section that scrolls away under a sticky tab strip | `sticky tabs`, `scroll away band`                                                                                                                                     | nothing (`SheetBand` is pinned)                                                                                                                                                                                  | Built as `SheetBody`'s `lead` + `tabs` + `tab` (the fleet drawers' one scroller, the Side Drawer spec). The band stays for the pinned case: a stepper, or tabs that must not scroll.                                                                                                                                                                                                                                                                                                                                                                | Nov 2026 |
| The figures under a drawer's identity                                | `figures`, `fact strip`                                                                                                                                               | `KpiCard` (a card, not the strip), `SheetIdentity` mentions "a strip of key facts"                                                                                                                               | Built as `SheetFigures` in `Sheet/SheetFigures.tsx` - the grey strip of 2 to 4 label-over-value segments, a warning or danger figure in its tone ink, and a door. The Users contact card, the run's counts, the zone's two numbers and the agent's four were each hand-drawn before.                                                                                                                                                                                                                                                                | Nov 2026 |
| A drawer title that is a choice                                      | `title menu`, `switcher`                                                                                                                                              | `Select`, `Combobox`, `DropdownMenu` (fields and menus, not a title)                                                                                                                                             | Built as `SheetTitleMenu` («Text ▾», Popover + Command) and `SheetSwitcher` («Metrics 2/4 ⇅», DropdownMenu with ↑ ↓ stepping) in the Sheet folder, sharing one trigger look (`sheetTitleChoice.ts`).                                                                                                                                                                                                                                                                                                                                                | Nov 2026 |
| The And / Or switch as a part                                        | `and or switch`, `conditions builder`, `join switch refresh`                                                                                                          | nothing: its look is a private constant in `AdvancedFilter.tsx`                                                                                                                                                  | Stays private (`SWITCH` in `AdvancedFilter.tsx`). For 2.6.0 it was shared with a docked Any / All switch through `AdvancedFilter/switchLook.ts`; that switch is gone (the operator carries Any / All since 2026-12-15) and the file with it. Lift it out when another component needs the switch.                                                                                                                                                                                                                                                   | Dec 2026 |
| A multi-select list with a header line                               | `multi select listbox header`                                                                                                                                         | nothing; `Select multiple` is a Popover of plain buttons (no listbox roles, arrow keys or header)                                                                                                                | Built `ValueField` in the AdvancedFilter folder from the Select's field, pills and option rows, the ghost `Button` and `ScrollBar`: a count, Select all and Clear over a listbox. `Select` itself is untouched: a change there moves every consumer.                                                                                                                                                                                                                                                                                                | Dec 2026 |
| A separator between two sets of options in a select                  | `select separator`, `separator`, `operator menu`, `option description menu`                                                                                           | `Select` options take a `description` and draw the tick, but nothing between two options; `DropdownMenuSeparator`, `CommandSeparator` and `Separator` belong to menus and layouts, not to a listbox with a value | Built `OperatorField` in the AdvancedFilter folder (2026-12-15) on the same Radix Select primitive, with the Select's field (`selectTriggerVariants`), option row and picked ground (`CHECKED_ROW_CLASSES`), plus `SelectPrimitive.Separator`. Private to the folder. `Select` itself is untouched; if a second list needs a separator, give `Select` an option-group or separator and move the operator onto it.                                                                                                                                   | Dec 2026 |
| A one-second highlight that says "this changed by itself"            | `highlight flash`, `flash`, `row lit`                                                                                                                                 | nothing as a part; `tag-landed` (TagPicker) and the saved row's blue-10 are each one-off keyframes or classes                                                                                                    | Built as two Tailwind keyframes, `operator-turned` and `operator-turned-still` (the reduced-motion form), played on a layer inside `OperatorField`: blue-10 under the words and blue-20 at 20% over the edge, opacity only. Private to the filter. A third use is the moment to make it a part.                                                                                                                                                                                                                                                     | Dec 2026 |
| A polite live region for a change the page made itself               | `live region announce`                                                                                                                                                | nothing shared; parts that announce write their own `role="status"`                                                                                                                                              | `OperatorField` carries its own `role="status"` line ("Operator changed to is any of."). No shared announcer was built.                                                                                                                                                                                                                                                                                                                                                                                                                             | Dec 2026 |

## Table — searched for, not found

Found by running `npm run find` against every part a table needs, on 1 August 2026. Verified
in source afterwards, because the tool produced two false gaps as well: `sticky footer` is
covered by `stickyHeader` plus sticky summary rows, and `column alignment` by `TableAlign` on
both `TableCell` and `TableHead`. Neither is missing. The rest are.

| Missing                             | Words searched                        | Notes                                                                                                                                                                               |
| ----------------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cell truncation / text overflow     | `cell truncate`, `text overflow`      | Nothing in Table. `Sidebar`, `CodeWell` and `TagPill` each truncate their own way — three private implementations and no shared one. The duplication problem again, one level down. |
| Row reordering — dragging rows      | `row drag`, `reorder rows`            | Only columns move. `useColumnReorder` is columns, and the search returning it for "row drag" is a tool defect, not a capability.                                                    |
| Column groups / multi-level headers | `column groups`, `multi level header` | Nothing. A header spanning several columns has no expression.                                                                                                                       |
| Inline cell editing                 | `inline edit`, `editable cell`        | Nothing. `EditableStatusTag` is a display recipe, not editing.                                                                                                                      |
| Aggregate / computed totals         | `aggregate total`                     | Summary rows render; nothing computes them. The product supplies the number.                                                                                                        |
| Copy a cell, print a table          | `copy cell`, `print table`            | Nothing — and arguably neither belongs to Table.                                                                                                                                    |

## LeftNav — searched for, not found

Searched before building the settings navigation, 1 August 2026.

| Missing                                | Words searched                     | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A nav item that can say "you are here" | `nav item`, `active state`, `item` | **`Item` found and rejected.** It is the right shape - icon, label, active, disabled, and even a `SidebarNav` story - and it renders a `div` unless clickable, has no `href`, and cannot express `aria-current`. A nav row that cannot tell a screen reader which page you are on is not a nav row. `LeftNavItem` follows `PaginationLink`'s rule instead: an anchor with an `href`, a button without. Worth revisiting whether `Item` should gain both and `LeftNavItem` become a thin wrapper. |
| A section heading in a nav             | `section heading`                  | Nothing shared. `SidebarLabel` exists but belongs to `Sidebar`. Built as `LeftNavGroup`.                                                                                                                                                                                                                                                                                                                                                                                                         |
| A group that folds away                | `collapse panel`, `collapsible`    | `CollapsibleCard` is a card and `TableExpandTrigger` is a table row. Neither is a nav group. Built into `LeftNavGroup`.                                                                                                                                                                                                                                                                                                                                                                          |
| A label for a collapsed rail           | `tooltip collapsed`                | Nothing. Not built either — the settings variant does not collapse. It is what an app-navigation variant will need first.                                                                                                                                                                                                                                                                                                                                                                        |

**Reused without change:** `Icon`, `Input` (the search), `Badge` (the Beta tag), `Avatar` (the footer).

**Icons:** `notebook` and `blocks` are not in the frozen registry — `book-open` and `puzzle` used instead. `eye` was the obvious glyph for Observability and is already "show password" in `InputGroup`, so `activity` was used: one icon, one meaning.

## Nothing in the library answers `prefers-reduced-motion`

Searched on 1 August 2026 across every component, every stylesheet and the Tailwind config:
`prefers-reduced-motion`, `motion-safe`, `motion-reduce` — **zero matches**. Meanwhile the config
ships twelve animations and `Dialog`, `Sheet`, `Toast`, `Accordion`, `Tooltip`, `Popover` and
`DropdownMenu` all use them, several with a full-surface `translateX(100%)`.

`LeftNav` is the first component to honour it: the level-change animation keeps its fade and drops
its travel under `motion-reduce`. The rest still move regardless of what the person asked their
operating system for.

This is not a component gap and not a token gap — it is a practice the library never adopted. The
cheap fix is a rule in `globals.css` that shortens every animation to near-zero under the media
query, which would cover all seven at once without touching them. Worth doing deliberately rather
than one component at a time.

## `Sidebar` is deprecated, and what is still missing from `LeftNav`

> **2026-09-03 (Pranjal):** the settings-only `LeftNav` described below is now `LeftNavOld`, deprecated
> under `Deprecated/LeftNav Old` in Storybook. `LeftNav` is the product navigation ported from the merged
> console (workspace rail plus the Settings and Agent Fleet floors), which covers the two gaps in the table
> at the end of this section: it collapses to an icon rail and renders from a configuration object.

`LeftNav` is the navigation this library ships. `Sidebar` predates it and is deprecated as of
1 August 2026 — not because it is broken, but because the two speak different visual languages and
shipping both means products get two navigations that do not read as siblings:

|              | `Sidebar`                  | `LeftNav`                                              |
| ------------ | -------------------------- | ------------------------------------------------------ |
| Selected row | `muted` fill, no indicator | `secondary` fill, `foreground` bar at the leading edge |
| Row height   | `py-1.5`, sized to content | a fixed 32px rhythm                                    |
| Icons        | 20px                       | 16px                                                   |
| Search       | a `kbd` shortcut chip      | a magnifier inside the field                           |
| Panel        | none                       | `neutral-10`, with the tile and field raised on it     |

**It was deliberately not renamed to `AppSidebar`.** Renaming is a promotion: it would say "this is
the app navigation", committing a future app nav to this component's look and API. When that nav is
designed from references — the way the table and `LeftNav` were — it should be a second arrangement
of `LeftNav`'s parts, not a third component. The item, group, section, search and footer are
already generic; that is why `LeftNav` is named for its position rather than its job.

### Still missing from `LeftNav`

| Missing                                                          | Status                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **Collapse to a rail of icons**                                  | `SidebarCollapse` does a version of this. Not scheduled, and not needed by the settings arrangement — it is the first thing an app-navigation arrangement will want, along with a workspace switcher and a tooltip for the collapsed labels. Logged, not built. |
| **Rendering from a configuration object**                        | `DataDrivenSidebar` does this. Being built as `DataLeftNav`.                                                                                                                                                                                                    |
| How the engine behaves where it is surprising                    | `echarts tooltip null rect`, `rich text align`, `markLine between categories`, `hsl space separated`                                                                                                                                                            | nothing — none of it is findable by the SYMPTOM, because in most cases there is no error at all                                                                                                                    | Written down in [`docs/echarts-notes.md`](docs/echarts-notes.md) (Nirav, 2026-12-11). Every entry cost a debugging session: colour parsed only in the legacy comma form, `fontFamily: 'inherit'` breaking legend layout, rich-text `align` being a no-op, `rect` arriving as `null` and the thrown error being swallowed. Read it before building the next chart on the engine.                                                | Dec 2026 |
| A chart engine — real axes, a time scale, several series at once | `chart`, `echart`, `axis`, `time series`, `legend`, `zoom`, `plot`                                                                                                                                                                                              | seven hand-rolled charts in `Chart/` (CSS plus one inline SVG path), and `KpiGauge` / `KpiBars` in `KpiCard` — nine chart-ish components across two folders, none sharing an engine, none using the series palette | Built `EChart` on ECharts 6 (Nirav, 2026-12-11), with the token-to-theme bridge it reads through. Each of the nine does one console screen well and none of them can draw an axis, so this adds the capability rather than replacing them: the existing nine are untouched, and migrating them under the copy rule is a separate decision. It is also the first thing in the library that paints with `chart-categorical-1…8`. | Dec 2026 |

`Sidebar` goes when the app-navigation arrangement lands. Git keeps it regardless; a tag is enough
to recover it.

## A note on method

This compares component **types**, not implementations. Where four teams built the same type, they
almost certainly built it four different ways — different padding, different states, different
naming. Picking a winner per row is a design decision, and the merged library's own "choose the
best variant, then save" flow is built for exactly that.

The count above says what is missing. It does not say which team's version to keep.
