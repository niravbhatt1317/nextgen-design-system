---
'@mtdt/nextgen-design-system': minor
---

`BarList` moves onto the engine, and its bars go on one scale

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
