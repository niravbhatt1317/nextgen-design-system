---
'@mtdt/nextgen-design-system': minor
---

**Charts can be read with a keyboard, and `ColumnChart` is the first to move onto the engine.**

**The keyboard.** `EChart` takes `steps`, and with it the chart becomes focusable: arrow keys walk
the marks, Home and End jump to the ends, Enter or Space chooses one, Escape lets go. Each step
shows the same pill the pointer shows and says the same words into a live region — read back out
of the pill, so what a screen reader hears and what is on screen cannot drift apart.

This existed to be solved. The hand-rolled charts draw a button per mark and the engine draws one
`<svg>`, so every migration was costing a chart its keyboard — five focusable marks to none. It is
the one thing the move cost that was not cosmetic.

**A steppable chart is `role="application"`, not `role="img"`**, announced with
`aria-roledescription="chart"`. `img` would lose the keys: a screen reader in browse mode claims
the arrows before the handler sees them. A chart with no `steps` stays a picture and is no tab
stop, which is right for one nobody can act on.

**`ColumnChart` is now drawn by the engine.** Prop for prop the same component — `cols`, `tone`,
`fill`, `marker` are unchanged and no calling code moves. What changes is underneath:

- **a column reading ZERO can be asked about.** A band behind every column carries the hover and
  the click, where the hand-rolled chart disables that column because a bar of height 0 has
  nothing to aim at. The engine does more than the original here, not less.
- the keyboard above, with `onPick` on the chosen column.

**The previous one is `ColumnChartOld`**, under `Deprecated` in Storybook. It is exported and
nothing of it is gone — the ratchet turns one way — but new work takes `ColumnChart`.

4,779 tests pass; coverage 95.30 / 91.86 / 94.93 / 96.88. `ColumnChart` 100 / 96.87 / 100 / 100,
`EChart` 97.58 / 92.40 / 100 / 100.
