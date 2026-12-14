---
'@mtdt/nextgen-design-system': minor
---

AdvancedFilter: **four defaults change from 2.5.0**, with the Any / All switch that replaces the All / Any field. None of them has an opt-out.

- **`defaultMatch` is `'any'` for every key and operator** (Nikhil, 2026-12-11: "Default is Any"). In 2.5.0 it was `'all'` for _is_ on a `many` key. A row with two or more values on a `many` key and no `match` of its own was read as All in 2.5.0 and is read as Any now. A row that carries its `match` keeps its meaning.
- **`showsMatch` is true only for a `many` key** (is / is not, two or more picked). In 2.5.0 it was true for every key with a list of options.
- **A `match` on a key whose rows hold one value is not read**: such a row always means any of the picked values. In 2.5.0 `match: 'all'` was read there, and passed a row only when every picked value was the same one.
- **The panel's default `width` is 748.** It was 656, and 748 while the All / Any field showed. The value column is 298, and the width no longer changes with what is picked.
