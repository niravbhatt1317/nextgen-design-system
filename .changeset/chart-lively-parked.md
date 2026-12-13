---
'@mtdt/nextgen-design-system': patch
---

**The Lively chart theme is parked, and the record of why it is blocked was wrong.** No token
changes: this corrects published documentation and files the finished spec where it can be picked
up.

The Charts page's Gaps section said three of Lively's colours were fills-only and that the theme
also wanted a third magnitude scale. Re-measuring on 2026-12-10 found both claims wrong. It is
**five of sixteen values**, and **which five depends on the theme** — chartreuse fails in both,
coral and ice only in light, violet only in dark — so "fills only" is a property of a token _in a
theme_, a harder thing for the chart layer to express than a flag on a token. The third scale was
never needed: two is the measured cap for every theme, so Lively is 18 token names carrying 36
values, the same shape as Calm.

The eight series colours are final and measured. They are parked at
`docs/parked/chart-theme-lively.md` with their values in paste-ready form, the contrast and
separation figures, and the steps to ship — so resuming Lively is implementation, not research.
