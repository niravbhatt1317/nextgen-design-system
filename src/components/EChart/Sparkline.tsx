import { forwardRef } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { EChart } from './EChart';
import { toneColour } from './kpiOptions';
import { sparkScale } from './sparkScale';
import type { ChartPalette } from './chartTheme';
import type { SparklineProps, SparklineSize } from './Sparkline.types';

/* The console's three hand-drawn lines, measured: a table cell's at 28 tall and a 1.25 stroke
 * (cfm/drawer/Capacity.tsx), a KPI card's at 104 × 62 with 4 of air top and bottom and a 1.5
 * stroke (cfm/health/Trend.tsx), a drawer panel's at 56 tall and 1.5 (afm/drawer/charts.tsx). */
const BOX: Record<SparklineSize, { width?: number; height: number; air: number; stroke: number }> =
  {
    cell: { height: 28, air: 0, stroke: 1.25 },
    kpi: { width: 104, height: 62, air: 4, stroke: 1.5 },
    panel: { height: 56, air: 0, stroke: 1.5 },
  };
/** The wash under the line, the same colour at this opacity in all three. */
const WASH = 0.12;
/** The threshold's dash, as the console draws it: 4 on, 3 off, 1 wide. */
const DASH = [4, 3];
/** The latest reading's dot: r 2 in the original, so 4 across. */
const DOT = 4;

/** A number as the sentence and hover say it: whole numbers plain, others to one decimal. */
const said = (v: number): string => (Number.isInteger(v) ? String(v) : v.toFixed(1));

/**
 * Sparkline - a small line of recent readings, with a pale wash under it, an optional dashed
 * threshold across it and an optional dot on the latest reading.
 *
 * No axis, no labels, no legend: it is read for its shape beside a number that already says the
 * level. Three sizes, one per place the console draws one — a table cell, a `KpiCard`'s chart
 * area, and a drawer panel.
 *
 * @example
 * ```tsx
 * <Sparkline label="CPU" unit="%" points={last48h} />
 * <Sparkline label="Queue" unit="items" size="kpi" points={pts} threshold={800} dot tone="warn" />
 * ```
 */
export const Sparkline = forwardRef<HTMLDivElement, SparklineProps>(
  (
    {
      points,
      label,
      unit = '',
      tone = 'info',
      size = 'cell',
      threshold,
      thresholdTone = 'warn',
      scale,
      dot = false,
      hover = false,
      tip,
      empty = 'No series',
      renderer,
      className,
    },
    ref
  ) => {
    if (points === null || points.length < 2) {
      return (
        <div ref={ref} className={cn('mdt-chart-note', className)}>
          {empty}
        </div>
      );
    }
    const box = BOX[size];
    const { min, max } = sparkScale(
      points,
      scale ?? (threshold === undefined ? 'fit' : 'zero'),
      threshold
    );
    const u = unit === '' || unit === '%' ? unit : ` ${unit}`;
    const last = points[points.length - 1] ?? 0;
    const line =
      threshold === undefined
        ? ''
        : `, ${thresholdTone === 'crit' ? 'limit' : 'alert line'} ${said(threshold)}${u}`;
    /* `tip` alone turns the hover on: a caller who wrote the text wants it shown */
    const answers = hover || tip !== undefined;
    const tipText = tip ?? ((v: number) => `${said(v)}${u}`);
    const spoken = `${label}: between ${said(Math.min(...points))}${u} and ${said(Math.max(...points))}${u}, now ${said(last)}${u}${line}`;
    return (
      <EChart
        ref={ref}
        renderer={renderer}
        className={cn(className)}
        height={box.height}
        style={box.width === undefined ? undefined : { width: box.width }}
        spoken={spoken}
        /* the scale is worked out above, so the shared headroom must not stretch it again */
        headroom={0}
        option={(p: ChartPalette): EChartsOption => {
          const ink = toneColour(tone, p);
          const option: Record<string, unknown> = {
            /* the original's SVG overflows to show the dot's far half; a canvas cannot, so it gets the room */
            grid: {
              left: 0,
              right: dot ? DOT / 2 : 0,
              top: Math.max(box.air, dot ? DOT / 2 : 0),
              bottom: box.air,
            },
            xAxis: {
              type: 'category',
              show: false,
              boundaryGap: false,
              data: points.map((_, i) => i),
            },
            yAxis: { type: 'value', show: false, min, max },
            tooltip: !answers
              ? { show: false }
              : {
                  trigger: 'axis',
                  axisPointer: { type: 'line' },
                  formatter: (params: unknown) => {
                    const at = (params as { dataIndex: number }[])[0]?.dataIndex ?? 0;
                    return tipText(points[at] ?? 0, at);
                  },
                },
            series: [
              {
                type: 'line',
                silent: !answers,
                showSymbol: false,
                symbol: 'circle',
                symbolSize: DOT,
                lineStyle: { width: box.stroke, color: ink, join: 'round' },
                itemStyle: { color: ink },
                areaStyle: { color: ink, opacity: WASH },
                data: points,
                markLine:
                  threshold === undefined
                    ? undefined
                    : {
                        silent: true,
                        symbol: 'none',
                        label: { show: false },
                        lineStyle: { color: toneColour(thresholdTone, p), width: 1, type: DASH },
                        data: [{ yAxis: threshold }],
                      },
              },
              /* The dot. A line's `showSymbol` is the series' and a point cannot turn it back on,
                 so the latest reading is its own one-point series, drawn over the line's end. */
              ...(dot
                ? [
                    {
                      type: 'scatter',
                      silent: true,
                      symbolSize: DOT,
                      itemStyle: { color: ink },
                      data: [[points.length - 1, last]],
                    },
                  ]
                : []),
            ],
          };
          return option as EChartsOption;
        }}
      />
    );
  }
);
Sparkline.displayName = 'Sparkline';
