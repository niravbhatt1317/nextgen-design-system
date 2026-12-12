# ECharts: what it does that you would not guess

Every entry here cost a debugging session on the chart branch (2026-12-10/11). None of them is in
the ECharts documentation in a form you would find by searching for the symptom, because in most
cases **there is no error** — the chart renders, looks plausible, and is wrong.

Read this before building the next chart on the engine. The pattern is always the same: **measure
the rendered page, do not reason about the option.**

---

## Colour

**Its parser only understands the legacy comma form.** Our tokens hold the modern space-separated
triple (`216 71% 63%`). A browser parses that, which is why line and bar colours looked right —
they go straight onto an SVG fill. But ECharts parses colour **itself** wherever it interpolates
one: a gradient, a `visualMap`, a heat map. Given the modern form it fails **silently** and paints
black. `tokenColor` emits `hsl(h, s%, l%)` for this reason alone.

**A heat map will not render without a `visualMap`.** It throws `Heatmap must use with visualMap`.
That turned out to be the better answer for us: our heat table shades in six _fixed_ levels, which
is exactly what `visualMap.pieces` is.

**`visualMap` ignores per-item colours.** Left to itself it paints its own blue-violet ramp, close
enough to ours to pass a glance and not one of our tokens at all.

---

## Text

**`fontFamily: 'inherit'` breaks layout.** ECharts _measures_ text to lay out a legend, and it
cannot measure a font it was not told. Legend labels overlapped each other. The theme names a real
stack read from `--mdt-font-sans`. This is true of **both** renderers — SVG does not help.

**Rich-text `align` is a no-op.** A rich fragment honours `width` and ignores `align`: every one is
anchored at the centre of its box (`text-anchor="middle"` on all of them, measured). Two columns of
numbers looked aligned and were not. **An axis label's own `align` IS honoured**, so a column that
must align gets an axis of its own — three axes for a bar list's label, count and share.

**Numbers print raw.** `String(98.2326507847976)` is what a hover shows unless you format it. Use
`formatReading`.

---

## Placement

**A `markLine` on a category axis cannot sit between two columns.** Asked for index 2.5 it snaps to
the nearest category and draws through the bar — measured at x 277 where the boundary was 237. It
needs an invisible `value` axis spanning `0…n` beside the category one, and a series of its own
declared _after_ the bars so the rule draws over them.

**`rect` is `null`, not `undefined`,** for a hover triggered on an axis rather than on a mark.
Guarding only against `undefined` let the null through and `rect.x` threw — and **ECharts swallows
an error thrown inside a tooltip callback**, falling back to its own placement. The pill landed
hundreds of pixels below the chart, over the prose, with nothing in the console. A crashing tooltip
callback looks exactly like a mis-configured one.

**Setting `max` switches off nice-number rounding.** `390 × 1.15` is `448.49999999999994`, and that
is what the axis printed. `withHeadroom` rounds up to a tenth of the leading magnitude.

---

## The renderer

**SVG is a deliberate swap; ECharts defaults to canvas.** SVG stays crisp and can be _inspected_ —
the alignment bug was found by reading `text-anchor` off the labels, which a bitmap cannot tell
you. The cost is a DOM node per mark, so past ~2,000 marks the components switch to canvas
themselves (`chartLoad.ts`).

**`lttb` sampling matters more than the renderer.** At 250,000 readings across 800px there are ~300
points per pixel. `lttb` keeps the points that make the _shape_; "every tenth point" would silently
swallow the spike somebody opened the chart to find.

---

## Debugging it at all

**When a probe does not fire, suspect the probe.** Vite's first load after editing a module can
serve the stale one, so an added `console.warn` appears not to run and you conclude the option is
being ignored. It is not. Force a reload, or check what the dev server is serving:

```bash
curl -s http://localhost:6006/src/components/EChart/chartTheme.ts | grep -c '\[probe\]'
```

**Read the probe output you asked for.** The very first probe on the tooltip bug printed
`rect: null` and it was read as "no rect, fine" — the answer was in the output for three rounds
before it was noticed.

**A static value proves the plumbing.** `position: [8, 8]` moving the tooltip proved the option
reached ECharts and the callback mechanism worked, which separated "ignored" from "throwing".
