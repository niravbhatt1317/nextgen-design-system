---
'@mtdt/nextgen-design-system': minor
---

AdvancedFilter (the More filters panel) gets an **All / Any** field. Once two or more values are picked on a key with a list of options, one more field arrives beside the value saying how they are read: the row must answer all of them, or any one. The panel is one column wider while a row shows it.

- `FilterKey.many` marks a key whose rows hold several values at once (tags, teams). Its row value, or what `get` returns, is the list; the matcher reads every value of it (an array used to read as empty), and its field starts on **All** for _is_.
- Every other key with options starts on **Any**, which is what several picked values always meant, so applied filters return what they did before.
- `FilterRow.match` (`'all' | 'any'`, type `FilterMatch`) carries the choice. `defaultMatch` and `showsMatch` (also exported as `defaultFilterMatch` and `showsFilterMatch`) give the starting value and whether a row shows the field.
- DataTable: quick-filter ticks folded into the panel on a `many` key keep meaning any of them.
