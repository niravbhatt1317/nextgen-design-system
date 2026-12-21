import type { EChartsOption } from 'echarts';
import { bandAxis, hiddenTwin, hoverBand } from './likenessParts';
import type { ChartPalette } from './chartTheme';
import type { KpiGaugeZone } from '../KpiCard/KpiCard.types';

/**
 * The options behind the KpiCard's four charts, apart from the components that render them.
 *
 * They live here because each is a page of measured geometry and the components themselves are a
 * handful of lines: the numbers are the work, and they are easier to read, and to check against
 * `kpiCard.css`, on their own.
 */

/* ── The half ring, out of `kpiCard.css` ──────────────────────────────────────
   Drawn on a 104 × 62 box: the centre at (52, 56), the band 8 wide with round
   caps, the outer edge at 48, the number at y=44 and the caption at y=58. */
const HALF_CX = 52;
const HALF_CY = 56;
const HALF_OUTER = 48;
const HALF_W = 104;
const HALF_H = 62;
/** The "good at" tick crosses the band, from radius 37 to 51. */
const TICK_IN = 37;
const TICK_OUT = 51;

/* ── The full ring ────────────────────────────────────────────────────────────
   150 × 150, radius 58, a 10px band; the halo at r + 13 once it is done. */
const RING_BOX = 150;
const RING_R = 58;
const RING_BAND = 10;
const RING_OUTER = RING_R + RING_BAND / 2;
const HALO_R = RING_R + 13;

/* ── The reading bars ─────────────────────────────────────────────────────────
   112 × 62, bars 9 wide at a pitch of 12, the two rules running 12 past the
   bars' left edge to meet labels set 16 further out again. */
const BARS_W = 112;
const BARS_H = 62;
const BARS_TOP = 6;
const BAR_W = 9;
const BAR_GAP = 3;
const LINE_OUT = 12;
const LABEL_GAP = 16;

/**
 * How far the bars chart is drawn PAST its own right edge, and taken back by a margin.
 *
 * The original lays its bars at a fixed pitch of 12 from x0, with the last flush to the right
 * edge; a category axis divides the plot into n EQUAL bands instead, and the two agree only when
 * the plot is exactly n pitches wide. It is always half a gap short of that, so the bars crept
 * left — up to 1.4px by the sixth. Drawing half a gap wider and pulling it back leaves the bars
 * where the original puts them AND the component the size it was (Nirav, 2026-12-13).
 */
const BARS_SLACK = BAR_GAP / 2;
/**
 * Whole pixels, because ECharts rounds its own box up.
 *
 * Asked for 113.5 it drew 114, which put every anchor measured from the right edge half a pixel
 * out — measured. So the host takes a whole pixel more than it needs and the grid gives the
 * fraction back.
 */
export const BARS_OVERHANG = Math.ceil(BARS_W + BARS_SLACK) - BARS_W;
/** What the grid hands back, so the plot still ends exactly n pitches from its left edge. */
const BARS_RIGHT = BARS_OVERHANG - BARS_SLACK;

/** What each chart measures, so a component need not repeat it. */
export const KPI_SIZE = {
  half: { width: HALF_W, height: HALF_H },
  zones: { width: HALF_W, height: HALF_H },
  ring: { width: RING_BOX, height: RING_BOX },
  bars: { width: BARS_W, height: BARS_H },
} as const;

/**
 * The ink a fill wears.
 *
 * `.kpi-gauge-fill` with no `data-tone` on it is `--mdt-neutral-110`, not a status colour — the
 * default half gauge is the plain dark ink on "Licensed users limit". Falling through to `good`
 * painted that case green, which is a different reading, not a different shade.
 */
export const toneColour = (tone: string | undefined, p: ChartPalette): string => {
  if (tone === undefined) return p.gaugeInk;
  if (tone === 'crit') return p.crit;
  if (tone === 'warn') return p.warn;
  if (tone === 'info') return p.info;
  return p.good;
};

/** A zone's faint ground: `stroke-opacity: 0.3` on the status colour, which is what the CSS sets. */
const faint = (colour: string): string =>
  `${colour.replace('hsl(', 'hsla(').replace(/\)$/, '')}, 0.3)`;

/** The same colour at a given alpha. */
export const alpha = (colour: string, a: number): string =>
  `${colour.replace('hsl(', 'hsla(').replace(/\)$/, '')}, ${String(a)})`;

