---
'@mtdt/nextgen-design-system': patch
---

`Card`, `Dialog`, `ConfirmDialog`, `EmptyState` and the Sheet parts now draw their text with `Text`
and `Heading`. Nothing changes on screen and no tag or attribute changes; the class names on those
text elements move from Tailwind's size steps to the type tokens.
