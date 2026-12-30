# Design Tokens

The complete token reference for this design system. Every colour, radius and font in every
component comes from this file. Nothing is hardcoded.

**Source of truth:** [`src/styles/globals.css`](./src/styles/globals.css) defines the values.
[`tailwind.config.ts`](./tailwind.config.ts) exposes them as Tailwind classes.

---

## The rule

> **Always use a token. Never hardcode a value.**
>
> If the token you need does not exist, **stop and ask** — do not invent a value,
> do not reach for a raw hex code, and do not pick "the closest Tailwind colour".
> A missing token is a design decision, not an implementation detail.

```tsx
// ✅ Correct — semantic token
className = 'mdt-bg-primary mdt-text-primary-foreground';

// ⚠️ Allowed, but only when no semantic token fits — primitive token
className = 'mdt-bg-blue-50';

// ❌ Never — raw value
className = 'mdt-bg-[#3d7dff]';
style = { backgroundColor: '#3d7dff' };
```

**Prefer semantic over primitive.** Semantic tokens adapt to light and dark mode automatically.
Primitive tokens do not.

---

## How tokens are used

Every token exists in two forms:

| Form           | Looks like                | Use it in              |
| -------------- | ------------------------- | ---------------------- |
| Tailwind class | `mdt-bg-primary`          | Component `className`  |
| CSS variable   | `hsl(var(--mdt-primary))` | Raw CSS, inline styles |

All Tailwind classes in this system carry the **`mdt-`** prefix. A class without that prefix
is not part of this design system.

### ⚠ The CSS-variable form is not one shape

**Read this before writing any `var(--mdt-…)` by hand.** Most colour tokens hold a bare HSL
triplet, not a colour. `--mdt-primary` resolves to `218 63% 7%` — three numbers. Written as
`color: var(--mdt-primary)` that is not a colour, so the browser paints **nothing**: no error, no
warning, no clue. It has to be wrapped —
`color: hsl(var(--mdt-primary))`. Storing the triplet rather than the colour is what buys the
`/ 0.12` alpha syntax the components rely on.

**But 46 of the 336 tokens are not triplets**, and wrapping one of those breaks it just as
silently. What a token holds decides how you write it:

