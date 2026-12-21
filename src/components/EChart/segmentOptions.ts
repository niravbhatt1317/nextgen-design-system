import type { EChartsOption } from 'echarts';
import { BARE, mixedInk, toneColour } from './kpiOptions';
import type { ChartPalette } from './chartTheme';
import type { SegmentGaugeProps, SegmentGaugeSize, SegmentGaugeTone } from './SegmentGauge.types';

/*
 * The two half rings the console draws with stacked parts, measured:
 *
 * - `kpi` is afm/shell/lifecycle.tsx SpaceGauge: the ZonesGauge's geometry, a 120 × 71.5 viewBox
 *   shown at 104 × 62 — ring radius 44 and band 9 in viewBox units, the part that stands out 13.
 * - `panel` is afm/drawer/Diagnose.tsx BudgetRing: 140 × 70, radius 65, band 10, butt ends, the
 *   parts 2 apart.
 *
 * `cx`/`cy` are the ring's centre in px, `r` its CENTRELINE, `band` its width; a gauge's `radius`
 * is its OUTER edge measured against half the box's shorter side, which is what `radius` holds.
 */
const SCALE = 104 / 120;
export const GEOMETRY: Record<
  SegmentGaugeSize,
  {
    w: number;
    h: number;
    cx: number;
    cy: number;
    r: number;
    band: number;
    stand: number;
    radius: string;
  }
> = {
  kpi: {
    w: 104,
    h: 62,
    cx: 52,
    cy: 43.4,
    r: 44 * SCALE,
    band: 9 * SCALE,
    stand: 13 * SCALE,
    radius: '135.5%',
  },
  panel: { w: 140, h: 70, cx: 70, cy: 70, r: 65, band: 10, stand: 14, radius: '200%' },
};

/** A part with any reading at all is never drawn thinner than this share of the ring — a sliver you can see. */
const MIN_SWEEP = 0.03;
/** The space between two parts, in px along the ring. */
const GAP = 2;
/** How far the limit's tick reaches past the band on each side. */
const TICK_OVER = 3;
/** What a gauge paints where nothing should be. */
const CLEAR = 'transparent';

type Stop = [number, string];

/** One drawn stretch of the ring: where it ends (0 to 1), and its colour. */
interface Run {
  from: number;
  to: number;
  colour: string;
  stand: boolean;
  /** Which of the caller's parts this is: empty parts draw no run, so it is not the run's own index. */
  part: number;
}

/** A number as the gauge writes it: whole numbers plain, others to one decimal. */
export const said = (v: number): string =>
  Number.isInteger(v) ? v.toLocaleString() : v.toFixed(1);
/** A share of the whole, as a hover writes it. */
const PERCENT = 100;

/** The chart blue: the first untoned part, and every tone the palette cannot name. */
const INFO = 'chart-info';
/** The tokens untoned parts take, in order: the chart blue, then the sequential blues darkest first. */
const SHADES = [
  INFO,
  'chart-seq-a-5',
  'chart-seq-a-4',
  'chart-seq-a-3',
  'chart-seq-a-2',
  'chart-seq-a-1',
];
const TONE_TOKEN: Record<SegmentGaugeTone, string> = {
  good: 'chart-good',
  warn: 'chart-warn',
  crit: 'chart-crit',
  info: INFO,
  /* `chart-neutral`, not `chart-quiet`: TOKENS.md gives neutral to "a de-emphasised mark, against
     other marks", which a part beside other parts is — and quiet (neutral-40) all but vanished on the
     track. StackedBars maps its own `quiet` the same way. */
  quiet: 'chart-neutral',
};

/**
 * The token each part is painted with: its tone's, or the next shade of blue for an untoned one.
 *
 * The one place the order is decided, so the ring and its legend cannot disagree.
 */
export const partTokens = (parts: SegmentGaugeProps['parts']): string[] => {
  let next = 0;
  return parts.map((part) => {
    if (part.tone !== undefined) return TONE_TOKEN[part.tone];
    const token = SHADES[Math.min(next, SHADES.length - 1)] ?? INFO;
    next += 1;
    return token;
  });
};

/** A part token's colour, out of the palette the chart already read. */
const tokenIn = (token: string, p: ChartPalette): string => {
  const step = /^chart-seq-a-(\d)$/.exec(token)?.[1];
  if (step !== undefined) return p.scaleA[Number(step) - 1] ?? p.info;
  const tone = (Object.keys(TONE_TOKEN) as SegmentGaugeTone[]).find((k) => TONE_TOKEN[k] === token);
  if (tone === 'quiet') return p.neutral;
  return tone === undefined ? p.info : toneColour(tone, p);
};

