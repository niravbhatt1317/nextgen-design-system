---
'@mtdt/nextgen-design-system': minor
---

**The chart layer gets an engine.** `EChart` draws any ECharts option wearing the design system's
colours — and it is the first thing in the library that actually paints with the eight series
colours, which until now were a vocabulary with no speaker.

**New dependency: `echarts` ^6.1.0.** A direct dependency, so it installs with the package and
consumers need no extra step. It is **externalised in the build**, so `dist` keeps the import
rather than a copy — bundling it under `preserveModules` added ~670 files and 3.7MB, and would
have handed anyone who already uses ECharts a second copy of it.

**What is new**

- `EChart` — takes a plain ECharts option and supplies everything the design system owns: the
  eight series colours in token order, the recessive grid and axes, the tooltip surface, the mark
  specs (2px lines, 8px markers, 4px rounded data-ends). Renders as SVG, resizes with its box, and
  repaints itself when `data-theme` or `data-chart-theme` changes — no prop to pass.
- The token bridge: `readPalette`, `buildTheme`, `readTheme`, `seriesColors`, `scaleColors`,
  `statusColors`, `tokenColor`, `tokenValue`, `SERIES_COUNT`, `SCALE_STEPS`. The only place in the
  chart layer allowed to touch computed styles, because a token's value depends on two attributes
  that can sit on any ancestor.
- `echarts` is re-exported so an app can `use()` chart types beyond the registered set (line, bar,
  pie, scatter, heatmap, plus grid, tooltip, legend, data-zoom, mark-line and visual-map).

**What is unchanged.** The seven hand-rolled charts in `src/components/Chart/` and the KPI gauges
in `KpiCard` are untouched. This adds the capability they do not have — real axes, time scales,
several series at once, zoom — and migrating them is a separate decision.

**One thing to know:** the parent must have a width. Height is yours to set; width comes from the
box, so a shrink-to-fit parent resolves to zero and the chart draws nothing.
