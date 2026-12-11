/* ────────────────────────────────────────────────────────────────
 * The charts a product actually drops in: data goes in, a themed
 * chart comes out, and new data updates it in place.
 *
 * `EChart` below these is a primitive — it takes a raw ECharts
 * option, which means whoever uses it has to know ECharts and has
 * to rediscover every trap this branch hit. These two know it for
 * them, and nothing about ECharts shows in their props.
 * ──────────────────────────────────────────────────────────────── */
import { forwardRef } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { EChart } from './EChart';
import { SERIES_COUNT } from './chartTheme';
import { planFor, pointsIn } from './chartLoad';
import type { ChartPalette } from './chartTheme';
import type {
  BarChartProps,
  ChartSeries,
  LineChartProps,
  SeriesChartProps,
} from './SeriesChart.types';

const STROKE = 2;
const MARKER = 8;
const END_RADIUS = 4;
const LABEL = 11;
const CHIP = 8;
const LEGEND_ROOM = 26;
const ZOOM_ROOM = 40;

/** A reading as the hover writes it. A gap is NOTHING — not "null", and not a bare unit. */
const reading = (v: number | null, unit?: string): string =>
  v === null ? '' : `${String(v)}${unit ?? ''}`;

/** Nothing to draw: no series at all, or every one of them empty. */
const isEmpty = (series: ChartSeries[]): boolean =>
  series.length === 0 || series.every((s) => s.points.length === 0);

/**
 * The colour a series wears.
 *
 * Identity colours are assigned in token order and never cycled, so the ninth series does not
 * quietly become the first one again — two things in the same colour is a wrong answer rather than
 * a missing one. Past the eighth it goes grey and says so, because a chart with nine series wants
 * grouping into "Other" or splitting, and that is a decision only the caller can make.
 */
const colourOf = (s: ChartSeries, i: number, p: ChartPalette): string => {
  if (s.tone === 'good') return p.good;
  if (s.tone === 'warn') return p.warn;
  if (s.tone === 'crit') return p.crit;
  if (i < SERIES_COUNT) return p.series[i] ?? p.bar;
  return p.neutral;
};

const warnOnce = (series: ChartSeries[]): void => {
  const extra = series.filter((s) => s.tone === undefined).length;
  if (extra > SERIES_COUNT) {
    console.warn(
      `[EChart] ${String(extra)} series share ${String(SERIES_COUNT)} identity colours. The ones past the eighth are grey on purpose — group the small ones as "Other" or split the chart.`
    );
  }
};

/** An option fragment. ECharts' own option type is too strict to assemble piecewise under
    `exactOptionalPropertyTypes`, so the parts are plain objects and the whole is cast once. */
type Part = Record<string, unknown>;

/** The furniture every chart in the family shares. */
const frame = (props: SeriesChartProps, extraBottom: number): Part => {
  const showLegend = props.legend ?? props.series.length > 1;
  return {
    legend: showLegend
      ? { bottom: 0, icon: 'roundRect', itemWidth: CHIP, itemHeight: CHIP, itemGap: 18 }
      : { show: false },
    grid: {
      left: 8,
      right: 12,
      top: 12,
      bottom: (showLegend ? LEGEND_ROOM : 0) + extraBottom + LEGEND_ROOM,
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
      valueFormatter: (v: number | null) => reading(v, props.unit),
    },
  };
};

const valueAxis = (p: ChartPalette, unit?: string): Part => ({
  type: 'value',
  axisLine: { show: false },
  axisLabel: {
    color: p.mutedText,
    fontSize: LABEL,
    formatter: (v: number) => `${String(v)}${unit ?? ''}`,
  },
  splitLine: { lineStyle: { color: p.line } },
});

const nameAxis = (p: ChartPalette, data?: string[]): Part => ({
  type: 'category',
  ...(data === undefined ? {} : { data }),
  axisTick: { show: false },
  axisLine: { lineStyle: { color: p.line } },
  axisLabel: { color: p.mutedText, fontSize: LABEL },
});

/**
 * LineChart - several readings over time on one pair of axes, with a crosshair that reads them all.
 *
 * The shape nothing in this library could draw before: a real axis, several series at once, an
 * optional zoom. Hand it series and it draws them; hand it new series and it updates in place.
 *
 * @example
 * ```tsx
 * <LineChart
 *   spoken="Response time for three services over twelve hours"
 *   unit="ms"
 *   series={[{ name: 'Ticketing', points: readings.map((r) => ({ x: r.at, y: r.ms })) }]}
 * />
 * ```
 */