/**
 * Lay the parts end to end along the ring.
 *
 * Each part with a reading takes at least `MIN_SWEEP`; the run stops at a full ring, so parts past
 * `max` are not drawn at all rather than drawn over each other.
 */
export const runsOf = (
  parts: SegmentGaugeProps['parts'],
  max: number,
  colours: string[]
): Run[] => {
  const runs: Run[] = [];
  let at = 0;
  parts.forEach((part, i) => {
    if (part.value <= 0 || at >= 1) return;
    const to = Math.min(1, at + Math.max(part.value / max, MIN_SWEEP));
    runs.push({ from: at, to, colour: colours[i] ?? CLEAR, stand: part.stand === true, part: i });
    at = to;
  });
  return runs;
};

/** The ring as `axisLine` colour stops: the parts, a gap before each after the first, then the rest. */
const ringStops = (runs: Run[], gap: number, rest: Stop[], only?: 'stand'): Stop[] => {
  const stops: Stop[] = [];
  runs.forEach((run, i) => {
    if (i > 0 && run.to - run.from > gap) stops.push([run.from + gap, CLEAR]);
    const show = only === undefined || run.stand;
    stops.push([run.to, show ? run.colour : CLEAR]);
  });
  return [...stops, ...(only === undefined ? rest : [[1, CLEAR] as Stop])].filter(
    (s, i, all) => i === 0 || s[0] > (all[i - 1]?.[0] ?? 0)
  );
};

/**
 * What follows the parts: the free track, all the way round.
 *
 * The stretch past a limit is the same grey, not tinted (Nirav, 2026-12-14): a pale red there said
 * nothing a reader could act on, and the tick already marks the line. `track` (neutral-20), not the
 * gauges' `gaugeTrack` (neutral-30): a `quiet` part is neutral-40, and on the darker track the two
 * greys could not be told apart.
 */
const restStops = (p: ChartPalette): Stop[] => [[1, p.track]];

/** The limit's tick: a short line across the band, at the limit's place on the ring. */
const tickAt = (
  limit: number,
  max: number,
  size: SegmentGaugeSize,
  p: ChartPalette
): Record<string, unknown> => {
  const g = GEOMETRY[size];
  const a = Math.PI * (1 - Math.min(1, Math.max(0, limit / max)));
  const reach = g.stand / 2 + TICK_OVER;
  const at = (r: number): [number, number] => [g.cx + r * Math.cos(a), g.cy - r * Math.sin(a)];
  const [x1, y1] = at(g.r - reach);
  const [x2, y2] = at(g.r + reach);
  return {
    type: 'line',
    z: 10,
    shape: { x1, y1, x2, y2 },
    /* round ends, as the console's own ticks have (Nirav, 2026-12-14) */
    style: { stroke: p.text, lineWidth: 2, lineCap: 'round' },
  };
};

/** One ring series: the gauge with everything but its band turned off. */
const ring = (
  size: SegmentGaugeSize,
  width: number,
  stops: Stop[],
  extra: Record<string, unknown>
) => {
  const g = GEOMETRY[size];
  return {
    type: 'gauge',
    startAngle: 180,
    endAngle: 0,
    min: 0,
    max: 1,
    center: [`${String((g.cx / g.w) * 100)}%`, `${String((g.cy / g.h) * 100)}%`],
    /* A gauge's `radius` is its OUTER edge and the band is drawn inward from it, so each band's
       radius is the centreline plus half its own width: a wider band stays centred on the ring. */
    radius: `${(((g.r + width / 2) / (Math.min(g.w, g.h) / 2)) * 100).toFixed(2)}%`,
    axisLine: { lineStyle: { width, color: stops } },
    progress: { show: false },
    ...BARE,
    ...extra,
  };
};

/**
 * The hover: an invisible half-ring pie laid exactly over the band, one slice per drawn part.
 *
 * A gauge's band is not a data item, so ECharts sends it no pointer at all. A pie slice is, so each
 * part gets one, sized to the run it draws (the visible sliver of a tiny part included), reaching the
 * width of the wider "stand" band so the whole drawn part answers. What is left of the half ring, and
 * the bottom half that closes the pie, are slices that answer nothing.
 */
