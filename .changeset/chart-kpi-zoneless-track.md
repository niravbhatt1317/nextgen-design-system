---
'@mtdt/nextgen-design-system': patch
---

A zones gauge with no zones rests on the plain track instead of on nothing

`<KpiGauge shape="zones" />` without a `zones` prop drew **no ring at all** — a dot floating in
space above a number, which is not a gauge. The hand-drawn version does the same thing, verified
side by side: zero paths, zero zones.

It now rests on the same neutral track the half gauge rests on, so the ring reads as a ring with no
status on it, which is what no zones means. The dot sits on it.

This replaces the `transparent` band that stopped it throwing a release ago: that fixed the crash
and kept the original's empty picture. The crash fix was right, the picture was not.
