import { forwardRef } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { EChart } from './EChart';
import { bandAxis, hiddenTwin, hoverBand } from './likenessParts';
import { pillOverBand } from './chartTheme';
import type { ChartPalette } from './chartTheme';
import { formatCount, formatReading, nounFor } from '../Chart/chartFormat';
import { BUDGET_BINS, binsOf, niceCeil } from '../Chart/histogramBins';
import type { Bins } from '../Chart/histogramBins';
import type { HistogramProps } from '../Chart/Chart.types';
import '../Chart/chart.css';
import { CHART_SIZE, CHART_WEIGHT } from './chartType';

const HOSTS = { one: 'host', many: 'hosts' };

/* ── The plot, out of `chart.css` ─────────────────────────────────────────────
   `.mdt-chart-histo` is 120px tall with a 1px bottom border, which `box-sizing:
   border-box` takes out of the 120 — so the bars have 119 — set 20px below the
   top of the wrap, where the budget's word sits, and 40px in from the left,
   where the counts do. Bins are gapped by 2. */
const PLOT = 119;
const RULE = 1;
const WORD_ROOM = 20;
const GUTTER = 40;
const GAP = 2;

/**
 * The room under the plot, which is more than the 1px rule needs and is given back.
 *
 * ECharts will not put a grid's bottom edge closer to the host's than about half the height of the
 * axis label sitting on it — asked for 1 and for 0 the plot came out the same 114px tall, with its
 * foot 5.5px up, while 20 was honoured exactly (measured, 2026-12-13). So the host is given room
 * the engine will not argue with and takes the surplus back with a margin, which leaves the plot
 * the 119px the stylesheet gives it and the chart the 140 it occupies.
 */
const FOOT_ROOM = 12;

/** `min-height` on a bar, and the taller floor a bar past the budget keeps. */
const FLOOR = 3;
const OVER_FLOOR = 4;

/** Past this share of the way across, the budget's word flips to the other side of its line. */
const LABEL_FLIP_AT = 62;

/**
 * The width the host is assumed to have before anything has measured it.
 *
 * The gap between bins is a NUMBER in the stylesheet and a share of the band in the engine, so
 * turning one into the other needs the width. See `EChart`'s `option`.
 */
const UNMEASURED = 436;

/**
 * A bar's value, floored so that a bin holding one member is still visible.
 *
 * The stylesheet floors a bar's HEIGHT at 3px, or 4 past the budget. `barMinHeight` would be the
 * engine's answer but it is set per SERIES, and these bars need two different floors; it would
 * also raise the empty bins, which the original draws as nothing at all. Flooring the value
 * instead gives both, in one series, and leaves a count of none at none — the pixels are known,
 * because the plot's height is a number in the stylesheet rather than a share of the card.
 */
const floored = (n: number, over: boolean, yMax: number): number =>
  n === 0 ? 0 : Math.max(n, ((over ? OVER_FLOOR : FLOOR) * yMax) / PLOT);

/** What a bin is called in a hover: "0–0.5 % · 43 hosts". */
const saysOf = (
  bins: Bins,
  unit: string,
  fmt: (n: number) => string,
  noun: { one: string; many: string }
) => ({
  range: (i: number) => `${fmt(i * bins.w)}–${fmt((i + 1) * bins.w)} ${unit}`,
  count: (i: number) => {
    const n = bins.members[i]?.length ?? 0;
    return `${formatCount(n)} ${nounFor(n, noun)}`;
  },
});

