---
'@mtdt/nextgen-design-system': minor
---

`StackedBars` moves onto the engine, and a segment keeps its floor

The bars are now drawn by ECharts. The hand-rolled component is kept as `StackedBarsOld`
(Storybook: `Deprecated/Stacked bars Old`); the new one takes the name, so no import changes.

**The card, the legend switch, the numbers under the bars, the rules behind them and the column
beside them stay DOM** — only the plot moved. The rules in particular: they run across the track
only, and the plot is the whole card, so an axis's own `splitLine` would have carried them back
under the row names.

**A segment keeps its floor**, which is what this chart most needed. `min-width: 2px`, or 4 for a
segment that follows another, so a count of one is still a mark rather than nothing. The engine has
no `min-width`, so the floor is worked out in the reading's own units from the plot's measured
width, and a count of **none** draws nothing at all rather than the hairline a zero-width bordered
rect leaves behind.

Verified against the original in a browser: the card's height, the track's position and width, every
segment's x, y, width and height, the row wash's box, the legend switching a colour off and the
scale rescaling with it — at full counts, at tiny ones, with and without the column beside, light
and dark.

One thing the engine cannot match exactly. The 2px of page between segments is a `background-clip`
in the stylesheet, clipped off **one** side of each segment; the engine's nearest equivalent is a
1px border, which is centred on the edge it is drawn on. Between segments the two agree exactly; at
the bar's two ends the engine paints half a pixel short.

`ChartPalette` gains **`rowWash`** (`--mdt-secondary`). A stacked row's hover is `secondary` where
every other chart's row is `accent`; both are carried rather than one quietly standing in for the
other, because the difference is in the console's own stylesheet and picking a winner here would
change a colour nobody asked to change.

The scale arithmetic moves to `stackedScale.ts` so the two versions cannot drift apart while both
exist. It is internal — nothing new is exported.
