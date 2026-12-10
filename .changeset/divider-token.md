---
'@mtdt/nextgen-design-system': minor
---

**New token: `--mdt-divider`** (`mdt-border-divider`) - the hairline that separates, as distinct from
`--mdt-border`, the edge that outlines a control. It points at `neutral-20` in both themes (#ECF1F9 light,
#1D2A3E dark), so it adds no colour. Nirav, 2026-12-10: "use the border token if we have border token as
neutral-20, or introduce one if border token value is diff" - `--mdt-border` is neutral-40, so it is a new name.

**Changed, with no visible difference:** the fourteen components that wrote `neutral-20` out for their edges and
lines now read the token - Card, Table and TablePager, TableOld2 and its pager and scope menu, TreeSelect,
ActionCard, SelectableCard, IconTile, AdvancedFilter, TargetBuilder, KeyValuesBuilder and PathBrowserDialog - and
the drawer's hairlines with them. Same colour in both themes; restyling the hairline is now one edit, not fourteen.
Closes "Colour - the hairline has no semantic name" in MISSING-TOKENS.md.
