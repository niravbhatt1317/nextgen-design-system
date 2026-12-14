/* ────────────────────────────────────────────────────────────────
 * The charts a product actually drops in: data goes in, a themed
 * chart comes out, and new data updates it in place.
 *
 * `EChart` below these is a primitive — it takes a raw ECharts
 * option, which means whoever uses it has to know ECharts and has
 * to rediscover every trap this branch hit. These two know it for
 * them, and nothing about ECharts shows in their props.
 * ──────────────────────────────────────────────────────────────── */
import { forwardRef, useEffect, useRef } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { EChart } from './EChart';
import { SERIES_COUNT, anchorAbove } from './chartTheme';
import { planFor, pointsIn } from './chartLoad';
import { bindRange, rangeBrush, showRange } from './chartRange';
import type { ChartPalette } from './chartTheme';
import type { EChartsInstance } from './EChart.types';
import type {
  BarChartProps,
  ChartPoint,
  ChartSeries,
  HoveredReading,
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

/**
 * A reading as the hover writes it.
 *
 * A gap is an em dash, not "null", not a zero, and not a bare unit — writing "t0 · " left a
 * dangling separator pointing at nothing, which reads as a bug rather than as missing data.
 */
const NO_READING = '—';

/**
 * Which series ends each bar of a stack: the last one with a reading there, one index per category.
 *
 * Only that segment gets rounded corners (Nirav, 2026-12-14): rounding every segment put a notch at
 * each join, so a stack read as separate bars balanced on each other. A series with no reading or a
 * zero at a category draws nothing there, so the segment under it ends that bar instead.
 */
export const stackEnds = (series: ChartSeries[]): number[] =>
  (series[0]?.points ?? []).map((_, j) => {
    let end = -1;
    series.forEach((s, i) => {
      const y = s.points[j]?.y;
      if (y !== null && y !== undefined && y !== 0) end = i;
    });
    return end;
  });
const reading = (v: number | null, unit?: string): string =>
  v === null ? NO_READING : `${String(v)}${unit ?? ''}`;

/**
 * Make a click anywhere in the plot pick the reading under it.
 *
 * ECharts' own `click` only fires on a MARK, so a bar list built on it would answer a click on
 * the bar and ignore the rest of the row — where the label and the figures are. The hand-rolled
 * version makes the whole row a button, and that is the behaviour people expect
 * (Nirav, 2026-12-11: "this entire area is hoverable and clickable, is it possible").
 *
 * So the click is taken from the renderer instead, and the pixel is converted back into a
 * category. For several series the one picked is whichever reading is nearest the click, which is
 * the only honest answer when the click landed on neither.
 */
const bindPick = (
  chart: EChartsInstance,
  series: ChartSeries[],
  horizontal: boolean,
  onPick: ((at: { name: string; x: ChartPoint['x']; y: number | null }) => void) | undefined
): void => {
  if (onPick === undefined) return;
  chart.getZr().on('click', (event: { offsetX?: number; offsetY?: number }) => {
    const at: number[] = [event.offsetX ?? 0, event.offsetY ?? 0];
    if (!chart.containPixel('grid', at)) return;
    const data = chart.convertFromPixel({ seriesIndex: 0 }, at) as number[] | null;
    if (data === null) return;
    /* a horizontal bar runs along x, so its CATEGORY is the second of the pair */
    const index = Math.round((horizontal ? data[1] : data[0]) ?? 0);
    const value = (horizontal ? data[0] : data[1]) ?? 0;
    const best = series
      .map((s) => ({ s, pt: s.points[index] }))
      .filter((r) => r.pt !== undefined)
      .sort((a, b) => Math.abs((a.pt?.y ?? 0) - value) - Math.abs((b.pt?.y ?? 0) - value))[0];
    if (best?.pt !== undefined) onPick({ name: best.s.name, x: best.pt.x, y: best.pt.y });
  });
};

/** The band backdrop sits first, so the caller's series start one place later. */
const BACKDROP = 1;
/** `.mdt-chart-bar`'s own radius: a hovered ROW is a rounded rectangle, not a lidded column. */
const ROW_RADIUS = 6;

/**
 * An invisible mark spanning each category, so the whole band answers.
 *
 * A bar is only hoverable where it is DRAWN. A category whose value is 0 — or small enough to be
 * a 2px stub — has nothing to hover and nothing to click, so it drops out of the chart for
 * anyone not landing on the exact pixels. The hand-rolled charts make the whole row a button;
 * this is the engine's equivalent (Nirav, 2026-12-11: "what if that bar has 0 value ... i cant
 * see the data or any tooltip and i cant click even").
 *
 * It sits under the real bars, carries the hover wash for its band, and reports every reading in
 * that category rather than its own placeholder value. A caller's own `tip` writes this hover too,
 * handed every series' reading in the band: before 2.7.1 the band kept the house line whatever
 * `tip` said, so one chart's hover read two ways depending on whether the pointer was on a bar
 * (Nirav, 2026-12-14, found on the console's Events histogram).
 */
const bandBackdrop = (
  series: ChartSeries[],
  categories: string[],
  unit: string | undefined,
  p: ChartPalette,
  horizontal: boolean,
  tip: SeriesChartProps['tip']
): Part => {
  const top = Math.max(1, ...series.flatMap((s) => s.points.map((pt) => pt.y ?? 0)));
  /** Every series' reading in band `i`, in the caller's own `{ name, x, y }`. */
  const readingsIn = (i: number): HoveredReading[] =>
    series.flatMap((sr) => {
      const pt = sr.points[i];
      return pt === undefined ? [] : [{ name: sr.name, x: pt.x, y: pt.y }];
    });
  return {
    /* INSTANT, like the CSS hover it stands in for: animating FROM `transparent` interpolates
       through GREY, because `transparent` is rgba(0,0,0,0). Measured at 120ms into the hover. */
    stateAnimation: { duration: 0 },
    type: 'bar',
    /* Its OWN axis. Two bar series on one axis divide the band and align on its top edge, which
       left a full-height wash sitting below a thin bar — measured at 9px on a 30px row. Series
       on separate axes lay out independently, so each is centred in its own band. */
    ...(horizontal ? { yAxisIndex: 1 } : { xAxisIndex: 1 }),
    barWidth: '96%',
    /* uniform, not the theme's top-rounded bar radius — a row is a row, not a column, and
       the lid-shaped wash was the theme's [4,4,0,0] showing through */
    itemStyle: { color: 'transparent', borderRadius: ROW_RADIUS },
    /* the ONE mark that does respond: the invisible band, which is the row's wash */
    emphasis: { disabled: false, itemStyle: { color: p.hoverWash, borderRadius: ROW_RADIUS } },
    z: 1,
    silent: false,
    data: categories.map(() => top),
    tooltip: {
      formatter: (params: unknown) => {
        const i = (params as { dataIndex?: number }).dataIndex ?? 0;
        if (typeof tip === 'function') return tip(readingsIn(i));
        const when = categories[i] ?? '';
        const rows = series
          .map((sr) => ({ name: sr.name, y: sr.points[i]?.y ?? null }))
          .filter((r) => r.y !== null);
        if (rows.length === 0) return `${when} · ${reading(null, unit)}`;
        if (rows.length === 1 && rows[0] !== undefined)
          return `${when} · ${reading(rows[0].y, unit)}`;
        const lines = rows.map((r) => `${r.name} · ${reading(r.y, unit)}`).join('<br>');
        return `${when}<br>${lines}`;
      },
    },
  };
};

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

/**
 * The hover, as the caller asked for it.
 *
 * `false` means none. A function gets every series' reading at the hovered point, which is why
 * this has to walk back from ECharts' params to the caller's own `{ x, y }` — they handed us
 * data, so they get data back, not the engine's shape.
 */
const hover = (
  props: SeriesChartProps,
  trigger: 'axis' | 'item',
  chart: { readonly current: EChartsInstance | null },
  /* A bar chart puts the band backdrop at series 0, so every one of the caller's series sits one
     place further along than ECharts reports. Without this the hover read the NEXT series, or
     nothing at all on a single-series chart. */
  seriesOffset = 0
): Part => {
  if (props.tip === false) return { tooltip: { show: false } };
  /* a line reports no box of its own, so the pill is placed by asking the chart where the
     reading is; a bar reports one, and `tipAbove` in the theme already centres on it */
  const place = trigger === 'axis' ? { position: anchorAbove(chart) } : {};

  /** Walk ECharts' params back to the caller's own `{ name, x, y }` — they handed us data, so
      they get data back rather than the engine's shape. */
  const readingsAt = (params: unknown) => {
    const list = Array.isArray(params) ? params : [params];
    return (list as { seriesIndex?: number; dataIndex?: number }[]).flatMap((prm) => {
      const s = props.series[(prm.seriesIndex ?? 0) - seriesOffset];
      const pt = s?.points[prm.dataIndex ?? 0];
      return s === undefined || pt === undefined ? [] : [{ name: s.name, x: pt.x, y: pt.y }];
    });
  };

  /**
   * The house one-liner, as `ChartTip` writes it.
   *
   * Pranjal's rule for a chart hover is one line — "1–2 days silent · 18 agents", "14:00 · 98.2%"
   * — never a stack of rows with a swatch. One reading gets exactly that. Several readings at one
   * time cannot, so they get the time and then a line each, which is the only honest exception.
   */
  const houseStyle = (params: unknown): string => {
    const at = readingsAt(params);
    const first = at[0];
    if (first === undefined) return '';
    const when = String(first.x);
    if (at.length === 1) return `${when} · ${reading(first.y, props.unit)}`;
    const rows = at.map((r) => `${r.name} · ${reading(r.y, props.unit)}`).join('<br>');
    return `${when}<br>${rows}`;
  };

  const write = props.tip;
  return {
    tooltip: {
      trigger,
      ...place,
      formatter: write === undefined ? houseStyle : (params: unknown) => write(readingsAt(params)),
    },
  };
};

/** The furniture every chart in the family shares. */
const frame = (
  props: SeriesChartProps,
  extraBottom: number,
  chart: { readonly current: EChartsInstance | null },
  seriesOffset = 0
): Part => {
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
    ...hover(props, 'axis', chart, seriesOffset),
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
    renderer,
    ...rest
  } = props;
  /* every hook before the empty-state return: a component that renders a sentence on some passes
     and a chart on others must still call the same hooks in the same order */
  const chart = useRef<EChartsInstance | null>(null);
  if (isEmpty(series)) return <Empty text={empty} className={props.className} ref={ref} />;
  warnOnce(series);
  const categories =
    xType === 'category' ? (series[0]?.points.map((pt) => String(pt.x)) ?? []) : undefined;
  /* the component decides how to draw this much data, unless the caller named a `renderer` */
  const plan = planFor(pointsIn(series), true);
  return (
    <EChart
      ref={ref}
      renderer={renderer ?? plan.renderer}
      onReady={(c) => {
        chart.current = c;
        /* Bound here rather than once, because a theme change disposes the instance and makes a
           new one — see `onReady`. Handlers cannot pile up: each one is bound to its own chart. */
        bindPick(c, series, false, props.onPick);
      }}
      {...rest}
      option={(p: ChartPalette): EChartsOption =>
        ({
          ...frame(props, zoom === true ? ZOOM_ROOM : 0, chart),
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
  const {
    series,
    stacked,
    horizontal,
    empty,
    unit,
    legend: _legend,
    tip: _tip,
    onPick: _onPick,
    onRange,
    range,
    renderer,
    ...rest
  } = props;
  const chart = useRef<EChartsInstance | null>(null);
  const side = horizontal === true;
  /* the picked range follows the prop on a chart that is already drawn; a new one picks it up in `onReady` */
  useEffect(() => {
    if (chart.current !== null && onRange !== undefined) showRange(chart.current, side, range);
  }, [range, side, onRange]);
  if (isEmpty(series)) return <Empty text={empty} className={props.className} ref={ref} />;
  warnOnce(series);
  const categories = series[0]?.points.map((pt) => String(pt.x)) ?? [];
  const plan = planFor(pointsIn(series), false);
  return (
    <EChart
      ref={ref}
      renderer={renderer ?? plan.renderer}
      onReady={(c) => {
        chart.current = c;
        /* Bound here rather than once, because a theme change disposes the instance and makes a
           new one — see `onReady`. Handlers cannot pile up: each one is bound to its own chart. */
        bindPick(c, series, horizontal === true, props.onPick);
        if (onRange !== undefined) {
          bindRange(c, side, categories.length, onRange);
          showRange(c, side, range);
        }
      }}
      {...rest}
      option={(p: ChartPalette): EChartsOption => {
        const names = nameAxis(p, categories);
        const values = valueAxis(p, unit);
        const corner =
          horizontal === true ? [0, END_RADIUS, END_RADIUS, 0] : [END_RADIUS, END_RADIUS, 0, 0];
        const ends = stacked === true ? stackEnds(series) : [];
        return {
          ...frame(props, 0, chart, BACKDROP),
          ...(onRange === undefined ? {} : rangeBrush(p, side)),
          animation: plan.animation,
          ...hover(props, 'item', chart, BACKDROP),
          /* the hidden twin carries the backdrop; `show: false` keeps it off the picture */
          xAxis: horizontal === true ? [values] : [names, { ...names, show: false }],
          yAxis: horizontal === true ? [names, { ...names, show: false }] : [values],
          series: [
            bandBackdrop(series, categories, unit, p, horizontal === true, props.tip),
            ...series.map((s, i) => ({
              name: s.name,
              type: 'bar' as const,
              /* -100% makes this sit ON the backdrop rather than beside it; set on the series that
               FOLLOWS, which is the documented direction and the one that actually overlaps */
              ...plan.series,
              ...(stacked === true ? { stack: 'all' } : {}),
              barMinHeight: 2,
              /* side by side, every bar is its own end; stacked, only the segment that ends the bar */
              itemStyle: { color: colourOf(s, i, p), borderRadius: stacked === true ? 0 : corner },
              data: s.points.map((pt, j) =>
                ends[j] === i ? { value: pt.y, itemStyle: { borderRadius: corner } } : pt.y
              ),
            })),
          ],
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
