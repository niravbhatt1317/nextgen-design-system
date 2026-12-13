import type { StackedBarsRow, StackedBarsSeries } from './Chart.types';

/**
 * The number scale a StackedBars chart runs on, shared by the engine chart and the one it replaces.
 *
 * It lives apart from both because the two have to agree exactly while both exist, and because the
 * answer depends on the chart's measured WIDTH: the step grows until the numbers under it stand
 * clear of each other, so the same data on a narrower card is a different scale.
 */

/** The steps an axis is allowed to count in. */
const STEPS = [1, 2, 5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000];
/** On a narrow chart the step grows until its numbers stand at least this far apart. */
const MIN_TICK_GAP = 56;

/**
 * The first step to try for a top value.
 *
 * Small totals start on 1 or 5 so that 14 ends the scale at 15 rather than at 20 — a handful of
 * collectors should not be drawn against a scale built for a fleet.
 */
const firstStep = (top: number): number => {
  if (top > 1000) return 250;
  if (top > 400) return 100;
  if (top > 100) return 25;
  if (top > 20) return 10;
  return top > 5 ? 5 : 1;
};

/** Where a scale ends and what it counts in. */
export interface Scale {
  /** The value the bars' track ends on. */
  max: number;
  /** How far apart the numbers under it are, in the reading's own units. */
  step: number;
  /** Every number on it, 0 first. */
  ticks: number[];
}

/**
 * The scale for what is shown: its end and its numbers, the step widened until they clear.
 *
 * Only the series still switched ON count towards the top, so hiding the healthy agents rescales
 * the chart around what is left — which is the point of the legend being a switch.
 */
export const scaleOf = (
  rows: StackedBarsRow[],
  shown: StackedBarsSeries[],
  width: number
): Scale => {
  const top = Math.max(
    0,
    ...rows.map((r) => shown.reduce((s, g) => s + (r.values[g.key] ?? 0), 0))
  );
  let i = STEPS.indexOf(firstStep(top));
  const endOf = (step: number) => Math.max(step, Math.ceil(top / step) * step);
  const stepAt = (k: number) => STEPS[k] ?? 1;
  while (width > 0 && i < STEPS.length - 1 && (stepAt(i) / endOf(stepAt(i))) * width < MIN_TICK_GAP)
    i++;
  const step = stepAt(i);
  const max = endOf(step);
  return { max, step, ticks: Array.from({ length: max / step + 1 }, (_, k) => k * step) };
};
