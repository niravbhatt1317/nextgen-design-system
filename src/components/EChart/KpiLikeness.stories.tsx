import type { Meta, StoryObj } from '@storybook/react';
import type { EChartsOption } from 'echarts';
import { EChart } from './EChart';
import type { ChartPalette } from './chartTheme';
import { NOT_DOM, Pair, bandAxis, hiddenTwin, hoverBand } from './likenessParts';
import { KpiBarsOld as KpiBars, KpiGaugeOld as KpiGauge } from '../KpiCard/KpiChartsOld';
import type { KpiGaugeZone } from '../KpiCard/KpiCard.types';

/* ────────────────────────────────────────────────────────────────
 * The two charts nobody was counting.
 *
 * Every plan in this work said "the seven charts". It is nine: `KpiGauge` has
 * three shapes and `KpiBars` is a fourth, all of them exported from the package
 * root and all of them hand-drawn inline SVG inside `KpiCard/`.
 *
 * The gauges are the strongest case in the whole set for the engine, because
 * `KpiZones` reimplements in SVG path arithmetic exactly what a gauge series
 * already does: arcs, zones, a mark where the value sits, labels at the ends.
 *
 * Same rules as the other likeness pages. Numbers measured out of
 * `KpiChartsOld.tsx`; what the move costs sits under each pair.
 * ──────────────────────────────────────────────────────────────── */

const meta = {
  title: 'New Components/Chart/The move onto ECharts/The KPI charts',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'The charts inside `KpiCard`. They were missed by every earlier count of this work —',
          '"the seven charts" was always nine — and they are the ones with the strongest case for',
          'the engine, since the zones gauge draws by hand what a gauge series does by name.',
          '',
          '**Their hover is opt-in** (Nirav, 2026-12-13). A KpiCard is frequently a button in its',
          'own right, so a tooltip on the chart inside it would compete with the card’s own',
          'click. A chart with no `tip` stays silent and lets the card take the pointer — which is',
          'the one rule in this work that is deliberately not uniform across the nine.',
        ].join(' '),
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

/** Agent Fleet's own figures, as the Health Overview shows them. */
const ZONES_SENDING: KpiGaugeZone[] = [
  { from: 90, to: 96, tone: 'crit', word: 'Low' },
  { from: 96, to: 98, tone: 'warn', word: 'Below target' },
  { from: 98, to: 100, tone: 'good', word: 'On target' },
];
const SENDING = 98.5;
const MIN = 90;
const MAX = 100;

/**
 * A status tone's colour, and what an UNTONED chart wears.
 *
 * `.kpi-gauge-fill` with no `data-tone` on it is `--mdt-neutral-110`, not a status colour — the
 * default half gauge is the plain dark ink you see on "Licensed users limit" (Nirav,
 * 2026-12-13). Falling through to `good` painted that case green, which is a different reading,
 * not a different shade.
 */
const toneColour = (tone: string | undefined, p: ChartPalette): string => {
  if (tone === undefined) return p.gaugeInk;
  if (tone === 'crit') return p.crit;
  if (tone === 'warn') return p.warn;
  if (tone === 'info') return p.info;
  return p.good;
};

/** A zone's faint ground: `stroke-opacity: 0.3` on the status colour, which is what the CSS sets. */
const faint = (colour: string): string =>
  `${colour.replace('hsl(', 'hsla(').replace(/\)$/, '')}, 0.3)`;

/**
 * The zone word's ink: the status colour pulled toward the foreground.
 *
 * `color-mix(in srgb, hsl(var(--mdt-chart-good)) 75%, hsl(var(--mdt-foreground)))` and its two
 * siblings — the plain status colour is too bright to read as text at 8.2px, which is why the
 * CSS mixes it. Resolved through the browser rather than reimplemented, so the arithmetic is the
 * one the stylesheet already uses, and resolved to `rgb()` so it works on canvas too.
 */
const MIX: Record<string, number> = { good: 75, warn: 70, crit: 80 };
const mixedInk = (colour: string, tone: string, text: string): string => {
  const pct = MIX[tone] ?? 75;
  const el = document.createElement('span');
  el.style.color = `color-mix(in srgb, ${colour} ${String(pct)}%, ${text})`;
  document.body.appendChild(el);
  const out = getComputedStyle(el).color;
  el.remove();
  return out === '' ? colour : out;
};

