import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { LineChart, BarChart } from './SeriesChart';
import type { ChartSeries } from './SeriesChart.types';

/* Same reasoning as EChart.test.tsx: the engine is mocked because jsdom gives every box a zero
   size and cannot measure SVG. What is worth asserting here is the OPTION these components build
   from a caller's data — which is the whole of what they add over the primitive. */
const init = vi.fn();
const setOption = vi.fn();

vi.mock('echarts/core', () => ({
  use: vi.fn(),
  init: (...args: unknown[]) => {
    init(...args);
    return { setOption, resize: vi.fn(), dispose: vi.fn() };
  },
}));
vi.mock('echarts/charts', () => ({
  BarChart: {},
  HeatmapChart: {},
  LineChart: {},
  PieChart: {},
  ScatterChart: {},
}));
vi.mock('echarts/components', () => ({
  DataZoomComponent: {},
  GridComponent: {},
  LegendComponent: {},
  MarkLineComponent: {},
  TooltipComponent: {},
  VisualMapComponent: {},
}));
vi.mock('echarts/renderers', () => ({ SVGRenderer: {}, CanvasRenderer: {} }));

interface Option {
  series: {
    name: string;
    type: string;
    data: unknown[];
    stack?: string;
    lineStyle?: { color: string };
    itemStyle?: { color: string; borderRadius?: number[] };
    areaStyle?: unknown;
  }[];
  legend: { show?: boolean };
  xAxis: { type: string; data?: string[] };
  yAxis: { type: string };
  dataZoom?: unknown[];
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;

const points = (ys: (number | null)[]) => ys.map((y, i) => ({ x: `t${String(i)}`, y }));
const ONE: ChartSeries[] = [{ name: 'Ticketing', points: points([1, 2, 3]) }];
const TWO: ChartSeries[] = [...ONE, { name: 'Identity', points: points([3, 2, 1]) }];

/* jsdom resolves a custom property only where a selector matches the element ITSELF — it never
   inherits one down the tree — so the tokens are painted straight onto the chart's own host. */
let tokens: HTMLStyleElement;
beforeEach(() => {
  vi.clearAllMocks();
  tokens = document.createElement('style');
  tokens.textContent = `[role="img"]{
    ${Array.from({ length: 8 }, (_, i) => `--mdt-chart-categorical-${String(i + 1)}: ${String(i * 11)} 50% 50%;`).join('')}
    --mdt-chart-neutral: 0 0% 60%; --mdt-chart-good: 150 73% 29%;
    --mdt-chart-warn: 42 76% 49%; --mdt-chart-crit: 354 64% 47%;}`;
  document.head.appendChild(tokens);
});
afterEach(() => {
  tokens.remove();
});

describe('LineChart', () => {
  describe('rendering', () => {
    it('draws a line series per series it is given', () => {
      render(<LineChart series={TWO} spoken="two services" />);
      expect(sent().series).toHaveLength(2);
      expect(sent().series[0]).toMatchObject({ name: 'Ticketing', type: 'line' });
    });

    it('is labelled for a screen reader', () => {
      render(<LineChart series={ONE} spoken="Response time over twelve hours" />);
      expect(
        screen.getByRole('img', { name: 'Response time over twelve hours' })
      ).toBeInTheDocument();
    });

    it('takes the x values as categories by default', () => {
      render(<LineChart series={ONE} spoken="x" />);
      expect(sent().xAxis).toMatchObject({ type: 'category', data: ['t0', 't1', 't2'] });
    });

    it('spaces readings by when they happened on a time axis', () => {
      render(
        <LineChart
          xType="time"
          spoken="x"
          series={[{ name: 'a', points: [{ x: new Date('2026-12-11T00:00:00Z'), y: 4 }] }]}
        />
      );
      expect(sent().xAxis.type).toBe('time');
      expect(sent().series[0].data[0]).toEqual([Date.parse('2026-12-11T00:00:00Z'), 4]);
    });

    it('keeps a gap where a reading is missing rather than drawing through it', () => {
      render(<LineChart series={[{ name: 'a', points: points([1, null, 3]) }]} spoken="x" />);
      expect(sent().series[0].data).toEqual([1, null, 3]);
    });

    it('adds a wash under the line only when asked', () => {
      render(<LineChart series={ONE} spoken="x" />);
      expect(sent().series[0].areaStyle).toBeUndefined();
      vi.clearAllMocks();
      render(<LineChart series={ONE} spoken="x" area />);
      expect(sent().series[0].areaStyle).toBeDefined();
    });

    it('adds a zoom brush only when asked', () => {
      render(<LineChart series={ONE} spoken="x" />);
      expect(sent().dataZoom).toBeUndefined();
      vi.clearAllMocks();
      render(<LineChart series={ONE} spoken="x" zoom />);
      expect(sent().dataZoom).toHaveLength(1);
    });
  });

  describe('the legend', () => {
    it('shows one for more than a single series', () => {
      render(<LineChart series={TWO} spoken="x" />);
      expect(sent().legend.show).not.toBe(false);
    });

    /* One series needs no legend box: the title already names it. */
    it('leaves it off for a single series', () => {
      render(<LineChart series={ONE} spoken="x" />);
      expect(sent().legend.show).toBe(false);
    });

    it('can be forced on', () => {
      render(<LineChart series={ONE} spoken="x" legend />);
      expect(sent().legend.show).not.toBe(false);
    });
  });

  describe('nothing to draw', () => {
    it('says so instead of drawing an empty pair of axes', () => {
      render(<LineChart series={[]} spoken="x" />);
      expect(screen.getByText('Nothing in this scope.')).toBeInTheDocument();
      expect(init).not.toHaveBeenCalled();
    });

    it('says so when every series is empty', () => {
      render(<LineChart series={[{ name: 'a', points: [] }]} spoken="x" />);
      expect(screen.getByText('Nothing in this scope.')).toBeInTheDocument();
    });

    it('takes the caller’s own words', () => {
      render(<LineChart series={[]} spoken="x" empty="No agents in this zone." />);
      expect(screen.getByText('No agents in this zone.')).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('forwards a ref', () => {
      const ref = createRef<HTMLDivElement>();
      render(<LineChart series={ONE} spoken="x" ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('forwards a ref on the empty state too', () => {
      const ref = createRef<HTMLDivElement>();
      render(<LineChart series={[]} spoken="x" ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });
});

describe('BarChart', () => {
  it('draws a bar series per series', () => {
    render(<BarChart series={TWO} spoken="x" />);
    expect(sent().series).toHaveLength(2);
    expect(sent().series[0].type).toBe('bar');
  });

  it('stands the series side by side unless stacked', () => {
    render(<BarChart series={TWO} spoken="x" />);
    expect(sent().series[0].stack).toBeUndefined();
    vi.clearAllMocks();
    render(<BarChart series={TWO} spoken="x" stacked />);
    expect(sent().series[0].stack).toBe('all');
  });

  it('rounds the data end upward when vertical', () => {
    render(<BarChart series={ONE} spoken="x" />);
    expect(sent().series[0].itemStyle?.borderRadius).toEqual([4, 4, 0, 0]);
  });

  it('turns the categories down the side and rounds rightward when horizontal', () => {
    render(<BarChart series={ONE} spoken="x" horizontal />);
    expect(sent().yAxis.type).toBe('category');
    expect(sent().xAxis.type).toBe('value');
    expect(sent().series[0].itemStyle?.borderRadius).toEqual([0, 4, 4, 0]);
  });

  it('says so when there is nothing to draw', () => {
    render(<BarChart series={[]} spoken="x" />);
    expect(screen.getByText('Nothing in this scope.')).toBeInTheDocument();
  });
});

describe('colour', () => {
  /* A series that carries a verdict wears a status colour; one that is merely the third thing on
     the chart must not, or red stops meaning "bad". */
  it('lets a series ask for a verdict colour', () => {
    render(
      <BarChart series={[{ name: 'Failed', points: points([1]), tone: 'crit' }]} spoken="x" />
    );
    expect(sent().series[0].itemStyle?.color).toBe('hsl(354, 64%, 47%)');
  });

  it('assigns identity colours in token order', () => {
    render(<BarChart series={TWO} spoken="x" />);
    expect(sent().series[0].itemStyle?.color).toBe('hsl(0, 50%, 50%)');
    expect(sent().series[1].itemStyle?.color).toBe('hsl(11, 50%, 50%)');
  });

  /* Never cycled: two things in one colour is a wrong answer rather than a missing one. */
  it('warns and goes grey past the eighth identity colour instead of starting over', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const nine: ChartSeries[] = Array.from({ length: 9 }, (_, i) => ({
      name: `s${String(i)}`,
      points: points([i + 1]),
    }));
    render(<BarChart series={nine} spoken="x" />);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('9 series'));
    expect(sent().series[0].itemStyle?.color).toBe('hsl(0, 50%, 50%)');
    expect(sent().series[8].itemStyle?.color).toBe('hsl(0, 0%, 60%)');
    warn.mockRestore();
  });
});

describe('the unit', () => {
  interface Formatters {
    yAxis: { axisLabel: { formatter: (v: number) => string } };
    tooltip: { valueFormatter: (v: number | null) => string };
  }
  const fmt = (): Formatters => setOption.mock.calls[0][0] as Formatters;

  it('follows every number on the value axis', () => {
    render(<LineChart series={ONE} spoken="x" unit="ms" />);
    expect(fmt().yAxis.axisLabel.formatter(250)).toBe('250ms');
  });

  it('follows every number in the hover', () => {
    render(<LineChart series={ONE} spoken="x" unit="%" />);
    expect(fmt().tooltip.valueFormatter(98.2)).toBe('98.2%');
  });

  it('is left off where there is none', () => {
    render(<LineChart series={ONE} spoken="x" />);
    expect(fmt().yAxis.axisLabel.formatter(12)).toBe('12');
  });

  /* A gap reads as nothing at all, not as "null" and not as a zero. */
  it('writes a missing reading as nothing', () => {
    render(<LineChart series={ONE} spoken="x" unit="ms" />);
    expect(fmt().tooltip.valueFormatter(null)).toBe('');
  });

  it('follows the numbers on a bar chart too', () => {
    render(<BarChart series={ONE} spoken="x" unit="MB" />);
    expect(fmt().tooltip.valueFormatter(40)).toBe('40MB');
    expect(fmt().yAxis.axisLabel.formatter(40)).toBe('40MB');
  });
});

describe('the rest of the props', () => {
  interface Shape {
    series: { smooth?: boolean; lineStyle?: { color: string } }[];
    legend: { show?: boolean };
  }
  const shape = (): Shape => setOption.mock.calls[0][0] as Shape;

  it('rounds the line only when asked', () => {
    render(<LineChart series={ONE} spoken="x" />);
    expect(shape().series[0].smooth).toBe(false);
    vi.clearAllMocks();
    render(<LineChart series={ONE} spoken="x" smooth />);
    expect(shape().series[0].smooth).toBe(true);
  });

  it('can be told to drop the legend even with several series', () => {
    render(<LineChart series={TWO} spoken="x" legend={false} />);
    expect(shape().legend.show).toBe(false);
  });

  it.each(['good', 'warn'] as const)('paints a %s series with its verdict colour', (tone) => {
    render(<LineChart series={[{ name: 'a', points: points([1]), tone }]} spoken="x" />);
    expect(shape().series[0].lineStyle?.color).toBe(
      tone === 'good' ? 'hsl(150, 73%, 29%)' : 'hsl(42, 76%, 49%)'
    );
  });

  it('passes its height and class through to the host', () => {
    render(<LineChart series={ONE} spoken="x" height={400} className="tall" />);
    const host = screen.getByRole('img');
    expect(host).toHaveStyle({ height: '400px' });
    expect(host).toHaveClass('tall');
  });

  /* unit, legend and empty are this component's own: they must not reach the DOM as attributes. */
  it('keeps its own props off the element', () => {
    render(<LineChart series={ONE} spoken="x" unit="ms" empty="none" legend />);
    const host = screen.getByRole('img');
    expect(host).not.toHaveAttribute('unit');
    expect(host).not.toHaveAttribute('empty');
    expect(host).not.toHaveAttribute('legend');
  });
});