| What it holds             | Count | Write it as                                                            | Which tokens                                                                                                                                              |
| ------------------------- | ----- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **An HSL triplet**        | 240   | `hsl(var(--mdt-border))`<br>`hsl(var(--mdt-border) / 0.12)` with alpha | every ramp step, every semantic pair, and every alias of one                                                                                              |
| **A finished colour**     | 24    | `var(--mdt-badge-success-fill)` — **never** wrapped                    | all `--mdt-badge-*` (`-fill`, `-ink`, `-dot` × 8 tones). Several carry an alpha or a `color-mix`, so they cannot be triplets — see [Theming](#5--theming) |
| **A z-index or an alpha** | 11    | `var(--mdt-z-modal)`                                                   | `--mdt-z-*`, `--mdt-nav-rest-alpha`                                                                                                                       |
| **A shadow**              | 6     | `box-shadow: var(--mdt-shadow-md)`                                     | `--mdt-shadow-*`                                                                                                                                          |
| **A length**              | 2     | `var(--mdt-radius)`                                                    | `--mdt-radius`, `--mdt-toast-width`                                                                                                                       |
| **A font stack**          | 2     | `var(--mdt-font-sans)`                                                 | `--mdt-font-sans`, `--mdt-font-mono`                                                                                                                      |
| **A percentage**          | 1     | `var(--mdt-ai-gradient-via-position)`                                  | —                                                                                                                                                         |

```css
/* ✅ a triplet, wrapped */
border-color: hsl(var(--mdt-border));
box-shadow: 0 0 0 4px hsl(var(--mdt-nudge) / 0.12);

/* ❌ a triplet, bare — paints nothing, silently */
border-color: var(--mdt-border);

/* ✅ a finished colour, bare */
background: var(--mdt-badge-success-fill);

/* ❌ a finished colour, wrapped — invalid, paints nothing */
background: hsl(var(--mdt-badge-success-fill));
```

**Why this is written here (2026-10-15).** The console hit it: `--mdt-nudge` is a triplet
(`→ --mdt-azure-60`, `214 98% 44%`), was used bare, and the halo simply never rendered. The rule
existed only in § 5 Theming, four hundred lines below — beside the badge tokens, which follow the
**opposite** rule. Reading the table above was enough to get it wrong, so the shapes now sit with
the table that introduces them.

**None of this applies to the Tailwind-class form.** `mdt-bg-primary` does the wrapping itself, in
both themes. **If a class can do the job, use the class** — reach for `var()` only in raw CSS or an
inline style, where no class can.

---

## 1 · Semantic colours

**Use these first.** They are the layer that flips automatically between light and dark mode.

Each pairs a surface with the text colour that belongs on it — `primary` with
`primary-foreground`, `card` with `card-foreground`, and so on.

**Two quieter steps of the ink that sits on the primary surface** were added for the ⏎ chip:
`primary-foreground-muted` for a glyph one step off the label, and `primary-foreground-subtle` for
a hairline quieter again. No new colours - both point at ramp steps that already existed.

They have to be tokens rather than the label faded by a percentage, because `primary` **inverts**
between themes: near-black with white ink in light mode, white with black ink in dark. "A tone
softer than the label" is therefore a different direction on each side, which is the same reason
`--mdt-primary-foreground` is a token rather than the word `white`.

### Surfaces

| Token                      | Tailwind                      | Light         | Dark                                                         |
| -------------------------- | ----------------------------- | ------------- | ------------------------------------------------------------ |
| `--mdt-background`         | `mdt-bg-background`           | `white`       | `neutral-160`                                                |
| `--mdt-foreground`         | `mdt-text-foreground`         | `black`       | `neutral-10`                                                 |
| `--mdt-card`               | `mdt-bg-card`                 | `white`       | `neutral-150`                                                |
| `--mdt-card-foreground`    | `mdt-text-card-foreground`    | `black`       | `neutral-10`                                                 |
| `--mdt-popover`            | `mdt-bg-popover`              | `white`       | `neutral-150`                                                |
| `--mdt-popover-foreground` | `mdt-text-popover-foreground` | `black`       | `neutral-10`                                                 |
| `--mdt-inverse`            | `mdt-bg-inverse`              | `neutral-130` | the map's inverse wash (43 57 79 at 90%, on the raised step) |
| `--mdt-inverse-foreground` | `mdt-text-inverse-foreground` | `white`       | the map's tooltip ink (#CAD3E2)                              |

### Actions

| Token                             | Tailwind                                    | Light         | Dark                              |
| --------------------------------- | ------------------------------------------- | ------------- | --------------------------------- |
| `--mdt-primary`                   | `mdt-bg-primary`                            | `black`       | `white`                           |
| `--mdt-primary-foreground`        | `mdt-text-primary-foreground`               | `white`       | `black`                           |
| `--mdt-primary-foreground-muted`  | `mdt-text-primary-foreground-muted`         | `neutral-30`  | `neutral-130`                     |
| `--mdt-primary-foreground-subtle` | `mdt-border-primary-foreground-subtle`      | `neutral-100` | `neutral-50`                      |
| `--mdt-secondary`                 | `mdt-bg-secondary`                          | `neutral-20`  | `neutral-130`                     |
| `--mdt-secondary-foreground`      | `mdt-text-secondary-foreground`             | `black`       | `neutral-10`                      |
| `--mdt-accent`                    | `mdt-bg-accent`                             | `blue-10`     | `blue-90`                         |
| `--mdt-accent-foreground`         | `mdt-text-accent-foreground`                | `blue-50`     | `blue-20`                         |
| `--mdt-muted`                     | `mdt-bg-muted`                              | `neutral-30`  | `neutral-120`                     |
| `--mdt-muted-foreground`          | `mdt-text-muted-foreground`                 | `ink-500`     | `neutral-40`                      |
| `--mdt-muted-foreground-subtle`   | `mdt-text-muted-foreground-subtle`          | `ink-400`     | `neutral-50`                      |
| `--mdt-option-subtext`            | `mdt-text-[hsl(var(--mdt-option-subtext))]` | `neutral-80`  | `#7186A8` (the dark `neutral-60`) |

`--mdt-option-subtext` (2026-10-21) is the description line under an option's name in an open
`Select` list: one step lighter than the name, 4.5:1 or better in both themes. Dark takes its own
step because the dark `neutral-80` is the same hex as the dark `neutral-90`.

### Status

| Token                          | Tailwind                          | Light        | Dark        | Meaning                     |
| ------------------------------ | --------------------------------- | ------------ | ----------- | --------------------------- |
| `--mdt-destructive`            | `mdt-bg-destructive`              | `red-65`     | `red-60`    | Errors, destructive actions |
| `--mdt-destructive-foreground` | `mdt-text-destructive-foreground` | `white`      | `white`     |                             |
| `--mdt-warning`                | `mdt-bg-warning`                  | `orange-50`  | `orange-60` | Warnings, needs attention   |
| `--mdt-warning-foreground`     | `mdt-text-warning-foreground`     | `black`      | `black`     |                             |
| `--mdt-success`                | `mdt-bg-success`                  | `emerald-60` | `green-70`  | Success, confirmation       |
| `--mdt-success-foreground`     | `mdt-text-success-foreground`     | `white`      | `white`     |                             |
| `--mdt-info`                   | `mdt-bg-info`                     | `azure-60`   | `blue-50`   | Information, neutral notice |
| `--mdt-info-foreground`        | `mdt-text-info-foreground`        | `white`      | `black`     |                             |

---

## Feedback surface — the tinted background behind a Toast or a Banner

**No new colours.** Every one of these points at a step on a ramp already listed below. The set
exists so a component can ask for _"the danger tint"_ rather than _"red 10"_ — but it is the same
red 10 a Badge uses.

**`Toast` and `Callout`.** A button or a badge still reaches for `--mdt-success` and friends. The
two share the table through `src/utils/feedback-tones.ts`, so a seventh tone is one edit rather
than two that drift.

**The rule that makes the set work,** borrowed from Org Mgmt's banner: the text stays one colour in
every tone, and only the icon and the border carry it. That rule is what makes six tones read as a
family — not the particular colours.

| Tone    | Background   | Border       | Icon          |
| ------- | ------------ | ------------ | ------------- |
| info    | `blue-05`    | `blue-20`    | `blue-60`     |
| warning | `yellow-05`  | `orange-20`  | `orange-80`   |
| danger  | `red-05`     | `red-20`     | `red-70`      |
| success | `green-05`   | `green-20`   | `green-70`    |
| ai      | `purple-05`  | `purple-20`  | `purple-80`   |
| neutral | `neutral-10` | `neutral-30` | `neutral-130` |

**Every fill is the `05` step**, except neutral where `neutral-10` is the lightest there is. It was
not always so: four of them sat at `10` while `info` sat at `05`, which is why `info` looked right
and the other four looked heavy. `success` was the worst of it — `green-10` is 89% lightness where
the rest of the row is 95–98%, so one tone in six was visibly a block of colour while the others
were a tint.

They are backgrounds behind body text. A fill has one job here, which is to say _"this is a
group"_; the icon and the border are what say which group.

**In dark mode the fills and borders are mixed, not picked.** They are the only ten values in
`globals.css` that do not point at a ramp step, and they are an exception with a reason: the ramps
have no low-saturation dark step. The `90`s are 17–20% lightness at up to 100% saturation against a
10% page — a slab rather than a tint — and the steps below are 9–10%, level with the page or darker,
which reads as a hole. These sit at 13–18% lightness and 38–55% saturation, which is the band that
does not exist.

**See `MISSING-TOKENS.md` § 11** for the full record, including what was tried instead and what
would retire them: one more step per hue's ramp, at which point these ten go back to being
`var(--mdt-blue-dark)` and friends.

**`ai` draws a gradient mark, not a Lucide glyph.** It is the one tone that is a brand rather than
a status — see `AiMark` and the `--mdt-ai-gradient-*` tokens.

### The AI gradient

| Token                            | Value         |                       |
| -------------------------------- | ------------- | --------------------- |
| `--mdt-ai-gradient-from`         | `206 99% 65%` | `#4DB2FE`             |
| `--mdt-ai-gradient-via`          | `263 97% 55%` | `#721DFC`             |
| `--mdt-ai-gradient-to`           | `306 95% 52%` | `#F910E2`             |
| `--mdt-ai-gradient-via-position` | `25%`         | where the violet sits |

**These are three colours the palette did not have, and that is deliberate.** The rule against
adding colours exists so nobody has to ask _"which green"_ — a gradient answers a different
question, because it is a mark rather than a surface. Nothing may reach for these to paint a
background, a border or a piece of text; they exist so the AI mark is the same mark everywhere it
appears. Both marks the design owner supplied carried this same ramp, which is what made it a
pattern worth saving rather than two one-off fills.

The same in both themes. A brand mark that changed colour with the theme would be two marks.

Plus two shared: `--mdt-feedback-title` (`neutral-150`) and `--mdt-feedback-text` (`neutral-130`).

Tailwind classes follow the same shape: `mdt-bg-feedback-success-bg`,
`mdt-border-feedback-success-border`, `mdt-text-feedback-success-icon`.

**Dark mode** uses the deep end of the same ramps, at the steps `Badge` already uses — so a dark
toast and a dark badge belong to each other.

---

## Chart palette — the marks on a chart (added 2026-10-28)

**Ten new colours, and the design owner asked for them.** Pranjal, 2026-10-15, on Agent Fleet Health:
_"why are you not using the colors which were given in artifact"_ — the Health mock's palette,
checked for colour-blind readers in both themes, with the light amber two steps lighter than the
mock's (_"i think yellow we can go 1-2 lower"_). The console carried them in its own token file
until the charts that wear them moved here (`Chart`, `KpiGauge` `tone` and `shape="zones"`). No ramp
step carries any of them — the nearest sit 12 to 54 apart in RGB — so, like the AI gradient, they are
their own small set rather than names pointing at a ramp.

**Marks only.** A bar, a column, a block, a line, a gauge's fill or zone, a heat cell. Never a page
surface, a border or a run of text — those keep the semantic tokens.

| Token                   | Light                 | Dark                  | Job                                                    |
| ----------------------- | --------------------- | --------------------- | ------------------------------------------------------ |
| `--mdt-chart-good`      | `#14804A`             | `#34A88A`             | a mark's status: good                                  |
| `--mdt-chart-warn`      | `#DDA41E`             | `#C2862C`             | a mark's status: caution (2.18:1 on white — see below) |
| `--mdt-chart-crit`      | `#C42B3A`             | `#E14C72`             | a mark's status: critical                              |
| `--mdt-chart-info`      | `#2B74D6`             | `#4C8FE6`             | a neutral magnitude line                               |
| `--mdt-chart-bar`       | `#5F91E4`             | `#4C8FE6`             | a count bar                                            |
| `--mdt-chart-s1` … `s5` | `#F1F6FE` → `#5F91E4` | `#0F1D33` → `#2F62AA` | how far from the whole, lighter is better              |

**The amber is under 3:1 on white**, so a chart that uses it always carries a legend or a one-line
hover with the numbers — the colour is never the only way to read the mark. Dark keeps the mock's
amber; any lighter one fails the colour-blind check on the dark ground.

All ten are HSL triplets (`hsl(var(--mdt-chart-good))`). Light is in `:root`; dark is the explicit
map in `scripts/theme-dark.cjs`, generated into the dark block like every other colour.

---

## The series palette — the Default chart theme (added 2026-12-10)

**Twenty-five more names, and the design owner ruled them.** Nirav, 2026-12-10, after reading how
Atlassian, Dynatrace and Uber build theirs: three chart _themes_ — **Default** (this one), **Calm**
and **Lively** — each with eight series colours and its own magnitude scales. Default ships first
because it breaks no existing rule.

**The ten above answer "how good" and "how much". These eight answer "which one."** They carry no
verdict and never will.

| Token                         | Light                 | Dark                  | Job                                    |
| ----------------------------- | --------------------- | --------------------- | -------------------------------------- |
| `--mdt-chart-categorical-1`   | `#4F5BC4` indigo-60   | `#6474DF`             | series one                             |
| `--mdt-chart-categorical-2`   | `#E354A7` magenta-50  | `#FF6FC0`             | series two                             |
| `--mdt-chart-categorical-3`   | `#659D25` lime-60     | `#7DB643`             | series three                           |
| `--mdt-chart-categorical-4`   | `#A14301` rust        | `#BC5B27`             | series four                            |
| `--mdt-chart-categorical-5`   | `#A275FD` violet      | `#B699FF`             | series five                            |
| `--mdt-chart-categorical-6`   | `#006453` teal        | `#287B69`             | series six — only past five series     |
| `--mdt-chart-categorical-7`   | `#0A95CB` cyan        | `#4EACCC`             | series seven — only past five series   |
| `--mdt-chart-categorical-8`   | `#A23679` plum        | `#BD4F91`             | series eight — only past five series   |
| `--mdt-chart-quiet`           | `#CAD3E2` neutral-40  | `#485975`             | a de-emphasised mark on the card       |
| `--mdt-chart-neutral`         | `#8FA0BD` neutral-50  | `#6A7FA0`             | the same, against other marks          |
| `--mdt-chart-seq-a-1` … `a-5` | `#F1F6FE` → `#5F91E4` | `#0F1D33` → `#2F62AA` | magnitude, blue — aliases of `s1`…`s5` |
| `--mdt-chart-seq-b-1` … `b-5` | `#FDF3EF` → `#D47444` | `#2F1508` → `#9B4616` | magnitude, rust                        |

**Three of the eight are steps we already ship** (`indigo-60`, `magenta-50`, `lime-60`), named here
so a chart never reaches for a raw ramp step. **Five are new values**, placed where the Category
families leave the wheel empty — the warm side is all status ramps, so it never goes quiet. The two
greys are **aliases, not new colours**: the charts were already painting those two steps directly.

**Two rules, and they are the whole of it.**

1. **Assign in order, never cycle.** The first series is `categorical-1`, the second
   `categorical-2`. A ninth is never a generated hue — it folds into "Other", or the chart becomes
   small multiples. Colour follows the entity, never its rank: a filter that removes a series must
   not repaint the survivors.
2. **Never mix these with status.** A chart that shows `chart-crit` beside `categorical-4` teaches
   people that colour means two different things, and the reserved set stops meaning anything.

**Measured, not asserted.** All 28 pairs separate by ΔE 15.1 or better in OKLab, in both themes
(colour-blind ΔE 7.1, inside the band that is legal with labels). Every value clears 3:1 against its
own surface; the lowest is 3.23:1.

**The dark values are not the ramps' dark steps**, and that is the one surprising thing here. The
Category generation collapses eleven steps onto four near-white pastels sitting ΔE 2.1 apart, which
cannot carry eight series — that gap is why `MISSING-TOKENS.md` had an entry for it. Dark is the
light set lifted by a constant `+0.08` in OKLab lightness, which keeps the light palette's own tonal
order and so keeps the two themes reading as one family. Slots 6 and 7 are hand-picked instead: the
plain lift put dark teal and dark cyan at a colour-blind ΔE of 4.3.

**Why two magnitude scales and not three.** At the two steps where hue still does any work, blue +
rust separate by ΔE 18.3; adding a third drops the worst pair to 13.3. `seq-a` is the blue ramp
`s1`…`s5` under a second name so both scales are addressed the same way; the old names stay because
`check:api` never lets a published name leave.

---

## The Calm chart theme (added 2026-12-10)

**Eighteen more names.** The second of the three themes, and the one Dynatrace's charts are the
reference for. It is the same eight slots and the same two magnitude scales as Default — what
changes is that **chroma is held between 0.095 and 0.118 in OKLch across all eight**, so no one
series shouts over its neighbours. That band is the theme.

| Token                              | Light                 | Dark                  | Job             |
| ---------------------------------- | --------------------- | --------------------- | --------------- |
| `--mdt-chart-calm-1`               | `#A7586B` clay        | `#D58194`             | series one      |
| `--mdt-chart-calm-2`               | `#2F5A0B` fern        | `#558339`             | series two      |
| `--mdt-chart-calm-3`               | `#CF825A` sand        | `#FEAD84`             | series three    |
| `--mdt-chart-calm-4`               | `#01568C` steel       | `#397FB8`             | series four     |
| `--mdt-chart-calm-5`               | `#37A19E` teal        | `#68CDC9`             | series five     |
| `--mdt-chart-calm-6`               | `#703559` mauve       | `#9B5C81`             | series six      |
| `--mdt-chart-calm-7`               | `#797604` olive       | `#A2A041`             | series seven    |
| `--mdt-chart-calm-8`               | `#7A77BC` iris        | `#A3A1EA`             | series eight    |
| `--mdt-chart-calm-seq-a-1` … `a-5` | `#FDF2F4` → `#D56B85` | `#2F131A` → `#9C3E58` | magnitude, clay |
| `--mdt-chart-calm-seq-b-1` … `b-5` | `#EDF8F8` → `#00A7A4` | `#002322` → `#00726F` | magnitude, teal |

**A theme is an attribute, not a prop.** `data-chart-theme="calm"` on any ancestor of a chart
points every `--mdt-chart-categorical-*` and `--mdt-chart-seq-*` slot inside it at Calm's own
values. **No chart component changes to gain a theme.** The Default theme needs no attribute, which
is what makes it the default.

The switch is deliberately **not** nested inside `[data-theme='dark']`, and does not need to be:
`--mdt-chart-calm-*` carries its own dark value from the generated block, so one rule serves both
themes and nothing has to match "dark AND calm" on the same element.

**Measured, and one number is under its floor.** The worst of the 28 pairs is **ΔE 14.1** against
the 15 normal-vision floor. That is the price of the chroma band: with chroma near-constant,
separation has to come from lightness and hue alone. It was **chosen rather than missed** — a
six-colour Calm set does clear 15, and it was offered on 2026-12-10 and declined, because a theme
that cannot carry eight series is not the same theme. Colour-blind separation is _better_ than
Default's, at 9.0 against 7.1, and every value clears 3:1 on its own surface in both themes. Calm
charts owe a legend and direct labels, which is the debt every chart here already carries.

**Dark is a constant lift, but not the same constant: `+0.138`, against Default's `+0.08`.** The
constant is a property of where a theme's light band sits, not a universal. Calm's light band
bottoms at L 0.419 against Default's 0.449.

**Which dark surface matters, because the two disagree.** `--mdt-card` is `#07101F` in dark; a card
that sits on top of another, `--mdt-surface-raised`, is `#172336`. **Charts appear on both.** At
`+0.08` the Calm set clears the 3:1 mark floor on the card by a margin of **0.02** at mauve, and
**fails it on a raised surface**, where fern, steel and mauve measure 2.74, 2.90 and 2.50:1.

Lifting **only those three** was measured and rejected: it pulls mauve into clay and takes the whole
set from ΔE 14.2 to 9.9. Lifted together the set holds at ΔE 14.0 and CVD 9.2, and measures 3.85:1
on the card and 3.19:1 on a raised surface — **more headroom than the Default theme's own 3.74 and
3.10** — with nothing on the gamut edge.

**Why two scales and not eight, one per series colour.** Two reasons, and the second is the hard
one. Nothing asks for eight: a series colour answers "which one" and a chart can have eight of
those, but a scale answers "how much" and a chart has one measure, occasionally two. And eight
could not be told apart anyway — all eight Calm hues were built into scales on this curve and
measured at the two steps where hue still does any work, and **15 of the 28 pairs fall under ΔE
15**: clay against mauve is **3.4**, fern against olive 4.5, steel against iris 6.3. The Default
theme has the same count, where magenta against plum is **ΔE 0.3**. The cause is structural — a
scale spends its lightness on magnitude, so hue is all that is left to separate two of them, and at
the light end every scale converges on near-white whatever its hue.

**Clay and teal are picked for separation, not for ramp quality.** Clay+teal measures 19.0, which is
effectively the best pair Calm has (olive+iris is 19.1). Teal pays for it: it is the one hue of the
eight that cannot hold the curve's top chroma, tracking exactly for steps 1–4 and falling 0.023
short at step 5, where `#00A7A4` sits on the sRGB gamut edge. Every other hue holds the curve to
within 0.001.

**Both scales ride the Default theme's own curve** — the mean of its blue and rust lightness and
chroma curves, at the clay and teal hues — so every scale in the library behaves identically and
differs only in hue. Clay against teal separates by ΔE 24.8 at the top step and 2.4 at the
lightest, the same shape as Default's own two (25.9 and 2.3): two ramps that both start near-white
must meet there, and a scale is read against its own neighbours.

---

## Sizes

| Token               | Tailwind      | Value   | Meaning                                                                                                                                     |
| ------------------- | ------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `--mdt-toast-width` | `mdt-w-toast` | `356px` | How wide a toast is. The promotional toast sits on its own layer outside the toaster, so both read the width from here or they drift apart. |

> **The only size token in the system.** Everything else uses Tailwind's default scale — see
> [`MISSING-TOKENS.md`](./MISSING-TOKENS.md), where spacing and type scale are both listed as
> categories with no tokens at all.

### Controls

| Token           | Tailwind             | Light        | Dark                     | Used for                                                        |
| --------------- | -------------------- | ------------ | ------------------------ | --------------------------------------------------------------- |
| `--mdt-border`  | `mdt-border-border`  | `neutral-40` | `neutral-90`             | The edge that outlines a control                                |
| `--mdt-divider` | `mdt-border-divider` | `neutral-20` | `neutral-20` (`#1D2A3E`) | The hairline that separates: card and table edges, drawer rules |
| `--mdt-input`   | `mdt-border-input`   | `neutral-40` | `neutral-90`             | Form field borders                                              |
| `--mdt-ring`    | `mdt-ring-ring`      | `azure-60`   | `neutral-50`             | Focus rings                                                     |

`--mdt-divider` is Nirav's, 2026-12-10: the console draws its hairlines in neutral-20 while the
library's `--mdt-border` is neutral-40, so the hairline got its own name instead of fourteen files
repeating a primitive. No new colour - it points at `neutral-20` in both themes.

---

## 2 · Primitive colours

The raw palette. **Reach for these only when no semantic token fits** — they do not change
between light and dark mode.

### Core

| Token         | Tailwind       | HSL          | Hex       |
| ------------- | -------------- | ------------ | --------- |
| `--mdt-white` | `mdt-bg-white` | `0 0% 100%`  | `#FFFFFF` |
| `--mdt-black` | `mdt-bg-black` | `218 63% 7%` | —         |

### Neutral — 16 steps

The backbone of the system. Surfaces, borders, and text.

| Token               | Tailwind             | Hex       |                |
| ------------------- | -------------------- | --------- | -------------- |
| `--mdt-neutral-10`  | `mdt-bg-neutral-10`  | `#F6F9FC` | Lightest       |
| `--mdt-neutral-20`  | `mdt-bg-neutral-20`  | `#ECF1F9` |                |
| `--mdt-neutral-30`  | `mdt-bg-neutral-30`  | `#E3E8F2` |                |
| `--mdt-neutral-40`  | `mdt-bg-neutral-40`  | `#CAD3E2` | Default border |
| `--mdt-neutral-50`  | `mdt-bg-neutral-50`  | `#8E9FBC` |                |
| `--mdt-neutral-60`  | `mdt-bg-neutral-60`  | `#7186A8` |                |
| `--mdt-neutral-70`  | `mdt-bg-neutral-70`  | `#697FA0` |                |
| `--mdt-neutral-80`  | `mdt-bg-neutral-80`  | `#5A6D8C` |                |
| `--mdt-neutral-90`  | `mdt-bg-neutral-90`  | `#516381` |                |
| `--mdt-neutral-100` | `mdt-bg-neutral-100` | `#485975` | Muted text     |
| `--mdt-neutral-110` | `mdt-bg-neutral-110` | `#2B394F` |                |
| `--mdt-neutral-120` | `mdt-bg-neutral-120` | `#243147` |                |
| `--mdt-neutral-130` | `mdt-bg-neutral-130` | `#1D2A3E` |                |
| `--mdt-neutral-140` | `mdt-bg-neutral-140` | `#172336` |                |
| `--mdt-neutral-150` | `mdt-bg-neutral-150` | `#111C2C` | Dark card      |
| `--mdt-neutral-160` | `mdt-bg-neutral-160` | `#0B1628` | Darkest        |

### Red — destructive / error

| Token           | Tailwind         | Hex       |                        |
| --------------- | ---------------- | --------- | ---------------------- |
| `--mdt-red-05`  | `mdt-bg-red-5`   | `#fef5f5` |                        |
| `--mdt-red-10`  | `mdt-bg-red-10`  | `#feecec` |                        |
| `--mdt-red-20`  | `mdt-bg-red-20`  | `#fccfcf` |                        |
| `--mdt-red-30`  | `mdt-bg-red-30`  | `#f6b1b1` |                        |
| `--mdt-red-40`  | `mdt-bg-red-40`  | `#f58a8a` |                        |
| `--mdt-red-50`  | `mdt-bg-red-50`  | `#ec5b5b` | Primary red            |
| `--mdt-red-60`  | `mdt-bg-red-60`  | `#db132a` | Dark-mode destructive  |
| `--mdt-red-65`  | `mdt-bg-red-65`  | `#c72323` | Light-mode destructive |
| `--mdt-red-70`  | `mdt-bg-red-70`  | `#ad1111` |                        |
| `--mdt-red-80`  | `mdt-bg-red-80`  | `#750c0c` |                        |
| `--mdt-red-90`  | `mdt-bg-red-90`  | `#4a090b` |                        |
| `--mdt-red-100` | `mdt-bg-red-100` | `#310c0c` |                        |

### Orange — warning

| Token              | Tailwind            | Hex       |                               |
| ------------------ | ------------------- | --------- | ----------------------------- |
| `--mdt-orange-05`  | `mdt-bg-orange-5`   | `#fdf7f4` |                               |
| `--mdt-orange-10`  | `mdt-bg-orange-10`  | `#fef5ee` |                               |
| `--mdt-orange-20`  | `mdt-bg-orange-20`  | `#ffe8cc` |                               |
| `--mdt-orange-30`  | `mdt-bg-orange-30`  | `#ffd199` |                               |
| `--mdt-orange-40`  | `mdt-bg-orange-40`  | `#ffbb66` |                               |
| `--mdt-orange-50`  | `mdt-bg-orange-50`  | `#ff8329` | Primary orange, light warning |
| `--mdt-orange-60`  | `mdt-bg-orange-60`  | `#ff6600` | Dark-mode warning             |
| `--mdt-orange-65`  | `mdt-bg-orange-65`  | `#e65c00` |                               |
| `--mdt-orange-70`  | `mdt-bg-orange-70`  | `#cc5200` |                               |
| `--mdt-orange-80`  | `mdt-bg-orange-80`  | `#993d00` |                               |
| `--mdt-orange-90`  | `mdt-bg-orange-90`  | `#662900` |                               |
| `--mdt-orange-100` | `mdt-bg-orange-100` | `#331400` |                               |

### Yellow — caution

| Token              | Tailwind            | Hex       |
| ------------------ | ------------------- | --------- |
| `--mdt-yellow-05`  | `mdt-bg-yellow-5`   | `#fffbf0` |
| `--mdt-yellow-10`  | `mdt-bg-yellow-10`  | `#fff6d9` |
| `--mdt-yellow-20`  | `mdt-bg-yellow-20`  | `#ffecb3` |
| `--mdt-yellow-30`  | `mdt-bg-yellow-30`  | `#ffe28c` |
| `--mdt-yellow-40`  | `mdt-bg-yellow-40`  | `#ffd866` |
| `--mdt-yellow-50`  | `mdt-bg-yellow-50`  | `#ffce40` |
| `--mdt-yellow-60`  | `mdt-bg-yellow-60`  | `#f5c71a` |
| `--mdt-yellow-70`  | `mdt-bg-yellow-70`  | `#ccab00` |
| `--mdt-yellow-80`  | `mdt-bg-yellow-80`  | `#998000` |
| `--mdt-yellow-90`  | `mdt-bg-yellow-90`  | `#665600` |
| `--mdt-yellow-100` | `mdt-bg-yellow-100` | `#332b00` |

### Green — success

| Token             | Tailwind           | Hex       |                      |
| ----------------- | ------------------ | --------- | -------------------- |
| `--mdt-green-05`  | `mdt-bg-green-5`   | `#e6f7f0` |                      |
| `--mdt-green-10`  | `mdt-bg-green-10`  | `#ccefe0` |                      |
| `--mdt-green-20`  | `mdt-bg-green-20`  | `#99dfc2` |                      |
| `--mdt-green-30`  | `mdt-bg-green-30`  | `#66cfa3` |                      |
| `--mdt-green-40`  | `mdt-bg-green-40`  | `#33bf85` |                      |
| `--mdt-green-50`  | `mdt-bg-green-50`  | `#37b97d` | Primary green        |
| `--mdt-green-60`  | `mdt-bg-green-60`  | `#2b9a69` |                      |
| `--mdt-green-70`  | `mdt-bg-green-70`  | `#248055` | Success, both themes |
| `--mdt-green-80`  | `mdt-bg-green-80`  | `#1b6040` |                      |
| `--mdt-green-90`  | `mdt-bg-green-90`  | `#12402b` |                      |
| `--mdt-green-100` | `mdt-bg-green-100` | `#092015` |                      |

### Blue — info / accent

| Token            | Tailwind          | Hex       |                    |
| ---------------- | ----------------- | --------- | ------------------ |
| `--mdt-blue-05`  | `mdt-bg-blue-5`   | `#f0f6ff` |                    |
| `--mdt-blue-10`  | `mdt-bg-blue-10`  | `#e8f1ff` | Light accent       |
| `--mdt-blue-20`  | `mdt-bg-blue-20`  | `#a8c8ff` | Dark accent text   |
| `--mdt-blue-30`  | `mdt-bg-blue-30`  | `#85b3ff` |                    |
| `--mdt-blue-40`  | `mdt-bg-blue-40`  | `#619eff` |                    |
| `--mdt-blue-50`  | `mdt-bg-blue-50`  | `#3d7dff` | Primary blue, info |
| `--mdt-blue-55`  | `mdt-bg-blue-55`  | `#2970ff` |                    |
| `--mdt-blue-60`  | `mdt-bg-blue-60`  | `#0052ff` |                    |
| `--mdt-blue-65`  | `mdt-bg-blue-65`  | `#0047e6` |                    |
| `--mdt-blue-70`  | `mdt-bg-blue-70`  | `#003dcc` |                    |
| `--mdt-blue-80`  | `mdt-bg-blue-80`  | `#002e99` |                    |
| `--mdt-blue-90`  | `mdt-bg-blue-90`  | `#001f66` | Dark accent        |
| `--mdt-blue-100` | `mdt-bg-blue-100` | `#000f33` |                    |

### Purple — creative / premium

| Token              | Tailwind            | Hex       |
| ------------------ | ------------------- | --------- |
| `--mdt-purple-05`  | `mdt-bg-purple-5`   | `#f8f3ff` |
| `--mdt-purple-10`  | `mdt-bg-purple-10`  | `#f0e6ff` |
| `--mdt-purple-20`  | `mdt-bg-purple-20`  | `#e1ccff` |
| `--mdt-purple-30`  | `mdt-bg-purple-30`  | `#d1b3ff` |
| `--mdt-purple-40`  | `mdt-bg-purple-40`  | `#c299ff` |
| `--mdt-purple-50`  | `mdt-bg-purple-50`  | `#b380ff` |
| `--mdt-purple-60`  | `mdt-bg-purple-60`  | `#a366ff` |
| `--mdt-purple-70`  | `mdt-bg-purple-70`  | `#8a4dff` |
| `--mdt-purple-80`  | `mdt-bg-purple-80`  | `#6633cc` |
| `--mdt-purple-90`  | `mdt-bg-purple-90`  | `#442299` |
| `--mdt-purple-100` | `mdt-bg-purple-100` | `#221166` |

### Category colours — five families that carry no meaning (added 2026-09-10)

**`indigo` · `teal` · `magenta` · `cyan` · `lime`** — 11 steps each (`05` … `100`), **55 tokens**,
light and dark, same ladder shape as every ramp above.

**These exist so a source chip or a letter avatar can be coloured without saying anything.** Reach
for a status hue and a thing accidentally reads as success, warning or danger; these hues mean
nothing, which is the point. Before them, chip colours were typed by hand into the chip code because
the palette had nothing to point at.

| Family    | Anchor                       | Where it came from   | Text shade |
| --------- | ---------------------------- | -------------------- | ---------- |
| `indigo`  | `--mdt-indigo-60` `#4f5bc4`  | the LDAP source chip | `-70`      |
| `teal`    | `--mdt-teal-60` `#31bfb0`    | the SCIM source chip | `-80`      |
| `magenta` | `--mdt-magenta-60` `#e02495` | a third source       | `-80`      |
| `cyan`    | `--mdt-cyan-60` `#0f91bd`    | —                    | `-80`      |
| `lime`    | `--mdt-lime-60` `#659d25`    | —                    | `-80`      |

**The anchor shades are exactly the values those chips already painted**, so nothing on screen moved
when they landed. Purely additive — not one existing shade was touched.

**Each family publishes a text shade: the lightest step that still reads 4.5:1 on its own `-10`
tint.** It is not the same step for every family, because a bright hue cannot carry text at a middle
shade — indigo manages `-70`, the other four need `-80`. Use the family's own number; do not assume
`-70`.

For a toned **letter avatar**, prefer `Avatar`'s own `tone` prop (`slate` `blue` `green` `amber`
`rose` `purple`, hashed stable per identity) and the 12 `--mdt-avatar-<tone>-fill` / `-ink` tokens
behind it. These five families are for **chips and tags**, where the set of categories is open-ended.

