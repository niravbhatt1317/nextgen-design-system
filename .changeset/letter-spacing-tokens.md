---
'@mtdt/nextgen-design-system': minor
---

**Letter spacing is tokenised: two values.**

New tokens (2): `--mdt-tracking-tight` (−0.01em) and `--mdt-tracking-caps` (0.04em). New utility:
`mdt-tracking-caps`.

**A default changed:** `mdt-tracking-tight` is now −0.01em; it was Tailwind's −0.025em. If you wrote
that class in your own code, that text is very slightly looser.

**Visible in components** (each a fraction of a pixel per letter): uppercase labels in `Label`,
`TreeSelect`, `TagPicker`, `AdvancedFilter`, `IconTile` and the `PhoneInput` tile now share 0.04em;
shortcut hints in `Command` and `DropdownMenu` go from 0.1em to 0.04em; `Card` and `Dialog` titles
from −0.025em to −0.01em. Ruled by Nirav on 2026-12-24 after a before/after picture of every line.
