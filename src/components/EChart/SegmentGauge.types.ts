import type { ChartRendererProps } from './EChart.types';

/** A part's colour. Left out, parts take the shades of one blue in order, darkest first. */
export type SegmentGaugeTone = 'good' | 'warn' | 'crit' | 'info' | 'quiet';

/** One part of a SegmentGauge: a share of the ring, drawn after the one before it. */
export interface SegmentGaugePart {
  /** How much of `max` it takes. */
  value: number;
  /** Its name, in the legend and the sentence a screen reader hears: "Log slice", "Its work". */
  label: string;
  /** Its colour. Left out, the next shade of blue. */
  tone?: SegmentGaugeTone | undefined;
  /**
   * Drawn wider than the ring, to stand out from the parts around it: the one part the gauge is
   * about ("its work", against what the others already carry).
   */
  stand?: boolean | undefined;
}

/**
 * Where a SegmentGauge sits, which decides its box.
 *
 * - `kpi`: 104 × 62, a `KpiCard`'s chart area or the side of a check row. Its figure is a word.
 * - `panel`: 140 × 70, beside a list in a card. Its figure is a number with a caption under it.
 */
export type SegmentGaugeSize = 'kpi' | 'panel';

export interface SegmentGaugeProps extends ChartRendererProps {
  /** The parts, in order from the left end. They stack; past `max`, the ring is simply full. */
  parts: SegmentGaugePart[];
  /** What a full ring holds: 100 for a percentage, the budget for a budget. @default 100 */
  max?: number | undefined;
  /**
   * A line not to cross: a tick across the ring here, so whether the parts reach it is the first
   * thing read. The ring past it stays the plain track.
   */
  limit?: number | undefined;
  /** In the hollow of the ring, large: "Fits", "332". */
  figure?: string | undefined;
  /** The figure's colour, when it is a verdict. Left out, the text colour. */
  figureTone?: 'good' | 'warn' | 'crit' | undefined;
  /** Under the figure, small: "of 2,048 MB". Drawn by the `panel` size only. */
  caption?: string | undefined;
  /** The caption's colour, when it is a warning ("of 2,048 MB" once the budget is passed). */
  captionTone?: 'warn' | 'crit' | undefined;
  /** The words under the ring's two ends: ["Empty", "Full"]. Drawn by the `kpi` size only. */
  ends?: [string, string] | undefined;
  /** What the gauge shows, for a screen reader: "Space in Zone A for its work". */
  label: string;
  /**
   * Answer the pointer: hovering a part shows its name, its value and its share of `max`, as in
   * "Log slice · 230 of 2,048 (11%)". Off by default, because the figure, caption and legend
   * already print what the gauge says, and a tip competes with whatever the gauge sits inside.
   * @default false
   */
  hover?: boolean | undefined;
  /** @default 'kpi' */
  size?: SegmentGaugeSize | undefined;
  /** A key under the gauge naming every part, and the limit. @default false */
  legend?: boolean | undefined;
  className?: string | undefined;
}
