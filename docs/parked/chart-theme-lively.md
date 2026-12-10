# Lively — the third chart theme, parked

**Status: values final, measured, not built. Parked 2026-12-10 by Nirav.**

Default and Calm ship. Lively is the third of the three themes ruled on 2026-12-10
(`DECISIONS.md`, _"i want to introduce 3 themes for the charts specifically"_). Everything needed
to build it is on this page — the values are finished and measured, so picking it up again is
implementation, not research. **Do not re-derive the palette.**

---

## Why it is parked

Not because the colours are wrong. They are the best-separated set of the three themes. It is
parked because **five of its sixteen values cannot be painted as a thin mark**, and the chart layer
has no way to say so.

A 2px line or an 8px marker needs 3:1 against the surface it sits on. A large fill carrying a
legend, a label and a table view does not. Five of Lively's values are legal as the second and
illegal as the first — and **which five depends on the theme**, which is the hard part:

|            | fails in light | fails in dark |                         |
| ---------- | -------------- | ------------- | ----------------------- |
| chartreuse | ✗              | ✗             | fill-only in both       |
| coral      | ✗              | —             | fill-only in light only |
| ice        | ✗              | —             | fill-only in light only |
| violet     | —              | ✗             | fill-only in dark only  |

So "fill-only" is not a property of a token. It is a property of **a token in a theme**, and the
chart layer would have to enforce a per-theme restriction. Shipping the tokens before that exists
ships a trap: a consumer draws a chartreuse trend line, it passes every test we have, and it is
unreadable.

**Only four of the eight hues clear 3:1 in both themes** — cocoa, ochre, azure, plum. So shipping
the passing subset is not a fallback either; four is not a series palette.

### The vividness _is_ the failure

Worth saying plainly, because it is the reason this cannot be fixed by nudging values. Chartreuse
measures **1.48:1** on white and ice **1.50:1**. That near-fluorescent quality is what makes the
theme lively. Darken all five until they clear 3:1 and you have re-derived Default.

---

## The eight series colours — final

