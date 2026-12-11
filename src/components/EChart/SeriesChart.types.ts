import type { ComponentPropsWithoutRef } from 'react';

/** One reading on a series. */
export interface ChartPoint {
  /** When, or what: a label, a timestamp in ms, or a Date. */
  x: string | number | Date;
  /**
   * The reading. `null` breaks the line rather than drawing through — a gap in the data is not a
   * zero, and a chart that draws it as one is lying about a quiet hour.
   */
  y: number | null;
}

/** One thing being charted: a service, a region, a module. */
export interface ChartSeries {
  /** Its name in the legend and the hover. Also its key, so it is unique. */
  name: string;
  points: ChartPoint[];
  /**
   * Paint it with a verdict colour instead of its identity colour. Only for a series that really
   * carries one — a budget line, a failure count. A series that is merely the third thing on the
   * chart takes the next identity colour and must not borrow a status colour.
   */
  tone?: 'good' | 'warn' | 'crit' | undefined;
}

/** What every chart in this family takes. */
export interface SeriesChartProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** The series, in the order their colours are assigned. */
  series: ChartSeries[];
  /**
   * What a screen reader is told the chart shows. Required: a picture of marks is nothing without
   * it, and only the caller knows what the data means.
   */
  spoken: string;
  /** Pixels. Width always comes from the parent. @default 260 */
  height?: number | undefined;
  /** After every number in the hover and on the value axis: "ms", "%", "MB". */
  unit?: string | undefined;
  /** The legend. @default true when there is more than one series */
  legend?: boolean | undefined;
  /** Air above the largest reading, as a fraction of it. @default 0.15 */
  headroom?: number | undefined;
  /** Shown in place of the chart when there is nothing to draw. @default 'Nothing in this scope.' */
  empty?: string | undefined;
}

export interface LineChartProps extends SeriesChartProps {
  /** A pale wash under the line. @default false */
  area?: boolean | undefined;
  /** Round the corners of the line. @default false */
  smooth?: boolean | undefined;
  /**
   * How the readings are spaced along the bottom. `time` spaces them by when they happened, so an
   * hour with no reading leaves a gap; `category` spaces them evenly whatever their `x`.
   * @default 'category'
   */
  xType?: 'time' | 'category' | undefined;
  /** A brush under the chart for zooming into a range. @default false */
  zoom?: boolean | undefined;
}

export interface BarChartProps extends SeriesChartProps {
  /** Stack the series into one bar per category instead of standing them side by side. */
  stacked?: boolean | undefined;
  /** Bars run left to right, with the names down the side. */
  horizontal?: boolean | undefined;
}
