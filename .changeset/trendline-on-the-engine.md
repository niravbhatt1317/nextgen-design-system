---
'@mtdt/nextgen-design-system': minor
---

**`TrendLine` is now drawn by ECharts.** The first of the seven hand-rolled charts moved onto the
engine, after Nirav's decision on 2026-12-11: _"i want every chart in the console on one engine."_

**Nothing to change in your code.** The new one is prop-for-prop identical — `points`, `lo`, `hi`,
`tone`, `tip`, `axis`, `unit`, `className` all behave as before, including handing the hover back
to your own `tip` function word for word. A page upgrades by taking the new version.

The CSS original lives on as **`TrendLineOld`** under Deprecated, so nothing is lost and the two
can be compared. `check:api` confirms no published name was dropped.

**One real regression, and it is an accessibility one.** In the CSS version every point was a
focusable element, so its one-line hover opened from the keyboard. The engine draws a single
`<svg>` and nothing inside it takes focus — the hover is now pointer-only. If a page relies on
keyboard access to individual readings, stay on `TrendLineOld` until the chart layer grows a
keyboard affordance of its own.

**What it buys:** the hover becomes the engine's crosshair, which reads every series at the hovered
time rather than one point at a time. That is what makes a second or third line on the same axes
possible, and it is why this chart was the one worth moving first.

**`EChart` also gains `onReady`**, handing back the live ECharts instance. Needed wherever the page
has to drive the chart rather than only describe it — a legend of your own calling
`dispatchAction`, a click handler bound with `on`. It is called again on every rebuild, because a
theme change disposes the instance and makes a new one.
