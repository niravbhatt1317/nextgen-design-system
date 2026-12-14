import type { ComponentPropsWithoutRef } from 'react';
import type { ChartRenderer } from './EChart.types';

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

/** One series' reading at the point being hovered. */
export interface HoveredReading {
  /** The series it belongs to. */
  name: string;
  /** Where along the bottom, as the caller gave it. */
  x: string | number | Date;
  /** The reading, or `null` where there is a gap. */
  y: number | null;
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
  /**
   * How the chart is drawn: `svg` (a node per mark, crisp and inspectable) or `canvas` (one
   * bitmap, far faster with thousands of marks). See `EChartProps.renderer` for the trade.
   *
   * Left out, the chart chooses by how much it holds: `svg` up to `LARGE` readings, `canvas` past
   * it (`planFor`). Give it and the choice is yours whatever the size.
   *
   * @default chosen by size - `planFor(pointsIn(series)).renderer`
   */
  renderer?: ChartRenderer | undefined;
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
  /**
   * The hover.
   *
   * Left out, every chart gets one: a line chart reads every series at the hovered time, a bar
   * chart reads the bar under the pointer. `false` turns it off, for a chart small enough to be
   * read whole — a sparkline beside a number, say, where a hover is noise.
   *
   * A function writes your own words, and is handed every reading at the hovered point. Return an
   * empty string to show nothing for that point.
   *
   * @example
   * ```tsx
   * tip={(at) => at.map((r) => `${r.name} · ${r.y ?? '—'}ms`).join('<br>')}
   * ```
   */
  tip?: false | ((at: HoveredReading[]) => string) | undefined;
  /**
   * What a click on a mark opens.
   *
   * Handed the reading that was clicked — the series it belongs to and the `{ x, y }` you passed
   * in — so a page can open a drawer, filter a table, or navigate, without knowing anything about
   * the engine underneath.
   *
   * @example
   * ```tsx
   * onPick={(at) => openDrawer({ service: at.name, when: at.x })}
   * ```
   */
  onPick?: ((at: HoveredReading) => void) | undefined;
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
  /**
   * Drag across the bars to pick a run of them: handed the first and last category's index, both
   * included. Given, the pointer becomes a range picker over the whole plot — the way a timeline
   * of events narrows the table under it to the stretch you drew.
   *
   * @example
   * ```tsx
   * onRange={(from, to) => setWindow([bins[from].t, bins[to].t + binMs])}
   * ```
   */
  onRange?: ((from: number, to: number) => void) | undefined;
  /**
   * The run of bars shown as picked: the first and last category's index. `null` clears it. Pass
   * back what `onRange` handed you to keep the pick on screen after the chart redraws.
   */
  range?: readonly [number, number] | null | undefined;
}
