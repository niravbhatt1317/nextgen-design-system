---
'@mtdt/nextgen-design-system': minor
---

`Histogram` moves onto the engine, and an empty bar becomes something you can ask about

The plot is now drawn by ECharts. The hand-rolled component is kept as `HistogramOld` (Storybook:
`Deprecated/Histogram Old`); the new one takes the name, so no import changes. The axis words under
the plot stay DOM, as they are in the original — they are siblings of the plot, not part of it.

**One behaviour deliberately changed.** The hover, the click and the keyboard now belong to the
whole bin rather than to its bar, so a bar with **no members** can be hovered and chosen —
"nothing is over budget" is an answer, and the hand-rolled chart disables exactly that bar because
a bar of height 0 has nothing to aim at.

Verified against the original in a browser on four shapes — CPU against 5%, memory against 350MB,
a set entirely within budget, and a wide card. Every bar's x, y, width and height match, including
both floors: 3px for a bar within the budget, 4px past it.

The binning arithmetic moves to `histogramBins.ts` so the two versions cannot drift apart while
both exist. It is internal — nothing new is exported.

**`EChart` gains a mouse click, which fixes a regression in the two charts already migrated.**
`onStep` fired only from the keyboard, so `ColumnChart` and `BarList` looked clickable and did
nothing where the charts they replace are trees of `<button>`s. A click on a mark now means what
Enter on it means. Only the series answering the hover is listened to; the others are `silent`.