/**
 * The zones gauge, drawn by the engine.
 *
 * `axisLine.lineStyle.color` takes the zones as fractions of the scale, which is the whole of
 * what `KpiZones` builds its arc paths for. The dot is the POINTER with a circle icon: it already
 * tracks the value, so nothing has to work out where on the ring the value sits.
 */
const zonesOption =
  (percent: number, zones: KpiGaugeZone[], caption: string, min = MIN, max = MAX) =>
  (p: ChartPalette): EChartsOption => {
    const span = max - min || 1;
    const shown = Number(percent.toFixed(1));
    const zone = zones.find((z) => shown >= z.from && shown <= z.to) ?? zones[0];
    const ink = zone === undefined ? p.good : toneColour(zone.tone, p);
    const wordInk = zone === undefined ? ink : mixedInk(ink, zone.tone, p.text);
    return {
      series: [
        {
          type: 'gauge',
          /* a HALF ring, as the CSS draws: 180° to 0° */
          startAngle: 180,
          endAngle: 0,
          min: MIN,
          max: MAX,
          /* The CSS draws on a 120 x 71.5 viewBox shown at 104 x 62, so everything here is that
             drawing scaled by 104/120 = 0.867: its centre sits at viewBox y=60, which is 46.8px
             down a 62px box, and its radius 44 becomes 38. ECharts measures `radius` against
             min(width, height)/2, which is 31 here — so the ring is 123% of it, not 92%. */
          /* The original's ring is a STROKED path of radius 44 and width 9 in a 120-wide
             viewBox shown at 104 — so its centreline is at 38.1 and the band it paints runs
             34.2 to 42.0. `getBoundingClientRect` on a stroked path excludes the stroke, which
             made 38.1 look like the outer edge and had this ring drawn 3.9px small; an overlay
             with a difference blend showed it at once, as two parallel arcs (2026-12-13).
             ECharts measures `radius` against min(width, height)/2, which is 31 here, and a
             gauge's `radius` IS its outer edge: 42.0 / 31 = 135.5%. */
          center: ['50%', '70%'],
          radius: '135.5%',
          splitNumber: 1,
          axisLine: {
            /* 9px in the CSS, and each zone faint in its own status colour */
            lineStyle: {
              /* 9 in a 120-wide viewBox shown at 104, so 7.8 here */
              width: 7.8,
              color: zones.map((z) => [(z.to - min) / span, faint(toneColour(z.tone, p))]),
            },
          },
          /* the dot: a circle on the ring, in the live zone's full colour */
          pointer: {
            icon: 'circle',
            /* the CSS circle is r 6.5 with a 2.5 ground-coloured stroke, in viewBox units —
               11.3 across with a 2.17 halo once scaled */
            width: 11.3,
            length: 11.3,
            /* The dot's centre sits on the ring's CENTRELINE, at 38.11 from the middle — the
               original's does, measured. `offsetCenter` is a share of the gauge's radius (42.0)
               and the pointer is placed by its near edge, so half its own length comes off:
               (38.11 - 5.65) / 42.0. */
            offsetCenter: [0, '-77.3%'],
            itemStyle: { color: ink, borderColor: p.ground, borderWidth: 2.17 },
          },
          anchor: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          /* The ends are PLACED text in the CSS — at x=16 and x=104, y=74, below the ring's
             ends — and an axis label can only move along its own radius, which at 180° and 0°
             runs sideways. So the axis says nothing and the two words are drawn where the
             original draws them. */
          axisLabel: { show: false },
          /* the number, then the zone's word under it */
          detail: {
            /* the CSS puts the number at viewBox y=50, ten units above the centre */
            offsetCenter: [0, -10],
            /* The CSS sets the number 15/600 and its per-cent sign 10/500 as a `tspan` on the
               same baseline. A gauge's `detail` is one string, but it takes rich text, so the
               two sizes survive — scaled by 104/120 like everything else here. */
            formatter: (v: number) => `{n|${String(v)}}{pc|%}`,
            rich: {
              n: { fontSize: 13, fontWeight: 600, color: p.text },
              /* dropped onto the number's baseline — see the ring, which measures the rule */
              pc: { fontSize: 8.7, fontWeight: 500, color: p.text, padding: [3, 0, 0, 0] },
            },
          },
          title: {
            /* and the zone's word at y=64, four below it */
            offsetCenter: [0, 3.7],
            color: wordInk,
            fontSize: 8.2,
            fontWeight: 600,
          },
          data: [{ value: shown, name: zone?.word ?? caption }],
        },
      ],
      /* the ends, placed where the CSS places them: viewBox (16, 74) and (104, 74) scaled by
         104/120, with the box's own 6-unit top crop taken off */
      graphic: {
        /* `left` is the text's LEFT EDGE — `textAlign: 'center'` does not move a graphic text,
           measured — so these are the original's own left edges: 5.6 and 80.4. */
        elements: [min, max].map((v, i) => ({
          type: 'text',
          left: i === 0 ? 5.6 : 80.4,
          top: 52.7,
          style: { text: `${String(v)}%`, fill: p.mutedText, font: `7.4px ${p.font}` },
        })),
      },
      /* opt-in: this one is given a `tip`, so it hovers. A card that is itself a button passes
         none and the chart stays silent. */
      tooltip: {
        formatter: () => `${String(shown)}% ${caption} · ${zone?.word ?? ''}`,
      },
    };
  };

