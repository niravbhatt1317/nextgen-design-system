import { LARGE, PROGRESSIVE_FROM, planFor, pointsIn } from './chartLoad';

describe('pointsIn', () => {
  it('counts every reading across every series', () => {
    expect(pointsIn([{ points: [1, 2, 3] }, { points: [4, 5] }])).toBe(5);
  });

  it('is zero for nothing', () => {
    expect(pointsIn([])).toBe(0);
  });
});

describe('planFor', () => {
  describe('a chart small enough to draw as shapes', () => {
    it('keeps SVG and animates', () => {
      expect(planFor(100, true)).toMatchObject({ renderer: 'svg', animation: true });
    });

    it('still keeps SVG at the threshold itself', () => {
      expect(planFor(LARGE, true).renderer).toBe('svg');
    });
  });

  describe('a chart past the threshold', () => {
    /* One DOM node per mark is the whole cost, so it stops being a tree and becomes one canvas. */
    it('paints one canvas instead', () => {
      expect(planFor(LARGE + 1, true).renderer).toBe('canvas');
    });

    /* Animating a hundred thousand marks costs seconds and shows nobody anything. */
    it('stops animating', () => {
      expect(planFor(LARGE + 1, true).animation).toBe(false);
    });
  });

  describe('a line', () => {
    /* lttb keeps the points that make the SHAPE. "Every tenth point" would drop the spike
       somebody opened the chart to find. */
    it('is thinned by lttb, at any size', () => {
      expect(planFor(10, true).series.sampling).toBe('lttb');
      expect(planFor(250_000, true).series.sampling).toBe('lttb');
    });

    it('is never put in large mode, which is for bars and cells', () => {
      expect(planFor(250_000, true).series.large).toBeUndefined();
    });
  });

  describe('bars', () => {
    /* A bar cannot be thinned — every one of them is a category somebody asked about. */
    it('are never sampled', () => {
      expect(planFor(250_000, false).series.sampling).toBeUndefined();
    });

    it('go into large mode past the threshold', () => {
      expect(planFor(LARGE + 1, false).series).toMatchObject({
        large: true,
        largeThreshold: LARGE,
      });
    });

    it('stay out of it below', () => {
      expect(planFor(10, false).series.large).toBe(false);
    });
  });

  describe('drawing in frames', () => {
    /* Past this the tab has to stay answerable while the chart fills in. */
    it('is off below the threshold', () => {
      expect(planFor(PROGRESSIVE_FROM, true).series.progressive).toBeUndefined();
    });

    it('is on above it, in chunks', () => {
      const s = planFor(PROGRESSIVE_FROM + 1, true).series;
      expect(s.progressiveThreshold).toBe(PROGRESSIVE_FROM);
      expect(s.progressive).toBeGreaterThan(0);
    });
  });

  it('keeps the two thresholds in the order they depend on', () => {
    expect(PROGRESSIVE_FROM).toBeGreaterThan(LARGE);
  });
});
