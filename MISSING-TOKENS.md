# Missing Tokens

A record of every design decision in this system that is **not** currently a token.

[`TOKENS.md`](./TOKENS.md) lists what exists. This file lists what should exist and doesn't —
places where components are silently using framework defaults or hardcoded values instead of a
decision we made on purpose.

> **Why this matters:** a value that isn't a token can't be changed centrally, can't be
> documented, and can't be handed to an AI tool as a rule. Every gap below is somewhere the
> system quietly stops being a system.

**Audited:** 28 July 2026, across all 39 components. Colour re-audited 29 July 2026.

---

## Summary

| Category                             | Status        | Where it leaks                     |
| ------------------------------------ | ------------- | ---------------------------------- |
| **Colour — the quiet-variant pair**  | ❌ Missing    | Badge, Button (7 variants)         |
| **Colour — status tones beyond six** | ⚠️ Decision   | Table cell recipes (status column) |
| **Colour — dark surface steps**      | ❌ Missing    | Feedback surfaces (Toast, Banner)  |
| Border radius                        | ✅ Complete   | — (seven steps, 2026-12-30)        |
| Typography — family                  | ✅ Complete   | —                                  |
| Elevation / shadow                   | ✅ Complete   | —                                  |
| Layering / z-index                   | ✅ Complete   | —                                  |
| Spacing                              | ✅ Complete   | 23 steps, 4px base, Badge migrated |
| Type scale (size)                    | ✅ Complete   | 9 steps, named, rem, no migration  |
| **Font weight**                      | ❌ Missing    | Most components                    |
| **Letter spacing**                   | ❌ Missing    | Command                            |
| **Opacity**                          | ✅ Complete   | — (five jobs, 2026-12-30)          |
| **Border width**                     | ✅ Complete   | — (four steps, 2026-12-30)         |
| **Motion — duration & easing**       | ❌ Missing    | ~8 components + all 14 animations  |
| **Breakpoints**                      | ❌ Missing    | Container only                     |
| **Hardcoded sizes**                  | ❌ Violations | 10 shipped components              |
| **Colour — dark surface tints**      | ⚠️ Mixed      | The 6 feedback tones, dark mode    |

**11 categories missing, 1 partial, 1 mixed-by-hand, 1 set of live violations.**

> **Line height shipped on 2026-12-22**, bundled into each type step, so components can now
> migrate onto the type scale. Font weight is held until the rest of type is decided (Nirav,
> 2026-12-22). See `src/docs/foundation/Type.mdx`.

---

## Colour — status tones beyond six

`BadgeTone` ships six values: `neutral`, `info`, `success`, `warning`, `danger`, `ai`. One of them,
`ai`, is named for what it is for, so borrowing its purple for an unrelated state would make the
name a lie. **Five are usable for status.**

A service-desk lifecycle needs seven distinct states, and the reference design gives each its own
colour — blue, amber, orange, green, grey, purple, red. Per the token rule this was mapped to the
nearest tones we own rather than a seventh colour being invented, and two pairs now share:

| State    | Tone given | Shares with                                      |
| -------- | ---------- | ------------------------------------------------ |
| Reopened | `info`     | Open — defensible: it _is_ open again            |
| On Hold  | `neutral`  | Closed — defensible: nobody is working on either |

So colour carries the _class_ of state and the label carries which one. That is a workable position,
not a bug — but whether a seventh tone should exist is a **palette decision for the design owner**,
not something to settle in a story. Live example: Storybook → Components → Table → Cell Recipes →
**Editable status tag**.

---

## Colour — the console's `blue-10` (#F0F6FE), the picked-row ground

