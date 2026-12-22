---
'@mtdt/nextgen-design-system': minor
---

**The type scale is tokenised.** Nine steps — `--mdt-font-size-caption` (11px) through
`--mdt-font-size-display-xlarge` (32px) — with the utilities `mdt-text-size-*` and the class
merger told about them. Published tokens 367 → 376.

Named for the job, not the value: `body` is 13 because the rulebook makes 13 the default, and
`caption` is 11 because it floors the scale there. Spacing earned ratio-numbers because padding
has no roles; type has roles the console already measured, so it names them.

**No component is migrated, deliberately.** Tailwind's size utilities set a line-height as well as
a size and these tokens set only the size, so swapping one for the other keeps the pixels and
silently drops the leading. Line height is the next category. Nothing that ships today changes.
