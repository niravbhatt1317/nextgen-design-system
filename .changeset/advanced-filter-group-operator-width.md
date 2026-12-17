---
'@mtdt/nextgen-design-system': minor
---

AdvancedFilter: **one default changes from 2.7.1**, with the operator that carries Any / All. It has no opt-out.

- **In a group, the operator column is 132 wide and the value column 222.** They were 106 and 248. At 106 the operator cut "is not empty" short, and it could not hold "is not all of"; 132 reads both whole, so the row does not move when the operator's words change. The 26 came off the value field, which counts its own room: it shows the chips that fit and a "+N" for the rest. A row outside a group is unchanged (operator 140, value 298), and so is the panel's `width` (748).
