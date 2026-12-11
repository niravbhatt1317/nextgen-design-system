---
'@mtdt/nextgen-design-system': minor
---

**`LineChart` and `BarChart` handle any amount of data.** Asked for by Nirav on 2026-12-11 — "I
want that level of component", the kind an enterprise product can hand a quarter of a million
readings to.

A chart of forty bars and a chart of 250,000 readings are the same picture and completely
different problems. Left alone the second one builds a DOM node per mark, animates all of them and
locks the tab. **The component now decides how to draw what it is given**, so the caller does not
have to know:

| readings    | how it draws                                                |
| ----------- | ----------------------------------------------------------- |
| up to 2,000 | one shape per mark, animated — inspectable and crisp        |
| over 2,000  | a single canvas, no animation                               |
| over 5,000  | drawn in frames, so the tab stays answerable while it fills |

A **line** is also thinned with `lttb`, at any size. That matters more than the renderer: it keeps
the points that make the _shape_ and drops only the ones that would land on a pixel already drawn.
"Every tenth point" would lose exactly the spike somebody opened the chart to find — measured at
250,000 readings, all six injected spikes survive. **Bars are never thinned**, because every bar is
a category somebody asked about.

Measured in a browser: 250,000 readings paint in about a second beyond page load, on one canvas,
with zero SVG nodes, and the next animation frame lands in 15ms — the tab is not stuck.

`EChart` also gains **`renderer`** (`'svg' | 'canvas'`, default `'svg'`), so a chart can be told
directly rather than through a code edit. SVG stays the default: it is crisp at any zoom and can be
inspected and measured — the value-column alignment bug on this branch was found by reading
`text-anchor` off the rendered labels, which a bitmap cannot tell you.

Exported for anyone building an option by hand: `planFor`, `pointsIn`, `LARGE`,
`PROGRESSIVE_FROM`, `LoadPlan`.
