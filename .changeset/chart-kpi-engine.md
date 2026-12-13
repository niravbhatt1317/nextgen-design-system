---
'@mtdt/nextgen-design-system': minor
---

`KpiGauge` and `KpiBars` move onto the engine, and four hand-drawn SVGs leave the library

The KpiCard's four charts — the half gauge, the zones gauge, the full health ring and the reading
bars — are now drawn by ECharts. The hand-drawn components are kept as `KpiGaugeOld` and
`KpiBarsOld`; the new ones take the names, so no import changes.

**This removes four inline `<svg>` elements from shipped code.** The library's own icon rule allows
exactly two (`Icon` and `Spinner`) and calls anything else a defect, for a reason that applies here:
a chart drawn by hand cannot be restyled, measured or themed by anything but the stylesheet that
drew it.

**Held to the originals by a pixel diff, not by eye.** Eleven cases, both themes, at 2× device
scale: the reading bars differ by **zero pixels**, and the worst of the rest is 1.4% — the
antialiasing of a curved stroke and of 8px text. The bars' own 1.4px drift, which the likeness page
had recorded as a cost of the engine's layout model, is gone: the chart draws one whole pixel past
its right edge and gives it back with a margin, so the plot is exactly n pitches wide and the
footprint is unchanged.

**Hover is opt-in, and now actually is.** A new `tip` prop gives a chart words; without one it shows
no pill at all. That needed `tooltip: { show: false }` rather than nothing — `EChart` gives an
option with no tooltip an empty one so the theme's pill applies, and an empty tooltip on a gauge is
still a tooltip, which ECharts fills with its own "name: value". With a `tip` the reading bars also
gain a band per reading and the arrow keys.

The four options live in `kpiOptions.ts`, apart from the components that render them: each is a
page of measured geometry and the components are a handful of lines. It is internal — nothing new
is exported beyond the two component names.

The hand-drawn charts' own tests moved with them, into `KpiChartsOld.test.tsx`: every one reaches
for a `.kpi-ring-fill` or a `.kpi-zones-dot` and asserts an attribute on it, which is a test of that
drawing rather than of the chart's contract.