---

### Console foundation colours (added 2026-09-03, names provisional)

The merged console's text and accent colours, added as new steps with their values untouched so the
console and the library share one palette. They sit outside the ramps above on purpose: the greys
are near-neutral where `neutral` leans blue, and the blue and green are different hues from `blue`
and `green`. The console files the same values under `neutral-70` / `blue-60` / `green-60` in its
own overrides; which naming wins is Nirav's call.

| Token              | Class                 | Hex       | Used for                                                     |
| ------------------ | --------------------- | --------- | ------------------------------------------------------------ |
| `--mdt-ink-400`    | `mdt-text-ink-400`    | `#9B9EAA` | Quiet headings. 2.67:1 on white, a deliberate exception      |
| `--mdt-ink-500`    | `mdt-text-ink-500`    | `#727283` | Muted text, the new `muted-foreground`. 4.72:1 on white      |
| `--mdt-azure-60`   | `mdt-text-azure-60`   | `#0262DE` | Interactive blue, the new `info` and `ring`. 5.52:1 on white |
| `--mdt-emerald-60` | `mdt-text-emerald-60` | `#34A853` | Success green, the new `success`. 3.06:1 as text on white    |

---

## 3 · Radius

One base value; the smaller steps are derived from it.

| Token          | Tailwind         | Value          |
| -------------- | ---------------- | -------------- |
| `--mdt-radius` | `mdt-rounded-lg` | `0.5rem` (8px) |
| derived        | `mdt-rounded-md` | `radius − 2px` |
| derived        | `mdt-rounded-sm` | `radius − 4px` |

Change `--mdt-radius` and the whole system re-rounds together.

---

## 3a · Elevation

How far off the page a surface sits. Pick by **what the thing is**, not by how strong you want it
to look — that is what keeps a dropdown in one product matching a dropdown in another.

| Token               | Tailwind          | Use for                                  |
| ------------------- | ----------------- | ---------------------------------------- |
| `--mdt-shadow-none` | `mdt-shadow-none` | Flat, on-surface                         |
| `--mdt-shadow-xs`   | `mdt-shadow-xs`   | Subtle lift — inputs, toggles            |
| `--mdt-shadow-sm`   | `mdt-shadow-sm`   | Raised — buttons, cards                  |
| `--mdt-shadow-md`   | `mdt-shadow-md`   | Floating — dropdowns, popovers, tooltips |
| `--mdt-shadow-lg`   | `mdt-shadow-lg`   | Overlay — dialogs, sheets                |
| `--mdt-shadow-xl`   | `mdt-shadow-xl`   | Peak — toasts, command palette           |

**Dark mode is not the same shadow.** A black shadow at 10% opacity is invisible on a dark surface,
so each token carries a second definition in the dark block: the same geometry at roughly four times
the opacity, **plus a hairline light edge** baked in as a `0 0 0 1px` ring.

That ring is part of the token deliberately. It means no component has to remember to add a border
in dark mode, and no component can forget — asking for `mdt-shadow-md` gets the right treatment in
both themes. `none` stays truly none: flat means flat, with no edge.

---

## 3b · Layering

Which floating thing wins when two are open at once. Before these existed, almost everything used
`z-50` and the winner was decided by DOM order rather than by intent.

