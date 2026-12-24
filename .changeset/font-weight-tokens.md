---
'@mtdt/nextgen-design-system': minor
---

**Font weight is tokenised.**

New tokens (4): `--mdt-font-weight-regular` (400), `--mdt-font-weight-medium` (500),
`--mdt-font-weight-semibold` (600), `--mdt-font-weight-bold` (700).

`mdt-font-normal`, `mdt-font-medium`, `mdt-font-semibold` and `mdt-font-bold` now read those tokens
instead of a fixed number. The values are the same, so nothing changes on screen; a theme can now
set a weight in one place. Ruled by Nirav on 2026-12-24: bold is for a word made strong inside a
sentence, never a heading.