/**
 * The zone word's ink: the status colour pulled toward the foreground.
 *
 * `color-mix(in srgb, hsl(var(--mdt-chart-good)) 75%, hsl(var(--mdt-foreground)))` and its two
 * siblings — the plain status colour is too bright to read as text at 8.2px, which is why the
 * stylesheet mixes it. Resolved THROUGH the browser rather than reimplemented, so the arithmetic
 * is the one the stylesheet already uses, and resolved to `rgb()` so it works on canvas too.
 *
 * Answers come back cached, because this is called while an option is being built and the work
 * is a style recalculation. Where `color-mix` is not understood — jsdom, an old browser — the
 * plain colour comes back, which reads as the brighter version rather than as nothing.
 */
const MIX: Record<string, number> = { good: 75, warn: 70, crit: 80, info: 80 };
const inkCache = new Map<string, string>();
export const mixedInk = (colour: string, tone: string, text: string): string => {
  const key = `${colour}|${tone}|${text}`;
  const had = inkCache.get(key);
  if (had !== undefined) return had;
  const pct = MIX[tone] ?? 75;
  let out = colour;
  if (typeof document !== 'undefined') {
    const el = document.createElement('span');
    el.style.color = `color-mix(in srgb, ${colour} ${String(pct)}%, ${text})`;
    document.body.appendChild(el);
    const got = getComputedStyle(el).color;
    el.remove();
    if (got !== '') out = got;
  }
  inkCache.set(key, out);
  return out;
};

/** Where a fraction of the half ring sits, at a given radius — the original's own `onHalf`. */
const onHalf = (f: number, r: number): [number, number] => {
  const a = Math.PI * (1 - f);
  return [HALF_CX + r * Math.cos(a), HALF_CY - r * Math.sin(a)];
};

/** A gauge's `radius` is measured against half the box's shorter side. */
const radiusPct = (outer: number, box: number): string => `${String((outer / (box / 2)) * 100)}%`;

/** Everything a gauge turns off: it is a band and a number, not an axis. */
export const BARE = {
  pointer: { show: false },
  anchor: { show: false },
  axisTick: { show: false },
  splitLine: { show: false },
  axisLabel: { show: false },
} as const;

/**
 * The half gauge: a share of a limit over a track, with an optional tone and target tick.
 *
 * `progress` is the whole of the fill — a gauge draws the value over its axis line by name. The
 * tick is the one thing a gauge has no word for: `splitLine` puts ticks at regular intervals, and
 * this is ONE tick at an arbitrary value, crossing the band rather than sitting on it. So it is
 * drawn, with the original's own trigonometry.
 */
export const halfOption =
  (percent: number, caption: string, tone: string | undefined, target: number | undefined) =>
  (p: ChartPalette): EChartsOption => {
    const shown = Number(percent.toFixed(1));
    const tick: Record<string, unknown>[] = [];
    if (target !== undefined) {
      const [x1, y1] = onHalf(target / 100, TICK_IN);
      const [x2, y2] = onHalf(target / 100, TICK_OUT);
      tick.push({
        type: 'line',
        z: 10,
        shape: { x1, y1, x2, y2 },
        style: { stroke: p.text, lineWidth: 2, lineCap: 'round' },
      });
    }
    return {
      series: [
        {
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          min: 0,
          max: 100,
          center: [`${String((HALF_CX / HALF_W) * 100)}%`, `${String((HALF_CY / HALF_H) * 100)}%`],
          radius: radiusPct(HALF_OUTER, HALF_H),
          /* the track: one flat colour the whole way round, with the CSS's round caps */
          axisLine: { roundCap: true, lineStyle: { width: 8, color: [[1, p.gaugeTrack]] } },
          progress: {
            /* `{(toned || p > 0) && <path/>}` in the original: an untoned gauge reading nothing
               draws NO fill, where a zero-length progress with a round cap leaves a dot sitting
               on the left end — seen in a difference overlay, which is the only way a dot that
               small shows up (Nirav, 2026-12-13). A toned gauge keeps its dot at 0, because the
               dot is the status. */
            show: tone !== undefined || percent > 0,
            width: 8,
            roundCap: true,
            itemStyle: { color: toneColour(tone, p) },
          },
          ...BARE,
          detail: {
            /* The CSS sets y=44 as the text's BASELINE; `offsetCenter` centres ECharts' block.
               Measured, the two differ by 5.5, so the number's centre lands at the original's. */
            offsetCenter: [0, -17.5],
            formatter: (v: number) => `{n|${String(v)}}{pc|%}`,
          /* 11, not 10: this gauge is drawn at KPI_SIZE.half 104x62 one-to-one, so these are rendered
             pixels and T-06's floor governs them (nothing below 11, 2026-12-22). The offsets beside
             them - the pc padding and the title offsetCenter - were MEASURED against 10px metrics, so
             they are the thing to look at if the caption sits a hair off. */
            rich: {
              n: { fontSize: 14, fontWeight: 600, color: p.numberInk },
              pc: { fontSize: 11, fontWeight: 500, color: p.numberInk, padding: [3, 0, 0, 0] },
            },
          },
          /* the same baseline-against-centre correction, measured at 5 for the caption */
          title: { offsetCenter: [0, -2], color: p.captionInk, fontSize: 11, fontWeight: 500 },
          data: [{ value: shown, name: caption }],
        },
      ],
      graphic: { elements: tick },
    };
  };

