---
'@mtdt/nextgen-design-system': minor
---

**The chart layer gets its second theme: Calm.** Eighteen new tokens, and the mechanism that makes a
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