/** The console Health headline gauge, hand-drawn against the same gauge from the engine. */
export const ZonesGauge: Story = {
  name: '8 · Gauge — zones',
  render: () => (
    <Pair
      width={260}
      original={
        <KpiGauge
          shape="zones"
          percent={SENDING}
          min={MIN}
          zones={ZONES_SENDING}
          caption="sending data"
        />
      }
      engine={
        <EChart
          spoken={`${String(SENDING)}% sending data: on target`}
          height={62}
          option={zonesOption(SENDING, ZONES_SENDING, 'sending data')}
          style={{ width: 104 }}
        />
      }
      loses={
        <>
          {NOT_DOM} Very little, and this is the one pair where the engine is plainly the simpler of
          the two. The zones are a line of fractions against the four SVG arc paths{' '}
          <code>KpiZones</code> builds from <code>onHalf</code> and a hand-written <code>A</code>{' '}
          command; the dot is the pointer with a circle icon, so nothing has to work out where on
          the ring the value sits; and the ends read 90% and 100% off the scale rather than from two{' '}
          <code>&lt;text&gt;</code> nodes placed at x=16 and x=104.
          <br />
          <br />
          What it loses is the hand-set typography: the CSS sizes the number at 15/600 with a 10/500
          per-cent sign as a <code>tspan</code>, and a gauge&rsquo;s <code>detail</code> is one
          string in one size. The per-cent sign is the same size as the number here.
        </>
      }
    />
  ),
};

/* ── 9 · the half gauge ───────────────────────────────────────────
   Its viewBox is 0 0 104 62, so unlike the zones gauge nothing is scaled: the centre is (52, 56),
   the band's centreline is 44 and its width 8, so the ring it paints runs 40 to 48. */
const HALF_CX = 52;
const HALF_CY = 56;
const HALF_OUTER = 48;
/** The "good at" tick crosses the band, from radius 37 to 51. */
const TICK_IN = 37;
const TICK_OUT = 51;

/** The original's own `onHalf`: where a fraction of the half ring sits, at a given radius. */
const onHalf = (f: number, r: number): [number, number] => {
  const a = Math.PI * (1 - f);
  return [HALF_CX + r * Math.cos(a), HALF_CY - r * Math.sin(a)];
};

/**
 * The half gauge: a share of a limit over a track, with an optional status tone and target tick.
 *
 * `progress` is the whole of the fill — a gauge draws the value over its axis line by name, which
 * is what the second `<path>` with its hand-built `A` command does. The tick is the one thing a
 * gauge has no word for: `splitLine` puts ticks at regular intervals, and this is one tick at an
 * arbitrary value, crossing the band rather than sitting on it. So it is drawn, with the
 * original's own trigonometry.
 */