/**
 * The zones gauge: the half ring split into status zones, with a dot where the value sits.
 *
 * `axisLine.lineStyle.color` takes the zones as fractions of the scale, which is the whole of what
 * the hand-drawn arc paths are for. The dot is the POINTER with a circle icon: it already tracks
 * the value, so nothing has to work out where on the ring the value sits.
 *
 * Every number here is the stylesheet's, scaled by 104/120 — it draws on a 120 × 71.5 viewBox
 * shown at 104 × 62.
 */
export const zonesOption =
  (percent: number, zones: KpiGaugeZone[], min: number, max: number) =>
  (p: ChartPalette): EChartsOption => {
    const span = max - min || 1;
    const shown = Number(percent.toFixed(1));
    const zone = zones.find((z) => shown >= z.from && shown <= z.to) ?? zones[0];
    /* No zone means no status, which `toneColour` already answers with the plain gauge ink. The
       original paints that case BLACK — `.kpi-zones-dot` sets a stroke and no fill, so SVG's own
       default wins, measured at rgb(0, 0, 0) — and black on a dark card is a dot you cannot see.
       Not copied (Nirav, 2026-12-13). */
    const ink = toneColour(zone?.tone, p);
    const wordInk = zone === undefined ? ink : mixedInk(ink, zone.tone, p.text);
    return {
      series: [
        {
          type: 'gauge',
          /* a HALF ring, as the CSS draws: 180° to 0° */
          startAngle: 180,
          endAngle: 0,
          min,
          max,
          center: ['50%', '70%'],
          /* The original's ring is a STROKED path of radius 44 and width 9 in a 120-wide viewBox
             shown at 104 — so its centreline is at 38.1 and the band runs 34.2 to 42.0.
             `getBoundingClientRect` on a stroked path EXCLUDES the stroke, which made 38.1 look
             like the outer edge and had this ring drawn 3.9px small; an overlay with a difference
             blend showed it at once, as two parallel arcs. A gauge's `radius` IS its outer edge,
             and it is measured against min(width, height)/2 — 31 here. */
          radius: '135.5%',
          splitNumber: 1,
          axisLine: {
            /* 9 in a 120-wide viewBox shown at 104, so 7.8 here, each zone faint in its own ink */
            lineStyle: {
              width: 7.8,
              /* With NO zones, the plain neutral track — the same one the half gauge rests on.
                 The original draws nothing at all here, which leaves a dot floating in space
                 where a gauge should be (Nirav, 2026-12-13: "why this has no color bg?"), and it
                 also hands ECharts an EMPTY colour list, which it reads `[i][1]` off for every
                 tick: `Cannot read properties of undefined (reading '1')`, taking the whole story
                 down. A track answers both — the ring reads as a ring with no status on it, which
                 is what no zones means. */
              color:
                zones.length === 0
                  ? [[1, p.gaugeTrack]]
                  : zones.map((z) => [(z.to - min) / span, faint(toneColour(z.tone, p))]),
            },
          },
          ...BARE,
          /* the dot: a circle on the ring, in the live zone's full colour */
          pointer: {
            icon: 'circle',
            /* r 6.5 with a 2.5 ground-coloured stroke in viewBox units — 11.3 across, halo 2.17 */
            width: 11.3,
            length: 11.3,
            /* The dot's centre sits on the ring's CENTRELINE, 38.11 out. `offsetCenter` is a share
               of the gauge's radius (42.0) and a pointer is placed by its NEAR edge, so half its
               own length comes off: (38.11 - 5.65) / 42.0. */
            offsetCenter: [0, '-77.3%'],
            itemStyle: { color: ink, borderColor: p.ground, borderWidth: 2.17 },
          },
          detail: {
            /* The CSS puts the number at viewBox y=50, ten units above the centre — and measured
               against it, ECharts' block sat 0.3 low and its per-cent sign 0.2 high, which is the
               rich block being centred on its own line rather than dropped onto a baseline. */
            offsetCenter: [0, -10.3],
            /* The CSS sets the number 15/600 and its per-cent sign 10/500 as a `tspan` on the
               same baseline. A gauge's `detail` is one string, but it takes rich text. */
            formatter: (v: number) => `{n|${String(v)}}{pc|%}`,
            /* 8.7 is the stylesheet's 10 x 104/120, and it IS rendered pixels: this canvas is
               104 x 62 with no transform on it, so the per-cent sign really paints at 8.7px.
               HELD at a fraction by ruling (Nirav, 2026-12-21) — see the note above `title`. */
            rich: {
              n: { fontSize: 13, fontWeight: 600, color: p.text },
              pc: { fontSize: 8.7, fontWeight: 500, color: p.text, padding: [3.5, 0, 0, 0] },
            },
          },
          /* and the zone's word at y=64, four below it.
             8.2 is KpiChartsOld's 9.5 viewBox units x 104/120 — a RATIO off another file, not a
             size anybody chose, which is why it cannot take a token and was not rounded to the
             scale on 2026-12-21. Rounding it to 11 would make this word nearly as large as the
             13px number above it, inside a canvas sized around these numbers. The honest fix is
             to redraw the gauge so its labels can be ruled sizes; logged, not done. */
          title: { offsetCenter: [0, 3.9], color: wordInk, fontSize: 8.2, fontWeight: 600 },
          data: [{ value: shown, name: zone?.word ?? '' }],
        },
      ],
      /* The ends are PLACED text in the CSS — at x=16 and x=104, y=74, below the ring's ends — and
         an axis label can only move along its own radius, which at 180° and 0° runs sideways. So
         the axis says nothing and the two words are drawn where the original draws them.
         `left` is the text's LEFT EDGE: `textAlign: 'center'` does not move a graphic text,
         measured — so these are the original's own left edges. */
      graphic: {
        elements: [min, max].map((v, i) => ({
          type: 'text',
          left: i === 0 ? 5.6 : 80.4,
          top: 52.7,
          /* 7.4 = KpiChartsOld's 8.5 viewBox units x 104/120. Held, same reason as `title`. */
          style: { text: `${String(v)}%`, fill: p.mutedText, font: `7.4px ${p.font}` },
        })),
      },
    };
  };

