---
'@mtdt/nextgen-design-system': patch
---

**A stacked `BarChart` rounds only the end of each bar, not every segment.** This changes how every existing stacked bar chart looks. Before, each segment had its own rounded top, which put a notch at every join, so a stack read as separate bars balanced on each other. Now the segments meet square, and only the segment that ends the bar is rounded: the top of a vertical bar, the right-hand end of a horizontal one.

The ending segment is worked out bar by bar. Where the top series has no reading or a zero, the one beneath it gets the rounding. Bars side by side (not `stacked`) are unchanged.
