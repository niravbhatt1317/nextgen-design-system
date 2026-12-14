import type { ChartRendererProps } from './EChart.types';

/** The colour of a sparkline's line and wash. */
export type SparklineTone = 'info' | 'good' | 'warn' | 'crit';

/**
 * Where a sparkline sits, which decides its box.
 *
 * - `cell`: a table cell or a list row. Fills the width it is given, 28 tall.
 * - `kpi`: a `KpiCard`'s chart area, 104 × 62 — the box every card chart is drawn to.
 * - `panel`: a drawer or card section, under a figure. Fills the width it is given, 56 tall.
 */
export type SparklineSize = 'cell' | 'kpi' | 'panel';

export interface SparklineProps extends ChartRendererProps {
  /**
   * The readings, oldest first, evenly spaced. `null`, or fewer than two, and the sparkline says
   * `empty` instead of drawing — one point is not a line.
   */
  points: number[] | null;
  /**
   * What the line is of, for a screen reader: "CPU". The sentence it hears is built from it —
   * "CPU: between 12 and 48%, now 31%", and the threshold when there is one.
   */
  label: string;
  /** After every number in that sentence and the hover: "%", "MB", "events/s". */
  unit?: string | undefined;
  /** The line and its wash. @default 'info' */
  tone?: SparklineTone | undefined;
  /** @default 'cell' */
  size?: SparklineSize | undefined;
  /**
   * A dashed line across at this reading: the alert line, the budget, the limit. The scale always
   * stretches to show it, so a line far below the threshold still says how far.
   */
  threshold?: number | undefined;
  /** The threshold's colour: amber for a line you are warned at, red for one you must not pass. @default 'warn' */
  thresholdTone?: 'warn' | 'crit' | undefined;
  /**
   * How the readings are scaled.
   *
   * `fit` draws the line against its OWN range, a little padded: what a 28px line is read for is
   * its shape, and a 20-point rise on a 0–100 scale is flat. `zero` starts the scale at 0, so the
   * height of the line is its level — what a line beside a threshold needs, or the gap to the
   * threshold would lie.
   *
   * @default 'zero' with a `threshold`, 'fit' without
   */
  scale?: 'fit' | 'zero' | undefined;
  /** A dot on the latest reading. @default false */
  dot?: boolean | undefined;
  /**
   * Answer the pointer: hovering shows the reading under it with its unit, "32%". Off by default,
   * because most sparklines sit inside something you are about to click, and a tip competes with
   * it. Passing `tip` turns it on too.
   * @default false
   */
  hover?: boolean | undefined;
  /**
   * The hover's text: handed each reading and its index, returns the one line to show. Passing it
   * turns the hover on, so `hover` is not needed beside it.
   */
  tip?: ((value: number, index: number) => string) | undefined;
  /** Said in place of the line when there is nothing to draw. @default 'No series' */
  empty?: string | undefined;
  className?: string | undefined;
}
