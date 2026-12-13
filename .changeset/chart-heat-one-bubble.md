---
'@mtdt/nextgen-design-system': patch
---

`HeatTable` keeps one hover bubble instead of one per cell

The heat table stays a real `<table>` — that was the ruling, and the engine likeness page now says
so and stands as the evidence for it. What it does not keep is a Radix tooltip per cell, which was
the one thing about it that did not scale.

Measured, before and after, rendering the component at growing sizes:

| rows | cells | before | after |
| ---- | ----- | ------ | ----- |
| 25   | 125   | 42ms   | 11ms  |
| 50   | 250   | 71ms   | 21ms  |
| 100  | 500   | 183ms  | 30ms  |
| 200  | 1,000 | 365ms  | 62ms  |

The DOM is the same size either way (3,620 nodes at 200 rows); the whole difference is a
`Tooltip.Root` per cell — a React state machine that existed so that one of them might open. One
bubble whose **anchor** moves costs the same at any size, and keeps Radix's collision flipping, its
portal and the design system's own pill.

Nothing about the hover changes to look at: the bubble opens in the same place, with the same
words, on pointer and on keyboard focus alike. A cell still names the bubble as its description
while it is the cell being pointed at, which is what Radix did when the cell was the trigger — the
id goes on the bubble's text rather than on its container, because Radix puts its own id there.

`ChartTip` is unchanged and still exported; it remains the right thing for a one-off mark, and the
seven deprecated `*Old` charts keep using it.
