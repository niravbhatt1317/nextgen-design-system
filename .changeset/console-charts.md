---
'@mtdt/nextgen-design-system': minor
---

**Three charts the console still drew by hand now have a library version: `Sparkline`, `SegmentGauge`, and range picking on `BarChart`.** They cover the last six live console charts without an equivalent: the Capacity cell trend, the Health KPI trend with an alert line, the agent-drawer trend with a budget line, the lifecycle space gauge, the Diagnose budget ring, and the Events page histogram's drag-to-select.

- **`Sparkline`**: a small line with a wash and no axes. `size` is `cell` (28 px tall, for a table), `kpi` (104 × 62, for a card) or `panel` (56 px, for a drawer). It also takes `tone` (`info` | `good` | `warn` | `crit`), a dashed `threshold` in `thresholdTone` (`warn` | `crit`), `scale` (`fit` | `zero`), `dot` for the latest reading, `tip` for a hover line, and `empty` for the words shown when there are no readings.
- **`SegmentGauge`**: a half ring of parts laid end to end, each `{ value, label, tone?, stand? }`. A `stand` part is drawn wider, to say "this is the one to look at". It also takes a `limit`, drawn as a round-ended tick across the ring (the ring past it stays the plain grey track), a `figure` and `caption` in the hollow, `ends` under a `kpi` gauge, and an optional `legend`. Untoned parts take the blues in order (`chart-info`, then `chart-seq-a-5` down to `-1`).
- **Both take `hover`, off by default.** On, a `Sparkline` shows the reading under the pointer with its unit ("32%"), and a `SegmentGauge` shows the part under it as "Log slice · 230 of 2,048 (11%)". It is off because these charts sit in table cells and cards that have their own hover and click, and their figures are already printed. Passing `tip` to a `Sparkline` turns its hover on too.
- **`BarChart` takes `onRange(from, to)` and `range`.** Dragging across the bars reports the first and last bar index. `range` draws a selection and `null` clears it. A chart without `onRange` is unchanged.
- **`sparkScale(points, scale, threshold)`** is exported: the scale rule `Sparkline` uses, for a caller that draws its own.

**New public names**, which `check:api` makes permanent once published: `Sparkline`, `SegmentGauge`, `sparkScale`, and the types `SparklineProps`, `SparklineSize`, `SparklineTone`, `SparkScale`, `SegmentGaugeProps`, `SegmentGaugePart`, `SegmentGaugeSize` and `SegmentGaugeTone`.

**No default changes, and no new tokens.** The colours the console reached for that the chart palette does not use are mapped to steps we own:

- warning-icon brown becomes `chart-warn`;
- `blue-60` becomes `chart-info`;
- `muted-foreground` becomes `chart-neutral`;
- the budget ring's info-mixed-with-white shades become `chart-seq-a-5` and `-4`.

`EChart` now also registers ECharts' brush component, which range picking needs.