export const LineChart = forwardRef<HTMLDivElement, LineChartProps>((props, ref) => {
  const {
    series,
    area,
    smooth,
    xType = 'category',
    zoom,
    empty,
    unit,
    legend: _legend,
    ...rest
  } = props;
  if (isEmpty(series)) return <Empty text={empty} className={props.className} ref={ref} />;
  warnOnce(series);
  const categories =
    xType === 'category' ? (series[0]?.points.map((pt) => String(pt.x)) ?? []) : undefined;
  /* the component decides how to draw this much data; the caller can still override `renderer` */
  const plan = planFor(pointsIn(series), true);
  return (
    <EChart
      ref={ref}
      renderer={plan.renderer}
      {...rest}
      option={(p: ChartPalette): EChartsOption =>
        ({
          ...frame(props, zoom === true ? ZOOM_ROOM : 0),
          animation: plan.animation,
          xAxis:
            xType === 'time'
              ? {
                  type: 'time',
                  axisTick: { show: false },
                  axisLine: { lineStyle: { color: p.line } },
                  axisLabel: { color: p.mutedText, fontSize: LABEL },
                }
              : nameAxis(p, categories),
          yAxis: valueAxis(p, unit),
          ...(zoom === true ? { dataZoom: [{ type: 'slider', bottom: 0, height: 22 }] } : {}),
          series: series.map((s, i) => ({
            name: s.name,
            type: 'line' as const,
            smooth: smooth === true,
            showSymbol: false,
            symbolSize: MARKER,
            lineStyle: { width: STROKE, color: colourOf(s, i, p) },
            itemStyle: { color: colourOf(s, i, p), borderColor: p.ground, borderWidth: STROKE },
            ...(area === true ? { areaStyle: { color: colourOf(s, i, p), opacity: 0.12 } } : {}),
            data: s.points.map((pt) =>
              xType === 'time' ? [new Date(pt.x).getTime(), pt.y] : pt.y
            ),
          })),
        }) as EChartsOption
      }
    />
  );
});
LineChart.displayName = 'LineChart';

/**
 * BarChart - a count or an amount per group, several series side by side or stacked.
 *
 * @example
 * ```tsx
 * <BarChart
 *   spoken="Open tickets by service, this week and last"
 *   series={[{ name: 'This week', points: byService }]}
 * />
 * ```
 */
export const BarChart = forwardRef<HTMLDivElement, BarChartProps>((props, ref) => {
  const { series, stacked, horizontal, empty, unit, legend: _legend, ...rest } = props;
  if (isEmpty(series)) return <Empty text={empty} className={props.className} ref={ref} />;
  warnOnce(series);
  const categories = series[0]?.points.map((pt) => String(pt.x)) ?? [];
  const plan = planFor(pointsIn(series), false);
  return (
    <EChart
      ref={ref}
      renderer={plan.renderer}
      {...rest}
      option={(p: ChartPalette): EChartsOption => {
        const names = nameAxis(p, categories);
        const values = valueAxis(p, unit);
        return {
          ...frame(props, 0),
          animation: plan.animation,
          tooltip: { trigger: 'item', valueFormatter: (v: number | null) => reading(v, unit) },
          xAxis: horizontal === true ? values : names,
          yAxis: horizontal === true ? names : values,
          series: series.map((s, i) => ({
            name: s.name,
            type: 'bar' as const,
            ...plan.series,
            ...(stacked === true ? { stack: 'all' } : {}),
            barMinHeight: 2,
            itemStyle: {
              color: colourOf(s, i, p),
              borderRadius:
                horizontal === true
                  ? [0, END_RADIUS, END_RADIUS, 0]
                  : [END_RADIUS, END_RADIUS, 0, 0],
            },
            data: s.points.map((pt) => pt.y),
          })),
        } as EChartsOption;
      }}
    />
  );
});
BarChart.displayName = 'BarChart';

/** What a chart shows when there is nothing to draw — a sentence, not an empty pair of axes. */
const Empty = forwardRef<
  HTMLDivElement,
  { text?: string | undefined; className?: string | undefined }
>(({ text, className }, ref) => (
  <div ref={ref} className={cn('mdt-chart-note', className)}>
    {text ?? 'Nothing in this scope.'}
  </div>
));
Empty.displayName = 'ChartEmpty';
