---
'@mtdt/nextgen-design-system': minor
---

**Every engine chart hovers the way the hand-rolled ones do.** Found by Nirav on 2026-12-11,
looking at the rendered charts rather than at the options.

**Tooltips now appear at all.** ECharts builds its components from the OPTION, not from the theme,
so a chart whose option had no `tooltip` key got no tooltip component and the design system's
pill, arrow, placement and wording never ran. `EChart` now adds one unless the caller says
`tooltip: { show: false }`. If you were passing your own `tooltip`, nothing changes.

**The pill is the house pill**: dark surface, 8px corner, an arrow that points at what it
describes and flips under the chart when the window has no room above. One line, rounded —
a hover was printing `98.2326507847976`.

**`pillOverBand` is new.** A full-height band is a whole category, not a reading inside one, so
its pill sits at a constant height clear of the chart instead of ten pixels above the band's top,
where a marker's word or an axis label lives.

**`graphic` works now.** `GraphicComponent` is registered, so a chart can draw a colour key or a
note beside its plot. Nothing rendered before and nothing warned — the same silent shape as a
missing `tooltip` or `visualMap`.

**A changed default: `BarChart`'s bars no longer answer the pointer themselves.** The band behind
each category does, so a bar reading 0 is still hoverable and clickable — which it was not, since
a mark is only hoverable where it is drawn. Two live marks gave two tooltips, in two places,
worded differently. If you relied on `mouseover` firing from the bar series itself, it now fires
from the band; `onPick` is unaffected and still hands back your own reading.

**A multi-series hover carries each series' colour.** Four names and four numbers said nothing
about which line was which; the swatch beside each row is the same mark the legend uses, and it
is the only thing tying a reading back to its line. A single-series hover is unchanged — its
title already names the line.

**`ChartPalette` gains `muted`** — `--mdt-muted`, the ground under something with no reading at
all. It is a step lighter than `chart-quiet`, and using `quiet` for it made every empty cell on a
heat map read as though it held something.

Everything above was verified in a browser. The traps behind each one are written down in
`docs/echarts-notes.md`, because none of them is findable from the symptom.
