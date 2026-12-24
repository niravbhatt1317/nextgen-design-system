---
'@mtdt/nextgen-design-system': minor
---

**Line height is tokenised, and every type step now carries one.**

New tokens (10): `--mdt-leading-flat`, `--mdt-leading-350`, `--mdt-leading-400`, `-450`, `-500`, `-600`, `-700`, `-800`,
`-900`, and `--mdt-font-size-code`. New utilities: `mdt-leading-350` … `mdt-leading-900`,
`mdt-leading-flat`, `mdt-text-size-code`.

**A behaviour changed, on utilities nothing used yet:** each `mdt-text-size-*` utility now sets a
line height as well as a font size (11/16, 12/16, 13/20, 14/20, 16/24, 20/28, 24/32, 30/36, 32/36).
They previously set the size alone, which is why no component could migrate onto them. If you
already wrote one of these utilities in your own code, the text now takes the paired leading;
write a `mdt-leading-*` step **after** it to choose another.

`Tabs` and `KpiCard` moved onto the tokens. Neither changed on screen.