Contrast is measured against the surface that actually fails first: white in light, and
`--mdt-surface-raised` `#172336` in dark, **not** `--mdt-card` `#07101F`. (Charts sit on both. Using
the card alone is the mistake that nearly shipped in Calm — see `DECISIONS.md`, "The dark lift
constant belongs to the theme".)

| #   | name       | light     | on white | dark      | on raised | thin mark? |
| --- | ---------- | --------- | -------- | --------- | --------- | ---------- |
| 1   | coral      | `#F99694` | 2.14     | `#B1736E` | 4.17      | dark only  |
| 2   | cocoa      | `#512F09` | 11.93    | `#FECDA1` | 10.87     | ✅ both    |
| 3   | ochre      | `#9D7907` | 4.06     | `#CCA200` | 6.57      | ✅ both    |
| 4   | chartreuse | `#D8DC40` | 1.48     | `#6A6700` | 2.67      | ❌ neither |
| 5   | ice        | `#26E8F8` | 1.50     | `#00F5FB` | 11.62     | dark only  |
| 6   | azure      | `#0F8FBE` | 3.69     | `#00B4FF` | 6.75      | ✅ both    |
| 7   | violet     | `#3E1486` | 12.73    | `#5E5B94` | 2.56      | light only |
| 8   | plum       | `#A5326B` | 6.43     | `#FA6EBD` | 6.04      | ✅ both    |

### Separation — already measured, do not redo

|         | worst normal-vision pair | worst colour-blind pair               |
| ------- | ------------------------ | ------------------------------------- |
| light   | **22.3** (coral + ochre) | **13.0** (violet + plum, protan)      |
| dark    | **17.3** (cocoa + ochre) | **12.0** (coral + chartreuse, protan) |
| _floor_ | _15_                     | _target 8_                            |

Both themes clear both floors with room. For scale: Calm ships at **14.1**, knowingly accepted
below the 15 floor (`DECISIONS.md`). **Lively separates better than either theme that shipped.**
Nothing is wrong with these colours as a set; the failure is entirely in how they meet the surface.

---

## What is NOT settled

- **The magnitude scales were never derived.** The eight series colours are final; the scale values
  are not picked. Two scales of five values, following the same lightness and chroma curve as
  Default's blue and rust — the curve is documented in `src/styles/globals.css` above
  `--mdt-chart-calm-seq-a-1`. Pick the two hues by separation, as Calm did (clay + teal, 19.0).
- **The fill-only capability.** The blocker above. Component work in the chart layer, not token
  work.

### Lively does **not** need a third scale

An earlier note in `MISSING-TOKENS.md` scoped Lively at "8 series + 15 scale values", i.e. three
scales. **That was a want recorded as a requirement.** Two is the measured cap for every theme: a
sequential scale spends lightness on magnitude, leaving only hue to separate two of them, and a
third drops Default's worst pair to 13.3. Lively caps at `seq-a` / `seq-b` like the other two.

**So Lively is 18 token names carrying 36 values — exactly the shape of Calm**, not 23.

---

## Paste-ready

### Light — `src/styles/globals.css`, inside `:root`

```css
--mdt-chart-lively-1: 1.19 89.38% 77.84%; /* #F99694 coral */
--mdt-chart-lively-2: 31.67 80% 17.65%; /* #512F09 cocoa */
--mdt-chart-lively-3: 45.6 91.46% 32.16%; /* #9D7907 ochre */
--mdt-chart-lively-4: 61.54 69.03% 55.69%; /* #D8DC40 chartreuse */
--mdt-chart-lively-5: 184.57 93.75% 56.08%; /* #26E8F8 ice */
--mdt-chart-lively-6: 196.11 85.37% 40.2%; /* #0F8FBE azure */
--mdt-chart-lively-7: 262.11 74.03% 30.2%; /* #3E1486 violet */
--mdt-chart-lively-8: 330.26 53.49% 42.16%; /* #A5326B plum */
```

### Dark — `scripts/theme-dark.cjs`, in the map

Never hand-edit the generated block. Add these to the map and run the script.

```js
  'chart-lively-1': '#B1736E',  // coral
  'chart-lively-2': '#FECDA1',  // cocoa
  'chart-lively-3': '#CCA200',  // ochre
  'chart-lively-4': '#6A6700',  // chartreuse
  'chart-lively-5': '#00F5FB',  // ice
  'chart-lively-6': '#00B4FF',  // azure
  'chart-lively-7': '#5E5B94',  // violet
  'chart-lively-8': '#FA6EBD',  // plum
```

### The switch

Nothing new to invent. `[data-chart-theme='lively']` aliases the slot names exactly as Calm does —
one rule serves both light and dark, because `--mdt-chart-lively-*` already carries its own dark
value from the generated block. **No chart component changed to gain a theme**, so the mechanism is
free. Copy the `[data-chart-theme='calm']` block in `globals.css` and swap the name.

---

## To ship it, in order

1. **Build the fill-only capability in the chart layer first.** It must express a _per-theme_
   restriction, not a per-token one. Until this exists, stop here — the rest ships a trap.
2. Derive the two magnitude scales (above, "What is NOT settled").
3. Paste the light block; add the dark map entries; run `node scripts/theme-dark.cjs` and
   `--check`.
4. Add the `[data-chart-theme='lively']` switch block after the generated block's END marker,
   inside `@layer base`.
5. Verify in a browser, both themes, that all eight repaint through the attribute — reuse
   `verify-calm.cjs`'s approach (read computed backgrounds inside and outside the wrapper).
6. Confirm the switch block survives the production build into `dist/styles.css`. A theme Tailwind
   strips does not exist for consumers.
7. Update `TOKENS.md` (census), `DECISIONS.md`, `MISSING-TOKENS.md` (remove the entry), and the
   Themes and Gaps stories in `src/docs/foundation/ChartColors.stories.tsx`.
8. Changeset naming the 18 new token names. `check:api` is a one-way ratchet — they are permanent
   from the day they ship.

---

## When to revisit

No console page has asked for a third theme. At the time of parking, the console's rulebook had
**zero open chart items**, and `DESIGN-SYSTEM-GAPS.md` mentioned charts once, about the token
sheet's types — not themes. Default and Calm were both still unmerged, so **no consumer had used
the `data-chart-theme` mechanism even once.**

Pick this up when either happens:

- a console page actually asks for Lively, or
- the chart layer grows the fill-only capability for its own reasons, at which point step 1 is
  already paid for.