const halfOption =
  (percent: number, caption: string, tone: string | undefined, target: number | undefined) =>
  (p: ChartPalette): EChartsOption => {
    const shown = Number(percent.toFixed(1));
    const ink = toneColour(tone, p);
    const tick: Record<string, unknown>[] =
      target === undefined
        ? []
        : [
            (() => {
              const [tx1, ty1] = onHalf(target / 100, TICK_IN);
              const [tx2, ty2] = onHalf(target / 100, TICK_OUT);
              return {
                type: 'line',
                z: 10,
                shape: { x1: tx1, y1: ty1, x2: tx2, y2: ty2 },
                style: { stroke: p.text, lineWidth: 2, lineCap: 'round' },
              };
            })(),
          ];
    return {
      series: [
        {
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          min: 0,
          max: 100,
          center: [`${String((HALF_CX / 104) * 100)}%`, `${String((HALF_CY / 62) * 100)}%`],
          radius: `${String((HALF_OUTER / 31) * 100)}%`,
          /* the track: one flat colour the whole way round, with the CSS's round caps */
          axisLine: { roundCap: true, lineStyle: { width: 8, color: [[1, p.gaugeTrack]] } },
          progress: { show: true, width: 8, roundCap: true, itemStyle: { color: ink } },
          pointer: { show: false },
          anchor: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          detail: {
            /* The CSS sets y=44 as the text's BASELINE; `offsetCenter` centres ECharts' block.
               Measured, the two differ by 5.5, so the number's centre lands at the original's. */
            offsetCenter: [0, -17.5],
            formatter: (v: number) => `{n|${String(v)}}{pc|%}`,
            rich: {
              n: { fontSize: 14, fontWeight: 600, color: p.numberInk },
              pc: { fontSize: 10, fontWeight: 500, color: p.numberInk, padding: [3, 0, 0, 0] },
            },
          },
          /* same baseline-against-centre correction, measured at 5 for the caption */
          title: { offsetCenter: [0, -2], color: p.captionInk, fontSize: 10, fontWeight: 500 },
          data: [{ value: shown, name: caption }],
        },
      ],
      graphic: { elements: tick },
      tooltip: {
        formatter: () =>
          target === undefined
            ? `${String(shown)}% ${caption}`
            : `${String(shown)}% ${caption} · good at ${String(target)}%`,
      },
    };
  };

/** A share of a limit, toned, with the "good at" tick. */
export const HalfGauge: Story = {
  name: '9 \u00b7 Gauge \u2014 half',
  render: () => (
    <Pair
      width={260}
      original={<KpiGauge percent={98.5} caption="sending data" tone="good" target={98} />}
      engine={
        <EChart
          spoken="98.5% sending data, good at 98% or more"
          height={62}
          option={halfOption(98.5, 'sending data', 'good', 98)}
          style={{ width: 104 }}
        />
      }
      loses={
        <>
          {NOT_DOM} The fill is <code>progress</code>, which a gauge draws over its own axis line
          \u2014 the original builds a second <code>A</code> path for it by hand. The tick is the
          one piece a gauge has no word for: <code>splitLine</code> puts ticks at regular intervals,
          and this is one tick at an arbitrary value crossing the band, so it is drawn with the
          original\u2019s own trigonometry rather than configured \u2014 and it lands on the same
          two points, 88.9 and 102.9, measured.
          <br />
          <br />
          One difference survives, sub-pixel and visible only in a difference overlay. The
          fill\u2019s end: SVG\u2019s <code>stroke-linecap: round</code> extends the stroke half its
          width PAST the arc\u2019s end, and a gauge\u2019s <code>roundCap</code> rounds within the
          arc, so the engine\u2019s green stops about a pixel short.
        </>
      }
    />
  ),
};

/* ── 10 · the full health ring ────────────────────────────────────
   A different shape from the two half rings: 150 x 150, a full circle from twelve o'clock, drawn
   on a viewBox of `-5 -5 150 150` so everything inside it renders five further right and down.
   Centre (70, 70) therefore lands at (75, 75); radius 58 with a 10 stroke paints 53 to 63. */
