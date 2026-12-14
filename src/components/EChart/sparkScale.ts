/* The two scales the console's hand-drawn sparklines used, kept to the number so moving onto the
 * engine does not move a single line: `fit` from shell/bits.tsx Sparkline and drawer/Capacity.tsx,
 * `zero` from cfm/health/Trend.tsx ThresholdTrend and afm/drawer/charts.tsx Trend. */

/** Padding above and below a fitted line, as a share of its range. */
const FIT_PAD = 0.15;
/** ...or of its top, whichever is larger, so a flat line is not drawn on the floor. */
const FIT_TOP_PAD = 0.02;
/** ...and never less than this, so a line of tiny numbers still has room. */
const FIT_MIN_PAD = 0.5;
/** A threshold sits at most this far up a zero-based scale: there is always air above it. */
const ABOVE_THRESHOLD = 1.2;
/** The highest reading sits at most this far up a zero-based scale. */
const ABOVE_PEAK = 1.1;
/** The smallest span a scale may have: a line of identical zeros still needs a scale. */
const MIN_SPAN = 0.001;

/** The bottom and top of a sparkline's scale. */
export interface SparkScale {
  min: number;
  max: number;
}

/**
 * Work out a sparkline's scale from its readings.
 *
 * `fit` pads the readings' own range and never goes below zero. `zero` starts at zero and reaches
 * far enough to show both the highest reading and the threshold, with air above each.
 *
 * @param points - the readings; at least one
 * @param scale - `fit` for shape, `zero` for level
 * @param threshold - a reading the scale must reach, under `zero`
 */
export const sparkScale = (
  points: number[],
  scale: 'fit' | 'zero',
  threshold: number | undefined
): SparkScale => {
  const lo = Math.min(...points);
  const hi = Math.max(...points);
  if (scale === 'zero') {
    const top = Math.max((threshold ?? 0) * ABOVE_THRESHOLD, hi * ABOVE_PEAK, MIN_SPAN);
    return { min: 0, max: top };
  }
  const pad = Math.max(hi * FIT_TOP_PAD, (hi - lo) * FIT_PAD, FIT_MIN_PAD);
  /* a threshold outside the readings' range widens the scale to it, so it is never drawn off the chart */
  const min = Math.max(0, Math.min(lo - pad, threshold ?? Infinity));
  const max = Math.max(hi + pad, threshold ?? -Infinity);
  return { min, max: Math.max(max, min + MIN_SPAN) };
};
