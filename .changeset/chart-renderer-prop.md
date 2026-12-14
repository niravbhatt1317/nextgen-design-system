---
'@mtdt/nextgen-design-system': minor
---

Every chart takes **`renderer: 'svg' | 'canvas'`**

`EChart` already had the prop. Now `LineChart`, `BarChart`, `TrendLine`, `ColumnChart`, `BarList`,
`StatusBlocks`, `Histogram`, `StackedBars`, `KpiGauge` and `KpiBars` take it as well, and pass it
to `echarts.init`, the only place ECharts reads it. Changing it on a chart that has already drawn
throws that chart away and draws it again.

**No default changed.** A chart you leave alone draws exactly as it did in 2.5.0:

- `LineChart` and `BarChart` still choose for themselves: `svg` up to `LARGE` readings, `canvas`
  past it. A `renderer` you name now overrides that. Before this, passing one worked at runtime but
  the props type did not declare it, so TypeScript rejected it.
- Every other chart still draws `svg`.

**New public names:** the types `ChartRenderer` (`'svg' | 'canvas'`) and `ChartRendererProps`
(`{ renderer?: ChartRenderer }`), exported from the package root. `ChartRendererProps` is the one
definition the chart props extend, so the prop's documentation lives in one place.

Storybook: `New Components/Chart/Renderer` draws all ten charts side by side, with a control that
switches every one of them between the two renderers.
