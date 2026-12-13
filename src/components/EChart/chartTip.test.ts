import { anchorAbove, buildTheme, pillOverBand, readPalette } from './chartTheme';

/* The hover is most of what `buildTheme` now decides, and all of it was found by hand in a
   browser. These pin the behaviours that cost a debugging session each, so the next change to
   the theme cannot quietly undo one. */

interface Tip {
  formatter: (params: unknown) => string;
  position: (
    point: number[],
    params: unknown,
    dom: unknown,
    rect: unknown,
    size: { contentSize: number[] }
  ) => number[];
}

const BELOW = 'mdt-echart-tip--below';
const SIZE = { contentSize: [60, 40] };

const tip = (): Tip =>
  (buildTheme(readPalette(document.documentElement)) as { tooltip: Tip }).tooltip;

/** A tooltip element whose parent reports a box, the way ECharts' own does. */
const pill = (hostTop: number, hostHeight = 180): HTMLElement => {
  const host = document.createElement('div');
  const el = document.createElement('div');
  host.appendChild(el);
  host.getBoundingClientRect = () =>
    ({
      top: hostTop,
      height: hostHeight,
      x: 0,
      y: hostTop,
      width: 400,
      bottom: hostTop + hostHeight,
      left: 0,
      right: 400,
      toJSON: () => ({}),
    }) as DOMRect;
  return el;
};

describe('the house one-liner', () => {
  it('writes one reading as a single line', () => {
    expect(tip().formatter([{ axisValueLabel: '14:00', value: 98.2 }])).toBe('14:00 · 98.2');
  });

  /* 98.2326507847976 is what String() gives, and is not a number anybody wants on a hover. */
  it('rounds a reading rather than printing it raw', () => {
    expect(tip().formatter([{ axisValueLabel: '14:00', value: 98.2326507847976 }])).toBe(
      '14:00 · 98.23'
    );
  });

  it('takes the last member of a tuple, which is where a heat map puts the reading', () => {
    expect(tip().formatter([{ name: 'Mon', value: [2, 1, 40] }])).toBe('Mon · 40');
  });

  /* Several readings at one time cannot be one line, so they get the time and a line each. */
  it('writes a line per series where there are several', () => {
    expect(
      tip().formatter([
        { axisValueLabel: '14:00', seriesName: 'A', value: 1 },
        { axisValueLabel: '14:00', seriesName: 'B', value: 2 },
      ])
    ).toBe('14:00<br>A · 1<br>B · 2');
  });

  /* Four names and four numbers say nothing about which line is which; the swatch is the only
     thing tying a row back to the line it came from. */
  it('gives every series its own colour swatch', () => {
    /* Deliberately not real colours. The formatter never parses what it is handed — it passes
       the series' colour straight into a custom property — so a sentinel proves the behaviour
       and proves it is colour-agnostic, where an `hsl(...)` here would only be a typed-in colour
       for the colour gate to object to. */
    const out = tip().formatter([
      { axisValueLabel: '14:00', seriesName: 'A', value: 1, color: 'SERIES-ONE' },
      { axisValueLabel: '14:00', seriesName: 'B', value: 2, color: 'SERIES-TWO' },
    ]) as string;
    expect(out).toContain('--mdt-tip-dot: SERIES-ONE');
    expect(out).toContain('--mdt-tip-dot: SERIES-TWO');
    expect(out.match(/mdt-echart-tip__dot/g)).toHaveLength(2);
  });

  /* A series ECharts gives no colour for gets no swatch, rather than an empty one. */
  it('leaves the swatch out where there is no colour', () => {
    expect(
      tip().formatter([
        { axisValueLabel: '14:00', seriesName: 'A', value: 1 },
        { axisValueLabel: '14:00', seriesName: 'B', value: 2 },
      ])
    ).toBe('14:00<br>A · 1<br>B · 2');
  });

  it('copes with a single object rather than a list', () => {
    expect(tip().formatter({ name: 'Mon', value: 3 })).toBe('Mon · 3');
  });

  it('writes nothing where there is nothing', () => {
    expect(tip().formatter([])).toBe('');
  });

  it('leaves out the separator where the mark has no name', () => {
    expect(tip().formatter([{ value: 7 }])).toBe('7');
  });

  it('writes a value it cannot read as nothing', () => {
    expect(tip().formatter([{ name: 'Mon', value: { odd: true } }])).toBe('Mon · ');
  });
});

