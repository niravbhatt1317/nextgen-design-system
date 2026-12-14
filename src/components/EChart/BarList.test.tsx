import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { BarList } from './BarList';
import type { BarListRow } from '../Chart/Chart.types';

/**
 * What `EChart` binds to the live instance: a click on a mark means the same as Enter on it.
 *
 * Captured rather than ignored, so a test can fire the handler the component registered and prove
 * the pointer reaches `onStep` — jsdom has no ECharts to click.
 */
const listen = vi.fn();
/** Fire the handler `EChart` registered for `click`. */
const clickMark = (seriesIndex: number, dataIndex: number): void => {
  const bound = listen.mock.calls.find((c) => c[0] === 'click');
  (bound?.[1] as ((e: unknown) => void) | undefined)?.({ seriesIndex, dataIndex });
};

const setOption = vi.fn();
const dispatchAction = vi.fn();
vi.mock('echarts/core', () => ({
  use: vi.fn(),
  init: () => ({ setOption, resize: vi.fn(), dispose: vi.fn(), dispatchAction, on: listen }),
}));
vi.mock('echarts/charts', () => ({
  BarChart: {},
  GaugeChart: {},
  HeatmapChart: {},
  LineChart: {},
  PieChart: {},
  ScatterChart: {},
}));
vi.mock('echarts/components', () => ({
  BrushComponent: {},
  DataZoomComponent: {},
  GraphicComponent: {},
  GridComponent: {},
  LegendComponent: {},
  MarkLineComponent: {},
  TooltipComponent: {},
  VisualMapComponent: {},
}));
vi.mock('echarts/renderers', () => ({ SVGRenderer: {}, CanvasRenderer: {} }));

const FLEET: BarListRow[] = [
  { label: '7.4.0', n: 1086, current: true, tip: '7.4.0 · 1,086 agents' },
  { label: '7.3.2', n: 702, tip: '7.3.2 · 702 agents' },
  { label: '6.9.0', n: 1, tip: '6.9.0 · 1 agent' },
];

interface Axis {
  type: string;
  min?: number;
  max?: number;
  z?: number;
  data?: string[];
  axisLabel?: {
    align?: string;
    margin?: number;
    width?: number;
    fontSize?: number;
    color?: string;
    formatter?: (v: string, i: number) => string;
  };
}
interface Band {
  itemStyle: { color: string };
  emphasis: { disabled: boolean; itemStyle?: { color: string } };
  data: number[];
  tooltip: { formatter: (p: unknown) => string };
}
interface Bars {
  type: string;
  silent: boolean;
  barWidth: number;
  barMinHeight?: number;
  yAxisIndex?: number;
  z: number;
  itemStyle: { borderRadius: number | number[]; color?: string };
  data: ({ value: number | null; itemStyle: { color: string } } | number)[];
}
interface Option {
  grid: { left: number; right: number; top: number; bottom: number };
  tooltip: {
    position: (
      point: number[],
      params: unknown,
      dom: unknown,
      rect: unknown,
      size: { contentSize: number[] }
    ) => number[];
  };
  xAxis: Axis[];
  yAxis: Axis[];
  series: (Band & Bars)[];
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;
/** The marks, which is every series after the hover band. */
const marks = (): Bars[] => sent().series.slice(1) as unknown as Bars[];

/**
 * Paint the tone tokens onto the host so they resolve.
 *
 * jsdom resolves a custom property only where a selector matches the element ITSELF. The values
 * are sentinels, not colours: `tokenColor` wraps whatever it finds in `hsl(...)`, so `CRIT` tells
 * the branches apart and keeps a typed-in colour out of a test file.
 */
const paint = (): HTMLStyleElement => {
  const style = document.createElement('style');
  style.textContent =
    '[role="application"]{--mdt-chart-bar: BAR; --mdt-chart-crit: CRIT;' +
    ' --mdt-chart-quiet: QUIET; --mdt-chart-good: GOOD; --mdt-neutral-20: RAIL;}';
  document.head.appendChild(style);
  return style;
};

/**
 * Make the host report a width, which jsdom never does on its own.
 *
 * `clientWidth` is 0 in a layout-less DOM, so without this every test sees the unmeasured
 * fallback and the width-dependent half of the geometry is never run.
 */
const measured = (px: number): (() => void) => {
  const was = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientWidth');
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', {
    configurable: true,
    get: () => px,
  });
  return () => {
    if (was === undefined) delete (HTMLElement.prototype as Record<string, unknown>).clientWidth;
    else Object.defineProperty(HTMLElement.prototype, 'clientWidth', was);
  };
};

