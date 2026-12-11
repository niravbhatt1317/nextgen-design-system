---
'@mtdt/nextgen-design-system': minor
---

**Charts keep air above their largest reading, and a bar list's two numbers line up.** Both asked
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
