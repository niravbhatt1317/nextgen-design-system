import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { ColumnChart } from './ColumnChart';
import type { ColumnChartColumn } from '../Chart/Chart.types';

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

const init = vi.fn();
const setOption = vi.fn();
const dispatchAction = vi.fn();
vi.mock('echarts/core', () => ({
  use: vi.fn(),
  init: (...args: unknown[]) => {
    init(...args);
    return { setOption, resize: vi.fn(), dispose: vi.fn(), dispatchAction, on: listen };
  },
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

const COLS: ColumnChartColumn[] = [
  { label: 'Under 1h', n: 0, tip: 'Under 1h silent · 0 agents' },
  { label: '1–6h', n: 4, tip: '1–6h silent · 4 agents' },
  { label: '1–2 days', n: 18, tip: '1–2 days silent · 18 agents', tone: 'crit' },
];

interface Band {
  data: number[];
  tooltip: { formatter: (p: unknown) => string };
}
interface Bars {
  silent: boolean;
  barCategoryGap: string;
  barMaxWidth?: number;
  barMinHeight: number;
  itemStyle: { borderRadius: number[] };
  label: { fontSize: number };
  data: { value: number; itemStyle: { color: string }; label: { fontWeight: number } }[];
}
interface Marker {
  markLine: { data: { xAxis: number }[]; label: { formatter: string } };
}
interface Option {
  grid: { top: number };
  xAxis: { type: string; data?: string[]; max?: number }[];
  series: [Band, Bars, Marker?];
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;

/**
 * Paint the tone tokens onto the host so they resolve.
 *
 * jsdom resolves a custom property only where a selector matches the element ITSELF, and with
 * none painted every tone comes back as the same empty string. The values are sentinels, not
 * colours: `tokenColor` wraps whatever it finds in `hsl(...)`, so `CRIT` is enough to tell the
 * branches apart and keeps a typed-in colour out of a test file.
 */
const paint = (): HTMLStyleElement => {
  const style = document.createElement('style');
  style.textContent =
    '[role="application"]{--mdt-chart-bar: BAR; --mdt-chart-crit: CRIT; --mdt-chart-quiet: QUIET;}';
  document.head.appendChild(style);
  return style;
};

beforeEach(() => {
  setOption.mockClear();
  dispatchAction.mockClear();
  /* every render binds another click handler; a stale one belongs to an unmounted chart */
  listen.mockClear();
});

describe('ColumnChart', () => {
  describe('what it draws', () => {
    it('gives every column its own bar, in order', () => {
      render(<ColumnChart cols={COLS} />);
      expect(sent().series[1].data.map((d) => d.value)).toEqual([0, 4, 18]);
    });

    it('names every column on the axis', () => {
      render(<ColumnChart cols={COLS} />);
      expect(sent().xAxis[0].data).toEqual(['Under 1h', '1–6h', '1–2 days']);
    });

    /* A bar of height 0 has nothing to draw, and the original disables its column. A minimum
       height keeps a mark there to see. */
    it('still draws a mark for a reading of zero', () => {
      render(<ColumnChart cols={COLS} />);
      expect(sent().series[1].barMinHeight).toBe(2);
    });

    /* `[data-zero]` in the stylesheet: a count of nothing goes quiet rather than shouting. */
    it('drops a zero count to the lighter weight', () => {
      render(<ColumnChart cols={COLS} />);
      const weights = sent().series[1].data.map((d) => d.label.fontWeight);
      expect(weights).toEqual([500, 600, 600]);
    });

    it('fills its card when asked, with wider gaps and a capped column', () => {
      render(<ColumnChart cols={COLS} fill />);
      expect(sent().series[1].barCategoryGap).toBe('28%');
      expect(sent().series[1].barMaxWidth).toBe(64);
      expect(sent().series[1].label.fontSize).toBe(14);
    });

    it('is tighter and smaller when it does not', () => {
      render(<ColumnChart cols={COLS} />);
      expect(sent().series[1].barCategoryGap).toBe('12%');
      expect(sent().series[1].barMaxWidth).toBeUndefined();
      expect(sent().series[1].label.fontSize).toBe(12);
    });
  });

  describe('the colours', () => {
    /* A column may name its own tone; otherwise it takes the chart's. */
    it('gives each column the tone it asks for, and the chart’s otherwise', () => {
      const style = paint();
      render(
        <ColumnChart
          cols={[
            { label: 'a', n: 1, tip: 'a', tone: 'quiet' },
            { label: 'b', n: 2, tip: 'b', tone: 'bar' },
            { label: 'c', n: 3, tip: 'c', tone: 'crit' },
            { label: 'd', n: 4, tip: 'd' },
          ]}
        />
      );
      const inks = sent().series[1].data.map((d) => d.itemStyle.color);
      expect(inks).toEqual(['hsl(QUIET)', 'hsl(BAR)', 'hsl(CRIT)', 'hsl(BAR)']);
      style.remove();
    });

    it('paints every untoned column in the danger red when the chart says so', () => {
      const style = paint();
      render(<ColumnChart cols={[{ label: 'a', n: 1, tip: 'a' }]} tone="crit" />);
      expect(sent().series[1].data[0]?.itemStyle.color).toBe('hsl(CRIT)');
      style.remove();
    });
  });

  describe('the marker', () => {
    it('is absent unless asked for, and the strip above goes to the plot', () => {
      render(<ColumnChart cols={COLS} />);
      expect(sent().series).toHaveLength(2);
      expect(sent().grid.top).toBe(4);
    });

    /* The word and the tallest column's count cannot share a strip, so a marked chart keeps one
       for the word. */
    it('keeps a strip for its word when there is one', () => {
      render(<ColumnChart cols={COLS} marker={{ at: 2, label: '1 day' }} />);
      expect(sent().grid.top).toBe(20);
    });

    /* A category axis snaps a line to the nearest column and draws through the bar; a value axis
       spanning 0..n puts it on the boundary. */
    it('rides a value axis so it lands between two columns', () => {
      render(<ColumnChart cols={COLS} marker={{ at: 2, label: '1 day' }} />);
      expect(sent().xAxis[1]).toMatchObject({ type: 'value', max: 3 });
      expect(sent().series[2]?.markLine.data).toEqual([{ xAxis: 2 }]);
      expect(sent().series[2]?.markLine.label.formatter).toBe('1 day');
    });
  });

  describe('the hover', () => {
    /* The band answers for the whole category, so a column reading zero is still reachable. */
    it('says the caller’s own words for a column', () => {
      render(<ColumnChart cols={COLS} />);
      const band = sent().series[0];
      expect(band.tooltip.formatter({ dataIndex: 0 })).toBe('Under 1h silent · 0 agents');
      expect(band.tooltip.formatter({ dataIndex: 2 })).toBe('1–2 days silent · 18 agents');
    });

    it('has a band per column, the full height', () => {
      render(<ColumnChart cols={COLS} />);
      expect(sent().series[0].data).toEqual([1, 1, 1]);
    });

    /* Two live marks would hover twice, in two places, worded differently. */
    it('leaves the bars silent, so only the band answers', () => {
      render(<ColumnChart cols={COLS} />);
      expect(sent().series[1].silent).toBe(true);
    });
  });

  describe('the keyboard', () => {
    it('walks the columns and shows the band', async () => {
      render(<ColumnChart cols={COLS} />);
      screen.getByRole('application').focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(dispatchAction).toHaveBeenCalledWith({
        type: 'showTip',
        seriesIndex: 0,
        dataIndex: 0,
      });
    });

    it('opens the column it is on', async () => {
      const onPick = vi.fn();
      render(<ColumnChart cols={[{ ...COLS[0], onPick }, COLS[1], COLS[2]]} />);
      screen.getByRole('application').focus();
      await userEvent.keyboard('{ArrowRight}{Enter}');
      expect(onPick).toHaveBeenCalledTimes(1);
    });

    /* The original's marks are buttons, so a pointer has to be able to press one too. */
    it('opens the column a pointer clicks', () => {
      const onPick = vi.fn();
      render(<ColumnChart cols={[{ ...COLS[0], onPick }, COLS[1], COLS[2]]} />);
      clickMark(0, 0);
      expect(onPick).toHaveBeenCalledTimes(1);
    });

    /* Most columns have no `onPick`; choosing one must be a no-op rather than a throw. */
    it('opens nothing on a column that has nowhere to go', async () => {
      render(<ColumnChart cols={COLS} />);
      const el = screen.getByRole('application');
      el.focus();
      await userEvent.keyboard('{ArrowRight}{Enter}');
      expect(el).toBeInTheDocument();
    });
  });

  describe('what it says', () => {
    it('reads every column aloud', () => {
      render(<ColumnChart cols={COLS} />);
      expect(screen.getByRole('application')).toHaveAccessibleName(
        'Under 1h 0, 1–6h 4, 1–2 days 18'
      );
    });

    it('names the marker in what it says', () => {
      render(<ColumnChart cols={COLS} marker={{ at: 2, label: '1 day' }} />);
      expect(screen.getByRole('application')).toHaveAccessibleName(
        'Under 1h 0, 1–6h 4, 1–2 days 18, with 1 day marked'
      );
    });
  });

  describe('the rest of its contract', () => {
    it('forwards a ref', () => {
      const ref = createRef<HTMLDivElement>();
      render(<ColumnChart cols={COLS} ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('keeps a className alongside its own', () => {
      render(<ColumnChart cols={COLS} className="mine" />);
      const el = screen.getByRole('application');
      expect(el).toHaveClass('mine');
      expect(el).toHaveClass('mdt-chart-columns');
    });

    it('copes with no columns at all', () => {
      render(<ColumnChart cols={[]} />);
      expect(sent().series[1].data).toEqual([]);
    });
  });
});
