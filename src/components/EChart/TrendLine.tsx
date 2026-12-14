import { forwardRef, useRef } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { EChart } from './EChart';
import { anchorAbove } from './chartTheme';
import type { ChartPalette } from './chartTheme';
import type { EChartsInstance } from './EChart.types';
import type { TrendLineProps } from '../Chart/Chart.types';

/* The hand-rolled TrendLine's measurements, kept so this is a drop-in and not a redesign:
   a 150px plot behind a 40px gutter, the line 2px, its wash the same colour at 0.12, three
   rules in `border`, the side scale 12/16 muted at lo / the middle / hi. */
const PLOT = 150;
const AXIS_ROW = 30;
const GUTTER = 40;
const STROKE = 2;
const MARKER = 10;
const LABEL = 12;
const AREA_FADE = 0.12;
const TICKS = 2;

/**
 * TrendLine - a reading over time as a line with a pale wash under it, a three-step side scale, and a hover on every
 * point.
 *
 * Drawn by ECharts rather than by hand, and deliberately **prop-for-prop identical** to the CSS
 * version it replaces (now `TrendLineOld`), so a page upgrades by taking the new version rather
 * than by being rewritten.
 *
 * What changes under it: the hover is the engine's crosshair, which reads every series at the
 * hovered time instead of one point at a time — the reason this chart was worth moving at all.
 * What is lost: each point was a focusable element, so its hover opened from the keyboard; the
 * engine draws one `<svg>` and nothing inside it takes focus.
 *
 * @example
 * ```tsx
 * <TrendLine points={pts} lo={0} hi={60} tone="good" axis={['16:30', '04:30', 'Now']}
 *   tip={(p) => `${timeOf(p.t)} · ${p.v.toFixed(1)}%`} />
 * ```
 */
export const TrendLine = forwardRef<HTMLDivElement, TrendLineProps>(
  ({ points, lo, hi, tone = 'info', tip, axis, unit = '%', renderer, className }, ref) => {
    const mid = Math.floor((points.length - 1) / 2);
    /* the live chart, so the hover can sit above the READING rather than above the pointer */
    const chart = useRef<EChartsInstance | null>(null);
    return (
      <EChart
        ref={ref}
        renderer={renderer}
        className={cn(className)}
        spoken={axis.join(' to ')}
        height={PLOT + AXIS_ROW}
        /* lo and hi are a scale the caller chose, so there is nothing to leave air above */
        headroom={0}
        onReady={(c) => {
          chart.current = c;
        }}
        option={(p: ChartPalette): EChartsOption => {
          const ink = tone === 'good' ? p.good : p.info;
          /* assembled as a plain object and cast once: ECharts' option type is too strict to
             build piecewise under exactOptionalPropertyTypes, and it types `position` loosely */
          const option: Record<string, unknown> = {
            grid: { left: GUTTER, right: 0, top: 8, bottom: 22 },
            xAxis: {
              type: 'category',
              data: points.map((pt) => String(pt.t)),
              boundaryGap: false,
              axisTick: { show: false },
              axisLine: { show: false },
              /* three words under the line, as the CSS axis row prints, not a tick per reading */
              axisLabel: {
                color: p.mutedText,
                fontSize: LABEL,
                interval: (i: number) => i === 0 || i === mid || i === points.length - 1,
                formatter: (_v: string, i: number) =>
                  i === 0 ? axis[0] : i === mid ? axis[1] : axis[2],
              },
            },
            yAxis: {
              type: 'value',
              min: lo,
              max: hi,
              /* exactly lo, the middle and hi — left to choose, ECharts picks its own round numbers */
              interval: (hi - lo) / TICKS,
              axisLine: { show: false },
              axisLabel: {
                color: p.mutedText,
                fontSize: LABEL,
                formatter: (v: number) => `${String(v)}${unit}`,
              },
              splitLine: { lineStyle: { color: p.line } },
            },
            tooltip: {
              trigger: 'axis',
              axisPointer: { type: 'line' },
              /* ECharts types `position` loosely; the callback shape is the documented one */
              position: anchorAbove(chart),
              /* the caller's own one-liner, point for point, so the words do not change either */
              formatter: (params: unknown) => {
                const first = (params as { dataIndex: number }[])[0];
                const at = first?.dataIndex ?? 0;
                const point = points[at];
                return point === undefined ? '' : tip(point, at);
              },
            },
            series: [
              {
                type: 'line',
                symbol: 'circle',
                symbolSize: MARKER,
                showSymbol: false,
                lineStyle: { width: STROKE, color: ink },
                itemStyle: { color: ink, borderColor: p.ground, borderWidth: STROKE },
                areaStyle: { color: ink, opacity: AREA_FADE },
                data: points.map((pt) => pt.v),
              },
            ],
          };
          return option as EChartsOption;
        }}
      />
    );
  }
);
TrendLine.displayName = 'TrendLine';