/**
 * The full ring: a share of a whole, from twelve o'clock, with a halo once it is done.
 *
 * The original draws it as a `strokeDasharray` on a circle rotated -90°, which is the hand-rolled
 * way of saying "start at the top and go clockwise" — `startAngle: 90, endAngle: -270` says it.
 *
 * At 100% the original swaps the dashed stroke for a plain closed circle, because a dash left a
 * visible notch where its two ends met. The engine has the same problem and the same answer:
 * `roundCap` goes off once the ring is full, so the two ends butt instead of overlapping.
 */
export const ringOption =
  (percent: number, bad: boolean) =>
  (p: ChartPalette): EChartsOption => {
    const done = percent >= 100;
    const ink = bad ? p.destructive : p.success;
    return {
      series: [
        {
          type: 'gauge',
          /* twelve o'clock, clockwise, the whole way round */
          startAngle: 90,
          endAngle: -270,
          min: 0,
          max: 100,
          center: ['50%', '50%'],
          radius: radiusPct(RING_OUTER, RING_BOX),
          axisLine: { lineStyle: { width: RING_BAND, color: [[1, p.track]] } },
          progress: {
            show: percent > 0,
            width: RING_BAND,
            /* off at 100%, or the two rounded ends overlap into a notch */
            roundCap: !done,
            itemStyle: { color: ink },
          },
          ...BARE,
          detail: {
            offsetCenter: [0, 0],
            formatter: (v: number) => `{n|${String(Math.round(v))}}{pc|%}`,
            rich: {
              n: { fontSize: 30, fontWeight: 600, color: p.text },
              /* The CSS puts the per-cent sign on the NUMBER's baseline as a `tspan`; a rich block
                 is centred on its own line instead, which left it 5.5 high — measured. The padding
                 drops it onto the same baseline, and the 1 on the left is the original's `dx`. */
              /* 14, not 15: the ring draws at RING_BOX 150 one-to-one, so unlike the zones
                 gauge's numbers this IS a rendered pixel size and the scale governs it. 15 was
                 exactly half of 30 — a ratio — and 14 is the ruled step. The console's two copies
                 of this ring moved to 14 on 2026-12-21; this is the original they copy. */
              pc: { fontSize: 14, fontWeight: 500, color: p.text, padding: [11, 0, 0, 1] },
            },
          },
          title: { show: false },
          data: [{ value: percent }],
        },
      ],
      /* the halo, only once the ring is full */
      graphic: done
        ? {
            elements: [
              {
                type: 'circle',
                shape: { cx: RING_BOX / 2, cy: RING_BOX / 2, r: HALO_R },
                style: { fill: 'none', stroke: alpha(p.success, 0.35), lineWidth: 2 },
              },
            ],
          }
        : { elements: [] },
    };
  };