The console overrides `--mdt-blue-10` to `214 90% 97%` (#F0F6FE) in its own
`src/styles/global.css:121`, and `--mdt-feedback-info-bg` to the same value on line 155. The library
holds `213 100% 96%` (#EBF4FF). Both are the ground under a picked row since the one selection look
(#180), so the two repositories paint that row slightly differently today.

**What shifts if adopted: nothing measurable.** The per-channel delta is **5, 2, −1** — relative
luminance 0.8958 against 0.9159 — and the row's own label ink #1D2B3E reads **12.89:1** on ours
against **13.17:1** on theirs. Both are far above AA either way, and no component distinguishes the
two.

This is logged rather than taken because of the **2026-10-14 ruling** (DECISIONS.md), which rejected
a submission re-pointing eight light tokens at the console's values. `blue-10` was in that bundle,
but it was not what the ruling was about: the grounds given were `neutral-110/-130/-150` collapsing
into one value and `muted-foreground` falling to 2.65:1. Neither applies here. So this one is the
**safe member of a rejected bundle**, and separating it out is the point of this entry.

It stays unadopted for a different reason: there is nothing to gain. The override costs the console
nothing, re-pointing a ramp step costs a published value change for every consumer, and a difference
of 5/255 in one channel is not worth that. **Not a defect, and not a drift to chase** — a consumer
overriding a token is the theming mechanism working as designed. If the two should ever be
reconciled, it is the console dropping its override, not the library moving its step.

---

## Colour — the console's info border (#C9DDF7)

The console mock draws the info Banner's edge in `214 75% 88%` (#C9DDF7), typed into its own
`global.css`. No ramp step is near it: the closest owned colours are greys (neutral-40 #CAD3E2,
neutral-30 #E3E8F2), and the nearest blue is `blue-20` #A3CDFF, which `--mdt-feedback-info-border`
already points at. When the light tokens were matched to the console (Kevin, 2026-10-13), this one
was left on `blue-20` rather than adding a colour. Searched the blue, azure and neutral ramps by
distance. Whether the info edge should be a new light-blue step is the design owner's call.

---

## Colour — the Category ramps have no dark step that works as a chart mark

Five families carry `role: 'Category'` in `src/docs/foundation/Colors.stories.tsx` — **indigo, teal,
magenta, cyan, lime** — ruled in on 2026-09-10 (55 tokens). They are the categorical palette: the
colours that say "six different things" rather than "more and less of one thing", which is what the
`--mdt-chart-s1…s5` blue ramp says.

**In light they work.** Checked across every step of all five, all pairs, against `#ffffff`:

| slot | token        | value     |
| ---- | ------------ | --------- |
| 1    | `indigo-70`  | `#3945ac` |
| 2    | `teal-60`    | `#31bfb0` |
| 3    | `magenta-80` | `#8e1a64` |
| 4    | `cyan-70`    | `#0d7ca0` |
| 5    | `lime-60`    | `#659d25` |

Every check passes — colourblind separation ΔE 11.1, normal vision 15.6. Note it is **not** step 60
across the board: at 60, `cyan` and `teal` are both blue-greens and fall to ΔE 14.5, under the 15
floor. The steps above are the combination that holds.

**In dark not one step of any of the five is usable as a mark.** Their dark values are pale washes
built to sit _behind_ light text: `teal-60` is `#C8EAE7` at chroma 0.036, which reads grey; every
Category value in dark lands at L 0.82–0.91, well above the 0.48–0.70 band a mark needs on the
`#07101F` card. All 145 owned dark token values were checked, every family: only `#008CFF`
(`blue-50`/`blue-60`/`azure-60`) and `#A855F7` (`purple-60`) survive, and both are spoken for —
Brand and AI.

So the categorical palette is **light-only**, and a multi-series chart in dark has nothing to draw
with. The existing charts are unaffected: they use the status tones and the `s1…s5` ramp, which
both carry working dark values.

What would close it: **a dark step for each of the five Category families** — not new hues, the
missing rung on ladders already owned, the way `--mdt-chart-good` goes `#14804A` light to `#34A88A`
dark. Five values, the design owner's ruling, following the precedent of the 2026-09-10 families.

Found while scoping the ECharts chart layer, 2026-12-08. Measured with the data-visualization
palette checker (Machado CVD simulation, OKLab ΔE).

---

## Colour — the hairline has no semantic name

Two edge colours are in use and neither is wrong. **14 components draw neutral-20** (#ECF1F9 light,
#1D2A3E dark) — Card, Table, TreeSelect, ActionCard, SelectableCard, AdvancedFilter, IconTile,
TargetBuilder and the `*Old2` copies. **21 draw the semantic `border`** (#CAD3E2 light) — Dialog,
Sheet, Toolbar, Separator, Sidebar, PageFrame and the rest.

`Card.tsx` used to carry the note that named this: _"The card's own outline uses `border`; the
lines inside it use `muted`, one step lighter ... A dedicated divider token would say this better."_
#201 moved Card to neutral-20 for both and deleted the note, which is why this entry exists.

The gap is a **semantic name for the hairline** — the thin line that separates, as distinct from
`--mdt-border`, the colour that outlines. Today a component picks a primitive and the choice
spreads by copying whichever neighbour was written first. Fourteen files repeat the value, so
changing "the colour of a card edge" is fourteen edits rather than one.

Ruled deferred by Nirav on 2026-11-05 ("we will make it better later") — see `DECISIONS.md`,
_Two edge colours, and we live with it for now_.

**Resolved 2026-12-10: `--mdt-divider`** (Nirav: "use the border token if we have border token as
neutral-20, or introduce one if border token value is diff"). `--mdt-border` is neutral-40, so a new
name: `--mdt-divider`, neutral-20 in both themes. All fourteen components and the drawer's
hairlines read it now, on `nikhil/side-drawer-spec` (#206). The 21 on `--mdt-border` stay there -
an outline, not a hairline.

---

## Colour — a neutral step between 40 and 50

The neutral ramp jumps from **neutral-40 `#CBD3E1`** straight to **neutral-50 `#8FA0BD`**. Measured
in sRGB that is a distance of 63 — by far the widest gap in the ramp — and a control that needs to
go _one shade darker_ has nowhere to land.

`Switch` hit it first. Its unchecked track rests on `--mdt-input`, which **is** neutral-40, so
hovering to neutral-40 changes nothing; hovering to neutral-50 overshoots. The mock
(`mocks/foundation/switch.html`, 2026-09-22) draws `#B9C3D4`, which sits between the two:

| Step       | Hex       | Distance from `#B9C3D4` |
| ---------- | --------- | ----------------------- |
| neutral-40 | `#CBD3E1` | 27.4                    |
| **wanted** | `#B9C3D4` | —                       |
| neutral-50 | `#8FA0BD` | 59.3                    |

So `Switch.tsx` currently carries the raw hex, and it is the one token-rule violation in that
component. Mapping it to the nearest step we own would either remove the hover entirely
(neutral-40) or make it read as a press rather than a hover (neutral-50).

**Whether the ramp gains a step here is a palette decision for the design owner.** Any control that
wants a hover one shade off a neutral-40 resting state will want the same thing, so this is not
`Switch`'s problem alone.

---

## Colour — the quiet-variant pair

Colour used to be the one complete category. It is not, and the gap is worth reading before the
rest, because it is the only one that has already forced components to work around it.

**The gap:** each tone has a token for the loud version and nothing for the quiet one.

| What exists                                               | What is missing                            |
| --------------------------------------------------------- | ------------------------------------------ |
| `--mdt-success` — the solid green fill                    | a **pale** green to tint a background with |
| `--mdt-success-foreground` — white, for text on that fill | a **deep** green to write on that tint     |
| same for `destructive`, `warning`, `info`                 | same for all four                          |

Two things follow from that, and both are already in the code:

**1 · A tinted button or badge has to reach for the primitive ramps.**
`Badge` builds all six of its tones from `green-10` / `green-80` style pairs with `dark:` flips,
and `Button` now does the same for its seven quiet variants. Neither is hardcoding — the ramps are
tokens — but neither is using a semantic token either, so the pairing is a decision repeated in two
places instead of stated once.

**2 · A tone cannot be both a fill and a text colour.**
`--mdt-success` has to be deep enough for white text to sit on it. That same green, used as _text_
on the dark page, only reaches 3.7:1 — under the 4.5:1 minimum. So `Icon`, `FormLabel`,
`FormMessage` and `FormDescription` all carry a `dark:mdt-text-green-40` override. `destructive`
has the identical problem and does not yet have the override — its dark-mode error text measures
**3.6:1 and fails today**.

**The proposal — three tokens per tone instead of two:**

| Token                      | Job                          | Success would be                  |
| -------------------------- | ---------------------------- | --------------------------------- |
| `--mdt-success`            | solid fill                   | `green-70` light, `green-70` dark |
| `--mdt-success-foreground` | text on that fill            | `white`, `white`                  |
| `--mdt-success-subtle`     | tinted background            | `green-10` light, `green-90` dark |
| `--mdt-success-on-subtle`  | text on the tint             | `green-80` light, `green-30` dark |
| `--mdt-success-text`       | the tone as text on the page | `green-70` light, `green-40` dark |

Repeat for `destructive`, `warning` and `info`. That is 12 new tokens, and it would let `Badge` and
`Button` delete every primitive-ramp class they currently carry — plus fix the destructive dark-mode
text failure in one place rather than eleven.

**Not built.** This is a design decision, so it is written down rather than assumed.

---

## Colour — the chart layer, after the 2026-12-10 ruling

Three gaps, all of them ruled and none of them guesswork. The series palette that used to sit here
is **closed**: `--mdt-chart-categorical-1…8` ships with the Default theme, and `--mdt-chart-quiet`
and `--mdt-chart-neutral` close the two greys the charts were painting from raw ramp steps.

**1 · There is no divergent scale.** Nothing answers "above or below a baseline" — faster and slower
than target, over and under budget, a change that can go either way. A sequential scale cannot: one
hue, one direction. This needs two poles and a neutral midpoint.

The pair is already picked. **Magenta ↔ cyan is the only one that holds in both themes** — red ↔
blue breaks in dark, where the lightness stops climbing (0.71, 0.66, 0.75 instead of a monotone
run). Seven steps, measured:

|       |                                                                       |
| ----- | --------------------------------------------------------------------- |
| light | `#8E1A64` `#E354A7` `#F9C7E0` `#ECF1F9` `#C6EAF6` `#2BB5E3` `#0D7CA0` |
| dark  | `#F9C7E0` `#EA85BD` `#482F51` `#1D2A3E` `#1C4660` `#6CC7E5` `#9BD9EE` |

That is **14 values**. Ruled, not built.

**2 · One of the three chart themes does not exist.** Default and **Calm** ship — Calm as 18 token
names carrying 36 values, picked with `data-chart-theme="calm"` on any ancestor of a chart. **No
chart component changed to gain a theme**, so the mechanism is available to Lively for free.

**Lively** is parked, with its eight series colours final and measured —
**[`docs/parked/chart-theme-lively.md`](docs/parked/chart-theme-lively.md)** carries the values,
the measurements and the steps, so resuming it is implementation and not research.

It is blocked on a capability rather than a decision. Some of its values are legal as large fills
carrying a legend, a label and a table view, and illegal as a 2px line or an 8px marker, and the
chart layer has no way to express "this slot is fill-only" — so shipping those tokens first would
ship a trap. **Measured 2026-12-10, that split is worse than first recorded:** it is five of
sixteen values, not three, and **which five depends on the theme** — chartreuse fails in both,
coral and ice only in light, violet only in dark. So fill-only is a property of a token _in a
theme_, which is a harder thing for the chart layer to express than a flag on a token. Only four of
the eight hues clear 3:1 in both themes, so shipping the passing subset is not a fallback either.

**Lively does not want a third magnitude scale.** An earlier version of this entry scoped it at "8
series + 15 scale values" and called the missing `seq-c` the second half of the blocker. That was a
want written down as a requirement, and item 3 below contradicts it: two scales is the measured cap
for every theme. Lively is **18 token names carrying 36 values, exactly the shape of Calm**.

**3 · No theme has more than two magnitude scales, and that is a measurement, not a shortfall.** A
sequential scale spends lightness on magnitude, so hue is the only thing left to separate two of
them — and most of our families collapse onto each other there. A plum scale is **ΔE 0.1** from a
magenta one; violet is 3.2 from indigo; indigo is 2.8 from the blue we already ship. Default caps at
two (blue + rust, ΔE 18.3) because a third drops the worst pair to 13.3.

---

## 1 · Elevation / shadow — ✅ DONE

Six tokens, `--mdt-shadow-none` through `--mdt-shadow-xl`. Defined in `globals.css`, wired into
`tailwind.config.ts`. See [`TOKENS.md`](TOKENS.md).

The light values are **identical to the Tailwind defaults** the 37 existing uses already resolved
to, so migrating a component from `mdt-shadow-md` to the token is a rename rather than a restyle.

**The dark-mode question is answered.** A black shadow at 10% is invisible on a dark surface, so in
dark mode the drop shadow roughly quadruples in opacity _and_ a hairline light edge is baked into
the token as a `0 0 0 1px` ring. Both, not either — the ring is what actually separates an overlay
from the page on very dark surfaces. It lives inside the token so no component has to remember it
and none can forget it.

**Still to do:** ~18 components use `mdt-shadow-sm/md/lg`, which now resolve to the tokens
automatically. That works, but the intent is not stated in the code. A migration pass to make each
component name the step it means is worth doing as its own change.

---

## 2 · Layering / z-index — ✅ DONE

Eight tokens, `--mdt-z-base` through `--mdt-z-toast`. See [`TOKENS.md`](TOKENS.md).

**The open question is answered: yes, a tooltip sits above a modal.** Anything triggered _from_
something else has to render above it or it is clipped by the very surface that opened it — which
is why `dropdown`, `popover` and `tooltip` all sit above `modal` rather than below it. `toast` is
last, because a toast reports on the application rather than on whatever happens to be open.

**Still to do:** 15 uses of `mdt-z-50` and 2 of `mdt-z-10` remain in components. They are not
broken, but they are still the coin-toss this token set exists to end. Migrating them is its own
change.

---

## 3 · Spacing — ✅ DONE (2026-12-16, settled 2026-12-17)

**Settled on 17 December after measuring the console as well as this library.** Four steps were
added that the library alone could not see — 18px, 22px, 28px and 36px, each about 31 platform uses
against three or four here — and the base moved from 8px to 4px, which changed no value and renamed
every one. That move is what then allowed the three values with the _most_ demand to be named at
all: **1px (44 uses), 3px (32) and 5px (35)**, impossible on an 8px base because a step can only be
named when its ratio to the base is a whole percent. Twenty-three steps.

`--mdt-space-025` (1px) is the one step quoted in px rather than rem, because every use of it aligns
to a border that does not scale with the reader's font size. Measured in the built stylesheet: at a
24px root it still computes to 1px, while 3px becomes 4.5px and 4px becomes 6px.

Sixteen tokens, `--mdt-space-0` through `--mdt-space-2000`. Defined in `globals.css`, wired into
`tailwind.config.ts`, declared to the class merger in `src/utils/cn.ts`, and generated from the one
list in `src/styles/spacing.ts`. See [`TOKENS.md`](TOKENS.md).

**The scale was measured, not designed.** Counted across every `.tsx` under `src/components`, on
padding, margin and gap only: sixteen steps cover **3,358 of 3,387 uses**. There was never a
spacing decision to make — there was a vocabulary nobody had written down, which is why it grew a
tail of `p-[18px]` and `p-[22px]` with no name to reach for instead.

**The proposal that used to sit here has been superseded, and it is worth saying why.** It
proposed `--mdt-space-1` … `--mdt-space-9` on a 4px base, numbered by position. Position-numbers
are what the naming ruling of 15 December retired at any tier a consumer can see: `space-5` tells
you only that it comes after `space-4`, and a step inserted between them renames everything above.
The scale numbers each step as a **ratio to the 4px base** — `space-100` is 4px, `space-050` is half
of it, `space-200` is twice. `space-250` proves the difference on day one: 10px had 137 uses and no
name under the old proposal, and slots in here disturbing nothing.

**The open question is answered, and the first answer was wrong.** It was ruled 8px on 16 December
because 8px has the most uses — 868 on padding and gap, more than twice any other step. That is
true and it was the wrong criterion. The base decides which values can EVER be named: a step is
nameable only when `px / base * 100` is a whole number, so an 8px base names even pixels only.
Nine of the platform's fourteen off-scale values are odd, and 1px, 3px and 5px alone account for
111 uses that an 8px base could never express. Re-ruled to **4px** on 17 December; no value moved,
every step took a new name. 8px is still the busiest value, now `space-200`.

**Values are rem, matching what Tailwind's own steps compile to**, so converting a component is a
true no-op — measured against the published `dist/styles.css`, old classes beside new, in light, in
dark, and at a 20px root font size. The first draft used px, which looked tidier and would have
pinned every gap in the library while a reader's enlarged text grew around it.

**Utilities carry the namespace** — `mdt-p-space-200`, not `mdt-p-100` — because Tailwind's numbers
are a ratio to 4px and ours to 8px, so a bare number would mean 400px to one reader and 8px to
another.

**Still to do:** Badge is migrated as the proof. Roughly 3,380 on-scale uses remain across the other
components; they are not broken, since Tailwind's steps are kept and name the same pixels, but they
do not state their intent. Migrating them is its own change, component by component.

**What this does NOT fix, and the measurement that shows it:** the ~45 arbitrary spacing escapes
(`pr-[34px]`, `pt-[22px]`, `gap-[7px]`) match **none** of the sixteen token values — zero overlap.
They are escapes precisely because they are off-scale, so each one is a decision to move a value,
not a rename. The table at the end of this file still holds them.

**Sizing is deliberately untouched.** `h-5`, `w-6`, `size-3` read Tailwind's spacing key too, but a
control's height is not a spacing decision. It belongs to a sizing scale that has not been ruled.

---

## 4 · Type scale — SIZE SHIPPED, the rest MISSING

**Priority: HIGH.** Font _families_ are tokenised. **Size is, as of 22 December.** Weight,
letter spacing and line height are not.

### 4a · Size — ✅ shipped

Nine steps, `--mdt-font-size-caption` (11px) through `--mdt-font-size-display-xlarge` (32px), in
rem, with `mdt-text-size-*` utilities. `src/styles/type.ts` is the one list; `type.test.ts` fails
if `globals.css` drifts from it. The full table and the reasoning are in
`src/docs/foundation/Type.mdx`.

**The proposal that used to sit here has been superseded, and it is worth saying why.** It
proposed `--mdt-font-size-xs` through `-4xl`: t-shirt sizes, which are position-names wearing
letters. `xs` tells you only that it is smaller than `sm`, and a step inserted between them has
nowhere to go — the same defect the 15 December naming ruling retired numbered names for. The
shipped names say what each step is **for**, which the console's own rulebook had already
measured: table cell 12, button 13, sidebar row 14, page title 20, card value 24.

The old proposal was also right about one thing and it has not been done: _"each paired with a
deliberate line height rather than a framework default."_ The shipped tokens are **size only**,
which is precisely why no component has been migrated onto them — see 4c.

**Scale set by ruling, not by preference.** 11/12/13/14/16/20/24/30/32, measured from the product
after every other size was moved onto them over 21–22 December. Nothing below 11, nothing between
the steps.

### 4b · Weight

**No longer missing — shipped 2026-12-24.** `--mdt-font-weight-regular` (400), `-medium` (500),
`-semibold` (600), `-bold` (700). Tailwind's own weight utilities point at them, so the components
needed no rename. The list is `src/styles/weight.ts`; bold has one job, a strong word inside a
sentence (`DECISIONS.md`, 2026-12-24).

### 4c · Line height — shipped 2026-12-22

**No longer missing.** Eight numbered steps and `flat` (`--mdt-leading-350` … `--mdt-leading-900`,
`--mdt-leading-flat`), and every type step now carries one as its default — so a component moving
off a Tailwind size utility keeps its leading. The list is `src/styles/leading.ts`; the reasoning,
and the census it came from, are in its header and in `DECISIONS.md` (2026-12-22).

`Tabs` and `KpiCard` are the first consumers, and nothing on screen moved for either.

### 4d · Letter spacing

**No longer missing — shipped 2026-12-24.** `--mdt-tracking-tight` (−0.01em, large figures and
titles) and `--mdt-tracking-caps` (0.04em, uppercase labels and shortcut hints). The list is
`src/styles/tracking.ts`. The wide spacing on masked secrets and code fields is deliberately not a
token (`DECISIONS.md`, 2026-12-24).

**Open question for design:** is there an agreed type scale anywhere — a Figma file, a spec, a
screenshot? If one exists we tokenise it. If not, this is a decision to make.

---

## 5 · Motion — duration & easing — MISSING

**Priority: MEDIUM.**

Two separate problems:

1. Components use `mdt-duration-200`, `mdt-duration-300`, `mdt-duration-500` and
   `mdt-ease-in-out` — Tailwind defaults, inconsistently chosen.
2. All **14 animations** in `tailwind.config.ts` hardcode `0.2s ease-out`. Changing the system's
   animation feel means editing 14 lines.

**Found in:** Button, Dialog, Sheet, Command, HoverCard, plus every keyframe animation

**Proposed tokens**

| Token                    | Value | Use                          |
| ------------------------ | ----- | ---------------------------- |
| `--mdt-duration-instant` | 100ms | Hover, focus                 |
| `--mdt-duration-fast`    | 150ms | Toggles, small state changes |
| `--mdt-duration-normal`  | 200ms | Dropdowns, tooltips          |
| `--mdt-duration-slow`    | 300ms | Dialogs, sheets              |
| `--mdt-ease-out`         | —     | Entering                     |
| `--mdt-ease-in`          | —     | Leaving                      |
| `--mdt-ease-in-out`      | —     | Moving                       |

**Accessibility note:** there is currently no `prefers-reduced-motion` handling anywhere in the
system. Users who ask their operating system to reduce animation still get all of it. This is a
WCAG concern and should be handled at the token layer.

---

## 6 · Opacity — ✅ DONE

**Shipped 2026-12-30:** five tokens, one per job (`--mdt-opacity-disabled`, `-dimmed`, `-dragging`,
`-busy`, `-glyph`). See DECISIONS.md, 2026-12-30, and `src/styles/shape.ts`. What follows is the gap
as it was first written, kept as the record.

**Priority: MEDIUM.**

Found across ~25 components: `mdt-opacity-0`, `-15`, `-20`, `-50`, `-60`, `-70`, `-100`.

Seven different values with no rule about which means what. `opacity-50` and `opacity-60` both
appear to mean "disabled" in different components.

**Proposed tokens**

| Token                    | Meaning                      |
| ------------------------ | ---------------------------- |
| `--mdt-opacity-disabled` | Disabled controls            |
| `--mdt-opacity-muted`    | De-emphasised text and icons |
| `--mdt-opacity-overlay`  | Backdrops behind modals      |
| `--mdt-opacity-hidden`   | Fully transparent            |

**Open question for design:** confirm one value for "disabled" and apply it everywhere. Today it
is inconsistent between components — a visible inconsistency users can notice.

---

## 7 · Border width — ✅ DONE

**Shipped 2026-12-30:** four tokens (`--mdt-border-width-none`, `-hairline`, `-mark`, `-strong`). See
DECISIONS.md, 2026-12-30. What follows is the gap as it was first written.

**Priority: LOW.**

`mdt-border-0` and `mdt-border-2` used across ~10 components. Default width is never stated.

**Proposed tokens:** `--mdt-border-width-none`, `-thin` (1px), `-thick` (2px)

---

## 8 · Border radius — ✅ DONE

**Shipped 2026-12-30:** seven numbered steps (`--mdt-radius-0` to `--mdt-radius-full`), with
`--mdt-radius` kept as another name for the 8px step. The focus ring got its tokens in the same
release. See DECISIONS.md, 2026-12-30. What follows is the gap as it was first written.

**Priority: MEDIUM.**

One base token exists (`--mdt-radius: 0.5rem`) with `md` and `sm` derived by subtraction. That
is a clever trick but an incomplete scale — there is no `xs`, `xl`, or `full`, and pill-shaped
elements have nowhere to point.

**Proposed additions:** `--mdt-radius-xs`, `--mdt-radius-xl`, `--mdt-radius-full`

---

## 9 · Breakpoints — MISSING

**Priority: LOW** for a component library, **HIGH** the moment anyone builds a page with it.

Only the container has a breakpoint (`2xl: 1400px`). No responsive scale is defined, so any
product built on this library will invent its own.

**Proposed tokens:** `--mdt-screen-sm`, `-md`, `-lg`, `-xl`, `-2xl`

---

## 10 · Hardcoded sizes — ACTIVE VIOLATIONS

**Priority: HIGH.** These are not gaps in the token system — they are the token rule already
being broken, in shipped code.

| Component                                                                | Hardcoded value                       | Should be                    |
| ------------------------------------------------------------------------ | ------------------------------------- | ---------------------------- |
| `Textarea.tsx`                                                           | `[80px]`, `[100px]`, `[120px]`        | Size tokens                  |
| `ScrollArea.tsx`                                                         | `[200px]`, `[350px]`, `[1px]`         | Size + border-width tokens   |
| `Select.tsx`                                                             | `[8rem]`                              | Min-width token              |
| `DropdownMenu.tsx`                                                       | `[8rem]`                              | Min-width token              |
| `Command.tsx`                                                            | `[300px]`                             | Min-width token              |
| `Combobox.tsx`                                                           | `[300px]`                             | Min-width token              |
| `Table.tsx`                                                              | `[100px]`                             | Size token                   |
| `InputGroup.tsx`                                                         | `[60px]`                              | Size token                   |
| `Sidebar.tsx`                                                            | `[10px]`                              | Type-size token              |
| `TagPill.tsx`                                                            | `[10px]`                              | Type-size token              |
| `TagPicker.tsx`                                                          | `[34px]`, `[380px]`                   | Size tokens                  |
| `InlineTags.tsx`                                                         | `[13px]`, `[220px]`                   | Type-size + size tokens      |
| `Avatar.tsx`                                                             | status dot + ring tables              | A ratio, not steps — below   |
| `Sheet.tsx`                                                              | 480 / 560 / 720 / 780                 | Drawer width steps           |
| `BannerStack.tsx`                                                        | stack spacing and timing              | Spacing + motion tokens      |
| `ConfirmDialog.tsx`, `CopyField.tsx`, `EmptyState.tsx`, `PhoneInput.tsx` | assorted raw px                       | Size + type-size tokens      |
| `RowList/rowList.css`                                                    | row geometry, 12 / 11 type            | Size + spacing + type tokens |
| `SheetParts.tsx` (`SheetFields`)                                         | `gap-[18px]`                          | Spacing token                |
| `Breadcrumb.tsx` (drawer form)                                           | `gap-[7px]`, `underline-offset-[3px]` | Spacing + offset tokens      |
| `PickCard.tsx`                                                           | `[13px]`, `[3px]`, `[120ms]`          | Type-size, offset, motion    |
| `Banner.tsx` (`strip`)                                                   | `[22px]`                              | Spacing token                |
| `Slider.tsx`, `slider.css`                                               | track, handle, tag, chip, ruler       | Size + type-size + radius    |
| `RequiredMark.tsx`                                                       | `[3px]` (the star's gap)              | Spacing token                |

_(Hardcoded values inside `.stories.tsx` files are excluded — those are demo layout, not
shipped product.)_

**The drawer crumb's two (Pranjal, 2026-10-26; ported 2026-10-28)** are the console's own
`global.css` values. The `7` is not a spacing decision of its own: the ruling is "even 12px gaps"
between the words and the chevron, and the 14px chevron draws its stroke about 5 in from each edge of
its box, so boxes 7 apart read 12 to the eye. A spacing scale that measured visible gaps instead of
box gaps would not need it. The `3` is the underline's distance below the way-back step's words under
the pointer - Tailwind's steps are 2 and 4.

**Note:** `[10px]` in Sidebar and TagPill is a font size smaller than anything in the type
scale. That is either a deliberate micro-label size that needs a token, or an accessibility
problem. It needs a design decision either way.

**The tag picker's six (Pranjal, 2026-10-13)** are the approved mock's values and were declared
openly in the pull request rather than slipped in, which is the right half of the rule — the
other half is this entry. They are a list-row height (`34px`), a list ceiling (`380px`), an
inline field width (`220px`), a group-label size (`11px`) with its tracking (`0.05em`), and a
quiet-text size (`13px`). **Three of the five are not new questions:** `11px` and `13px` are the
same micro-label gap as Sidebar's and TagPill's `10px`, and `34px` is a control height, which is
the same family as the 32px field the form ladder already settled. Worth deciding together rather
than one component at a time — a fourth micro size arriving before the first three are ruled on
is how a scale stops being a scale.

**Avatar's status dot is a ratio, not a set of magic numbers** (added 2026-10-13), and that is worth
saying because the table reads like the latter — `3.13px`, `6.25px`, `-3.98px` and the rest. Measured
across all five sizes: the dot is exactly `size / 6.4` and its ring exactly `size / 16`, every time.
The corner offsets differ at `xl` only because `xl` is the one size with a 12px corner radius instead
of 6px, so the dot meets a different arc. **It does not need five tokens — it needs two ratios**,
which is a much smaller decision than the rest of this section.

**The console's cards (Pranjal, 2026-10-28)** - `PickCard` and the `Banner` strip - carry
the console's own numbers, declared in each file's header comment. None is a new kind of question: `13px` is the same
micro type gap as the tag picker's; the `3px` underline offset (Tailwind steps 1 / 2 / 4) is the console's for every
underlined quiet link ("Change"); `22px` is the strip's gutter, which lines up with the header band's icons; `120ms` is
the Pick card's fade. No colour was invented.

**The twelve console parts (Pranjal, 2026-10-13)** each declare their raw values in their own
comments, which is the right half of the token rule; this table is the other half. Two of them are
not size gaps but missing _things_: a filled info glyph (see the icon note in `COMPONENT-GAP.md`) and
a backdrop token for the banner stack's shade, which uses `--mdt-black` with alpha for now.

**The row family (Pranjal, 2026-10-28)** is the console's `src/ui/RowList.jsx` and its CSS layer, ported value for
value into `RowList/rowList.css`, so every raw number sits in that one file rather than in the components: the table's
row heights (`54` default, `36` compact), the row paddings (`5 × 12`, compact `4 × 8`), the gaps (`10` in a row, `6` in
its end slots, `2` between two lines), the cell type (`12` / `11` at `1.45`), the key / value list's `150` label
column and `8` row padding, and the timeline's `7` dot, `5` drop, `14` step and the rail at `3` / `12`. Colours are all
tokens. The fact row's stack (`SheetFields`) is `18` apart - rulebook S-98, "rows split 50/50, gap 18" - which is not a
Tailwind step (`4` is 16, `5` is 20). **None of these is a new question**: they are the table's own row heights and cell
type, which the table already carries as raw values in `table.css`; a spacing and type scale would settle both at once.
**The four console parts of 2026-10-28** (RequiredMark, CopyTip, OverflowTip, Slider) carry the console's own numbers,
declared here as #162's were. RequiredMark's `3px` gap is the Input's and Textarea's, already in the library (K-Field-05).
The Slider's live in `slider.css`, read off the console's policy slider: an `8px` track with `4px` corners, a
`12px` handle with a `2px` ring (16 in all - the ruler's arithmetic depends on it), a value tag of `12px`/600 on
`1.5` with `2px 8px` padding and `6px` corners, an `18px` reset chip of `11px`/600 with `4px` corners, ruler
ticks of `5px` and `8px` and numbers at `11px`, and the name row's `1.4` line height (`mdt-leading-[1.4]`, between
Tailwind's `snug` 1.375 and `normal` 1.5). The tick inks are the foreground at 16%, 34% and 72% (`hsl(var(--mdt-foreground) / n)`),
the same opacity gap as section 6. Nothing new in colour: every colour is an existing token.

---

## 11 · Dark surface tints — MIXED, and the only values in the file that are

**Status: shipped as literals, deliberately, and they should not stay that way.**

Ten values in `globals.css` do not point at a ramp step: the dark-mode fills and borders of the six
feedback tones. The measurements, the ratios and the proposed ramp steps below are Pranjal's, from
the Banner work; the note on what was tried instead is from the Callout work. Two people found the
same gap on the same day from opposite ends, which is the strongest evidence it is real.

**Status:** ❌ Missing · **Leaks into:** the dark feedback surfaces used by `Toast` and `Banner`

Every hue ramp ends at a fully saturated dark — `orange-90` is `26 100% 20%`, `red-90` is
`0 74% 17%`. At badge size that works: a 20px chip wants to be seen. A toast or a banner is a
surface several hundred pixels wide, and the same value stops reading as a tinted panel and starts
reading as a block of colour laid on the page. Measured, the old orange ground sat **1.9 against
the page**; a surface wants nearer **1.2**.

There is no step on any ramp that gives that. So `globals.css` now carries six raw values in the
dark feedback block — same hue, roughly half the saturation, a darker lightness — and they are
**the only colours in the system defined outside a ramp**.

| Needed                                  | Example                          |
| --------------------------------------- | -------------------------------- |
| A desaturated dark surface step per hue | `orange-95`, around `26 50% 14%` |
| Its matching edge, one step up          | around `26 55% 27%`              |

Until those exist the six values stay where they are, commented with what they measure. The day
the ramps gain them, the feedback block should point at ramp variables again like every other
token in the file.

### What was tried instead, and why it lost

The same six ramp steps composited at 30% alpha. It adds no values and looks close — but **an alpha
wash composites against whatever is behind it**, so the same token renders one colour on the page
(`neutral-160`) and another inside a dialog (`neutral-150`). A token you cannot predict from its
name is worse than a token you had to mix.

### Until then

These ten are the exception, and this section is the reason they are allowed to be. `TOKENS.md`
and `COMPONENT-GAP.md` point here rather than repeating it.

## What happens next

Each category above is a **design decision**, not an implementation task. The order below is by
impact, not effort.

| Order | Category                          | Why first                                        |
| ----- | --------------------------------- | ------------------------------------------------ |
| 1     | Spacing                           | Touches every component; biggest consistency win |
| 2     | Type scale                        | Second biggest; currently entirely inherited     |
| 3     | Elevation                         | Most visible; needs a dark-mode answer           |
| 4     | Layering                          | Prevents real stacking bugs                      |
| 5     | Hardcoded sizes                   | Fix the live violations                          |
| 6     | Motion                            | Includes the reduced-motion accessibility gap    |
| 7     | Opacity                           | Resolve the disabled-state inconsistency         |
| 8     | Radius, border width, breakpoints | Tidy-up                                          |

**Rule for adding any of these:** a token is added to
[`src/styles/globals.css`](./src/styles/globals.css) and
[`tailwind.config.ts`](./tailwind.config.ts) together, then documented in
[`TOKENS.md`](./TOKENS.md), then removed from this file.

## A surface that is barely tinted

`LeftNav` needed a panel one shade off white — light enough to sit beside a white page without
reading as a slab, dark enough to be a different surface. Every semantic surface token is either
white (`background`, `card`, `popover`) or a grey dark enough to be a block (`secondary` at
neutral-20, `muted` at neutral-30). It uses the `neutral-10` / `neutral-150` primitives directly,
which is the only place in the library that does so for a surface.

The missing pair is something like `--mdt-surface-sunken` — the panel a navigation or a rail sits
on, as distinct from the page. Worth naming before a second component needs it and picks a
different shade.

---

## A surface that does not follow the theme

`CodeWell`'s `surface="dark"` is the terminal look: a near-black ground with light monospace on
it, chosen for the _content_, not the theme. It is built from `mdt-bg-neutral-160`, and under the
generated dark block every ramp step flips — `neutral-160` is `#0B1628` in light and `#E3E8F2` in
dark. So the terminal well renders as a **near-white slab** on the dark page, which is the
inversion its own comment was written to prevent under the retired `.dark` palette. Measured in
the gallery, both themes, 2026-09-28; `New Components/CodeWell → Surfaces` shows it.

Nothing in the palette answers this. Every colour token is either a ramp step (flips) or a
semantic pair (flips by design). `--mdt-white` and `--mdt-black` are the only two the generator
leaves alone, and a surface built from `black` is a raw value wearing a token's name.

The missing thing is a **theme-invariant surface**: something like `--mdt-terminal` /
`--mdt-terminal-foreground`, a ground whose whole point is that it does _not_ follow the theme,
the way a code block or a log pane does not. One pair, two names, and the `dark:` twins in
`CodeWell.tsx` go with it.

Until it exists `CodeWell surface="dark"` is wrong in dark mode, and it is the last live
`dark:` pair in the library outside `Switch` (which is blocked on the neutral 40–50 step above)
and `Callout` (whose `dark:mdt-bg-transparent` is the class-merger pairing, not a colour).
