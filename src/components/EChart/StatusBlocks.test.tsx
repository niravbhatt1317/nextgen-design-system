import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { StatusBlocks } from './StatusBlocks';
import type { StatusBlock } from '../Chart/Chart.types';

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

/** Green, green, amber, red — one of each band, so every branch of the tone has a block. */
const BLOCKS: StatusBlock[] = [
  { label: '00:00–00:30', value: 99.4 },
  { label: '00:30–01:00', value: 98.0 },
  { label: '01:00–01:30', value: 96.5 },
  { label: 'Now', value: 95.7 },
];
const many = (n: number): StatusBlock[] =>
  Array.from({ length: n }, (_, i) => ({ label: `p${String(i)}`, value: 99 }));
const AXIS = ['24h ago', '12h ago', 'Now'];
const LABEL = 'Agents sending data, the last 24 hours';

interface Option {
  grid: { top: number; bottom: number };
  xAxis: { data: string[] };
  yAxis: { max: number };
  tooltip: { formatter: (p: unknown) => string };
  series: {
    barCategoryGap: string;
    itemStyle: { borderRadius: number };
    emphasis: { disabled: boolean; itemStyle: { borderColor: string; borderWidth: number } };
    data: { value: number; itemStyle: { color: string } }[];
  }[];
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;
const inks = (): string[] => sent().series[0]?.data.map((d) => d.itemStyle.color) ?? [];

/**
 * Paint the tone tokens onto the host so they resolve.
 *
 * Sentinels rather than colours: `tokenColor` wraps whatever it finds in `hsl(...)`, so `GOOD`
 * tells the three bands apart and keeps a typed-in colour out of a test file.
 */
const paint = (): HTMLStyleElement => {
  const style = document.createElement('style');
  style.textContent =
    '[role="application"]{--mdt-chart-good: GOOD; --mdt-chart-warn: WARN; --mdt-chart-crit: CRIT;}';
  document.head.appendChild(style);
  return style;
};

/** Make the host report a width, which jsdom never does on its own. */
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

const show = (extra: Record<string, unknown> = {}) =>
  render(<StatusBlocks blocks={BLOCKS} axis={AXIS} label={LABEL} {...extra} />);

beforeEach(() => {
  setOption.mockClear();
  dispatchAction.mockClear();
  /* every render binds another click handler; a stale one belongs to an unmounted chart */
  listen.mockClear();
});

describe('StatusBlocks', () => {
  describe('what it draws', () => {
    it('gives every period its own block, in order', () => {
      show();
      expect(sent().xAxis.data).toEqual(BLOCKS.map((b) => b.label));
    });

    /* The reading is carried by COLOUR, not by size: every block fills the row. */
    it('draws every block the full height, whatever it reads', () => {
      show();
      expect(sent().series[0]?.data.map((d) => d.value)).toEqual([1, 1, 1, 1]);
      expect(sent().yAxis.max).toBe(1);
    });

    it('colours each block by the band its reading falls in', () => {
      const style = paint();
      show();
      expect(inks()).toEqual(['hsl(GOOD)', 'hsl(GOOD)', 'hsl(WARN)', 'hsl(CRIT)']);
      style.remove();
    });

    it('moves the bands when the caller moves them', () => {
      const style = paint();
      show({ good: 99, warn: 98 });
      expect(inks()).toEqual(['hsl(GOOD)', 'hsl(WARN)', 'hsl(CRIT)', 'hsl(CRIT)']);
      style.remove();
    });

    it('draws nothing at all with no periods', () => {
      const { container } = render(<StatusBlocks blocks={[]} axis={AXIS} label={LABEL} />);
      expect(container).toBeEmptyDOMElement();
    });
  });

  describe('the gaps', () => {
    /* The stylesheet gaps blocks by a NUMBER; the engine gaps them by a share of the band. One is
       the other times the block count over the width, which is why this chart needs measuring. */
    it('turns its 4px gap into a share of the band', () => {
      const undo = measured(400);
      show();
      expect(sent().series[0]?.barCategoryGap).toBe('4%'); // 4px × 4 blocks ÷ 400
      undo();
    });

    /* `.mdt-chart-blocks--dense` closes the gaps past 60 blocks. */
    it('closes the gaps on a crowded row', () => {
      const undo = measured(600);
      render(<StatusBlocks blocks={many(90)} axis={AXIS} label={LABEL} />);
      expect(sent().series[0]?.barCategoryGap).toBe('30%'); // 2px × 90 ÷ 600
      undo();
    });

    it('stays at the wider gap right up to the limit', () => {
      const undo = measured(600);
      render(<StatusBlocks blocks={many(60)} axis={AXIS} label={LABEL} />);
      expect(sent().series[0]?.barCategoryGap).toBe('40%'); // 4px × 60 ÷ 600
      undo();
    });
  });

  describe('the geometry', () => {
    /* The plot is wider than the row by one gap and taller by two rings, and gives both back at
       the edges, so the chart still occupies the 36px the CSS row did. */
    it('takes back the room the ring and the end gaps need', () => {
      const { container } = render(<StatusBlocks blocks={BLOCKS} axis={AXIS} label={LABEL} />);
      const host = container.querySelector<HTMLElement>('[role="application"]');
      expect(host?.style.height).toBe('40px'); // 36 + 2 × 2
      expect(host?.style.marginBlock).toBe('-2px');
      expect(host?.style.marginInline).toBe('-2px'); // half of the 4px gap
      expect(host?.style.width).toBe('auto');
    });

    it('pulls in by half the tighter gap on a crowded row', () => {
      const { container } = render(<StatusBlocks blocks={many(90)} axis={AXIS} label={LABEL} />);
      expect(container.querySelector<HTMLElement>('[role="application"]')?.style.marginInline).toBe(
        '-1px'
      );
    });

    /* A ring is a stroke centred on its edge, so half of it falls outside the block. */
    it('leaves the plot room for the ring on both sides', () => {
      show();
      expect(sent().grid.top).toBe(2);
      expect(sent().grid.bottom).toBe(2);
    });

    /* Through a plain parent the chart's negative margins collapse OUT and move the row. */
    it('keeps the row a block formatting context, at the height it always was', () => {
      const { container } = render(<StatusBlocks blocks={BLOCKS} axis={AXIS} label={LABEL} />);
      const row = container.querySelector<HTMLElement>('[style*="flow-root"]');
      expect(row?.style.height).toBe('36px');
    });
  });

  describe('the words around it', () => {
    it('names the three bands in the legend', () => {
      show();
      expect(screen.getByText(/98% or more/)).toBeInTheDocument();
      expect(screen.getByText(/96–98%/)).toBeInTheDocument();
      expect(screen.getByText(/Under 96%/)).toBeInTheDocument();
    });

    it('writes the axis words under the row', () => {
      show();
      AXIS.forEach((x) => {
        expect(screen.getByText(x)).toBeInTheDocument();
      });
    });

    it('names the lowest period and how many fell short', () => {
      show();
      expect(screen.getByText(/Lowest 95.7% · Now · 2 of 4 blocks under 98%/)).toBeInTheDocument();
    });

    /* The dip is usually mid-history, not at the end — the note has to find it rather than take
       the last one it was seeded with. */
    it('finds the lowest period when it is not the latest', () => {
      render(
        <StatusBlocks
          blocks={[
            { label: '00:00', value: 99.1 },
            { label: '01:00', value: 94.2 },
            { label: 'Now', value: 98.6 },
          ]}
          axis={AXIS}
          label={LABEL}
        />
      );
      expect(
        screen.getByText(/Lowest 94.2% · 01:00 · 1 of 3 blocks under 98%/)
      ).toBeInTheDocument();
    });

    it('takes a control at the right of the legend row', () => {
      show({ control: <button type="button">Last 24h</button> });
      expect(screen.getByRole('button', { name: 'Last 24h' })).toBeInTheDocument();
    });

    /* The legend, the axis and the note are siblings of the row, not part of the chart — they
       stay DOM a screen reader can read and a browser can find. */
    it('leaves all three outside the chart', () => {
      show();
      const chart = screen.getByRole('application');
      expect(chart).not.toHaveTextContent('Lowest');
      expect(chart).not.toHaveTextContent('24h ago');
    });
  });

  describe('the hover', () => {
    it('says the period, its reading and what it counts', () => {
      show({ what: 'sending data' });
      expect(sent().tooltip.formatter({ dataIndex: 3 })).toBe('Now · 95.7% sending data');
    });

    it('leaves the words off when there is nothing to call them', () => {
      show();
      expect(sent().tooltip.formatter({ dataIndex: 0 })).toBe('00:00–00:30 · 99.4%');
    });

    it('says nothing for a period that is not there', () => {
      show();
      expect(sent().tooltip.formatter({ dataIndex: 9 })).toBe('');
    });

    /* ECharts hands the formatter whatever it has; an index it did not supply means the first. */
    it('falls back to the first period when it is handed no index', () => {
      show();
      expect(sent().tooltip.formatter({})).toBe('00:00–00:30 · 99.4%');
    });

    /* A wash would be invisible behind a block that already fills its band, so the hovered one is
       RINGED, as `.mdt-chart-block:hover` rings it. */
    it('rings the block it is on rather than washing it', () => {
      const style = paint();
      show();
      expect(sent().series[0]?.emphasis.disabled).toBe(false);
      expect(sent().series[0]?.emphasis.itemStyle.borderWidth).toBe(2);
      style.remove();
    });
  });

  describe('the keyboard', () => {
    /* The original gives every block its own tab stop — a 90-block history is 90 stops to get
       past. Here the chart is one stop and the arrows walk the periods inside it. */
    it('is one stop, and the arrows walk the periods', async () => {
      show();
      screen.getByRole('application').focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(dispatchAction).toHaveBeenCalledWith({
        type: 'showTip',
        seriesIndex: 0,
        dataIndex: 0,
      });
    });
  });

  describe('the rest of its contract', () => {
    it('reads the lowest and the latest aloud', () => {
      show();
      expect(screen.getByRole('application')).toHaveAccessibleName(
        `${LABEL}: lowest 95.7%, now 95.7%`
      );
    });

    it('forwards a ref', () => {
      const ref = createRef<HTMLDivElement>();
      render(<StatusBlocks blocks={BLOCKS} axis={AXIS} label={LABEL} ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('keeps a className alongside its own', () => {
      const { container } = render(
        <StatusBlocks blocks={BLOCKS} axis={AXIS} label={LABEL} className="mine" />
      );
      expect(container.firstElementChild).toHaveClass('mine');
      expect(container.firstElementChild).toHaveClass('mdt-chart-blocks-wrap');
    });
  });
});
