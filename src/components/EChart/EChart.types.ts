import type { ComponentPropsWithoutRef } from 'react';
import type { EChartsOption } from 'echarts';
import type { ChartPalette } from './chartTheme';
import type { ECharts as EChartsInstance } from 'echarts/core';

export type { EChartsInstance };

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
  height?: number | undefined;
  /**
   * What a screen reader is told the chart shows. Required: a canvas or an SVG of marks is
   * nothing without it, and the chart cannot work out its own sentence.
   */
  spoken: string;
  /**
   * The air left above the largest reading, as a fraction of it — so the tallest mark does not
   * touch the top of the plot, and a count or a marker's word above it has somewhere to sit.
   *
   * It applies to every **value** axis, on x as well as y, so a bar list gets the same buffer at
   * its right edge that a column chart gets at its top — but only where the axis left its top to
   * the data. An axis that names its own `max` keeps it, because that is a scale someone chose:
   * a trend line reading 0 to 60% means 60, not 69.
   *
   * @default 0.15
   */
  headroom?: number | undefined;
  /**
   * How the chart is painted.
   *
   * `svg` draws one DOM node per mark. It stays crisp at any zoom and in print, and it can be
   * inspected and measured — the value-column alignment bug on this branch was found by reading
   * `text-anchor` off the rendered labels, which a bitmap cannot tell you.
   *
   * `canvas` is what ECharts itself defaults to: one element whatever the data. It is far faster
   * once a chart holds thousands of marks, where SVG's node-per-mark starts to cost, and it is
   * what `getDataURL` wants for a PNG. It gives up inspection, and it goes soft if the page is
   * scaled after it draws.
   *
   * Neither inherits the page's font: ECharts measures text itself whichever one runs.
   *
   * @default 'svg'
   */
  renderer?: 'svg' | 'canvas' | undefined;
  /**
   * Handed the live ECharts instance once it exists.
   *
   * Needed wherever the page has to drive the chart rather than only describe it: a legend of your
   * own calling `dispatchAction({ type: 'legendToggleSelect' })`, a click handler bound with `on`,
   * an export. Without it the only handle is the host element, which can do none of those.
   *
   * **Called again on every rebuild.** A theme change disposes the instance and makes a new one —
   * ECharts has no `setTheme` — so anything bound here is bound to an instance that will be thrown
   * away. Re-bind each time rather than keeping the first one.
   */
  onReady?: ((chart: EChartsInstance) => void) | undefined;
  /**
   * Replace the whole option on update instead of merging into it. Needed when a new option
   * has FEWER series than the last, since a merge leaves the extra ones on screen.
   *
   * @default false
   */
  replaceMerge?: boolean | undefined;
}
