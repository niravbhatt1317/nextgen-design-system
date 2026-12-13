---
'@mtdt/nextgen-design-system': minor
---

`StatusBlocks` moves onto the engine, and stops being 90 tab stops

The block row is now drawn by ECharts. The hand-rolled component is kept as `StatusBlocksOld`
(Storybook: `Deprecated/Status blocks Old`); the new one takes the name, so no import changes.

**The legend, the axis words and the note stay DOM**, because they were never part of the chart —
in the original they are siblings of the block row inside the same component. They remain text a
screen reader reads and find-in-page finds.

**One behaviour deliberately changed, and it is an improvement.** The original gives every block
its own tab stop, so a 90-block history is 90 stops for a keyboard user to get past, each one
opening a tooltip. The engine version is a single stop: arrow keys walk the periods, Home and End
jump to the ends, Escape lets go, and each step says the same words the hover does.

Resting, the two rows are pixel for pixel the same — verified in a browser at 6, 24, 48 and 90
blocks, at 300 and 720px wide, light and dark: the row's height and width, every block's x, y,
width and height, and where the gaps close from 4 to 2.

One thing the engine cannot match exactly. `.mdt-chart-block:hover` draws an `outline`, which sits
wholly outside the box and takes no space; a border is a stroke centred on the edge it is drawn on.
So the hovered block's ring eats 1px of the block where the CSS one eats none. It affects the
hovered block only, and the plot is given the room so nothing is clipped.