const RING_R = 58;
const RING_BAND = 10;
const RING_OUTER = RING_R + RING_BAND / 2;
/** The halo at 100%: `r + 13` with a 2px stroke, in the success green at 35%. */
const HALO_R = RING_R + 13;

const alpha = (colour: string, a: number): string =>
  `${colour.replace('hsl(', 'hsla(').replace(/\)$/, '')}, ${String(a)})`;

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
const ringOption =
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
          radius: `${String((RING_OUTER / 75) * 100)}%`,
          axisLine: { lineStyle: { width: RING_BAND, color: [[1, p.track]] } },
          progress: {
            show: percent > 0,
            width: RING_BAND,
            /* off at 100%, or the two rounded ends overlap into a notch */
            roundCap: !done,
            itemStyle: { color: ink },
          },
          pointer: { show: false },
          anchor: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          detail: {
            /* the number's baseline is at viewBox y=81, which renders at 86 */
            offsetCenter: [0, 0],
            formatter: (v: number) => `{n|${String(Math.round(v))}}{pc|%}`,
            rich: {
              n: { fontSize: 30, fontWeight: 600, color: p.text },
              /* The CSS puts the per-cent sign on the NUMBER's baseline as a `tspan`; a rich
                 block is centred on its line instead, which left it 5.5 high — measured. The
                 padding drops it onto the same baseline, and the 1 on the left is the `dx`. */
              pc: { fontSize: 15, fontWeight: 500, color: p.text, padding: [11, 0, 0, 1] },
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
                shape: { cx: 75, cy: 75, r: HALO_R },
                style: { fill: 'none', stroke: alpha(p.success, 0.35), lineWidth: 2 },
              },
            ],
          }
        : { elements: [] },
    };
  };

/** The console Overview's configuration-health ring, at three quarters and at done. */
export const HealthRing: Story = {
  name: '10 \u00b7 Gauge \u2014 the full ring',
  render: () => (
    <div style={{ display: 'grid', gap: 30 }}>
      <Pair
        width={320}
        original={<KpiGauge shape="ring" percent={75} label="Configuration health 75%" />}
        engine={
          <EChart
            spoken="Configuration health 75%"
            height={150}
            option={ringOption(75, false)}
            style={{ width: 150 }}
          />
        }
        loses={
          <>
            {NOT_DOM} The dash arithmetic goes: the original turns a percentage into a
            <code>strokeDasharray</code> on a circle rotated -90\u00b0, which is the hand-rolled way
            of saying &ldquo;start at twelve and go clockwise&rdquo;. A gauge says it with
            <code>startAngle: 90, endAngle: -270</code>.
            <br />
            <br />
            The 100% case carries over whole: the original drops the dash for a closed circle
            because a dashed stroke left a notch where its ends met, and the engine turns
            <code>roundCap</code> off at the same point, for the same reason.
          </>
        }
      />
    </div>
  ),
};

/* ── 11 · the readings bars ───────────────────────────────────────
   112 x 62, six bars 9 wide with 3 between them, right-aligned, over a base line and a threshold
   line that both run 12px further left than the bars do. */
const BARS_W = 112;
const BARS_H = 62;
const BARS_TOP = 6;
const BAR_W = 9;
const BAR_GAP = 3;
const LINE_OUT = 12;
const LABEL_GAP = 16;

const READINGS = [56, 44, 32, 38, 26, 34];
const BASE = 22;
const THRESHOLD = 40;

/**
 * Recent readings, with a base line and a threshold line.
 *
 * The two rules are drawn rather than configured, for the same reason the half gauge's target
 * tick is: a `markLine` is the engine's own answer and it spans the PLOT, while these run 12px
 * past its left edge to meet their labels. Everything else is the engine's — the scale, the
 * bars, the minimum height a reading of zero still draws.
 */