const build =
  (
    bins: Bins,
    budget: number,
    unit: string,
    fmt: (n: number) => string,
    noun: { one: string; many: string }
  ) =>
  (p: ChartPalette, width: number): EChartsOption => {
    const counts = bins.members.map((m) => m.length);
    const yMax = niceCeil(Math.max(1, ...counts));
    const says = saysOf(bins, unit, fmt, noun);
    /* where the budget's rule falls, as a share of the way across the bars */
    const at = (BUDGET_BINS / bins.members.length) * 100;
    const flip = at > LABEL_FLIP_AT;
    return {
      grid: { left: GUTTER, right: 0, top: WORD_ROOM, bottom: FOOT_ROOM },
      xAxis: [
        {
          type: 'category',
          data: bins.members.map((_m, i) => String(i)),
          show: false,
          axisPointer: { show: false },
        },
        {
          /* the budget rule's own axis: a category axis snaps a markLine to the nearest bar, and
             the whole point of a tenth-of-the-budget bar is that the rule lands between two */
          type: 'value',
          min: 0,
          max: bins.members.length,
          show: false,
          axisPointer: { show: false },
        },
        hiddenTwin(bins.members.map((_m, i) => String(i))),
      ],
      yAxis: [
        {
          type: 'value',
          min: 0,
          max: yMax,
          /* three rules and three figures, as the original draws: the top, the half and the foot */
          interval: yMax / 2,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: {
            color: p.mutedText,
            fontSize: CHART_SIZE.bodySmall,
            formatter: (v: number) => formatCount(v),
          },
          splitLine: { lineStyle: { color: p.line } },
        },
        bandAxis(),
      ],
      /* the band is a whole bin, so its pill clears the chart rather than the bin's own top */
      tooltip: { position: pillOverBand },
      series: [
        /* An empty bin is the one you most want to ask about — "nothing is over budget" is an
           answer — and a bar of height 0 cannot be hovered or clicked. The band carries the hover,
           the click and the keyboard for the whole bin. */
        hoverBand({
          count: bins.members.length,
          wash: p.hoverWash,
          axisIndex: 2,
          valueAxisIndex: 1,
          horizontal: false,
          tip: (i) => `${says.range(i)} · ${says.count(i)}`,
        }),
        {
          type: 'bar',
          /* the band answers for the bin; a second live mark would hover twice, worded twice */
          silent: true,
          barCategoryGap: `${String((GAP * bins.members.length * 100) / (width || UNMEASURED))}%`,
          itemStyle: { borderRadius: [4, 4, 0, 0] },
          z: 2,
          data: counts.map((n, i) => ({
            value: floored(n, i >= BUDGET_BINS, yMax),
            itemStyle: { color: i >= BUDGET_BINS ? p.crit : p.bar },
          })),
        },
        {
          /* the budget's rule, on the value axis so it lands on a bar EDGE */
          type: 'line' as const,
          xAxisIndex: 1,
          data: [],
          /* over the bars, as `.mdt-chart-histo__budget` is (`z-index: 1`) */
          z: 3,
          markLine: {
            silent: true,
            symbol: 'none',
            data: [{ xAxis: BUDGET_BINS }],
            lineStyle: { color: p.crit, type: 'dashed' as const, width: 1 },
            /* The word sits beside its line, and flips to the other side of it once the line is
               far enough across that the word would otherwise run off the card. */
            label: {
              formatter: `Budget ${formatCount(budget)} ${unit}`,
              color: p.crit,
              fontSize: CHART_SIZE.bodySmall,
              fontWeight: CHART_WEIGHT.medium,
              position: 'end' as const,
              align: flip ? ('right' as const) : ('left' as const),
              padding: flip ? [0, 4, 0, 0] : [0, 0, 0, 4],
            },
          },
        },
      ],
    };
  };

/**
 * How a group spreads for one reading against its budget: bar height is how many, across is the
 * reading, every bar past the budget's dashed line red.
 *
 * Prop for prop the chart it replaces, with the PLOT drawn by the engine. The axis words under it
 * stay DOM, as they are in the original — they are siblings of the plot, not part of it.
 *
 * Each bar is a tenth of the budget wide, so the budget sits on a bar edge and no bar mixes
 * members under and over it. The hover, the click and the keyboard belong to the whole bin rather
 * than to its bar, which means **an empty bin can be asked about** — "nothing is over budget" is
 * an answer, and the hand-rolled chart disables exactly that bin.
 *
 * @example
 * ```tsx
 * <Histogram vals={hosts.map((h) => h.cpu)} budget={5} unit="%" onPick={(m, range) => open(m, range)} />
 * ```
 */
const Histogram = forwardRef<HTMLDivElement, HistogramProps>(
  (
    { vals, budget, unit, noun = HOSTS, format = formatReading, onPick, renderer, className },
    ref
  ) => {
    const bins = binsOf(vals, budget);
    const says = saysOf(bins, unit, format, noun);
    return (
      <div ref={ref} className={cn('mdt-chart-histo-wrap', className)}>
        {/* `flow-root`, so the chart's negative margins stay inside the wrap rather than
            collapsing out of it and moving the whole chart up. */}
        <div style={{ display: 'flow-root', height: WORD_ROOM + PLOT + RULE }}>
          <EChart
            renderer={renderer}
            /* The plot is one gap wider than the bar row and gives it back at the edges. ECharts
               pads HALF a category gap at each end of a plot, where the stylesheet's flex row has
               none, so a plot the width of the row drew every bar a fraction narrow. `width: auto`
               is what lets the negative margins widen it; `mdt-w-full` would pin it. */
            height={WORD_ROOM + PLOT + FOOT_ROOM}
            style={{
              width: 'auto',
              marginInline: -GAP / 2,
              marginBottom: -(FOOT_ROOM - RULE),
            }}
            spoken={`How ${String(vals.length)} ${noun.many} spread against a budget of ${formatCount(budget)} ${unit}: ${String(bins.members.slice(BUDGET_BINS).reduce((s, m) => s + m.length, 0))} over it`}
            option={build(bins, budget, unit, format, noun)}
            /* the band is series 0, so it is the one a keyboard step and a click answer */
            steps={bins.members.length}
            stepSeries={0}
            onStep={(i) => {
              const m = bins.members[i];
              if (m !== undefined && m.length > 0) onPick?.(m, says.range(i));
            }}
          />
        </div>
        <div className="mdt-chart-axis mdt-chart-axis--histo">
          <span>0</span>
          <span>
            {format(bins.max)} {unit}
          </span>
        </div>
      </div>
    );
  }
);

Histogram.displayName = 'Histogram';

export { Histogram };