const hoverRing = (
  runs: Run[],
  parts: SegmentGaugeProps['parts'],
  max: number,
  size: SegmentGaugeSize
): Record<string, unknown> => {
  const g = GEOMETRY[size];
  const end = runs[runs.length - 1]?.to ?? 0;
  const quiet = { itemStyle: { color: CLEAR }, tooltip: { show: false } };
  return {
    type: 'pie',
    z: 20,
    center: [g.cx, g.cy],
    radius: [g.r - g.stand / 2, g.r + g.stand / 2],
    startAngle: 180,
    endAngle: 0,
    clockwise: true,
    animation: false,
    label: { show: false },
    labelLine: { show: false },
    emphasis: { scale: false, itemStyle: { color: CLEAR } },
    itemStyle: { color: CLEAR },
    data: [
      ...runs.map((run) => {
        const part = parts[run.part];
        const value = part?.value ?? 0;
        return {
          value: run.to - run.from,
          name: part?.label ?? '',
          tooltip: {
            formatter: () =>
              `${part?.label ?? ''} · ${said(value)} of ${said(max)} (${said(Math.round((value / max) * PERCENT))}%)`,
          },
        };
      }),
      ...(end < 1 ? [{ value: 1 - end, name: '', ...quiet }] : []),
    ],
  };
};

/**
 * Build a SegmentGauge's option: the parts as one ring, the part that stands out drawn again
 * wider over it, the limit's tick, the figure and caption in the hollow and the two end words.
 */
/** What `segmentOption` is built from: the gauge's props with its defaults already applied. */
export type SegmentBuild = Omit<SegmentGaugeProps, 'max' | 'size'> & {
  max: number;
  size: SegmentGaugeSize;
};

export const segmentOption =
  (props: SegmentBuild) =>
  (p: ChartPalette): EChartsOption => {
    const { parts, max, size, limit, figure, figureTone, caption, captionTone, ends } = props;
    const g = GEOMETRY[size];
    const runs = runsOf(
      parts,
      max,
      partTokens(parts).map((t) => tokenIn(t, p))
    );
    const gap = GAP / (Math.PI * g.r);
    const figureInk =
      figureTone === undefined ? p.text : mixedInk(toneColour(figureTone, p), figureTone, p.text);
    const captionInk =
      captionTone === undefined
        ? p.mutedText
        : mixedInk(toneColour(captionTone, p), captionTone, p.text);
    const panel = size === 'panel';
    const words = {
      detail: {
        offsetCenter: [0, panel ? -26 : -6.8],
        formatter: () => figure ?? '',
        color: figureInk,
        /* 11.3 is 13 viewBox units x 104/120 — rendered pixels, but a ratio off the original
           drawing rather than a chosen size. Held at a fraction by ruling, 2026-12-21, with
           the zones gauge it was copied from; see kpiOptions.ts `title`. */
        fontSize: panel ? 20 : 11.3,
        fontWeight: 600,
      },
      title: { offsetCenter: [0, -7], color: captionInk, fontSize: 11, show: panel },
      data: [{ value: 0, name: panel ? (caption ?? '') : '' }],
    };
    const series: Record<string, unknown>[] = [
      ring(size, g.band, ringStops(runs, gap, restStops(p)), words),
    ];
    if (runs.some((r) => r.stand)) {
      series.push(
        ring(size, g.stand, ringStops(runs, gap, [], 'stand'), {
          detail: { show: false },
          title: { show: false },
          silent: true,
        })
      );
    }
    const graphic: Record<string, unknown>[] = [];
    if (limit !== undefined) graphic.push(tickAt(limit, max, size, p));
    if (ends !== undefined && !panel) {
      /* placed as the zones gauge places its own two end words, under the ring's ends */
      ends.forEach((text, i) =>
        graphic.push({
          type: 'text',
          left: i === 0 ? 5.6 : 80.4,
          top: 52.7,
          /* 7.4 = 8.5 viewBox units x 104/120, as the zones gauge draws its own ends. Held. */
          style: { text, fill: p.mutedText, font: `7.4px ${p.font}` },
        })
      );
    }
    if (props.hover === true) series.push(hoverRing(runs, parts, max, size));
    return {
      tooltip: props.hover === true ? { trigger: 'item', confine: true } : { show: false },
      series,
      graphic: { elements: graphic },
    } as EChartsOption;
  };
