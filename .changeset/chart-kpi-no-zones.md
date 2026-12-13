---
'@mtdt/nextgen-design-system': patch
---

A zones gauge with no zones no longer throws

`<KpiGauge shape="zones" />` without a `zones` prop handed ECharts an **empty** colour list, and the
engine reads `[i][1]` off that list for every tick — so it threw `Cannot read properties of
undefined (reading '1')` and took the whole page down with it. It now hands over one transparent
band, which draws the same nothing the hand-drawn version draws and survives.

The chart tests could not have caught this: `echarts/core` is mocked in them, because jsdom has no
layout and no SVG measurement, so they assert the option rather than the drawing — and a mocked
`setOption` accepts anything. The test for this case asserted the empty list and passed.

So there is now **`npm run check:stories`**, which loads every story in a browser and fails on a
runtime error. All 137 chart, KPI and Progress pages pass; this gauge was the only one.

One more thing the fix turned up: with no zones, the hand-drawn gauge paints its dot **raw black** —
`.kpi-zones-dot` sets a stroke and no fill, so SVG's own default wins — which is a dot you cannot
see on a dark card. The engine version uses the plain gauge ink instead, the same answer an untoned
half gauge already gets. Deliberately not copied.
