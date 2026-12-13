---
'@mtdt/nextgen-design-system': minor
---

**`LineChart` and `BarChart`: charts a product drops in and feeds data to.** Asked for by Nirav on
2026-12-11 — "i wana make it as a chart which is reusable, any dev can use and feed data and it
works live".

`EChart` is a primitive: it takes a raw ECharts option, so whoever uses it has to know ECharts and
has to rediscover every trap — the marker needing a second value axis, rich-text `align` being a
no-op, the comma form HSL, the font that must be named. These two know it for them, and nothing
about ECharts appears in their props.

```tsx
<LineChart
  spoken="Response time for three services over twelve hours"
  unit="ms"
  series={rows.map((r) => ({ name: r.service, points: r.readings }))}
/>
```

- **Data is plain `{ x, y }` points.** `y: null` leaves a gap rather than drawing through it — a
  quiet hour is not a zero — and the hover writes a gap as nothing, not as a bare unit.
- **New data updates in place** through `setOption`, so a live feed moves the line instead of
  flashing the whole chart.
- **Colours are assigned in token order and never cycled.** Past the eighth series they go grey and
  the console says why: two things in one colour is a wrong answer rather than a missing one. A
  series carrying a real verdict can ask for `tone: 'good' | 'warn' | 'crit'`.
- **Nothing to draw says so** — "Nothing in this scope.", or your own words — instead of an empty
  pair of axes.
- `LineChart` takes `area`, `smooth`, `zoom` and a `time` or `category` x axis; `BarChart` takes
  `stacked` and `horizontal`.

The seven hand-rolled charts are untouched.