| Token              | Tailwind         | Layer                          |
| ------------------ | ---------------- | ------------------------------ |
| `--mdt-z-base`     | `mdt-z-base`     | Page content                   |
| `--mdt-z-sticky`   | `mdt-z-sticky`   | Sticky headers, table headers  |
| `--mdt-z-overlay`  | `mdt-z-overlay`  | Dialog / Sheet backdrop        |
| `--mdt-z-modal`    | `mdt-z-modal`    | Dialog, Sheet                  |
| `--mdt-z-dropdown` | `mdt-z-dropdown` | Select, Combobox, DropdownMenu |
| `--mdt-z-popover`  | `mdt-z-popover`  | Popover, HoverCard             |
| `--mdt-z-tooltip`  | `mdt-z-tooltip`  | Tooltip                        |
| `--mdt-z-toast`    | `mdt-z-toast`    | Toast — always on top          |

**Yes, a tooltip sits above a modal.** Anything triggered _from_ something else must render above
it, or it gets clipped by the very surface that opened it — a `Select` inside a `Dialog` is the
everyday case. That is why `dropdown`, `popover` and `tooltip` all sit above `modal`.

`toast` is last because a toast reports on the whole application, not on whatever is open.

---

## 3c · Spacing

Twenty steps. **The number is a ratio to the 4px base, not a position in a list** — `space-100` is
4px, `space-050` is half of it, `space-200` is twice. That is the one kind of number the naming
ruling lets a consumer see: a position-number means a different thing in every family it appears
in and cannot take a new step without renaming its neighbours; a ratio means the same thing
everywhere and can.

| Token              | Tailwind utility   | Value      | px  | Uses | Replaces |
| ------------------ | ------------------ | ---------- | --- | ---- | -------- |
| `--mdt-space-0`    | `mdt-p-space-0`    | `0rem`     | 0   | 243  | `p-0`    |
| `--mdt-space-050`  | `mdt-p-space-050`  | `0.125rem` | 2   | 107  | `p-0.5`  |
| `--mdt-space-100`  | `mdt-p-space-100`  | `0.25rem`  | 4   | 256  | `p-1`    |
| `--mdt-space-150`  | `mdt-p-space-150`  | `0.375rem` | 6   | 176  | `p-1.5`  |
| `--mdt-space-200`  | `mdt-p-space-200`  | `0.5rem`   | 8   | 868  | `p-2`    |
| `--mdt-space-250`  | `mdt-p-space-250`  | `0.625rem` | 10  | 137  | `p-2.5`  |
| `--mdt-space-300`  | `mdt-p-space-300`  | `0.75rem`  | 12  | 470  | `p-3`    |
| `--mdt-space-350`  | `mdt-p-space-350`  | `0.875rem` | 14  | 36   | `p-3.5`  |
| `--mdt-space-400`  | `mdt-p-space-400`  | `1rem`     | 16  | 623  | `p-4`    |
| `--mdt-space-500`  | `mdt-p-space-500`  | `1.25rem`  | 20  | 77   | `p-5`    |
| `--mdt-space-600`  | `mdt-p-space-600`  | `1.5rem`   | 24  | 231  | `p-6`    |
| `--mdt-space-800`  | `mdt-p-space-800`  | `2rem`     | 32  | 95   | `p-8`    |
| `--mdt-space-1000` | `mdt-p-space-1000` | `2.5rem`   | 40  | 11   | `p-10`   |
| `--mdt-space-1200` | `mdt-p-space-1200` | `3rem`     | 48  | 13   | `p-12`   |
| `--mdt-space-1600` | `mdt-p-space-1600` | `4rem`     | 64  | 12   | `p-16`   |
| `--mdt-space-2000` | `mdt-p-space-2000` | `5rem`     | 80  | 3    | `p-20`   |

The **Uses** column is what the components actually do, counted on padding, margin and gap across
every `.tsx` under `src/components`. Sixteen steps cover 3,358 of 3,387. The step was not designed;
it was already there without a name.

**Every value is byte-for-byte what the Tailwind step it replaces compiles to**, which is what
makes converting a component a no-op. Verified against the published `dist/styles.css` — old
classes beside new, light, dark, and at a 20px root font size — because rem is the load-bearing
part: a px scale would pass a pixel comparison at the default font size and then pin every gap in
the library while an enlarged reader's text grew around it.

**The utility carries the `space-` namespace on purpose.** Tailwind's own numbers are a ratio to
4px and these are a ratio to 8px, so a bare `mdt-p-100` would read as 400px to anyone who knows
Tailwind and as 8px to anyone who knows this scale. Four extra characters buy a name with one
meaning.

**Tailwind's own steps are kept, not replaced.** `mdt-p-2` still works and still means 8px. 3,387
uses are not a migration for one change, and since both vocabularies name the same pixels they
cannot disagree.

**Not themed.** 8px is 8px in light, in dark, and under any brand theme that arrives, so these sit
in `:root` and the generated dark block does not touch them — a test asserts that it does not. What
they buy instead is **discoverability**: before them, a consumer reading the published stylesheet
found 344 colour tokens and nothing else, and would have correctly concluded there was no spacing
system.

**Sizing is not spacing and is not in here.** `h-5`, `w-6` and `size-3` read Tailwind's spacing key
too, but a control's height belongs to a sizing scale nobody has ruled yet.

**Three files have to agree and none can import the others** — the CSS declarations, the Tailwind
key, and the class merger's length list. `src/styles/spacing.ts` is the one list they are all
generated from, and `src/styles/spacing.test.ts` fails when `globals.css` drifts from it. Without
the merger entry, `cn('mdt-p-space-100', 'mdt-p-space-400')` would keep **both** classes and the
browser would apply the alphabetical winner — the same defect that rendered a `color="error"`
button black, arriving by a different door. Measured before and after, not assumed.

**Migrated so far:** Badge (gap and padding, all three sizes plus the icon-only reset).

---

## 4 · Typography

| Token             | Tailwind        | Stack                                                       |
| ----------------- | --------------- | ----------------------------------------------------------- |
| `--mdt-font-sans` | `mdt-font-sans` | Inter, then the system UI stack — the library loads no font |
| `--mdt-font-mono` | `mdt-font-mono` | JetBrains Mono, `ui-monospace`, Fira Code, Consolas         |

Consumers can override either variable to apply their own brand typeface.

---

## 5 · Theming

Light mode is defined on `:root`. Dark mode is defined on `[data-theme='dark']`.

```html
<html data-theme="dark">
  <!-- every colour token flips automatically -->
</html>
```

**The dark block is generated, never edited by hand** (since 2026-09-26). Its source is the colour
map, `scripts/dark-theme/tokens.cjs` — the finalised tokens of 2026-09-24, named in Atlassian's
grammar (`color.text.*`, `elevation.surface.*`, `color.border.*`, `component.nav.*`…) with a light
and a dark value for every job. `node scripts/theme-dark.cjs` rewrites the block in `globals.css`
from it; `node scripts/theme-dark.cjs --check` fails when the file is behind the map. To change a
dark colour, change the map and regenerate.

In dark the whole ramp moves, not only the semantic layer: the map gives every step of every hue a
dark value (`neutral-10` is the sunken canvas, `neutral-150` the reading ink, the `-05`/`-10` steps
of each hue a tinted chip on the raised surface), so a component that reaches for a ramp step still
lands on the right ground. No component carries a `dark:` utility any more (2026-09-26: the last ones
were retired family by family, each proven pixel-identical), and the `.dark` class is gone with them.

The same switch drives the console (`next-gen-ui`, `<html data-theme>` since 2026-09-24), so the
storybook and the product read one dark theme.