beforeEach(() => {
  setOption.mockClear();
  dispatchAction.mockClear();
  /* every render binds another click handler; a stale one belongs to an unmounted chart */
  listen.mockClear();
});

describe('BarList', () => {
  describe('what it draws', () => {
    it('gives every row its own bar, in order', () => {
      render(<BarList rows={FLEET} />);
      expect(marks()[0]?.data.map((d) => (d as { value: number }).value)).toEqual([1086, 702, 1]);
    });

    it('names every row on the axis', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().yAxis[0]?.data).toEqual(['7.4.0', '7.3.2', '6.9.0']);
    });

    /* `.mdt-chart-bar__b` keeps a 2px stub, so a count of 1 against a max of 1,086 still shows. */
    it('keeps a stub so the smallest reading is still visible', () => {
      render(<BarList rows={FLEET} />);
      expect(marks()[0]?.barMinHeight).toBe(2);
    });

    it('says which row is the current one, in the quiet ink', () => {
      render(<BarList rows={FLEET} />);
      const say = sent().yAxis[0]?.axisLabel?.formatter;
      expect(say?.('7.4.0', 0)).toBe('7.4.0 {q|current}');
      expect(say?.('7.3.2', 1)).toBe('7.3.2');
    });

    it('reads "Nothing in this scope." with no rows at all', () => {
      render(<BarList rows={[]} />);
      expect(screen.getByText('Nothing in this scope.')).toBeInTheDocument();
      expect(setOption).not.toHaveBeenCalled();
    });
  });

  describe('the two value columns', () => {
    /* Not one right-aligned phrase: a short share pushed its count left and the counts wandered. */
    it('ends the counts on one edge and starts the shares on another', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().yAxis[1]?.axisLabel?.align).toBe('right');
      expect(sent().yAxis[2]?.axisLabel?.align).toBe('left');
      expect(sent().yAxis[1]?.axisLabel?.margin).toBeLessThan(
        sent().yAxis[2]?.axisLabel?.margin ?? 0
      );
    });

    it('writes the count and its share of the whole', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().yAxis[1]?.axisLabel?.formatter?.('', 0)).toBe('1,086');
      expect(sent().yAxis[2]?.axisLabel?.formatter?.('', 0)).toBe('60.7%');
    });

    /* Both are measured from the host's RIGHT edge, so neither moves when the card does. */
    it('places both columns without reference to the width', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().yAxis[1]?.axisLabel?.margin).toBe(-58);
      expect(sent().yAxis[2]?.axisLabel?.margin).toBe(-52);
    });

    /* An axis draws under a series, and the band IS a series: unlifted, the wash blanked the row. */
    it('lifts every column of text above the hover wash', () => {
      render(<BarList rows={FLEET} />);
      expect([sent().yAxis[0]?.z, sent().yAxis[1]?.z, sent().yAxis[2]?.z]).toEqual([3, 3, 3]);
    });
  });

  describe('the geometry', () => {
    /* The plot is the whole host, and the scale pushes the bars into the middle column — a band
       clipped to a narrower grid washed only the bars, not the row. */
    it('spans the whole host and makes room with the scale instead', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().grid).toEqual({ left: 0, right: 0, top: 0, bottom: 0 });
      expect(sent().xAxis[0]?.min).toBeLessThan(0);
      expect(sent().xAxis[0]?.max).toBeGreaterThan(1086);
    });

    it('starts the label on the row’s own pad', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().yAxis[0]?.axisLabel?.margin).toBe(-8);
      expect(sent().yAxis[0]?.axisLabel?.align).toBe('left');
    });

    /* `minmax(64px, 34%)`: a long label is cut rather than allowed to push the bars right. */
    it('cuts a label that will not fit its column', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().yAxis[0]?.axisLabel?.width).toBeGreaterThan(0);
    });

    /* 34% of the host's CONTENT box, which is the host less its two 8px pads. */
    it('takes a third of a measured host for the labels', () => {
      const undo = measured(1016);
      render(<BarList rows={FLEET} />);
      expect(sent().yAxis[0]?.axisLabel?.width).toBeCloseTo(340, 0); // 0.34 × (1016 − 16)
      undo();
    });

    /* The floor, so the labels do not vanish in a narrow card. */
    it('never narrows the label column past its floor', () => {
      const undo = measured(60);
      render(<BarList rows={FLEET} />);
      expect(sent().yAxis[0]?.axisLabel?.width).toBe(64);
      undo();
    });

    /* The pill goes above the row and centred on it, the way `ChartTip` places its bubble. */
    it('puts the pill above the row it belongs to', () => {
      render(<BarList rows={FLEET} />);
      const at = sent().tooltip.position(
        [0, 0],
        null,
        null,
        { x: 10, y: 60, width: 200, height: 30 },
        { contentSize: [100, 24] }
      );
      expect(at[0]).toBe(60); // 10 + 200/2 − 100/2
      expect(at[1]).toBeLessThan(60);
    });

    /* ECharts hands back no rect when it cannot find the mark; follow the pointer rather than
       throw. */
    it('falls back to the pointer when there is no mark to sit above', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().tooltip.position([7, 9], null, null, null, { contentSize: [100, 24] })).toEqual(
        [7, 9]
      );
    });

    /* A band is a row AND its gap, because ECharts divides the plot into equal bands. */
    it('is one gap taller than the list, and takes it back at the ends', () => {
      const { container } = render(<BarList rows={FLEET} />);
      const host = container.querySelector<HTMLElement>('[role="application"]');
      expect(host?.style.height).toBe('90px'); // 3 × (28 + 2)
      expect(host?.style.marginBlock).toBe('-1px');
    });

    it('gives a tracked list the wider gap', () => {
      const { container } = render(<BarList rows={FLEET} track />);
      const host = container.querySelector<HTMLElement>('[role="application"]');
      expect(host?.style.height).toBe('102px'); // 3 × (28 + 6)
      expect(host?.style.marginBlock).toBe('-3px');
    });
  });

  describe('the colours', () => {
    it('gives the current row the good green and the rest the chart blue', () => {
      const style = paint();
      render(<BarList rows={FLEET} />);
      const inks = marks()[0]?.data.map(
        (d) => (d as { itemStyle: { color: string } }).itemStyle.color
      );
      expect(inks).toEqual(['hsl(GOOD)', 'hsl(BAR)', 'hsl(BAR)']);
      style.remove();
    });

    it('lets a row name its own tone instead', () => {
      const style = paint();
      render(
        <BarList
          rows={[
            { label: 'a', n: 1, tip: 'a', tone: 'crit' },
            { label: 'b', n: 2, tip: 'b', tone: 'quiet' },
          ]}
        />
      );
      const inks = marks()[0]?.data.map(
        (d) => (d as { itemStyle: { color: string } }).itemStyle.color
      );
      expect(inks).toEqual(['hsl(CRIT)', 'hsl(QUIET)']);
      style.remove();
    });
  });

  describe('the track', () => {
    it('is absent unless asked for, and the bar is rounded at its data end only', () => {
      render(<BarList rows={FLEET} />);
      expect(marks()).toHaveLength(1);
      expect(marks()[0]?.barWidth).toBe(8);
      expect(marks()[0]?.itemStyle.borderRadius).toEqual([0, 4, 4, 0]);
    });

    /* NOT `showBackground`, which paints across the whole axis — and the axis is the whole host. */
    it('lays a rail reaching exactly as far as the longest bar', () => {
      const style = paint();
      render(<BarList rows={FLEET} track />);
      const rail = marks()[0];
      expect(rail?.data).toEqual([1086, 1086, 1086]);
      expect(rail?.itemStyle.color).toBe('hsl(RAIL)');
      expect(rail?.barWidth).toBe(12);
      /* its own category axis, or two bar series divide the band between them */
      expect(rail?.yAxisIndex).toBe(4);
      style.remove();
    });

    it('rounds a tracked bar all round, at the track’s height', () => {
      render(<BarList rows={FLEET} track />);
      expect(marks()[1]?.barWidth).toBe(12);
      expect(marks()[1]?.itemStyle.borderRadius).toBe(4);
    });

    /* `[data-zero]` drops the stub on a track: an empty rail already says "none". */
    it('leaves a rail empty rather than seeding it with a stub', () => {
      render(<BarList rows={[{ label: 'a', n: 0, tip: 'a' }]} track />);
      expect((marks()[1]?.data[0] as { value: number | null }).value).toBeNull();
    });

    it('keeps the stub when there is no rail to read', () => {
      render(<BarList rows={[{ label: 'a', n: 0, tip: 'a' }]} />);
      expect((marks()[0]?.data[0] as { value: number | null }).value).toBe(0);
    });
  });

  describe('the hover', () => {
    it('says the caller’s own words for a row', () => {
      render(<BarList rows={FLEET} />);
      const band = sent().series[0];
      expect(band?.tooltip.formatter({ dataIndex: 0 })).toBe('7.4.0 · 1,086 agents');
      expect(band?.tooltip.formatter({ dataIndex: 2 })).toBe('6.9.0 · 1 agent');
    });

    it('has a band per row, the full width', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().series[0]?.data).toEqual([1, 1, 1]);
    });

    /* Every formatter is handed an index by ECharts, not by us; an index past the end must come
       back empty rather than throw inside a redraw. */
    it('says nothing for a row that is not there', () => {
      render(<BarList rows={FLEET} />);
      expect(sent().series[0]?.tooltip.formatter({ dataIndex: 9 })).toBe('');
      expect(sent().series[0]?.tooltip.formatter({})).toBe('7.4.0 · 1,086 agents');
      expect(sent().yAxis[1]?.axisLabel?.formatter?.('', 9)).toBe('0');
      expect(sent().yAxis[2]?.axisLabel?.formatter?.('', 9)).toBe('');
      expect(sent().yAxis[0]?.axisLabel?.formatter?.('x', 9)).toBe('x');
    });

    /* Two live marks would hover twice, in two places, worded differently. */
    it('leaves the bars silent, so only the band answers', () => {
      render(<BarList rows={FLEET} />);
      expect(marks().every((m) => m.silent)).toBe(true);
    });

    it('washes the row it is on', () => {
      const style = paint();
      render(<BarList rows={FLEET} />);
      expect(sent().series[0]?.emphasis.disabled).toBe(false);
      style.remove();
    });

    /* The rail under every bar already marks the row; a second wash on it is one too many. */
    it('does not wash a row that already has a rail', () => {
      render(<BarList rows={FLEET} track />);
      expect(sent().series[0]?.emphasis.disabled).toBe(true);
    });
  });

  describe('the keyboard', () => {
    it('walks the rows and shows the band', async () => {
      render(<BarList rows={FLEET} />);
      screen.getByRole('application').focus();
      await userEvent.keyboard('{ArrowDown}');
      expect(dispatchAction).toHaveBeenCalledWith({
        type: 'showTip',
        seriesIndex: 0,
        dataIndex: 0,
      });
    });

    it('opens the row it is on', async () => {
      const onPick = vi.fn();
      render(<BarList rows={[{ ...FLEET[0], onPick } as BarListRow, ...FLEET.slice(1)]} />);
      screen.getByRole('application').focus();
      await userEvent.keyboard('{ArrowDown}{Enter}');
      expect(onPick).toHaveBeenCalledTimes(1);
    });

    /* The original's marks are buttons, so a pointer has to be able to press one too. */
    it('opens the row a pointer clicks', () => {
      const onPick = vi.fn();
      render(<BarList rows={[{ ...FLEET[0], onPick } as BarListRow, ...FLEET.slice(1)]} />);
      clickMark(0, 0);
      expect(onPick).toHaveBeenCalledTimes(1);
    });

    /* Most rows have no `onPick`; choosing one must be a no-op rather than a throw. */
    it('opens nothing on a row that has nowhere to go', async () => {
      render(<BarList rows={FLEET} />);
      const el = screen.getByRole('application');
      el.focus();
      await userEvent.keyboard('{ArrowDown}{Enter}');
      expect(el).toBeInTheDocument();
    });
  });

  describe('what it says', () => {
    it('reads every row aloud', () => {
      render(<BarList rows={FLEET} />);
      expect(screen.getByRole('application')).toHaveAccessibleName(
        '7.4.0 1,086, 7.3.2 702, 6.9.0 1'
      );
    });
  });

  describe('the rest of its contract', () => {
    it('forwards a ref to the wrap, as the original does', () => {
      const ref = createRef<HTMLDivElement>();
      render(<BarList rows={FLEET} ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
      expect(ref.current).toHaveClass('mdt-chart-bars');
    });

    it('forwards a ref even with no rows', () => {
      const ref = createRef<HTMLDivElement>();
      render(<BarList rows={[]} ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('keeps a className alongside its own', () => {
      const { container } = render(<BarList rows={FLEET} className="mine" track />);
      const wrap = container.firstElementChild;
      expect(wrap).toHaveClass('mine');
      expect(wrap).toHaveClass('mdt-chart-bars');
      expect(wrap).toHaveClass('mdt-chart-bars--track');
    });

    it('keeps a className on the empty state too', () => {
      const { container } = render(<BarList rows={[]} className="mine" />);
      expect(container.firstElementChild).toHaveClass('mine');
    });

    /* The margins must stay INSIDE the wrap; through a plain parent they collapse out of it. */
    it('wraps the chart in a block formatting context', () => {
      const { container } = render(<BarList rows={FLEET} />);
      expect((container.firstElementChild as HTMLElement).style.display).toBe('flow-root');
    });
  });
});
