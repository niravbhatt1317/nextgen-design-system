/**
 * How a Histogram divides its readings, shared by the engine chart and the one it replaces.
 *
 * It lives apart from both because the two have to agree exactly while both exist: a bar is a
 * TENTH of the budget wide, which is the rule that puts the budget on a bar edge instead of
 * through the middle of a bar, and a second copy of that arithmetic is a second answer waiting
 * to drift.
 */

/** A bar is a tenth of the budget, so bars 0–9 hold what is within it and 10 on what is over. */
export const BUDGET_BINS = 10;
/** The scale reaches at least a quarter past the budget, so there is room to show what is over. */
const HEADROOM = 1.25;
/** Float slack, so a reading exactly on a bar edge lands in the bar it starts. */
const EPS = 1e-9;

/** The rounded figures a count scale is allowed to end on, times a power of ten. */
const NICE = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

/**
 * A round number at or above `v` for the top of the count scale.
 *
 * 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8 or 10 times a power of ten — so the half-way rule is a round
 * number too, which is the whole reason the scale is not simply the largest bar.
 */
export const niceCeil = (v: number): number => {
  const e = Math.pow(10, Math.floor(Math.log10(Math.max(v, 1))));
  /* Walked rather than searched, because the last step is 10 × e and `v` is always under that by
     the definition of `e` — so one of these always answers, and the alternative shape needs a
     fallback for a case that cannot happen and that no test can reach. */
  return NICE.reduce((best, m) => (best >= v ? best : m * e), e);
};

/** What a reading set looks like once it is sorted into bars. */
export interface Bins {
  /** How wide one bar is, on the reading's own scale. */
  w: number;
  /** Where the scale ends: the last bar's right edge, not the largest reading. */
  max: number;
  /** Which readings fall in each bar, by their index in the caller's array. */
  members: number[][];
}

/**
 * Sort each reading into its bar: at or under the budget stays left of the line, over it right.
 *
 * The clamp either side of the budget is not tidying. A reading exactly ON the budget belongs
 * under it, and `Math.floor(v / w)` for such a reading lands in bar 10 — the first bar PAST the
 * line — so one host sitting exactly on budget would read as over it.
 */
export const binsOf = (vals: number[], budget: number): Bins => {
  const w = budget / BUDGET_BINS;
  const top = Math.max(budget * HEADROOM, ...vals);
  const n = Math.max(BUDGET_BINS + 1, Math.ceil(top / w - EPS));
  const members: number[][] = Array.from({ length: n }, () => []);
  vals.forEach((v, j) => {
    const raw = Math.floor(v / w + EPS);
    const i = Math.min(
      n - 1,
      v <= budget ? Math.min(BUDGET_BINS - 1, raw) : Math.max(BUDGET_BINS, raw)
    );
    members[i]?.push(j);
  });
  return { w, max: n * w, members };
};
