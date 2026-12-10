---
'@mtdt/nextgen-design-system': minor
---

The chart layer gets a series palette: the Default theme, first of three.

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
