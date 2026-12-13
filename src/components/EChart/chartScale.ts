/* ────────────────────────────────────────────────────────────────
 * Head-room: the empty space a chart keeps above its largest reading.
 *
 * Without it the tallest mark is exactly as tall as the plot, which
 * costs more than it looks. The mark touches the frame, so it reads
 * as clipped rather than as the biggest; and anything drawn ABOVE a
 * mark — the count over a column, a marker's word — is pushed into
 * the same strip of air, where they land on each other.
 *
 * Nirav, 2026-12-11, looking at the columns likeness: "it is taking
 * 100% of the bar as the highest value ... i cant see the left text
 * ... i want buffer. can we introduce that for all kinda charts?"
 * ──────────────────────────────────────────────────────────────── */
import type { EChartsOption } from 'echarts';

/**
 * How much air to leave above the largest reading, as a fraction of it.
 *
 * 0.15 is the smallest buffer that reliably clears a count label at 14px over a column, measured
 * on the tallest-bar case. Below about 0.1 the label starts to touch the mark again.
 */
export const HEADROOM = 0.15;

/** An axis as far as head-room is concerned: everything else about it is left alone. */
interface ValueAxisish {
  type?: string;
  max?: unknown;
}

/** The data range ECharts hands a `max` callback. */
interface Extent {
  min: number;
  max: number;
}

/** Nothing to scale against: an axis of all zeros still needs a top, or the plot has no height. */
const EMPTY_TOP = 1;

/** A tenth of the leading magnitude: the step a readable axis top lands on. */
const stepFor = (v: number): number => 10 ** Math.floor(Math.log10(v)) / 10;

/**
 * The buffered top, rounded up to a number worth printing.
 *
 * Naming a `max` ourselves switches off ECharts' own nice-number rounding, and the raw product is
 * rarely a number anyone wants on an axis: 390 × 1.15 is 448.49999999999994, and that is exactly
 * what the axis printed. Rounding up to a tenth of the leading magnitude gives 450 — still a
 * buffer, and legible.
 */
const topOf = (max: number, by: number): number => {
  if (max <= 0) return EMPTY_TOP;
  const raw = max * (1 + by);
  const step = stepFor(raw);
  /* toFixed, not bare arithmetic: ceil(0.345 / 0.01) * 0.01 is 0.35000000000000003 */
  const places = Math.max(0, -Math.floor(Math.log10(step)));
  return Number((Math.ceil(raw / step) * step).toFixed(places));
};

const lift = (axis: ValueAxisish, by: number): ValueAxisish => {
  if (axis.type !== 'value') return axis;
  /* A `max` the caller wrote is a HARD CEILING and is left alone — a trend line reading 0 to 60%
     means 60, not 69, and a row of status blocks pinned to 1 means full height. Head-room is about
     the space above the DATA, so it only applies where the top was left to the data. */
  if (axis.max !== undefined) return axis;
  return { ...axis, max: (e: Extent) => topOf(e.max, by) };
};

/**
 * Leave `by` worth of air above the largest reading on every value axis.
 *
 * Applies to **both** `xAxis` and `yAxis`, because a horizontal bar chart measures along x — a
 * bar list wants the same buffer at its right edge that a column chart wants at its top.
 *
 * An axis that names its own `max` keeps it: that is a scale someone chose, not a data ceiling.
 * So a chart that wants the buffer simply does not pin its top — which is also the fix for the
 * case that prompted this, where the columns option pinned `max` to the largest reading and the
 * tallest bar was therefore exactly as tall as the plot.
 *
 * @param option - the resolved ECharts option
 * @param by - the fraction of air to leave; 0 or less returns the option untouched
 */
export const withHeadroom = (option: EChartsOption, by: number): EChartsOption => {
  if (by <= 0) return option;
  const out: Record<string, unknown> = { ...option };
  for (const key of ['xAxis', 'yAxis'] as const) {
    const axis: unknown = out[key];
    if (axis === undefined || axis === null) continue;
    out[key] = Array.isArray(axis)
      ? (axis as ValueAxisish[]).map((a) => lift(a, by))
      : lift(axis as ValueAxisish, by);
  }
  return out as EChartsOption;
};
