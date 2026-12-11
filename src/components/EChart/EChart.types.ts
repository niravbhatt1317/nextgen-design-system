import type { ComponentPropsWithoutRef } from 'react';
import type { EChartsOption } from 'echarts';
import type { ChartPalette } from './chartTheme';

export interface EChartProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /**
   * The ECharts option. Leave `color`, fonts and axis styling out of it — the design system's
   * theme supplies those, and anything set here overrides the theme rather than merging politely.
   *
   * **Pass a function to reach the tokens.** The theme covers series colours and furniture, but
   * some options need a colour spelled out in the option itself — a rich-text label, a per-item
   * `itemStyle`, a bar's background track. Those cannot read a CSS variable, so a plain object
   * would have to hard-code a hex and would then be wrong in the other theme. A function is
   * handed the resolved palette and re-run whenever the palette changes.
   *
   * @example
   * ```tsx
   * option={(p) => ({ series: [{ type: 'bar', itemStyle: { color: p.good } }] })}
   * ```
   */
  option: EChartsOption | ((palette: ChartPalette) => EChartsOption);
  /**
   * The chart's height in pixels. Width always comes from the parent, because a chart that
   * cannot be made narrower is a chart that breaks the page it is on.
   *
   * @default 260
   */
  height?: number;
  /**
   * What a screen reader is told the chart shows. Required: a canvas or an SVG of marks is
   * nothing without it, and the chart cannot work out its own sentence.
   */
  spoken: string;
  /**
   * Replace the whole option on update instead of merging into it. Needed when a new option
   * has FEWER series than the last, since a merge leaves the extra ones on screen.
   *
   * @default false
   */
  replaceMerge?: boolean;
}