const barsOption =
  (values: number[], base: number, threshold: number, labels: string[]) =>
  (p: ChartPalette): EChartsOption => {
    const n = values.length;
    const x0 = BARS_W - n * BAR_W - (n - 1) * BAR_GAP;
    const max = Math.max(threshold, base, ...values, 1);
    const yOf = (v: number) => BARS_TOP + (BARS_H - BARS_TOP) * (1 - v / max);
    /* `z` because the original draws its two rules AFTER the bars, so they sit ON them — and a
       `graphic` element is drawn BELOW the series by default, which hid them (Nirav,
       2026-12-13). */
    const rule = (v: number, colour: string) => ({
      type: 'line',
      z: 10,
      shape: { x1: x0 - LINE_OUT, y1: yOf(v), x2: BARS_W, y2: yOf(v) },
      style: { stroke: colour, lineWidth: 1, lineDash: [2, 3] },
    });
    const word = (text: string, v: number, colour: string, weight: number) => ({
      type: 'text',
      z: 10,
      right: BARS_W - (x0 - LABEL_GAP),
      /* the CSS sets `yOf(v) + 3` as the BASELINE; this lands the box so the glyphs match */
      top: yOf(v) - 5.8,
      style: { text, fill: colour, font: `${String(weight)} 10px ${p.font}`, textAlign: 'right' },
    });
    return {
      /* The original lays its bars at a FIXED pitch of 12 from x0, with the last one flush to
         the right edge; a category axis divides the plot into n equal bands instead, and those
         agree only when the plot is exactly n pitches wide — 72 here, which runs 1.5px past the
         chart's own 112. Three ways out were measured and all three cost something:
           · a negative `grid.right` — clamped to 0, so the pitch stays 11.75
           · a value axis in pixel space — ECharts insets the plot by half a bar width
           · a chart 1.5px wider — exact bars, but the component's footprint changes, which for
             a drop-in replacement is the worst of the three
         So the bars sit up to 1.4px tighter than the original's and the box is the same size.
         That is the engine's layout model, not a bug to work around. */
      grid: { left: x0 - BAR_GAP / 2, right: 0, top: BARS_TOP, bottom: 0 },
      xAxis: [{ type: 'category', data: labels, show: false }, hiddenTwin(labels)],
      yAxis: [{ type: 'value', min: 0, max, show: false }, bandAxis()],
      series: [
        hoverBand({
          count: n,
          wash: p.hoverWash,
          axisIndex: 1,
          valueAxisIndex: 1,
          horizontal: false,
          tip: (i) => `${labels[i] ?? ''} \u00b7 ${String(values[i] ?? 0)}`,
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
          word('2x', threshold, p.destructive, 600),
          word('Base', base, p.captionInk, 500),
        ],
      },
    };
  };

/** Recent readings against a base and a threshold — and the one KPI chart that needed a band. */
export const ReadingBars: Story = {
  name: '11 \u00b7 Bars \u2014 readings, base and threshold',
  render: () => (
    <Pair
      width={300}
      original={<KpiBars values={READINGS} base={BASE} threshold={THRESHOLD} />}
      engine={
        <EChart
          spoken="34 now, base 22, 2x threshold 40"
          height={BARS_H}
          option={barsOption(
            READINGS,
            BASE,
            THRESHOLD,
            READINGS.map((_, i) => `Reading ${String(i + 1)}`)
          )}
          style={{ width: BARS_W }}
        />
      }
      loses={
        <>
          {NOT_DOM} The two rules are drawn rather than configured. A <code>markLine</code> is the
          engine&rsquo;s own answer and the better one for a product chart, but it spans the PLOT,
          and these run 12px past its left edge to meet their labels \u2014 the same trade the half
          gauge&rsquo;s target tick makes. They also need <code>z</code>, because a graphic element
          sits BELOW the series by default and the original draws its rules after the bars.
          <br />
          <br />
          The bars sit up to 1.4px tighter than the original&rsquo;s. It lays them at a fixed pitch
          with the last flush right; a category axis divides the plot into equal bands, and the two
          agree only if the plot runs 1.5px past the chart. Widening the chart fixes the bars and
          changes the component&rsquo;s footprint, which for a drop-in replacement is the worse
          trade \u2014 so the box stays 112 and the bars give.
          <br />
          <br />
          What it GAINS is the thing this page has been about: a band per reading, so a bar of zero
          can still be hovered and clicked. The original cannot \u2014 a 2px mark is all there is to
          aim at. Opt-in, as every KPI chart&rsquo;s hover is: this one passes a tip, a card that is
          itself a button passes none.
        </>
      }
    />
  ),
};

/** The rollout scale: 0 to 100, two zones, and the only `info` tone in the set. */
const ZONES_VERSION: KpiGaugeZone[] = [
  { from: 0, to: 80, tone: 'info', word: 'Rolling out' },
  { from: 80, to: 100, tone: 'good', word: 'On target' },
];

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
    {children}
  </div>
);

