import { forwardRef } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { EChart } from './EChart';
import { bandAxis, hiddenTwin, hoverBand } from './likenessParts';
import { pillOverBand } from './chartTheme';
import type { ChartPalette } from './chartTheme';
import type { ColumnChartColumn, ColumnChartProps } from '../Chart/Chart.types';
import { CHART_SIZE, CHART_WEIGHT } from './chartType';

/**
 * How much of the plot is kept clear above the tallest column.
 *
 * The count is drawn INSIDE the plot, just above its bar, so its air comes from the SCALE and
 * not from the grid: padding the grid moves the plot top and the bar top together and the gap
 * never changes. 0.22 leaves the count 16px of air at every size.
 */
const COLUMN_AIR = 0.22;
/** The card-filling height, and the plain one, both out of `chart.css`. */
const FILL_HEIGHT = 210;
const PLAIN_HEIGHT = 156;

const toneOf = (col: ColumnChartColumn, all: 'bar' | 'crit', p: ChartPalette): string => {
  if (col.tone === 'crit') return p.crit;
  if (col.tone === 'quiet') return p.quiet;
  if (col.tone === 'bar') return p.bar;
  return all === 'crit' ? p.crit : p.bar;
};

const build =
  (
    cols: ColumnChartColumn[],
    tone: 'bar' | 'crit',
    fill: boolean,
    marker?: ColumnChartProps['marker']
  ) =>
  (p: ChartPalette): EChartsOption => ({
    /* A marked chart keeps a strip for the marker's word; an unmarked one gives it to the plot.
       The word and the tallest column's count cannot share a strip — the count follows its bar,
       and the bar is tallest exactly where a marker is most likely to be interesting. */
    grid: { left: 0, right: 0, top: marker === undefined ? 4 : 20, bottom: 24 },
    xAxis: [
      {
        type: 'category',
        data: cols.map((c) => c.label),
        axisTick: { show: false },
        axisLine: { lineStyle: { color: p.line } },
        axisLabel: { color: p.mutedText, fontSize: CHART_SIZE.bodySmall, margin: 6, interval: 0 },
      },
      {
        /* The marker's own axis. A category axis cannot put a line BETWEEN two columns — asked
           for index 2.5 it snaps to the nearest category and draws straight through the bar. A
           value axis spanning 0..n maps the boundary before column `at` to exactly `at`. */
        type: 'value',
        min: 0,
        max: cols.length,
        show: false,
        axisPointer: { show: false },
      },
      hiddenTwin(cols.map((c) => c.label)),
    ],
    yAxis: [{ type: 'value', show: false }, bandAxis()],
    /* the band is a whole category, so its pill clears the chart rather than hovering above the
       band's top, where the marker's word lives */
    tooltip: { position: pillOverBand },
    series: [
      /* The band carries the hover and the click for the WHOLE column, so a reading of zero is
         still reachable — a bar of height 0 is not, and the hand-rolled chart's own zero column
         is disabled. This is the one place the engine does more than the original. */
      hoverBand({
        count: cols.length,
        wash: p.hoverWash,
        axisIndex: 2,
        valueAxisIndex: 1,
        horizontal: false,
        tip: (i) => cols[i]?.tip ?? '',
      }),
      {
        type: 'bar',
        /* the band answers for this category; two live marks would hover twice, worded twice */
        silent: true,
        barCategoryGap: fill ? '28%' : '12%',
        ...(fill ? { barMaxWidth: 64 } : {}),
        barMinHeight: 2,
        itemStyle: { borderRadius: fill ? [6, 6, 0, 0] : [4, 4, 0, 0] },
        label: {
          show: true,
          position: 'top',
          distance: 4,
          fontSize: fill ? 14 : 12,
          fontWeight: CHART_WEIGHT.semibold,
          color: p.text,
        },
        data: cols.map((c) => ({
          value: c.n,
          itemStyle: { color: toneOf(c, tone, p) },
          /* a zero count drops to weight 500 in the muted ink, as `[data-zero]` does */
          label: { color: c.n === 0 ? p.mutedText : p.text, fontWeight: c.n === 0 ? 500 : 600 },
        })),
      },
      ...(marker === undefined
        ? []
        : [
            {
              /* an empty series that exists only to carry the marker, on the value axis, declared
                 after the bars so the rule draws over them rather than under */
              type: 'line' as const,
              xAxisIndex: 1,
              data: [],
              markLine: {
                silent: true,
                symbol: 'none',
                data: [{ xAxis: marker.at }],
                lineStyle: { color: p.mutedText, type: 'dashed' as const, width: 1 },
                label: {
                  formatter: marker.label,
                  color: p.mutedText,
                  fontSize: CHART_SIZE.caption,
                  position: 'end' as const,
                  align: 'left' as const,
                  padding: [0, 0, 0, 6],
                },
              },
            },
          ]),
    ],
  });

/**
 * One column per group, its count above it.
 *
 * Prop for prop the chart it replaces, drawn by the engine. What changes is underneath: a band
 * behind every column carries the hover and the click, so a column reading ZERO can be asked
 * about — the hand-rolled one disables it, because a bar of height 0 has nothing to aim at.
 *
 * The keyboard walks the columns with arrow keys and chooses one with Enter, which the engine
 * would otherwise have cost: it draws one `<svg>` where the original drew a button per column.
 *
 * @example
 * ```tsx
 * <ColumnChart
 *   fill
 *   marker={{ at: 3, label: '1 day' }}
 *   cols={groups.map((g) => ({ label: g.label, n: g.n, tip: `${g.label} · ${g.n} agents` }))}
 * />
 * ```
 */
const ColumnChart = forwardRef<HTMLDivElement, ColumnChartProps>(
  ({ cols, tone = 'bar', fill = false, marker, renderer, className }, ref) => {
    const said = cols.map((c) => `${c.label} ${String(c.n)}`).join(', ');
    return (
      <EChart
        ref={ref}
        renderer={renderer}
        className={cn('mdt-chart-columns', className)}
        height={fill ? FILL_HEIGHT : PLAIN_HEIGHT}
        headroom={COLUMN_AIR}
        spoken={marker === undefined ? said : `${said}, with ${marker.label} marked`}
        option={build(cols, tone, fill, marker)}
        /* the band is series 0, so it is the one a keyboard step shows */
        steps={cols.length}
        stepSeries={0}
        onStep={(i) => cols[i]?.onPick?.()}
      />
    );
  }
);

ColumnChart.displayName = 'ColumnChart';

export { ColumnChart };