describe('where the pill goes', () => {
  describe('on a mark that reports its own box — a bar, a cell', () => {
    it('centres above it', () => {
      const el = pill(100);
      const [x, y] = tip().position(
        [0, 0],
        null,
        el,
        { x: 100, y: 80, width: 40, height: 20 },
        SIZE
      );
      expect(x).toBe(100 + 20 - 30);
      expect(y).toBe(80 - 40 - 10);
      expect(el.classList.contains(BELOW)).toBe(false);
    });

    /* Flipped against the WINDOW, not the chart: a bar in the first row of a chart halfway down
       the page has plenty of room above, and flipping there dropped the pill across the rows
       under it. */
    it('stays above a first-row bar when the page has room', () => {
      const el = pill(300);
      const [, y] = tip().position([0, 0], null, el, { x: 0, y: 4, width: 40, height: 20 }, SIZE);
      expect(y).toBe(4 - 40 - 10);
      expect(el.classList.contains(BELOW)).toBe(false);
    });

    it('flips under it where the window has no room above', () => {
      const el = pill(10);
      const [, y] = tip().position([0, 0], null, el, { x: 0, y: 4, width: 40, height: 20 }, SIZE);
      expect(y).toBe(4 + 20 + 10);
      expect(el.classList.contains(BELOW)).toBe(true);
    });
  });

  describe('on a line, where ECharts reports no box at all', () => {
    /* It reports `null`, not `undefined`. Guarding only against undefined let it through,
       `rect.x` threw, and ECharts SWALLOWED the error and used its own placement. */
    it('treats a null box as no box rather than throwing', () => {
      const el = pill(300);
      expect(() => tip().position([120, 90], null, el, null, SIZE)).not.toThrow();
    });

    /* Constant height: the pill must not ride up and down with the reading, and must sit clear
       of the plot rather than on top of the line it is describing. */
    it('sits above the chart, not inside it, whatever the pointer’s height', () => {
      const el = pill(300);
      const high = tip().position([120, 10], null, el, null, SIZE);
      const low = tip().position([120, 170], null, el, null, SIZE);
      expect(high[1]).toBe(-(40 + 10));
      expect(low[1]).toBe(high[1]);
      expect(el.classList.contains(BELOW)).toBe(false);
    });

    it('centres on the hovered x', () => {
      expect(tip().position([120, 90], null, pill(300), null, SIZE)[0]).toBe(120 - 30);
    });

    /* A chart at the top of the window has nowhere above to put it. */
    it('flips under the chart where there is no room on screen', () => {
      const el = pill(20);
      const [, y] = tip().position([120, 90], null, el, null, SIZE);
      expect(y).toBe(180 + 10);
      expect(el.classList.contains(BELOW)).toBe(true);
    });

    it('still places it where it cannot measure the chart', () => {
      const orphan = document.createElement('div');
      expect(tip().position([120, 90], null, orphan, null, SIZE)[1]).toBe(-(40 + 10));
    });
  });
});

/* A full-height band is a whole category, not a reading in one, so its pill clears the chart
   rather than hovering over the band's top — where a marker's word or a heading lives. */
describe('pillOverBand', () => {
  it('centres on the band it was given', () => {
    const el = pill(300);
    const [x, y] = pillOverBand([0, 0], null, el, { x: 100, y: 10, width: 60, height: 200 }, SIZE);
    expect(x).toBe(100 + 30 - 30);
    expect(y).toBe(-(40 + 10));
    expect(el.classList.contains(BELOW)).toBe(false);
  });

  /* A line hands back `null` rather than a box, so the pointer's own x is all there is. */
  it('falls back to the pointer where there is no band', () => {
    const el = pill(300);
    const [x] = pillOverBand([180, 0], null, el, null, SIZE);
    expect(x).toBe(180 - 30);
  });

  it('flips under the chart where the window has no room above', () => {
    const el = pill(10);
    const [, y] = pillOverBand([0, 0], null, el, { x: 0, y: 10, width: 60, height: 200 }, SIZE);
    /* under the CHART, so the chart's own height plus the arrow — not the band's */
    expect(y).toBe(180 + 10);
    expect(el.classList.contains(BELOW)).toBe(true);
  });
});

describe('anchorAbove', () => {
  const chart = (px: number[] | null) => ({ current: { convertToPixel: () => px } });

  /* A line reports no box, so the chart is asked where the reading actually is — the pointer is
     wherever someone's hand happens to be. */
  it('uses the reading’s own x, not the pointer’s', () => {
    const place = anchorAbove(chart([250, 60]));
    expect(place([120, 90], [{ dataIndex: 3, value: 9 }], pill(300), null, SIZE)[0]).toBe(250 - 30);
  });

  it('falls back to the pointer where the chart cannot answer', () => {
    const place = anchorAbove(chart(null));
    expect(place([120, 90], [{ dataIndex: 3, value: 9 }], pill(300), null, SIZE)[0]).toBe(120 - 30);
  });

  it('falls back to the pointer where there is no chart yet', () => {
    const place = anchorAbove({ current: null });
    expect(place([120, 90], [{ dataIndex: 3 }], pill(300), null, SIZE)[0]).toBe(120 - 30);
  });

  it('centres on a mark that reports its own box', () => {
    const place = anchorAbove(chart([250, 60]));
    const [x] = place([0, 0], null, pill(300), { x: 100, y: 80, width: 40, height: 20 }, SIZE);
    expect(x).toBe(100 + 20 - 30);
  });

  it('falls back where the engine reports no index', () => {
    const place = anchorAbove(chart([250, 60]));
    expect(place([120, 90], [{}], pill(300), null, SIZE)[0]).toBe(120 - 30);
  });
});
