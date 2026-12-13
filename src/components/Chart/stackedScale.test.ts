import { scaleOf } from './stackedScale';
import type { StackedBarsRow, StackedBarsSeries } from './Chart.types';

const SHOWN: StackedBarsSeries[] = [
  { key: 'a', label: 'A', tone: 'crit' },
  { key: 'b', label: 'B', tone: 'good' },
];
/** One row holding `n` in total, split across the two colours. */
const rowOf = (n: number): StackedBarsRow[] => [
  { id: 'r', name: 'r', total: n, values: { a: Math.min(n, 1), b: Math.max(0, n - 1) } },
];
/** Wide enough that the numbers never crowd, so only the first step is being tested. */
const ROOMY = 100000;

describe('scaleOf', () => {
  describe('where the scale ends', () => {
    /* A handful of collectors should not be drawn against a scale built for a fleet: small totals
       start on 1 or 5, so 14 ends at 15 rather than at 20. */
    it.each([
      [3, 3],
      [5, 5],
      [14, 15],
      [20, 20],
      [55, 60],
      [100, 100],
      [260, 275],
      [420, 500],
      [1200, 1250],
      [9000, 9000],
    ])('ends a top of %i at %i', (top, max) => {
      expect(scaleOf(rowOf(top), SHOWN, ROOMY).max).toBe(max);
    });

    it('never ends on nothing, even with nothing to show', () => {
      expect(scaleOf([], SHOWN, ROOMY).max).toBe(1);
    });

    it('counts every number from zero to the end', () => {
      /* a top of 14 counts in 5s to 15, so 0, 5, 10, 15 */
      const { ticks, step, max } = scaleOf(rowOf(14), SHOWN, ROOMY);
      expect(step).toBe(5);
      expect(ticks[0]).toBe(0);
      expect(ticks.at(-1)).toBe(max);
      expect(ticks).toEqual([0, 5, 10, 15]);
    });

    it('counts in ones for a handful', () => {
      expect(scaleOf(rowOf(3), SHOWN, ROOMY).ticks).toEqual([0, 1, 2, 3]);
    });
  });

  describe('where the numbers would crowd', () => {
    /* On a narrow chart the step grows until its numbers stand clear of each other. */
    it('widens the step until the numbers clear', () => {
      const roomy = scaleOf(rowOf(1200), SHOWN, ROOMY);
      const tight = scaleOf(rowOf(1200), SHOWN, 200);
      expect(tight.step).toBeGreaterThan(roomy.step);
      expect(tight.ticks.length).toBeLessThan(roomy.ticks.length);
    });

    /* An unmeasured chart keeps the first step: widening against a width of 0 would run the step
       up to its largest and draw a scale nobody asked for. */
    it('leaves the step alone until the chart has been measured', () => {
      expect(scaleOf(rowOf(1200), SHOWN, 0).step).toBe(scaleOf(rowOf(1200), SHOWN, ROOMY).step);
    });

    it('stops at the widest step it has rather than running out', () => {
      expect(scaleOf(rowOf(50000), SHOWN, 1).step).toBe(10000);
    });
  });

  /* Only the colours still switched ON count towards the top, which is the point of the legend
     being a switch. */
  it('measures only what is shown', () => {
    const rows = rowOf(1200);
    const whole = scaleOf(rows, SHOWN, ROOMY);
    const half = scaleOf(rows, [SHOWN[0] as StackedBarsSeries], ROOMY);
    expect(half.max).toBeLessThan(whole.max);
  });

  it('copes with a row that has no figure for a shown colour', () => {
    const rows: StackedBarsRow[] = [{ id: 'r', name: 'r', total: 0, values: {} }];
    expect(scaleOf(rows, SHOWN, ROOMY).max).toBe(1);
  });
});
