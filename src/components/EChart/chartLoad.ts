/* ────────────────────────────────────────────────────────────────
 * What a chart does when the data stops being small.
 *
 * A chart of forty bars and a chart of two hundred thousand readings
 * are the same picture and completely different problems. Left alone,
 * the second one builds a DOM node per mark, animates all of them,
 * and locks the tab for seconds.
 *
 * Nirav, 2026-12-11: "i want to build the charts that are usable by
 * dev to reuse the same component and which can handle any amount of
 * data ... when an enterprise product wants the chart component, i
 * want that level of component."
 *
 * So the component decides, rather than the caller having to know.
 * Every threshold here is named and measured, not guessed.
 * ──────────────────────────────────────────────────────────────── */

/**
 * Where a chart stops being a picture and starts being a performance problem.
 *
 * Under this it keeps SVG — inspectable, crisp, and the node count is nothing. Over it, one DOM
 * node per mark is the whole cost, so it switches to a single canvas.
 */
export const LARGE = 2_000;

/**
 * Where drawing has to be broken into frames.
 *
 * Past this, ECharts renders in chunks and yields to the browser between them, so the tab stays
 * answerable while the chart fills in instead of freezing until it is done.
 */
export const PROGRESSIVE_FROM = 5_000;

/** Marks per frame once it is drawing progressively. */
const CHUNK = 2_000;

/** How a chart of this size should be drawn. */
export interface LoadPlan {
  /** One node per mark, or one canvas for all of them. */
  renderer: 'svg' | 'canvas';
  /** Animating a hundred thousand marks costs seconds and shows nobody anything. */
  animation: boolean;
  /** Series-level settings for a chart this size. */
  series: {
    large?: boolean;
    largeThreshold?: number;
    progressive?: number;
    progressiveThreshold?: number;
    /**
     * Thin the line to what the screen can actually show.
     *
     * `lttb` keeps the points that make the SHAPE — the peaks and troughs — and drops the ones
     * that would land on a pixel already drawn. A plain "every tenth point" would lose exactly the
     * spike someone opened the chart to find.
     */
    sampling?: 'lttb';
  };
}

/** Count the readings a chart is being asked to draw. */
export const pointsIn = (series: { points: unknown[] }[]): number =>
  series.reduce((n, s) => n + s.points.length, 0);

/**
 * Decide how to draw a chart of `points` readings.
 *
 * @param points - how many readings in total, across every series
 * @param line - a line chart can be thinned by sampling; bars and cells cannot
 */
export const planFor = (points: number, line: boolean): LoadPlan => {
  const big = points > LARGE;
  const huge = points > PROGRESSIVE_FROM;
  return {
    renderer: big ? 'canvas' : 'svg',
    animation: !big,
    series: {
      ...(line ? { sampling: 'lttb' as const } : { large: big, largeThreshold: LARGE }),
      ...(huge ? { progressive: CHUNK, progressiveThreshold: PROGRESSIVE_FROM } : {}),
    },
  };
};
