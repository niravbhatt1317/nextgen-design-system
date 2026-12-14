import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { LineChart, BarChart } from './SeriesChart';
import type { ChartSeries } from './SeriesChart.types';

/* Same reasoning as EChart.test.tsx: the engine is mocked because jsdom gives every box a zero
   size and cannot measure SVG. What is worth asserting here is the OPTION these components build
   from a caller's data — which is the whole of what they add over the primitive. */
const init = vi.fn();
const setOption = vi.fn();
/* a click is taken from the RENDERER, not from a mark, so the whole plot answers — the mock has
   to offer the same three things the real instance does */
const zrHandlers: ((e: unknown) => void)[] = [];
const containPixel = vi.fn(() => true);
const convertFromPixel = vi.fn((): number[] | null => [1, 2]);
/* what a range picker drives: the brush is switched on and drawn by action, and a finished drag
   arrives as an instance event */
const dispatchAction = vi.fn();
const chartHandlers: [string, (e: unknown) => void][] = [];
const fireChart = (event: string, payload: unknown): void => {
  chartHandlers.filter(([e]) => e === event).forEach(([, fn]) => fn(payload));
};

vi.mock('echarts/core', () => ({
  use: vi.fn(),
  init: (...args: unknown[]) => {
    init(...args);
    return {
      on: (e: string, fn: (p: unknown) => void) => chartHandlers.push([e, fn]),
      dispatchAction,
      setOption,
      resize: vi.fn(),
      dispose: vi.fn(),
      getZr: () => ({ on: (_e: string, fn: (e: unknown) => void) => zrHandlers.push(fn) }),
      containPixel,
      convertFromPixel,
    };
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
  /* a bar chart's axes are arrays: the second of the category pair is the hidden twin the band
     backdrop sits on, so it can be centred in its own band */
  xAxis: { type: string; data?: string[] } | { type: string; data?: string[] }[];
  yAxis: { type: string } | { type: string }[];
  dataZoom?: unknown[];
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;
/* a bar chart's first series is the invisible band backdrop; the caller's own start after it */
const bars = (): Option['series'] => sent().series.slice(1);

/** A bar chart's first series is the band backdrop. */
const BACKDROP = 1;

const points = (ys: (number | null)[]) => ys.map((y, i) => ({ x: `t${String(i)}`, y }));
const ONE: ChartSeries[] = [{ name: 'Ticketing', points: points([1, 2, 3]) }];
const TWO: ChartSeries[] = [...ONE, { name: 'Identity', points: points([3, 2, 1]) }];

/* jsdom resolves a custom property only where a selector matches the element ITSELF — it never
   inherits one down the tree — so the tokens are painted straight onto the chart's own host. */
let tokens: HTMLStyleElement;
beforeEach(() => {
  vi.clearAllMocks();
  zrHandlers.length = 0;
  chartHandlers.length = 0;
  containPixel.mockReturnValue(true);
  convertFromPixel.mockReturnValue([1, 2]);
  tokens = document.createElement('style');
  tokens.textContent = `[role="img"]{
    ${Array.from({ length: 8 }, (_, i) => `--mdt-chart-categorical-${String(i + 1)}: ${String(i * 11)} 50% 50%;`).join('')}
    --mdt-chart-neutral: 0 0% 60%; --mdt-chart-good: 150 73% 29%; --mdt-accent: 214 60% 95%;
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
    expect(bars()).toHaveLength(2);
    expect(bars()[0].type).toBe('bar');
  });

  it('stands the series side by side unless stacked', () => {
    render(<BarChart series={TWO} spoken="x" />);
    expect(bars()[0].stack).toBeUndefined();
    vi.clearAllMocks();
    render(<BarChart series={TWO} spoken="x" stacked />);
    expect(bars()[0].stack).toBe('all');
  });

  it('rounds only the segment that ends each stacked bar', () => {
    /* Identity reads 3, 2, 0: at the last category Ticketing ends the bar */
    const top: ChartSeries[] = [ONE[0]!, { name: 'Identity', points: points([3, 2, 0]) }];
    render(<BarChart series={top} spoken="x" stacked />);
    const [low, high] = bars();
    expect(low?.itemStyle?.borderRadius).toBe(0);
    expect(high?.itemStyle?.borderRadius).toBe(0);
    expect(high?.data).toEqual([
      { value: 3, itemStyle: { borderRadius: [4, 4, 0, 0] } },
      { value: 2, itemStyle: { borderRadius: [4, 4, 0, 0] } },
      0,
    ]);
    expect(low?.data).toEqual([1, 2, { value: 3, itemStyle: { borderRadius: [4, 4, 0, 0] } }]);
  });

  it('rounds the right-hand end of a stacked horizontal bar', () => {
    render(<BarChart series={TWO} spoken="x" stacked horizontal />);
    expect(bars()[1]?.data?.[0]).toEqual({ value: 3, itemStyle: { borderRadius: [0, 4, 4, 0] } });
  });

  it('rounds nothing where no series has a reading', () => {
    const gaps: ChartSeries[] = [
      { name: 'a', points: points([null, 1]) },
      { name: 'b', points: points([null, null]) },
    ];
    render(<BarChart series={gaps} spoken="x" stacked />);
    expect(bars()[0]?.data).toEqual([
      null,
      { value: 1, itemStyle: { borderRadius: [4, 4, 0, 0] } },
    ]);
    expect(bars()[1]?.data).toEqual([null, null]);
  });

  it('rounds the data end upward when vertical', () => {
    render(<BarChart series={ONE} spoken="x" />);
    expect(bars()[0].itemStyle?.borderRadius).toEqual([4, 4, 0, 0]);
  });

  const axis = (a: Option['xAxis'] | Option['yAxis']) => (Array.isArray(a) ? a[0] : a);

  it('turns the categories down the side and rounds rightward when horizontal', () => {
    render(<BarChart series={ONE} spoken="x" horizontal />);
    expect(axis(sent().yAxis)?.type).toBe('category');
    expect(axis(sent().xAxis)?.type).toBe('value');
    expect(bars()[0].itemStyle?.borderRadius).toEqual([0, 4, 4, 0]);
  });

  /* The backdrop needs an axis of its own, or it shares the band with the bars and aligns on
     their top edge instead of their centre. */
  it('gives the backdrop a hidden twin of the category axis', () => {
    render(<BarChart series={ONE} spoken="x" />);
    const xs = sent().xAxis as { type: string; show?: boolean }[];
    expect(xs).toHaveLength(2);
    expect(xs[1]?.show).toBe(false);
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
    expect(bars()[0].itemStyle?.color).toBe('hsl(354, 64%, 47%)');
  });

  it('assigns identity colours in token order', () => {
    render(<BarChart series={TWO} spoken="x" />);
    expect(bars()[0].itemStyle?.color).toBe('hsl(0, 50%, 50%)');
    expect(bars()[1].itemStyle?.color).toBe('hsl(11, 50%, 50%)');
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
    expect(bars()[0].itemStyle?.color).toBe('hsl(0, 50%, 50%)');
    expect(bars()[8].itemStyle?.color).toBe('hsl(0, 0%, 60%)');
    warn.mockRestore();
  });
});

describe('the unit and the house one-liner', () => {
  interface Fmt {
    yAxis: { axisLabel: { formatter: (v: number) => string } };
    tooltip: { formatter: (p: unknown) => string };
  }
  const fmt = (): Fmt => setOption.mock.calls[0][0] as Fmt;
  const at = (i: number, series = 0) => [{ seriesIndex: series, dataIndex: i }];

  it('follows every number on the value axis', () => {
    render(<LineChart series={ONE} spoken="x" unit="ms" />);
    expect(fmt().yAxis.axisLabel.formatter(250)).toBe('250ms');
  });

  it('is left off the axis where there is none', () => {
    render(<LineChart series={ONE} spoken="x" />);
    expect(fmt().yAxis.axisLabel.formatter(12)).toBe('12');
  });

  /* Pranjal's rule for a chart hover is ONE line — "14:00 · 98.2%" — never a stack of rows with
     a swatch, which is what ECharts writes left to itself. */
  it('writes one reading as a single line, the way ChartTip does', () => {
    render(<LineChart series={ONE} spoken="x" unit="ms" />);
    expect(fmt().tooltip.formatter(at(1))).toBe('t1 · 2ms');
  });

  it('writes the same single line on a bar chart', () => {
    render(<BarChart series={ONE} spoken="x" unit="MB" />);
    /* ECharts reports the series index in ITS array, where the backdrop is first — the hover has
       to read the caller's series, not the one after it. */
    expect(fmt().tooltip.formatter(at(2, BACKDROP))).toBe('t2 · 3MB');
  });

  /* Several readings at one time cannot be one line, so they get the time and a line each. */
  it('writes the time and a line per series where there are several', () => {
    render(<LineChart series={TWO} spoken="x" unit="ms" />);
    expect(fmt().tooltip.formatter([...at(1, 0), ...at(1, 1)])).toBe(
      't1<br>Ticketing · 2ms<br>Identity · 2ms'
    );
  });

  /* A gap is an em dash: "t0 · " left a separator pointing at nothing, which reads as a bug. */
  it('writes a missing reading as an em dash', () => {
    render(<LineChart series={[{ name: 'a', points: points([null]) }]} spoken="x" unit="ms" />);
    expect(fmt().tooltip.formatter(at(0))).toBe('t0 · —');
  });

  it('writes nothing at all where the hovered reading does not exist', () => {
    render(<LineChart series={ONE} spoken="x" />);
    expect(fmt().tooltip.formatter(at(99))).toBe('');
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

describe('the hover', () => {
  interface Tip {
    tooltip: { show?: boolean; trigger?: string; formatter?: (p: unknown) => string };
  }
  const tt = (): Tip['tooltip'] => (setOption.mock.calls[0][0] as Tip).tooltip;

  it('is there by default, reading every series at the hovered time', () => {
    render(<LineChart series={TWO} spoken="x" />);
    expect(tt().show).not.toBe(false);
    expect(tt().trigger).toBe('axis');
  });

  it('reads the bar under the pointer on a bar chart', () => {
    render(<BarChart series={TWO} spoken="x" />);
    expect(tt().trigger).toBe('item');
  });

  /* A sparkline beside a number is read whole; a hover there is noise. */
  it('can be turned off', () => {
    render(<LineChart series={ONE} spoken="x" tip={false} />);
    expect(tt().show).toBe(false);
  });

  describe('the caller’s own words', () => {
    it('is handed every series’ reading at the hovered point', () => {
      const tip = vi.fn(() => 'written');
      render(<LineChart series={TWO} spoken="x" tip={tip} />);
      const out = tt().formatter?.([
        { seriesIndex: 0, dataIndex: 1 },
        { seriesIndex: 1, dataIndex: 1 },
      ]);
      expect(out).toBe('written');
      expect(tip).toHaveBeenCalledWith([
        { name: 'Ticketing', x: 't1', y: 2 },
        { name: 'Identity', x: 't1', y: 2 },
      ]);
    });

    /* A bar chart hovers one mark, so ECharts hands a single object rather than a list. */
    it('copes with the single mark a bar chart reports', () => {
      const tip = vi.fn(() => 'one');
      render(<BarChart series={ONE} spoken="x" tip={tip} />);
      expect(tt().formatter?.({ seriesIndex: BACKDROP, dataIndex: 2 })).toBe('one');
      expect(tip).toHaveBeenCalledWith([{ name: 'Ticketing', x: 't2', y: 3 }]);
    });

    it('drops a reading the engine reports that does not exist', () => {
      const tip = vi.fn(() => '');
      render(<LineChart series={ONE} spoken="x" tip={tip} />);
      tt().formatter?.([{ seriesIndex: 9, dataIndex: 9 }]);
      expect(tip).toHaveBeenCalledWith([]);
    });
  });

  it('keeps tip off the element', () => {
    render(<LineChart series={ONE} spoken="x" tip={false} />);
    expect(screen.getByRole('img')).not.toHaveAttribute('tip');
  });
});

describe('the band backdrop', () => {
  interface Backdrop {
    itemStyle: { color: string };
    emphasis: { itemStyle: { color: string } };
    data: number[];
    z: number;
    tooltip: { formatter: (p: unknown) => string };
  }
  const backdrop = (): Backdrop =>
    (setOption.mock.calls[0][0] as { series: Backdrop[] }).series[0] as Backdrop;

  /* A bar is only hoverable where it is DRAWN, so a category whose value is 0 has nothing to
     hover and nothing to click — the row drops out of the chart. */
  it('spans every category, invisible, under the bars', () => {
    render(<BarChart series={TWO} spoken="x" />);
    expect(backdrop().itemStyle.color).toBe('transparent');
    expect(backdrop().data).toHaveLength(3);
    expect(backdrop().z).toBe(1);
  });

  it('washes its band on hover', () => {
    render(<BarChart series={ONE} spoken="x" />);
    expect(backdrop().emphasis.itemStyle.color).toBe('hsl(214, 60%, 95%)');
  });

  it('reports the reading in its category, not its own placeholder value', () => {
    render(<BarChart series={ONE} spoken="x" unit="ms" />);
    expect(backdrop().tooltip.formatter({ dataIndex: 1 })).toBe('t1 · 2ms');
  });

  it('reports every series where there are several', () => {
    render(<BarChart series={TWO} spoken="x" />);
    expect(backdrop().tooltip.formatter({ dataIndex: 0 })).toBe(
      't0<br>Ticketing · 1<br>Identity · 3'
    );
  });

  it('says so where a category has no reading at all', () => {
    render(<BarChart series={[{ name: 'a', points: points([null, null]) }]} spoken="x" />);
    expect(backdrop().tooltip.formatter({ dataIndex: 0 })).toBe('t0 · —');
  });

  /* A caller's `tip` used to write the bar's hover but not the band's, so one chart read two ways
     depending on whether the pointer was on a bar or beside it (the console's Events chart). */
  it("writes the caller's own tip, handed every series' reading in the band", () => {
    const tip = vi.fn((at: { name: string; y: number | null }[]) =>
      at.map((r) => `${r.name}=${String(r.y)}`).join('/')
    );
    render(<BarChart series={TWO} spoken="x" tip={tip} />);
    expect(backdrop().tooltip.formatter({ dataIndex: 2 })).toBe('Ticketing=3/Identity=1');
    expect(tip).toHaveBeenCalledWith([
      { name: 'Ticketing', x: 't2', y: 3 },
      { name: 'Identity', x: 't2', y: 1 },
    ]);
  });

  it('hands the tip the empty readings too, so it can say there are none', () => {
    const tip = vi.fn(() => 'none');
    render(<BarChart series={[{ name: 'a', points: points([null]) }]} spoken="x" tip={tip} />);
    expect(backdrop().tooltip.formatter({ dataIndex: 0 })).toBe('none');
    expect(tip).toHaveBeenCalledWith([{ name: 'a', x: 't0', y: null }]);
  });

  it('hands the tip nothing past the last category', () => {
    const tip = vi.fn(() => '');
    render(<BarChart series={ONE} spoken="x" tip={tip} />);
    backdrop().tooltip.formatter({ dataIndex: 9 });
    expect(tip).toHaveBeenCalledWith([]);
  });
});

describe('clicking', () => {
  const click = (x = 10, y = 20) => {
    zrHandlers.forEach((fn) => {
      fn({ offsetX: x, offsetY: y });
    });
  };

  it('is not bound at all where no one is listening', () => {
    render(<BarChart series={ONE} spoken="x" />);
    expect(zrHandlers).toHaveLength(0);
  });

  /* The click is taken from the renderer rather than from a mark, so a click anywhere in the
     plot picks the reading under it — including a row whose bar is too small to hit. */
  it('hands back the caller’s own reading, not the engine’s indexes', () => {
    const onPick = vi.fn();
    render(<BarChart series={ONE} spoken="x" onPick={onPick} />);
    click();
    expect(onPick).toHaveBeenCalledWith({ name: 'Ticketing', x: 't1', y: 2 });
  });

  it('ignores a click outside the plot', () => {
    const onPick = vi.fn();
    containPixel.mockReturnValue(false);
    render(<BarChart series={ONE} spoken="x" onPick={onPick} />);
    click();
    expect(onPick).not.toHaveBeenCalled();
  });

  it('ignores a click the chart cannot place', () => {
    const onPick = vi.fn();
    convertFromPixel.mockReturnValue(null);
    render(<BarChart series={ONE} spoken="x" onPick={onPick} />);
    click();
    expect(onPick).not.toHaveBeenCalled();
  });

  /* Several series and a click on neither: the nearest reading is the only honest answer. */
  it('picks the nearest reading where the click landed between series', () => {
    const onPick = vi.fn();
    /* category 0: Ticketing reads 1, Identity reads 3. A click at 3 belongs to Identity. */
    convertFromPixel.mockReturnValue([0, 3]);
    render(<LineChart series={TWO} spoken="x" onPick={onPick} />);
    click();
    expect(onPick).toHaveBeenCalledWith({ name: 'Identity', x: 't0', y: 3 });
  });

  /* A horizontal bar runs along x, so its CATEGORY is the second of the converted pair. */
  it('reads the category off the other axis when horizontal', () => {
    const onPick = vi.fn();
    convertFromPixel.mockReturnValue([99, 2]);
    render(<BarChart series={ONE} spoken="x" horizontal onPick={onPick} />);
    click();
    expect(onPick).toHaveBeenCalledWith({ name: 'Ticketing', x: 't2', y: 3 });
  });
});

describe('BarChart range', () => {
  const brushOf = (): Record<string, unknown> | undefined =>
    (setOption.mock.calls[0]?.[0] as { brush?: Record<string, unknown> }).brush;
  const picked = (): unknown =>
    dispatchAction.mock.calls
      .map((c) => c[0] as { type: string })
      .filter((a) => a.type === 'brush')
      .at(-1);

  it('has no brush unless it takes a range', () => {
    render(<BarChart series={ONE} spoken="x" />);
    expect(brushOf()).toBeUndefined();
    expect(dispatchAction).not.toHaveBeenCalled();
  });

  it('turns the pointer into a range picker along the categories', () => {
    render(<BarChart series={ONE} spoken="x" onRange={vi.fn()} />);
    expect(brushOf()).toMatchObject({ xAxisIndex: 0, brushType: 'lineX', brushMode: 'single' });
    expect(dispatchAction).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'takeGlobalCursor', key: 'brush' })
    );
  });

  it('runs down the side on a horizontal chart', () => {
    render(<BarChart series={ONE} spoken="x" horizontal onRange={vi.fn()} range={[0, 1]} />);
    expect(brushOf()).toMatchObject({ yAxisIndex: 0, brushType: 'lineY' });
    expect(picked()).toEqual({
      type: 'brush',
      areas: [{ brushType: 'lineY', yAxisIndex: 0, coordRange: [0, 1] }],
    });
  });

  it('hands a finished drag back as two category indexes, in order and clamped', () => {
    const onRange = vi.fn();
    render(<BarChart series={ONE} spoken="x" onRange={onRange} />);
    fireChart('brushEnd', { areas: [{ coordRange: [2.4, -1] }] });
    expect(onRange).toHaveBeenCalledWith(0, 2);
    fireChart('brushEnd', { areas: [{ coordRange: [0.6, 9] }] });
    expect(onRange).toHaveBeenLastCalledWith(1, 2);
  });

  it('ignores a drag that ended with nothing drawn', () => {
    const onRange = vi.fn();
    render(<BarChart series={ONE} spoken="x" onRange={onRange} />);
    fireChart('brushEnd', { areas: [] });
    fireChart('brushEnd', {});
    fireChart('brushEnd', { areas: [{ coordRange: [1] }] });
    expect(onRange).not.toHaveBeenCalled();
  });

  it('draws the range it is given, follows it, and clears it with null', () => {
    const { rerender } = render(
      <BarChart series={ONE} spoken="x" onRange={vi.fn()} range={[0, 1]} />
    );
    expect(picked()).toEqual({
      type: 'brush',
      areas: [{ brushType: 'lineX', xAxisIndex: 0, coordRange: [0, 1] }],
    });
    rerender(<BarChart series={ONE} spoken="x" onRange={vi.fn()} range={[1, 2]} />);
    expect(picked()).toEqual({
      type: 'brush',
      areas: [{ brushType: 'lineX', xAxisIndex: 0, coordRange: [1, 2] }],
    });
    rerender(<BarChart series={ONE} spoken="x" onRange={vi.fn()} range={null} />);
    expect(picked()).toEqual({ type: 'brush', areas: [] });
  });

  it('draws no range on a chart that does not take one', () => {
    const { rerender } = render(<BarChart series={ONE} spoken="x" range={[0, 1]} />);
    rerender(<BarChart series={ONE} spoken="x" range={[1, 2]} />);
    expect(dispatchAction).not.toHaveBeenCalled();
  });
});