/**
 * Recent readings, with a base line and a threshold line.
 *
 * The two rules are drawn rather than configured, for the same reason the half gauge's target tick
 * is: a `markLine` is the engine's own answer and it spans the PLOT, while these run 12px past its
 * left edge to meet their labels. Everything else is the engine's — the scale, the bars, and the
 * minimum height a reading of zero still draws.
 */
export const barsOption =
  (
    values: number[],
    base: number,
    threshold: number,
    baseLabel: string,
    thresholdLabel: string,
    tip: string | undefined
  ) =>
  (p: ChartPalette): EChartsOption => {
    const n = values.length;
    const x0 = BARS_W - n * BAR_W - (n - 1) * BAR_GAP;
    const max = Math.max(threshold, base, ...values, 1);
    const yOf = (v: number) => BARS_TOP + (BARS_H - BARS_TOP) * (1 - v / max);
    const labels = values.map((_v, i) => String(i));
    /* `z` because the original draws its two rules AFTER the bars, so they sit ON them — and a
       `graphic` element is drawn BELOW the series by default, which hid them. */
    const rule = (v: number, colour: string) => ({
      type: 'line',
      z: 10,
      shape: { x1: x0 - LINE_OUT, y1: yOf(v), x2: BARS_W, y2: yOf(v) },
      style: { stroke: colour, lineWidth: 1, lineDash: [2, 3] },
    });
    const word = (text: string, v: number, colour: string, weight: number) => ({
      type: 'text',
      z: 10,
      /* measured from the host's right edge, which now reaches half a gap further out */
      right: BARS_W + BARS_OVERHANG - (x0 - LABEL_GAP),
      /* the CSS sets `yOf(v) + 3` as the BASELINE; this lands the box so the glyphs match — at
         5.8 both labels measured 0.3 low against the original's */
      top: yOf(v) - 6.1,
      /* 11, not 10: barsOption draws at KPI_SIZE.bars one-to-one, so this is rendered pixels.
         The `top` above is a measured baseline correction for 10px glyphs. (2026-12-22) */
      style: { text, fill: colour, font: `${String(weight)} 11px ${p.font}`, textAlign: 'right' },
    });
    return {
      /* `right: 0` of a host that reaches `BARS_OVERHANG` further than the chart does, so the
         plot is exactly n pitches wide and the bars land on the original's own edges. A negative
         `grid.right` would have said the same thing and ECharts clamps it to 0 — measured. */
      grid: { left: x0 - BARS_SLACK, right: BARS_RIGHT, top: BARS_TOP, bottom: 0 },
      xAxis: [{ type: 'category', data: labels, show: false }, hiddenTwin(labels)],
      yAxis: [{ type: 'value', min: 0, max, show: false }, bandAxis()],
      series: [
        hoverBand({
          count: n,
          ...(tip === undefined ? {} : { wash: p.hoverWash }),
          axisIndex: 1,
          valueAxisIndex: 1,
          horizontal: false,
          tip: (i) => (tip === undefined ? '' : `${tip} · ${String(values[i] ?? 0)}`),
        }),
        {
          type: 'bar',
          silent: true,
          barWidth: BAR_W,
          /* `Math.max(2, ...)` in the original: a reading of zero still draws a mark */
          barMinHeight: 2,
          itemStyle: { color: p.gaugeTrack, borderRadius: 2 },
          data: values,
        },
      ],
      graphic: {
        elements: [
          rule(threshold, p.destructive),
          rule(base, p.neutral),
          word(thresholdLabel, threshold, p.destructive, 600),
          word(baseLabel, base, p.captionInk, 500),
        ],
      },
    };
  };