**The badge tones are tokens too** (since 2026-09-26): `--mdt-badge-<tone>-fill`, `-ink` and `-dot` for
the eight tones (`neutral`, `slate`, `success`, `warning`, `danger`, `info`, `ai`, `inverse`), 24 in all.
Unlike the rest of the palette they are **full colours, read with `var(--mdt-badge-success-fill)`**, never
`hsl(var(…))`, because several carry an alpha (the inverse dot) or a `color-mix` (the info fill) — they are
the 24 exceptions in [the shape table](#-the-css-variable-form-is-not-one-shape). Light is
declared in `:root`, copied value for value from the badge as Pranjal ruled it on 3 September 2026 (its six
values without a palette name are still flagged there); dark is written into the generated block from the
map's badge tier, and `ai`, which the map's badge table does not name yet, rides the purple ramp as before,
his ruling pending. `badge.css` reads these names and holds no theme rule and no typed-in colour.

---

## 6 · When a token is missing

If you need a value that no token provides:

1. **Stop.** Do not hardcode it, and do not approximate with a nearby token.
2. **Check the semantic layer first** — the token you want may exist under a different name.
3. **Raise it.** A new token is a design decision. It gets added to
   [`src/styles/globals.css`](./src/styles/globals.css) and
   [`tailwind.config.ts`](./tailwind.config.ts) together, then documented here.

A hardcoded value is invisible debt. A missing token is a five-minute conversation.

---

## Token count

**Everything below this line is generated** by `npm run tokens`, which parses `globals.css` and the
component stylesheets. Do not edit it by hand; edit the source and run the command.

This section is the reason the generator exists. It used to be hand-kept, and on 16 December 2026
the repository carried three different answers to "how many tokens are there" at the same time:
**360** shipped (measured from `dist/` by `check:api`), **297** in `CLAUDE.md`, and a third number
here. Its own text admitted "this table is maintained by hand and a hand-kept count drifts", and it
carried three paragraphs of corrections about its own past errors — including **74 tokens absent
from a reference whose entire job is to list them**. A hand-kept index aimed at a machine is worse
than none, because a machine cannot smell that it is stale.

`tokens.json` beside this file is the same data, machine-readable. That is the one an agent should
read.

<!-- generated:census:start -->

**413 tokens**, counted by parsing the sources rather than by hand.

| Tier                                        | Families | Tokens  |
| ------------------------------------------- | -------- | ------- |
| Tier 1 · primitive ramps                    | 17       | **147** |
| Tier 2 · semantic                           | 35       | **198** |
| Tier 2 · non-colour scales                  | 7        | **60**  |
| Tier 3 · declared in a component stylesheet | 4        | **8**   |
|                                             |          | **413** |

**Tier 1 · primitive ramps** — `neutral` 16 · `blue` 13 · `orange` 12 · `red` 12 · `cyan` 11 · `green` 11 · `indigo` 11 · `lime` 11 · `magenta` 11 · `purple` 11 · `teal` 11 · `yellow` 11 · `ink` 2 · `azure` 1 · `black` 1 · `emerald` 1 · `white` 1

**Tier 2 · semantic** — `chart` 48 · `badge` 24 · `feedback` 20 · `font` 16 · `avatar` 12 · `nav` 11 · `leading` 9 · `fixed` 7 · `destructive` 6 · `primary` 6 · `ai` 4 · `muted` 3 · `accent` 2 · `card` 2 · `info` 2 · `inverse` 2 · `popover` 2 · `secondary` 2 · `success` 2 · `tracking` 2 · `warning` 2 · `background` 1 · `border` 1 · `divider` 1 · `faint` 1 · `focus` 1 · `foreground` 1 · `input` 1 · `nudge` 1 · `option` 1 · `overlay` 1 · `ring` 1 · `surface` 1 · `tile` 1 · `toast` 1

**Tier 2 · non-colour scales** — `space` 23 · `z` 10 · `radius` 8 · `shadow` 6 · `opacity` 5 · `border-width` 4 · `focus` 4

**Tier 3 · declared in a component stylesheet** — `band` 3 · `chart` 3 · `slider` 1 · `thead` 1

<!-- generated:census:end -->

---

## Every token

<!-- generated:index:start -->

Every token the package declares. Generated, so it cannot drift from the source.

### Non-colour scales — 60

| Token                              | Light                                                                 | Dark                                                                   | Note                                |
| ---------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------- |
| `--mdt-border-width-hairline`      | `1px`                                                                 | _same_                                                                 |                                     |
| `--mdt-border-width-mark`          | `1.5px`                                                               | _same_                                                                 |                                     |
| `--mdt-border-width-none`          | `0`                                                                   | _same_                                                                 |                                     |
| `--mdt-border-width-strong`        | `2px`                                                                 | _same_                                                                 |                                     |
| `--mdt-focus-gap`                  | `2px`                                                                 | _same_                                                                 |                                     |
| `--mdt-focus-halo`                 | `0 0 0 3px hsl(var(--mdt-primary) / 0.08)`                            | _same_                                                                 |                                     |
| `--mdt-focus-halo-danger`          | `0 0 0 3px hsl(var(--mdt-destructive) / 0.14)`                        | _same_                                                                 |                                     |
| `--mdt-focus-width`                | `2px`                                                                 | _same_                                                                 |                                     |
| `--mdt-opacity-busy`               | `0.6`                                                                 | _same_                                                                 |                                     |
| `--mdt-opacity-dimmed`             | `0.65`                                                                | _same_                                                                 |                                     |
| `--mdt-opacity-disabled`           | `0.5`                                                                 | _same_                                                                 |                                     |
| `--mdt-opacity-dragging`           | `0.4`                                                                 | _same_                                                                 |                                     |
| `--mdt-opacity-glyph`              | `0.5`                                                                 | _same_                                                                 |                                     |
| `--mdt-radius`                     | `var(--mdt-radius-200)`                                               | _same_                                                                 |                                     |
| `--mdt-radius-0`                   | `0`                                                                   | _same_                                                                 |                                     |
| `--mdt-radius-100`                 | `0.25rem`                                                             | _same_                                                                 | 4px                                 |
| `--mdt-radius-150`                 | `0.375rem`                                                            | _same_                                                                 | 6px                                 |
| `--mdt-radius-200`                 | `0.5rem`                                                              | _same_                                                                 | 8px                                 |
| `--mdt-radius-250`                 | `0.625rem`                                                            | _same_                                                                 | 10px                                |
| `--mdt-radius-300`                 | `0.75rem`                                                             | _same_                                                                 | 12px                                |
| `--mdt-radius-full`                | `999px`                                                               | _same_                                                                 |                                     |
| `--mdt-shadow-lg`                  | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`  | `0 0 0 1px rgb(255 255 255 / 0.08), 0 10px 15px -3px rgb(0 0 0 / 0.5), |
| 0 4px 6px -4px rgb(0 0 0 / 0.5)`   |                                                                       |
| `--mdt-shadow-md`                  | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`    | `0 0 0 1px rgb(255 255 255 / 0.08), 0 4px 6px -1px rgb(0 0 0 / 0.45),  |
| 0 2px 4px -2px rgb(0 0 0 / 0.45)`  |                                                                       |
| `--mdt-shadow-none`                | `none`                                                                | _same_                                                                 |                                     |
| `--mdt-shadow-sm`                  | `0 1px 2px 0 rgb(0 0 0 / 0.05)`                                       | `0 0 0 1px rgb(255 255 255 / 0.06), 0 1px 2px 0 rgb(0 0 0 / 0.35)`     |                                     |
| `--mdt-shadow-xl`                  | `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)` | `0 0 0 1px rgb(255 255 255 / 0.1), 0 20px 25px -5px rgb(0 0 0 / 0.55), |
| 0 8px 10px -6px rgb(0 0 0 / 0.55)` |                                                                       |
| `--mdt-shadow-xs`                  | `0 1px 1px 0 rgb(0 0 0 / 0.04)`                                       | `0 0 0 1px rgb(255 255 255 / 0.06), 0 1px 1px 0 rgb(0 0 0 / 0.3)`      |                                     |
| `--mdt-space-0`                    | `0rem`                                                                | _same_                                                                 | 0px                                 |
| `--mdt-space-025`                  | `1px`                                                                 | _same_                                                                 | 1px - the hairline, the one px step |
| `--mdt-space-050`                  | `0.125rem`                                                            | _same_                                                                 | 2px                                 |
| `--mdt-space-075`                  | `0.1875rem`                                                           | _same_                                                                 | 3px                                 |
| `--mdt-space-100`                  | `0.25rem`                                                             | _same_                                                                 | 4px                                 |
| `--mdt-space-1000`                 | `2.5rem`                                                              | _same_                                                                 | 40px                                |
| `--mdt-space-1200`                 | `3rem`                                                                | _same_                                                                 | 48px                                |
| `--mdt-space-125`                  | `0.3125rem`                                                           | _same_                                                                 | 5px                                 |
| `--mdt-space-150`                  | `0.375rem`                                                            | _same_                                                                 | 6px                                 |
| `--mdt-space-1600`                 | `4rem`                                                                | _same_                                                                 | 64px                                |
| `--mdt-space-200`                  | `0.5rem`                                                              | _same_                                                                 | 8px - the base                      |
| `--mdt-space-2000`                 | `5rem`                                                                | _same_                                                                 | 80px                                |
| `--mdt-space-250`                  | `0.625rem`                                                            | _same_                                                                 | 10px                                |
| `--mdt-space-300`                  | `0.75rem`                                                             | _same_                                                                 | 12px                                |
| `--mdt-space-350`                  | `0.875rem`                                                            | _same_                                                                 | 14px                                |
| `--mdt-space-400`                  | `1rem`                                                                | _same_                                                                 | 16px                                |
| `--mdt-space-450`                  | `1.125rem`                                                            | _same_                                                                 | 18px                                |
| `--mdt-space-500`                  | `1.25rem`                                                             | _same_                                                                 | 20px                                |
| `--mdt-space-550`                  | `1.375rem`                                                            | _same_                                                                 | 22px                                |
| `--mdt-space-600`                  | `1.5rem`                                                              | _same_                                                                 | 24px                                |
| `--mdt-space-700`                  | `1.75rem`                                                             | _same_                                                                 | 28px                                |
| `--mdt-space-800`                  | `2rem`                                                                | _same_                                                                 | 32px                                |
| `--mdt-space-900`                  | `2.25rem`                                                             | _same_                                                                 | 36px                                |
| `--mdt-z-base`                     | `0`                                                                   | _same_                                                                 |                                     |
| `--mdt-z-dropdown`                 | `1020`                                                                | _same_                                                                 |                                     |
| `--mdt-z-modal`                    | `1010`                                                                | _same_                                                                 |                                     |
| `--mdt-z-overlay`                  | `1000`                                                                | _same_                                                                 |                                     |
| `--mdt-z-popover`                  | `1030`                                                                | _same_                                                                 |                                     |
| `--mdt-z-sticky`                   | `10`                                                                  | _same_                                                                 |                                     |
| `--mdt-z-sticky-corner`            | `12`                                                                  | _same_                                                                 |                                     |
| `--mdt-z-sticky-header`            | `11`                                                                  | _same_                                                                 |                                     |
| `--mdt-z-toast`                    | `1050`                                                                | _same_                                                                 |                                     |
| `--mdt-z-tooltip`                  | `1040`                                                                | _same_                                                                 |                                     |

### Semantic — 198

| Token                               | Light                                                                                           | Dark                            | Note                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------- | ------------------------------------- |
| `--mdt-accent`                      | `var(--mdt-blue-10)`                                                                            | `211.64 48.67% 22.16%`          |                                       |
| `--mdt-accent-foreground`           | `var(--mdt-blue-50)`                                                                            | `207.06 100% 50%`               |                                       |
| `--mdt-ai-gradient-from`            | `206 99% 65%`                                                                                   | _same_                          |                                       |
| `--mdt-ai-gradient-to`              | `306 95% 52%`                                                                                   | _same_                          |                                       |
| `--mdt-ai-gradient-via`             | `263 97% 55%`                                                                                   | _same_                          |                                       |
| `--mdt-ai-gradient-via-position`    | `25%`                                                                                           | _same_                          |                                       |
| `--mdt-avatar-amber-fill`           | `37.06 89.47% 92.55%`                                                                           | `10.59 12.41% 26.86%`           | #FDF0DB                               |
| `--mdt-avatar-amber-ink`            | `37.99 84.92% 39.02%`                                                                           | `35.29 73.21% 59.02%`           | #B87A0F                               |
| `--mdt-avatar-blue-fill`            | `216 76.92% 94.9%`                                                                              | `209.65 71.43% 23.33%`          | #E8F0FC                               |
| `--mdt-avatar-blue-ink`             | `216.61 71.08% 51.18%`                                                                          | `208.45 61.01% 68.82%`          | #2A6FDB                               |
| `--mdt-avatar-green-fill`           | `150 41.18% 93.33%`                                                                             | `168.75 44.44% 21.18%`          | #E7F5EE                               |
| `--mdt-avatar-green-ink`            | `152.9 61.59% 29.61%`                                                                           | `157 59.41% 60.39%`             | #1D7A50                               |
| `--mdt-avatar-purple-fill`          | `285 57.14% 94.51%`                                                                             | `252.45 36.05% 28.82%`          | #F5E9F9                               |
| `--mdt-avatar-purple-ink`           | `277.44 49.41% 50.39%`                                                                          | `261.29 85.32% 78.63%`          | #9042BF                               |
| `--mdt-avatar-rose-fill`            | `349.09 84.62% 94.9%`                                                                           | `325.38 21.31% 23.92%`          | #FDE7EB                               |
| `--mdt-avatar-rose-ink`             | `347.56 59.47% 55.49%`                                                                          | `3.33 81.82% 69.8%`             | #D14A66                               |
| `--mdt-avatar-slate-fill`           | `220 21.43% 94.51%`                                                                             | `216.77 40.26% 15.1%`           | #EEF0F4                               |
| `--mdt-avatar-slate-ink`            | `217.5 22.86% 41.18%`                                                                           | `0 0% 100%`                     | #516381                               |
| `--mdt-background`                  | `var(--mdt-white)`                                                                              | `217.5 63.16% 7.45%`            |                                       |
| `--mdt-badge-ai-dot`                | `hsl(var(--mdt-purple-80))`                                                                     | `#e6ccff`                       |                                       |
| `--mdt-badge-ai-fill`               | `hsl(var(--mdt-purple-10))`                                                                     | `#2e2b55`                       |                                       |
| `--mdt-badge-ai-ink`                | `hsl(var(--mdt-purple-90))`                                                                     | `#e6ccff`                       |                                       |
| `--mdt-badge-danger-dot`            | `hsl(var(--mdt-red-60))`                                                                        | `#ec5b5b`                       |                                       |
| `--mdt-badge-danger-fill`           | `hsl(353 82% 94%)`                                                                              | `#402833`                       | NEW #FCE1E4 - the console's red-10    |
| `--mdt-badge-danger-ink`            | `hsl(353 82% 39%)`                                                                              | `#f17a73`                       | NEW #B41226 - the console's red-70    |
| `--mdt-badge-info-dot`              | `hsl(var(--mdt-azure-60))`                                                                      | `#008cff`                       |                                       |
| `--mdt-badge-info-fill`             | `color-mix(in srgb, hsl(var(--mdt-azure-60)) 6%, hsl(var(--mdt-white)))`                        | `#1d3754`                       |                                       |
| `--mdt-badge-info-ink`              | `hsl(var(--mdt-azure-60))`                                                                      | `#7fb2e0`                       |                                       |
| `--mdt-badge-inverse-dot`           | `hsl(var(--mdt-white) / 0.7)`                                                                   | `#07101f`                       |                                       |
| `--mdt-badge-inverse-fill`          | `hsl(var(--mdt-neutral-130))`                                                                   | `#e3e8f2`                       |                                       |
| `--mdt-badge-inverse-ink`           | `hsl(var(--mdt-white))`                                                                         | `#07101f`                       |                                       |
| `--mdt-badge-neutral-dot`           | `hsl(var(--mdt-neutral-50))`                                                                    | `#6a7fa0`                       |                                       |
| `--mdt-badge-neutral-fill`          | `hsl(var(--mdt-neutral-10))`                                                                    | `#2a3546`                       |                                       |
| `--mdt-badge-neutral-ink`           | `hsl(var(--mdt-neutral-130))`                                                                   | `#cad3e2`                       |                                       |
| `--mdt-badge-slate-dot`             | `hsl(var(--mdt-neutral-50))`                                                                    | `#8e9fbc`                       |                                       |
| `--mdt-badge-slate-fill`            | `hsl(var(--mdt-neutral-20))`                                                                    | `#2b394f`                       |                                       |
| `--mdt-badge-slate-ink`             | `hsl(var(--mdt-neutral-90))`                                                                    | `#a6b0c0`                       |                                       |
| `--mdt-badge-success-dot`           | `hsl(var(--mdt-emerald-60))`                                                                    | `#36d576`                       |                                       |
| `--mdt-badge-success-fill`          | `hsl(140 52% 91%)`                                                                              | `#154748`                       |                                       |
| `--mdt-badge-success-ink`           | `hsl(135 59% 32%)`                                                                              | `#5ed6a8`                       |                                       |
| `--mdt-badge-warning-dot`           | `hsl(36 98% 62%)`                                                                               | `#fad100`                       | NEW #FDB241 - the console's warning   |
| `--mdt-badge-warning-fill`          | `hsl(var(--mdt-yellow-05))`                                                                     | `#40352c`                       |                                       |
| `--mdt-badge-warning-ink`           | `hsl(37 95% 32%)`                                                                               | `#e3a44a`                       | NEW #A06304 - the console's orange-80 |
| `--mdt-border`                      | `var(--mdt-neutral-40)`                                                                         | `216.36 36.26% 17.84%`          |                                       |
| `--mdt-card`                        | `var(--mdt-white)`                                                                              | `217.5 63.16% 7.45%`            |                                       |
| `--mdt-card-foreground`             | `var(--mdt-black)`                                                                              | `220 36.59% 91.96%`             |                                       |
| `--mdt-chart-bar`                   | `217.4 71.1% 63.3%`                                                                             | `213.9 75.49% 60%`              | #5F91E4                               |
| `--mdt-chart-calm-1`                | `345.57 30.98% 50%`                                                                             | `346.43 50% 67.06%`             | #A7586B clay                          |
| `--mdt-chart-calm-2`                | `92.66 78.22% 19.8%`                                                                            | `97.3 39.36% 36.86%`            | #2F5A0B fern                          |
| `--mdt-chart-calm-3`                | `20.51 54.93% 58.24%`                                                                           | `20.16 98.39% 75.69%`           | #CF825A sand                          |
| `--mdt-chart-calm-4`                | `203.31 98.58% 27.65%`                                                                          | `206.93 52.7% 47.25%`           | #01568C steel                         |
| `--mdt-chart-calm-5`                | `178.3 49.07% 42.35%`                                                                           | `177.62 50.25% 60.59%`          | #37A19E teal                          |
| `--mdt-chart-calm-6`                | `323.39 35.76% 32.35%`                                                                          | `324.76 25.51% 48.43%`          | #703559 mauve                         |
| `--mdt-chart-calm-7`                | `58.46 93.6% 24.51%`                                                                            | `58.76 42.73% 44.51%`           | #797604 olive                         |
| `--mdt-chart-calm-8`                | `242.61 33.99% 60.2%`                                                                           | `241.64 63.48% 77.45%`          | #7A77BC iris                          |
| `--mdt-chart-calm-seq-a-1`          | `349.09 73.33% 97.06%`                                                                          | `345 42.42% 12.94%`             | #FDF2F4                               |
| `--mdt-chart-calm-seq-a-2`          | `350.77 72.22% 92.94%`                                                                          | `343.26 46.24% 18.24%`          | #FAE0E4                               |
| `--mdt-chart-calm-seq-a-3`          | `348.98 69.01% 86.08%`                                                                          | `343.45 45.31% 25.1%`           | #F4C3CC                               |
| `--mdt-chart-calm-seq-a-4`          | `346.92 61.9% 75.29%`                                                                           | `343.42 44.71% 33.33%`          | #E799AA                               |
| `--mdt-chart-calm-seq-a-5`          | `345.28 55.79% 62.75%`                                                                          | `343.4 43.12% 42.75%`           | #D56B85                               |
| `--mdt-chart-calm-seq-b-1`          | `180 44% 95.1%`                                                                                 | `178.29 100% 6.86%`             | #EDF8F8                               |
| `--mdt-chart-calm-seq-b-2`          | `175.71 45.16% 87.84%`                                                                          | `178.78 100% 9.61%`             | #D2EEEC                               |
| `--mdt-chart-calm-seq-b-3`          | `177.86 45.9% 76.08%`                                                                           | `178.24 100% 13.33%`            | #A6DEDC                               |
| `--mdt-chart-calm-seq-b-4`          | `178.24 47.22% 57.65%`                                                                          | `178.65 100% 17.45%`            | #60C6C3                               |
| `--mdt-chart-calm-seq-b-5`          | `178.92 100% 32.75%`                                                                            | `178.42 100% 22.35%`            | #00A7A4                               |
| `--mdt-chart-categorical-1`         | `var(--mdt-indigo-60)`                                                                          | `var(--mdt-chart-calm-1)`       | #4F5BC4                               |
| `--mdt-chart-categorical-2`         | `var(--mdt-magenta-50)`                                                                         | `var(--mdt-chart-calm-2)`       | #E354A7                               |
| `--mdt-chart-categorical-3`         | `var(--mdt-lime-60)`                                                                            | `var(--mdt-chart-calm-3)`       | #659D25                               |
| `--mdt-chart-categorical-4`         | `24.75 98.77% 31.76%`                                                                           | `var(--mdt-chart-calm-4)`       | #A14301 rust                          |
| `--mdt-chart-categorical-5`         | `259.85 97.14% 72.55%`                                                                          | `var(--mdt-chart-calm-5)`       | #A275FD violet                        |
| `--mdt-chart-categorical-6`         | `169.8 100% 19.61%`                                                                             | `var(--mdt-chart-calm-6)`       | #006453 teal                          |
| `--mdt-chart-categorical-7`         | `196.79 90.61% 41.76%`                                                                          | `var(--mdt-chart-calm-7)`       | #0A95CB cyan                          |
| `--mdt-chart-categorical-8`         | `322.78 50% 42.35%`                                                                             | `var(--mdt-chart-calm-8)`       | #A23679 plum                          |
| `--mdt-chart-crit`                  | `354.1 64% 46.9%`                                                                               | `344.7 71.29% 59.02%`           | #C42B3A                               |
| `--mdt-chart-good`                  | `150 73% 29%`                                                                                   | `164.48 52.73% 43.14%`          | #14804A                               |
| `--mdt-chart-info`                  | `214.4 67.6% 50.4%`                                                                             | `213.9 75.49% 60%`              | #2B74D6                               |
| `--mdt-chart-neutral`               | `var(--mdt-neutral-50)`                                                                         | _same_                          | #8FA0BD light · #6A7FA0 dark          |
| `--mdt-chart-quiet`                 | `var(--mdt-neutral-40)`                                                                         | _same_                          | #CAD3E2 light · #485975 dark          |
| `--mdt-chart-s1`                    | `216.9 86.7% 97.1%`                                                                             | `216.67 54.55% 12.94%`          | #F1F6FE                               |
| `--mdt-chart-s2`                    | `217.5 84.2% 92.5%`                                                                             | `217.36 55.79% 18.63%`          | #DCE8FC                               |
| `--mdt-chart-s3`                    | `217 81.1% 85.5%`                                                                               | `216.49 56.92% 25.49%`          | #BCD3F8                               |
| `--mdt-chart-s4`                    | `217.1 76.4% 75.1%`                                                                             | `215.88 56.73% 33.53%`          | #8FB4F0                               |
| `--mdt-chart-s5`                    | `217.4 71.1% 63.3%`                                                                             | `215.12 56.68% 42.55%`          | #5F91E4                               |
| `--mdt-chart-seq-a-1`               | `var(--mdt-chart-s1)`                                                                           | `var(--mdt-chart-calm-seq-a-1)` |                                       |
| `--mdt-chart-seq-a-2`               | `var(--mdt-chart-s2)`                                                                           | `var(--mdt-chart-calm-seq-a-2)` |                                       |
| `--mdt-chart-seq-a-3`               | `var(--mdt-chart-s3)`                                                                           | `var(--mdt-chart-calm-seq-a-3)` |                                       |
| `--mdt-chart-seq-a-4`               | `var(--mdt-chart-s4)`                                                                           | `var(--mdt-chart-calm-seq-a-4)` |                                       |
| `--mdt-chart-seq-a-5`               | `var(--mdt-chart-s5)`                                                                           | `var(--mdt-chart-calm-seq-a-5)` |                                       |
| `--mdt-chart-seq-b-1`               | `17.14 77.78% 96.47%`                                                                           | `var(--mdt-chart-calm-seq-b-1)` | #FDF3EF                               |
| `--mdt-chart-seq-b-2`               | `19.41 73.91% 90.98%`                                                                           | `var(--mdt-chart-calm-seq-b-2)` | #F9E2D7                               |
| `--mdt-chart-seq-b-3`               | `18.75 72.73% 82.75%`                                                                           | `var(--mdt-chart-calm-seq-b-3)` | #F3C7B3                               |
| `--mdt-chart-seq-b-4`               | `19.22 67.32% 70%`                                                                              | `var(--mdt-chart-calm-seq-b-4)` | #E6A07F                               |
| `--mdt-chart-seq-b-5`               | `20 62.61% 54.9%`                                                                               | `var(--mdt-chart-calm-seq-b-5)` | #D47444                               |
| `--mdt-chart-warn`                  | `42.1 76.1% 49.2%`                                                                              | `36 63.03% 46.67%`              | #DDA41E                               |
| `--mdt-destructive`                 | `var(--mdt-red-60)`                                                                             | `0 79.23% 64.12%`               |                                       |
| `--mdt-destructive-fill`            | `var(--mdt-red-60)`                                                                             | `353.1 84.03% 46.67%`           |                                       |
| `--mdt-destructive-fill-active`     | `var(--mdt-red-80)`                                                                             | `0 81.4% 25.29%`                |                                       |
| `--mdt-destructive-fill-foreground` | `var(--mdt-white)`                                                                              | `0 0% 100%`                     |                                       |
| `--mdt-destructive-fill-hover`      | `var(--mdt-red-70)`                                                                             | `0 82.11% 37.25%`               |                                       |
| `--mdt-destructive-foreground`      | `var(--mdt-white)`                                                                              | `217.24 56.86% 10%`             |                                       |
| `--mdt-divider`                     | `var(--mdt-neutral-20)`                                                                         | `216.36 36.26% 17.84%`          |                                       |
| `--mdt-faint`                       | `var(--mdt-neutral-50)`                                                                         | `216.67 22.13% 52.16%`          |                                       |
| `--mdt-feedback-ai-bg`              | `var(--mdt-purple-05)`                                                                          | `244.29 32.81% 25.1%`           |                                       |
| `--mdt-feedback-ai-border`          | `var(--mdt-purple-20)`                                                                          | `258.26 39.43% 34.31%`          |                                       |
| `--mdt-feedback-ai-icon`            | `var(--mdt-purple-80)`                                                                          | `270.74 91.01% 65.1%`           |                                       |
| `--mdt-feedback-danger-bg`          | `var(--mdt-red-05)`                                                                             | `332.5 23.08% 20.39%`           |                                       |
| `--mdt-feedback-danger-border`      | `var(--mdt-red-20)`                                                                             | `355.56 37.5% 28.24%`           |                                       |
| `--mdt-feedback-danger-icon`        | `var(--mdt-red-70)`                                                                             | `3.33 81.82% 69.8%`             |                                       |
| `--mdt-feedback-info-bg`            | `var(--mdt-blue-05)`                                                                            | `211.64 48.67% 22.16%`          |                                       |
| `--mdt-feedback-info-border`        | `var(--mdt-blue-20)`                                                                            | `210 52.17% 27.06%`             |                                       |
| `--mdt-feedback-info-icon`          | `var(--mdt-blue-60)`                                                                            | `208.45 61.01% 68.82%`          |                                       |
| `--mdt-feedback-neutral-bg`         | `var(--mdt-neutral-10)`                                                                         | `216.43 25% 21.96%`             |                                       |
| `--mdt-feedback-neutral-border`     | `var(--mdt-neutral-30)`                                                                         | `216.36 36.26% 17.84%`          |                                       |
| `--mdt-feedback-neutral-icon`       | `var(--mdt-neutral-130)`                                                                        | `216.67 22.13% 52.16%`          |                                       |
| `--mdt-feedback-success-bg`         | `var(--mdt-green-05)`                                                                           | `181.18 54.84% 18.24%`          |                                       |
| `--mdt-feedback-success-border`     | `var(--mdt-green-20)`                                                                           | `169.16 67.48% 24.12%`          |                                       |
| `--mdt-feedback-success-icon`       | `var(--mdt-green-70)`                                                                           | `157 59.41% 60.39%`             |                                       |
| `--mdt-feedback-text`               | `var(--mdt-neutral-130)`                                                                        | `217.5 29.27% 83.92%`           |                                       |
| `--mdt-feedback-title`              | `var(--mdt-neutral-150)`                                                                        | `217.5 29.27% 83.92%`           |                                       |
| `--mdt-feedback-warning-bg`         | `var(--mdt-yellow-05)`                                                                          | `27 18.52% 21.18%`              |                                       |
| `--mdt-feedback-warning-border`     | `var(--mdt-orange-20)`                                                                          | `32.07 44.62% 25.49%`           |                                       |
| `--mdt-feedback-warning-icon`       | `var(--mdt-orange-80)`                                                                          | `35.29 73.21% 59.02%`           |                                       |
| `--mdt-fixed-border`                | `var(--mdt-neutral-30)`                                                                         | `220 36.59% 91.96%`             |                                       |
| `--mdt-fixed-border-hover`          | `var(--mdt-neutral-40)`                                                                         | `217.5 29.27% 83.92%`           |                                       |
| `--mdt-fixed-fill`                  | `var(--mdt-white)`                                                                              | `0 0% 100%`                     |                                       |
| `--mdt-fixed-fill-active`           | `var(--mdt-neutral-20)`                                                                         | `216.92 52% 95.1%`              |                                       |
| `--mdt-fixed-fill-hover`            | `var(--mdt-neutral-10)`                                                                         | `210 50% 97.65%`                |                                       |
| `--mdt-fixed-foreground`            | `var(--mdt-neutral-90)`                                                                         | `217.5 22.86% 41.18%`           |                                       |
| `--mdt-fixed-foreground-hover`      | `var(--mdt-neutral-130)`                                                                        | `216.36 36.26% 17.84%`          |                                       |
| `--mdt-focus-color`                 | `var(--mdt-azure-60)`                                                                           | _same_                          |                                       |
| `--mdt-font-mono`                   | `'JetBrains Mono', ui-monospace, 'Fira Code', Consolas, monospace`                              | _same_                          |                                       |
| `--mdt-font-sans`                   | `'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', |

      'Liberation Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji',
      'Segoe UI Symbol', 'Noto Color Emoji'` | _same_ |  |

| `--mdt-font-size-body` | `0.8125rem` | _same_ | 13px - THE DEFAULT (T-08) |
| `--mdt-font-size-body-large` | `0.875rem` | _same_ | 14px |
| `--mdt-font-size-body-small` | `0.75rem` | _same_ | 12px |
| `--mdt-font-size-caption` | `0.6875rem` | _same_ | 11px - the floor (T-06) |
| `--mdt-font-size-code` | `0.75rem` | _same_ | 12px - code, with the mono face (2026-12-22) |
| `--mdt-font-size-display` | `1.5rem` | _same_ | 24px - KPI value (T-07) |
| `--mdt-font-size-display-large` | `1.875rem` | _same_ | 30px - ruled 2026-12-21 |
| `--mdt-font-size-display-xlarge` | `2rem` | _same_ | 32px - ruled 2026-12-21 |
| `--mdt-font-size-heading` | `1.25rem` | _same_ | 20px - page title (T-07) |
| `--mdt-font-size-heading-small` | `1rem` | _same_ | 16px |
| `--mdt-font-weight-bold` | `700` | _same_ | a strong word inside a sentence |
| `--mdt-font-weight-medium` | `500` | _same_ | labels, buttons, menu items, names |
| `--mdt-font-weight-regular` | `400` | _same_ | reading text, plain rows |
| `--mdt-font-weight-semibold` | `600` | _same_ | titles, section heads, the active tab |
| `--mdt-foreground` | `var(--mdt-black)` | `220 36.59% 91.96%` | |
| `--mdt-info` | `var(--mdt-azure-60)` | `207.06 100% 50%` | 2026-09-03: the console's interactive blue; was blue-50 |
| `--mdt-info-foreground` | `var(--mdt-white)` | `217.24 56.86% 10%` | |
| `--mdt-input` | `var(--mdt-neutral-40)` | `216.77 40.26% 15.1%` | |
| `--mdt-inverse` | `var(--mdt-neutral-130)` | `216.67 30.51% 23.14%` | |
| `--mdt-inverse-foreground` | `var(--mdt-white)` | `217.5 29.27% 83.92%` | |
| `--mdt-leading-350` | `0.875rem` | _same_ | 14px - an 11px second line, and nothing larger |
| `--mdt-leading-400` | `1rem` | _same_ | 16px |
| `--mdt-leading-450` | `1.125rem` | _same_ | 18px - Tabs, KPI labels, code |
| `--mdt-leading-500` | `1.25rem` | _same_ | 20px |
| `--mdt-leading-600` | `1.5rem` | _same_ | 24px |
| `--mdt-leading-700` | `1.75rem` | _same_ | 28px |
| `--mdt-leading-800` | `2rem` | _same_ | 32px |
| `--mdt-leading-900` | `2.25rem` | _same_ | 36px |
| `--mdt-leading-flat` | `1` | _same_ | the glyph itself - marks, digits, KPI figures |
| `--mdt-muted` | `var(--mdt-neutral-30)` | `216.36 36.26% 17.84%` | |
| `--mdt-muted-foreground` | `var(
      --mdt-ink-500
    )` | `216.67 22.13% 52.16%` | 2026-09-03: the console's muted text; was neutral-100 |
| `--mdt-muted-foreground-subtle` | `var(
      --mdt-ink-400
    )` | `216.67 22.13% 52.16%` | quiet headings (the nav's "Collections" / "Favorite"); 2.67:1 by design |
| `--mdt-nav-background` | `var(--mdt-neutral-10)` | `216.43 56% 9.8%` | |
| `--mdt-nav-danger` | `var(--mdt-destructive)` | `0 79.23% 64.12%` | |
| `--mdt-nav-door-bg` | `var(--mdt-blue-10)` | `211.64 48.67% 22.16%` | |
| `--mdt-nav-hover` | `var(--mdt-neutral-20)` | `216.36 36.26% 17.84%` | |
| `--mdt-nav-label` | `var(
      --mdt-muted-foreground-subtle
    )` | `217.83 25.56% 64.71%` | #9B9EAA, the accepted contrast exception |
| `--mdt-nav-line` | `var(--mdt-neutral-20)` | `216.77 40.26% 15.1%` | |
| `--mdt-nav-rest-alpha` | `0.72` | `0.84` | a row at rest: the ink at reduced strength |
| `--mdt-nav-selected` | `var(
      --mdt-neutral-20
    )` | `216.36 36.26% 17.84%` | component.nav.selected - light = hover, as the console shipped |
| `--mdt-nav-soon-bg` | `var(--mdt-neutral-30)` | `216.67 29.51% 23.92%` | |
| `--mdt-nav-text` | `var(--mdt-foreground)` | `217.5 29.27% 83.92%` | |
| `--mdt-nav-well` | `var(
      --mdt-neutral-20
    )` | `216.67 29.51% 23.92%` | the theme tabs' inset track: one step under the panel |
| `--mdt-nudge` | `var(--mdt-azure-60)` | `216.92 52% 95.1%` | |
| `--mdt-option-subtext` | `var(--mdt-neutral-80)` | `217.09 24.02% 55.1%` | |
| `--mdt-overlay-hover` | `var(--mdt-neutral-10)` | `216.77 40.26% 15.1%` | |
| `--mdt-popover` | `var(--mdt-white)` | `215.56 44.26% 11.96%` | |
| `--mdt-popover-foreground` | `var(--mdt-black)` | `220 36.59% 91.96%` | |
| `--mdt-primary` | `var(--mdt-black)` | `216.92 52% 95.1%` | |
| `--mdt-primary-active` | `var(--mdt-neutral-100)` | `217.5 29.27% 83.92%` | |
| `--mdt-primary-foreground` | `var(--mdt-white)` | `217.24 56.86% 10%` | |
| `--mdt-primary-foreground-muted` | `var(--mdt-neutral-30)` | `217.33 23.81% 37.06%` | |
| `--mdt-primary-foreground-subtle` | `var(--mdt-neutral-100)` | `216.67 22.13% 52.16%` | |
| `--mdt-primary-hover` | `var(--mdt-neutral-110)` | `210 50% 97.65%` | |
| `--mdt-ring` | `var(--mdt-focus-color)` | `207.06 100% 50%` | |
| `--mdt-secondary` | `var(--mdt-neutral-10)` | `216.43 56% 9.8%` | |
| `--mdt-secondary-foreground` | `var(--mdt-black)` | `220 36.59% 91.96%` | |
| `--mdt-success` | `var(
      --mdt-emerald-60
    )` | `144.15 65.43% 52.35%` | 2026-09-03: the console's success green; was green-70. 3.06:1 as text on white, flagged |
| `--mdt-success-foreground` | `var(--mdt-white)` | `217.24 56.86% 10%` | |
| `--mdt-surface-raised` | `var(--mdt-white)` | `216.77 40.26% 15.1%` | |
| `--mdt-tile-blue-ink` | `var(--mdt-blue-60)` | `208.45 61.01% 68.82%` | |
| `--mdt-toast-width` | `356px` | _same_ | |
| `--mdt-tracking-caps` | `0.04em` | _same_ | uppercase labels, shortcut hints |
| `--mdt-tracking-tight` | `-0.01em` | _same_ | large figures and titles |
| `--mdt-warning` | `var(--mdt-orange-50)` | `50.16 100% 49.02%` | |
| `--mdt-warning-foreground` | `var(--mdt-black)` | `217.24 56.86% 10%` | |

### Component (tier 3) — 8

| Token                    | Light                                                      | Dark   | Note |
| ------------------------ | ---------------------------------------------------------- | ------ | ---- |
| `--mdt-band-b1-h`        | `60px`                                                     | _same_ |      |
| `--mdt-band-b2t-h`       | `60px`                                                     | _same_ |      |
| `--mdt-band-top`         | `calc(var(--mdt-band-b1-h) - 2px)`                         | _same_ |      |
| `--mdt-chart-share-col`  | `44px`                                                     | _same_ |      |
| `--mdt-chart-stack-gap`  | `var(--mdt-space-400)`                                     | _same_ |      |
| `--mdt-chart-stack-name` | `150px`                                                    | _same_ |      |
| `--mdt-slider-fill`      | `hsl(var(--mdt-primary))`                                  | _same_ |      |
| `--mdt-thead-top`        | `calc(var(--mdt-band-b1-h) + var(--mdt-band-b2t-h) - 2px)` | _same_ |      |

### Primitive ramps — ruled to become private — 147

| Token               | Light                 | Dark                   | Note                                                                                                               |
| ------------------- | --------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `--mdt-azure-60`    | `214 98% 44%`         | `207.06 100% 50%`      | #0262DE interactive blue                                                                                           |
| `--mdt-black`       | `218 63% 7%`          | `0 0% 0%`              |                                                                                                                    |
| `--mdt-blue-05`     | `217 100% 98%`        | `211.64 48.67% 22.16%` | #f0f6ff                                                                                                            |
| `--mdt-blue-10`     | `213 100% 96%`        | `211.64 48.67% 22.16%` | #e8f1ff                                                                                                            |
| `--mdt-blue-100`    | `218 100% 10%`        | `212.61 100% 81.96%`   | #000f33                                                                                                            |
| `--mdt-blue-20`     | `213 100% 82%`        | `210 52.17% 27.06%`    | #a8c8ff                                                                                                            |
| `--mdt-blue-30`     | `214 100% 76%`        | `217.5 54.55% 25.88%`  | #85b3ff                                                                                                            |
| `--mdt-blue-40`     | `215 100% 69%`        | `214.94 100% 69.02%`   | #619eff                                                                                                            |
| `--mdt-blue-50`     | `218 100% 60%`        | `207.06 100% 50%`      | #3d7dff - Primary blue                                                                                             |
| `--mdt-blue-55`     | `218 100% 57%`        | `213.93 100% 76.08%`   | #2970ff                                                                                                            |
| `--mdt-blue-60`     | `218 100% 50%`        | `207.06 100% 50%`      | #0052ff                                                                                                            |
| `--mdt-blue-65`     | `218 100% 45%`        | `213.93 100% 76.08%`   | #0047e6                                                                                                            |
| `--mdt-blue-70`     | `218 100% 40%`        | `213.93 100% 76.08%`   | #003dcc                                                                                                            |
| `--mdt-blue-80`     | `218 100% 30%`        | `212.61 100% 81.96%`   | #002e99                                                                                                            |
| `--mdt-blue-90`     | `218 100% 20%`        | `212.61 100% 81.96%`   | #001f66                                                                                                            |
| `--mdt-cyan-05`     | `195 80% 98.04%`      | `202.94 54.84% 24.31%` | #f6fcfe                                                                                                            |
| `--mdt-cyan-10`     | `195.7 74.19% 93.92%` | `202.94 54.84% 24.31%` | #e4f5fb                                                                                                            |
| `--mdt-cyan-100`    | `194.8 75.82% 17.84%` | `195 72.73% 87.06%`    | #0b3f50                                                                                                            |
| `--mdt-cyan-20`     | `195 72.73% 87.06%`   | `202.94 54.84% 24.31%` | #c6eaf6                                                                                                            |
| `--mdt-cyan-30`     | `195.2 70.94% 77.06%` | `202.94 54.84% 24.31%` | #9bd9ee                                                                                                            |
| `--mdt-cyan-40`     | `194.9 69.94% 66.08%` | `194.88 69.94% 66.08%` | #6cc7e5                                                                                                            |
| `--mdt-cyan-50`     | `195 76.67% 52.94%`   | `194.88 69.94% 66.08%` | #2bb5e3                                                                                                            |
| `--mdt-cyan-60`     | `195.2 85.29% 40%`    | `195.18 70.94% 77.06%` | #0f91bd                                                                                                            |
| `--mdt-cyan-70`     | `194.7 84.97% 33.92%` | `195.18 70.94% 77.06%` | #0d7ca0                                                                                                            |
| `--mdt-cyan-80`     | `195.2 82.43% 29.02%` | `195 72.73% 87.06%`    | #0d6887                                                                                                            |
| `--mdt-cyan-90`     | `195 78.69% 23.92%`   | `195 72.73% 87.06%`    | #0d556d                                                                                                            |
| `--mdt-emerald-60`  | `136 53% 43%`         | `144.15 65.43% 52.35%` | #34A853 success green                                                                                              |
| `--mdt-green-05`    | `150 55% 95%`         | `181.18 54.84% 18.24%` | #e6f7f0                                                                                                            |
| `--mdt-green-10`    | `150 55% 89%`         | `181.18 54.84% 18.24%` | #ccefe0                                                                                                            |
| `--mdt-green-100`   | `150 56% 9%`          | `149.54 55.56% 77.06%` | #092015                                                                                                            |
| `--mdt-green-20`    | `150 55% 77%`         | `169.16 67.48% 24.12%` | #99dfc2                                                                                                            |
| `--mdt-green-30`    | `150 55% 66%`         | `178.57 40.38% 20.39%` | #66cfa3                                                                                                            |
| `--mdt-green-40`    | `151 56% 55%`         | `150.7 56.33% 55.1%`   | #33bf85                                                                                                            |
| `--mdt-green-50`    | `151 56% 49%`         | `150.7 56.33% 55.1%`   | #37b97d - Primary green                                                                                            |
| `--mdt-green-60`    | `151 59% 41%`         | `144.15 65.43% 52.35%` | #2b9a69                                                                                                            |
| `--mdt-green-70`    | `151 60% 33%`         | `157 59.41% 60.39%`    | #248055                                                                                                            |
| `--mdt-green-80`    | `150 58% 25%`         | `157 59.41% 60.39%`    | #1b6040                                                                                                            |
| `--mdt-green-90`    | `150 59% 17%`         | `149.54 55.56% 77.06%` | #12402b                                                                                                            |
| `--mdt-indigo-05`   | `231.4 63.64% 97.84%` | `225 31.88% 27.06%`    | #f6f7fd                                                                                                            |
| `--mdt-indigo-10`   | `234.5 73.33% 97.06%` | `225 31.88% 27.06%`    | #f2f3fd                                                                                                            |
| `--mdt-indigo-100`  | `234 43.48% 18.04%`   | `235.86 64.44% 91.18%` | #1a1e42                                                                                                            |
| `--mdt-indigo-20`   | `235.9 64.44% 91.18%` | `225 31.88% 27.06%`    | #dadcf7                                                                                                            |
| `--mdt-indigo-30`   | `233.5 56.1% 83.92%`  | `225 31.88% 27.06%`    | #bfc4ed                                                                                                            |
| `--mdt-indigo-40`   | `233.4 50% 74.9%`     | `233.44 50% 74.9%`     | #9fa6df                                                                                                            |
| `--mdt-indigo-50`   | `233.8 48.6% 64.9%`   | `233.44 50% 74.9%`     | #7a83d1                                                                                                            |
| `--mdt-indigo-60`   | `233.8 49.79% 53.92%` | `233.48 56.1% 83.92%`  | #4f5bc4                                                                                                            |
| `--mdt-indigo-70`   | `233.7 50.22% 44.9%`  | `233.48 56.1% 83.92%`  | #3945ac                                                                                                            |
| `--mdt-indigo-80`   | `233.9 47.83% 36.08%` | `235.86 64.44% 91.18%` | #303988                                                                                                            |
| `--mdt-indigo-90`   | `233.5 45.45% 28.04%` | `235.86 64.44% 91.18%` | #272e68                                                                                                            |
| `--mdt-ink-400`     | `228 8.1% 63.7%`      | `216.67 22.13% 52.16%` | #9B9EAA quiet heading grey (decimals so the value lands exactly)                                                   |
| `--mdt-ink-500`     | `240 7% 48%`          | `217.83 25.56% 64.71%` | #727283 muted text                                                                                                 |
| `--mdt-lime-05`     | `90 60% 98.04%`       | `132 20% 24.51%`       | #fafdf7                                                                                                            |
| `--mdt-lime-10`     | `88.2 54.84% 93.92%`  | `132 20% 24.51%`       | #f0f8e7                                                                                                            |
| `--mdt-lime-100`    | `87.6 54.35% 18.04%`  | `86.84 52.78% 85.88%`  | #304715                                                                                                            |
| `--mdt-lime-20`     | `86.8 52.78% 85.88%`  | `132 20% 24.51%`       | #ddeec8                                                                                                            |
| `--mdt-lime-30`     | `88.1 52.46% 76.08%`  | `132 20% 24.51%`       | #c4e2a2                                                                                                            |
| `--mdt-lime-40`     | `87.7 50.84% 64.9%`   | `87.69 50.84% 64.9%`   | #a9d378                                                                                                            |
| `--mdt-lime-50`     | `87.9 56% 50.98%`     | `87.69 50.84% 64.9%`   | #87c83c                                                                                                            |
| `--mdt-lime-60`     | `88 61.86% 38.04%`    | `88.12 52.46% 76.08%`  | #659d25                                                                                                            |
| `--mdt-lime-70`     | `87.7 61.9% 32.94%`   | `88.12 52.46% 76.08%`  | #588820                                                                                                            |
| `--mdt-lime-80`     | `88.2 59.44% 28.04%`  | `86.84 52.78% 85.88%`  | #4a721d                                                                                                            |
| `--mdt-lime-90`     | `87.4 57.38% 23.92%`  | `86.84 52.78% 85.88%`  | #40601a                                                                                                            |
| `--mdt-magenta-05`  | `330 80% 98.04%`      | `284.12 26.56% 25.1%`  | #fef6fa                                                                                                            |
| `--mdt-magenta-10`  | `331.1 87.1% 93.92%`  | `284.12 26.56% 25.1%`  | #fde2ef                                                                                                            |
| `--mdt-magenta-100` | `321.7 63.04% 18.04%` | `330 80.65% 87.84%`    | #4b1136                                                                                                            |
| `--mdt-magenta-20`  | `330 80.65% 87.84%`   | `284.12 26.56% 25.1%`  | #f9c7e0                                                                                                            |
| `--mdt-magenta-30`  | `328 77.32% 80.98%`   | `284.12 26.56% 25.1%`  | #f4a9d1                                                                                                            |
| `--mdt-magenta-40`  | `326.7 70.63% 71.96%` | `326.73 70.63% 71.96%` | #ea85bd                                                                                                            |
| `--mdt-magenta-50`  | `325.2 71.86% 60.98%` | `326.73 70.63% 71.96%` | #e354a7                                                                                                            |
| `--mdt-magenta-60`  | `323.9 75.2% 50.98%`  | `328 77.32% 80.98%`    | #e02495                                                                                                            |
| `--mdt-magenta-70`  | `322.1 70.59% 40%`    | `328 77.32% 80.98%`    | #ae1e79                                                                                                            |
| `--mdt-magenta-80`  | `321.7 69.05% 32.94%` | `330 80.65% 87.84%`    | #8e1a64                                                                                                            |
| `--mdt-magenta-90`  | `321.6 65.15% 25.88%` | `330 80.65% 87.84%`    | #6d174e                                                                                                            |
| `--mdt-neutral-10`  | `210 50% 98%`         | `216.43 56% 9.8%`      | #F6F9FC - Lightest                                                                                                 |
| `--mdt-neutral-100` | `218 24% 37%`         | `217.83 25.56% 64.71%` | #485975                                                                                                            |
| `--mdt-neutral-110` | `217 30% 24%`         | `217.5 29.27% 83.92%`  | #2B394F                                                                                                            |
| `--mdt-neutral-120` | `218 33% 21%`         | `217.5 29.27% 83.92%`  | #243147                                                                                                            |
| `--mdt-neutral-130` | `216 36% 18%`         | `217.5 29.27% 83.92%`  | #1D2A3E                                                                                                            |
| `--mdt-neutral-140` | `217 40% 15%`         | `220 36.59% 91.96%`    | #172336                                                                                                            |
| `--mdt-neutral-150` | `216 44% 12%`         | `217.5 29.27% 83.92%`  | #111C2C                                                                                                            |
| `--mdt-neutral-160` | `217 57% 10%`         | `220 36.59% 91.96%`    | #0B1628 - Darkest                                                                                                  |
| `--mdt-neutral-20`  | `217 52% 95%`         | `216.36 36.26% 17.84%` | #ECF1F9                                                                                                            |
| `--mdt-neutral-30`  | `220 34.7% 91.9%`     | `216.77 40.26% 15.1%`  | #E3E8F2 - decimals so it lands exactly; 30%/92% rendered #E4E9F1, one unit off the ruled field border (2026-09-22) |
| `--mdt-neutral-40`  | `218 29% 84%`         | `217.33 23.81% 37.06%` | #CAD3E2 - 27% rendered #CBD3E1, a unit off its own hex (C-115, 2026-09-22)                                         |
| `--mdt-neutral-50`  | `218 26% 65%`         | `216.67 22.13% 52.16%` | #8FA0BD - the comment read #8E9FBC; 218 26% 65% has always rendered #8FA0BD                                        |
| `--mdt-neutral-60`  | `217 24% 55%`         | `217.09 24.02% 55.1%`  | #7186A8                                                                                                            |
| `--mdt-neutral-70`  | `216 24% 52%`         | `216.67 22.13% 52.16%` | #697FA0                                                                                                            |
| `--mdt-neutral-80`  | `217 22% 45%`         | `217.83 25.56% 64.71%` | #5A6D8C                                                                                                            |
| `--mdt-neutral-90`  | `218 23% 41%`         | `217.83 25.56% 64.71%` | #516381                                                                                                            |
| `--mdt-orange-05`   | `20 60% 97%`          | `27 18.52% 21.18%`     | #fdf7f4                                                                                                            |
| `--mdt-orange-10`   | `26 84% 96%`          | `27 18.52% 21.18%`     | #fef5ee                                                                                                            |
| `--mdt-orange-100`  | `26 100% 10%`         | `27.06 100% 90%`       | #331400                                                                                                            |
| `--mdt-orange-20`   | `27 100% 90%`         | `10.59 12.41% 26.86%`  | #ffe8cc                                                                                                            |
| `--mdt-orange-30`   | `27 100% 82%`         | `17.14 21.54% 25.49%`  | #ffd199                                                                                                            |
| `--mdt-orange-40`   | `27 100% 74%`         | `27.07 100% 73.92%`    | #ffbb66                                                                                                            |
| `--mdt-orange-50`   | `26 100% 58%`         | `27.07 100% 73.92%`    | #ff8329 - Primary orange                                                                                           |
| `--mdt-orange-60`   | `26 100% 50%`         | `50.16 100% 49.02%`    | #ff6600                                                                                                            |
| `--mdt-orange-65`   | `26 100% 45%`         | `27.39 100% 81.96%`    | #e65c00                                                                                                            |
| `--mdt-orange-70`   | `26 100% 40%`         | `35.29 73.21% 59.02%`  | #cc5200                                                                                                            |
| `--mdt-orange-80`   | `26 100% 30%`         | `35.29 73.21% 59.02%`  | #993d00                                                                                                            |
| `--mdt-orange-90`   | `26 100% 20%`         | `35.29 73.21% 59.02%`  | #662900                                                                                                            |
| `--mdt-purple-05`   | `270 100% 98%`        | `244.29 32.81% 25.1%`  | #f8f3ff                                                                                                            |
| `--mdt-purple-10`   | `270 100% 95%`        | `244.29 32.81% 25.1%`  | #f0e6ff                                                                                                            |
| `--mdt-purple-100`  | `270 50% 25%`         | `270.59 100% 90%`      | #221166                                                                                                            |
| `--mdt-purple-20`   | `270 100% 90%`        | `248 28.3% 31.18%`     | #e1ccff                                                                                                            |
| `--mdt-purple-30`   | `270 100% 85%`        | `248 28.3% 31.18%`     | #d1b3ff                                                                                                            |
| `--mdt-purple-40`   | `270 100% 80%`        | _same_                 | #c299ff                                                                                                            |
| `--mdt-purple-50`   | `270 100% 75%`        | `270 100% 80%`         | #b380ff                                                                                                            |
| `--mdt-purple-60`   | `270 100% 70%`        | `270.74 91.01% 65.1%`  | #a366ff                                                                                                            |
| `--mdt-purple-70`   | `270 100% 65%`        | `270 100% 85.1%`       | #8a4dff                                                                                                            |
| `--mdt-purple-80`   | `270 60% 50%`         | `270.59 100% 90%`      | #6633cc                                                                                                            |
| `--mdt-purple-90`   | `270 63% 40%`         | `270.59 100% 90%`      | #442299                                                                                                            |
| `--mdt-red-05`      | `0 75% 98%`           | `332.5 23.08% 20.39%`  | #fef5f5                                                                                                            |
| `--mdt-red-10`      | `0 82% 96%`           | `332.5 23.08% 20.39%`  | #feecec                                                                                                            |
| `--mdt-red-100`     | `0 61% 12%`           | `0 88.24% 90%`         | #310c0c                                                                                                            |
| `--mdt-red-20`      | `0 88% 90%`           | `355.56 37.5% 28.24%`  | #fccfcf                                                                                                            |
| `--mdt-red-30`      | `0 80% 83%`           | `325.38 21.31% 23.92%` | #f6b1b1                                                                                                            |
| `--mdt-red-40`      | `0 84% 75%`           | `0 84.25% 75.1%`       | #f58a8a                                                                                                            |
| `--mdt-red-50`      | `0 79% 64%`           | `0 84.25% 75.1%`       | #ec5b5b - Primary red                                                                                              |
| `--mdt-red-60`      | `353 84% 46.7%`       | `0 79.23% 64.12%`      | #db132a - one decimal so the value lands exactly; at 47% it rendered #DD132B                                       |
| `--mdt-red-65`      | `0 70% 46%`           | `5.31 58.1% 49.61%`    | #c72323                                                                                                            |
| `--mdt-red-70`      | `0 82% 37%`           | `3.33 81.82% 69.8%`    | #ad1111                                                                                                            |
| `--mdt-red-80`      | `0 81% 25%`           | `0 88.24% 90%`         | #750c0c                                                                                                            |
| `--mdt-red-90`      | `0 74% 17%`           | `0 88.24% 90%`         | #4a090b                                                                                                            |
| `--mdt-teal-05`     | `180 40% 98.04%`      | `195.32 36.43% 25.29%` | #f8fcfc                                                                                                            |
| `--mdt-teal-10`     | `171.4 46.67% 97.06%` | `195.32 36.43% 25.29%` | #f4fbfa                                                                                                            |
| `--mdt-teal-100`    | `174 54.35% 18.04%`   | `174.55 44% 95.1%`     | #154742                                                                                                            |
| `--mdt-teal-20`     | `174.5 44% 95.1%`     | `195.32 36.43% 25.29%` | #edf8f7                                                                                                            |
| `--mdt-teal-30`     | `174.7 44.74% 85.1%`  | `195.32 36.43% 25.29%` | #c8eae7                                                                                                            |
| `--mdt-teal-40`     | `174.1 45.86% 73.92%` | _same_                 | #9edbd5                                                                                                            |
| `--mdt-teal-50`     | `173.8 51.96% 60%`    | `174.1 45.86% 73.92%`  | #64cec3                                                                                                            |
| `--mdt-teal-60`     | `173.7 59.17% 47.06%` | `174.71 44.74% 85.1%`  | #31bfb0                                                                                                            |
| `--mdt-teal-70`     | `173.7 59.77% 34.12%` | `174.71 44.74% 85.1%`  | #238b80                                                                                                            |
| `--mdt-teal-80`     | `174.1 59.48% 30%`    | `174.55 44% 95.1%`     | #1f7a71                                                                                                            |
| `--mdt-teal-90`     | `174.2 57.48% 24.9%`  | `174.55 44% 95.1%`     | #1b645d                                                                                                            |
| `--mdt-white`       | `0 0% 100%`           | _same_                 |                                                                                                                    |
| `--mdt-yellow-05`   | `46 100% 97%`         | `54.55 16.18% 26.67%`  | #fffbf0                                                                                                            |
| `--mdt-yellow-10`   | `48 100% 93%`         | `54.55 16.18% 26.67%`  | #fff6d9                                                                                                            |
| `--mdt-yellow-100`  | `50 100% 10%`         | `45.79 100% 85.1%`     | #332b00                                                                                                            |
| `--mdt-yellow-20`   | `46 100% 85%`         | `54.55 16.18% 26.67%`  | #ffecb3                                                                                                            |
| `--mdt-yellow-30`   | `46 100% 77%`         | `54.55 16.18% 26.67%`  | #ffe28c                                                                                                            |
| `--mdt-yellow-40`   | `45 100% 70%`         | `45.1 100% 70%`        | #ffd866                                                                                                            |
| `--mdt-yellow-50`   | `45 100% 63%`         | `45.1 100% 70%`        | #ffce40                                                                                                            |
| `--mdt-yellow-60`   | `45 89% 53%`          | `46.15 100% 77.06%`    | #f5c71a                                                                                                            |
| `--mdt-yellow-70`   | `50 100% 40%`         | `46.15 100% 77.06%`    | #ccab00                                                                                                            |
| `--mdt-yellow-80`   | `50 100% 30%`         | `45.79 100% 85.1%`     | #998000                                                                                                            |
| `--mdt-yellow-90`   | `50 100% 20%`         | `45.79 100% 85.1%`     | #665600                                                                                                            |

### Scoped overrides — 2

A component stylesheet re-pointing a token for its own subtree. These are **not** new tokens and are not counted above; they are listed because a re-point is invisible from the token name alone.

| Token          | Re-pointed in                         | To    |
| -------------- | ------------------------------------- | ----- |
| `--mdt-border` | `src/components/LeftNav/left-nav.css` | `var( |

    --mdt-neutral-20

)`|
|`--mdt-destructive`|`src/components/LeftNav/left-nav.css`|`var(
--mdt-red-60
)` |

<!-- generated:index:end -->
