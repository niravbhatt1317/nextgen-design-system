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

Sixteen steps. **The number is a ratio to the 8px base, not a position in a list** — `space-100` is
8px, `space-050` is half of it, `space-200` is twice. That is the one kind of number the naming
ruling lets a consumer see: a position-number means a different thing in every family it appears
in and cannot take a new step without renaming its neighbours; a ratio means the same thing
everywhere and can.

| Token              | Tailwind utility   | Value      | px  | Uses | Replaces |
| ------------------ | ------------------ | ---------- | --- | ---- | -------- |
| `--mdt-space-0`    | `mdt-p-space-0`    | `0rem`     | 0   | 243  | `p-0`    |
| `--mdt-space-025`  | `mdt-p-space-025`  | `0.125rem` | 2   | 107  | `p-0.5`  |
| `--mdt-space-050`  | `mdt-p-space-050`  | `0.25rem`  | 4   | 256  | `p-1`    |
| `--mdt-space-075`  | `mdt-p-space-075`  | `0.375rem` | 6   | 176  | `p-1.5`  |
| `--mdt-space-100`  | `mdt-p-space-100`  | `0.5rem`   | 8   | 868  | `p-2`    |
| `--mdt-space-125`  | `mdt-p-space-125`  | `0.625rem` | 10  | 137  | `p-2.5`  |
| `--mdt-space-150`  | `mdt-p-space-150`  | `0.75rem`  | 12  | 470  | `p-3`    |
| `--mdt-space-175`  | `mdt-p-space-175`  | `0.875rem` | 14  | 36   | `p-3.5`  |
| `--mdt-space-200`  | `mdt-p-space-200`  | `1rem`     | 16  | 623  | `p-4`    |
| `--mdt-space-250`  | `mdt-p-space-250`  | `1.25rem`  | 20  | 77   | `p-5`    |
| `--mdt-space-300`  | `mdt-p-space-300`  | `1.5rem`   | 24  | 231  | `p-6`    |
| `--mdt-space-400`  | `mdt-p-space-400`  | `2rem`     | 32  | 95   | `p-8`    |
| `--mdt-space-500`  | `mdt-p-space-500`  | `2.5rem`   | 40  | 11   | `p-10`   |
| `--mdt-space-600`  | `mdt-p-space-600`  | `3rem`     | 48  | 13   | `p-12`   |
| `--mdt-space-800`  | `mdt-p-space-800`  | `4rem`     | 64  | 12   | `p-16`   |
| `--mdt-space-1000` | `mdt-p-space-1000` | `5rem`     | 80  | 3    | `p-20`   |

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
the merger entry, `cn('mdt-p-space-050', 'mdt-p-space-200')` would keep **both** classes and the
browser would apply the alphabetical winner — the same defect that rendered a `color="error"`
button black, arriving by a different door. Measured before and after, not assumed.

**Migrated so far:** Badge (gap and padding, all three sizes plus the icon-only reset).

---

## 4 · Typography

| Token             | Tailwind        | Stack                                               |
| ----------------- | --------------- | --------------------------------------------------- |
| `--mdt-font-sans` | `mdt-font-sans` | System UI stack — no webfont required               |
| `--mdt-font-mono` | `mdt-font-mono` | `ui-monospace`, JetBrains Mono, Fira Code, Consolas |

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

**336 tokens.** `globals.css` is the source — this table is maintained by hand and a hand-kept count
drifts, so re-derive it rather than quote it. It read "92 primitive, 25 semantic" until 2026-10-15,
when the five category families, the avatar tones and the `--mdt-fixed-*` set had already landed and
gone uncounted: **74 tokens absent from a reference whose job is to list them.**

| Primitives          | Count   |
| ------------------- | ------- |
| Core                | 2       |
| Neutral             | 16      |
| Red                 | 12      |
| Orange              | 12      |
| Yellow              | 11      |
| Green               | 11      |
| Blue                | 13      |
| Purple              | 11      |
| Indigo (category)   | 11      |
| Teal (category)     | 11      |
| Magenta (category)  | 11      |
| Cyan (category)     | 11      |
| Lime (category)     | 11      |
| Ink (console)       | 2       |
| Azure (console)     | 1       |
| Emerald (console)   | 1       |
| **Primitive total** | **147** |

| Semantic and per-component | Count   |
| -------------------------- | ------- |
| Semantic                   | 39      |
| Badge tones                | 24      |
| Feedback surface           | 20      |
| Avatar tones               | 12      |
| Nav                        | 11      |
| Fixed (theme-invariant)    | 7       |
| Destructive fill           | 4       |
| Chart palette              | 10      |
| Chart series palette       | 20      |
| Chart Calm theme           | 18      |
| **Subtotal**               | **165** |

| Scales and other | Count  |
| ---------------- | ------ |
| Spacing          | 16     |
| Layering (`z`)   | 10     |
| Elevation        | 6      |
| AI gradient      | 4      |
| Typography       | 2      |
| Radius           | 1      |
| Sizes            | 1      |
| **Subtotal**     | **40** |

**147 + 165 + 40 = 352.** (286 until 2026-10-28, when the chart palette's ten arrived; 306 on
2026-12-10 with the Default theme's twenty; 335 the same day with Calm's eighteen; 336 when
`--mdt-divider` came in from main; **352 on 2026-12-16 with the spacing scale's sixteen** — the
first non-colour scale minted under the 15 December ruling, and the first time this census grew by
something that is not a colour since layering.)

**The published package reports 360, not 352, and the gap is not an error in either number.**
`npm run check:api` reads `dist/styles.css`, which carries the eight tokens declared in component
stylesheets (`chart.css`, `slider.css`, `pageFrame.css`) that `globals.css` never sees. Under the
15 December ruling those eight are legitimate tier-3 component tokens rather than an accident, and
they belong in this census once they are moved into the grammar. Until then: 352 here, 360 shipped,
and the difference is exactly those eight.

**Two numbers in this table were wrong before Calm touched it, and re-deriving found them** —
which is the reason the paragraph above says to re-derive rather than quote. The series palette is
**20** names, not the 25 it claimed (`categorical-1`…`8`, two greys, `seq-a-1`…`5`, `seq-b-1`…`5`),
and its 25 was never added into the subtotal either, so the two errors partly hid each other.
Semantic is **38**, not 37. Counted by parsing the `:root` block of `globals.css` for
`--mdt-*:` declarations and bucketing them by prefix.

**Semantic went to 39 by two corrections landing at once (2026-12-13).** This branch re-derived it
from 37 to 38 — a miscount — while `main` took it from 37 to 38 by adding `--mdt-divider`, a real
new token. Both wrote 38 for different reasons, and merging them without looking would have lost
the divider from the count. Verified by diffing the `--mdt-*` names in each `:root`: `main` adds
exactly one, this branch adds thirty-eight.