/** Every zones gauge: each zone taken in turn, the full ring, and the other scale. */
export const ZonesGaugeVariants: Story = {
  name: '8b \u00b7 Gauge \u2014 zones, every variant',
  render: () => (
    <Pair
      width={640}
      original={
        <Row>
          <KpiGauge
            shape="zones"
            percent={92.9}
            min={90}
            zones={ZONES_SENDING}
            caption="reporting"
          />
          <KpiGauge shape="zones" percent={97} min={90} zones={ZONES_SENDING} caption="reporting" />
          <KpiGauge
            shape="zones"
            percent={100}
            min={90}
            zones={ZONES_SENDING}
            caption="reporting"
          />
          <KpiGauge shape="zones" percent={12} zones={ZONES_VERSION} caption="on 7.4.0" />
        </Row>
      }
      engine={
        <Row>
          {[
            { v: 92.9, z: ZONES_SENDING, c: 'reporting', lo: 90 },
            { v: 97, z: ZONES_SENDING, c: 'reporting', lo: 90 },
            { v: 100, z: ZONES_SENDING, c: 'reporting', lo: 90 },
            { v: 12, z: ZONES_VERSION, c: 'on 7.4.0', lo: 0 },
          ].map((g) => (
            <EChart
              key={`${String(g.v)}-${String(g.lo)}`}
              spoken={`${String(g.v)}% ${g.c}`}
              height={62}
              option={zonesOption(g.v, g.z, g.c, g.lo, 100)}
              style={{ width: 104 }}
            />
          ))}
        </Row>
      }
      loses={
        <>
          {NOT_DOM} Nothing beyond the one pair above. The cases that matter here are the ones that
          move the dot to an end \u2014 100% puts it on the last step, 12% on the first \u2014 and
          the second SCALE, which runs 0 to 100 rather than 90 to 100 and is the only place an{' '}
          <code>info</code> tone appears.
        </>
      }
    />
  ),
};

/** Every half gauge: untoned as it ships by default, then each tone with its target tick. */
export const HalfGaugeVariants: Story = {
  name: '9b \u00b7 Gauge \u2014 half, every variant',
  render: () => (
    <Pair
      width={640}
      original={
        <Row>
          <KpiGauge percent={82} caption="capacity" />
          <KpiGauge percent={98.5} caption="sending data" tone="good" target={98} />
          <KpiGauge percent={96.2} caption="normal" tone="warn" target={98} />
          <KpiGauge percent={88.4} caption="reporting" tone="crit" target={95} />
          <KpiGauge percent={50.9} caption="on 7.4.0" tone="info" target={80} />
        </Row>
      }
      engine={
        <Row>
          {[
            { v: 82, c: 'capacity', t: undefined, g: undefined },
            { v: 98.5, c: 'sending data', t: 'good', g: 98 },
            { v: 96.2, c: 'normal', t: 'warn', g: 98 },
            { v: 88.4, c: 'reporting', t: 'crit', g: 95 },
            { v: 50.9, c: 'on 7.4.0', t: 'info', g: 80 },
          ].map((g) => (
            <EChart
              key={g.c}
              spoken={`${String(g.v)}% ${g.c}`}
              height={62}
              option={halfOption(g.v, g.c, g.t, g.g)}
              style={{ width: 104 }}
            />
          ))}
        </Row>
      }
      loses={
        <>
          {NOT_DOM} The first one is the default and the one this page nearly missed: no{' '}
          <code>tone</code> and no <code>target</code>, so the fill is{' '}
          <code>--mdt-neutral-110</code> and there is no tick. Falling through to the good green
          there would not be a different shade, it would be a different reading \u2014 &ldquo;82% of
          the licence used&rdquo; is not news, and green says it is.
        </>
      }
    />
  ),
};
