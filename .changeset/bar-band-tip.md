---
'@mtdt/nextgen-design-system': patch
---

**A `BarChart`'s hover now reads one way everywhere in a bar's band.** A caller's `tip` wrote the
hover on the bar itself, but the space beside the bar (the band that keeps zero and tiny bars
hoverable) kept the house line. So one chart could say "15:54 · 1 min bin · 16 events" on a bar
and "15:21 · 0" next to it. Found on the console's Events chart. The band now calls `tip` as
well, with every series' reading in that band (`y` is `null` where a series has none). A chart
without `tip` is unchanged.
