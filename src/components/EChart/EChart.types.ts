import type { ComponentPropsWithoutRef } from 'react';
import type { EChartsOption } from 'echarts';

export interface EChartProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /**
   * The ECharts option. Leave `color`, fonts and axis styling out of it — the design system's
   * theme supplies those, and anything set here overrides the theme rather than merging politely.
   */
  option: EChartsOption;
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
