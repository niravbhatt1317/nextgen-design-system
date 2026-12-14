import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { BarList } from './BarList';
import { ColumnChart } from './ColumnChart';
import { Histogram } from './Histogram';
import { KpiBars, KpiGauge } from './KpiCharts';
import { BarChart, LineChart } from './SeriesChart';
import { StackedBars } from './StackedBars';
import { StatusBlocks } from './StatusBlocks';
import { TrendLine } from './TrendLine';
import { Sparkline } from './Sparkline';
import { SegmentGauge } from './SegmentGauge';
import { LARGE } from './chartLoad';
import type { ChartRenderer } from './EChart.types';
import type { ChartSeries } from './SeriesChart.types';

/*
 * Every chart in the library takes `renderer` and hands it to `echarts.init`, which is the only
 * place ECharts reads it. One table rather than a test in each chart's file, so a chart added
 * later that forgets to pass it through is one missing row here, not ten files to search.
 */

const init = vi.fn();
vi.mock('echarts/core', () => ({
  use: vi.fn(),
  init: (...args: unknown[]) => {
    init(...args);
    return {
      setOption: vi.fn(),
      resize: vi.fn(),
      dispose: vi.fn(),
      dispatchAction: vi.fn(),
      on: vi.fn(),
      getZr: () => ({ on: vi.fn() }),
      convertFromPixel: vi.fn(),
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

const WIDTH = 400;
let unmeasure: () => void = () => undefined;
beforeEach(() => {
  vi.clearAllMocks();
  const was = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientWidth');
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', {
    configurable: true,
    get: () => WIDTH,
  });
  unmeasure = () => {
    if (was === undefined) delete (HTMLElement.prototype as Record<string, unknown>).clientWidth;
    else Object.defineProperty(HTMLElement.prototype, 'clientWidth', was);
  };
});
afterEach(() => unmeasure());

/** The renderer every `echarts.init` call this render made was asked for. */
const renderersUsed = (): string[] =>
  init.mock.calls.map((c) => (c[2] as { renderer: string }).renderer);

const SMALL: ChartSeries[] = [
  {
    name: 'Ticketing',
    points: [
      { x: 'Mon', y: 1 },
      { x: 'Tue', y: 2 },
    ],
  },
];
const BIG: ChartSeries[] = [
  { name: 'Ticketing', points: Array.from({ length: LARGE + 1 }, (_, i) => ({ x: i, y: i })) },
];

type Make = (renderer?: ChartRenderer) => ReactElement;

/** One row per chart: its name, and how to draw it with a given renderer (or none). */
const CHARTS: [string, Make][] = [
  ['LineChart', (r) => <LineChart series={SMALL} spoken="x" renderer={r} />],
  ['BarChart', (r) => <BarChart series={SMALL} spoken="x" renderer={r} />],
  [
    'TrendLine',
    (r) => (
      <TrendLine
        points={[
          { t: 0, v: 1 },
          { t: 1, v: 2 },
        ]}
        lo={0}
        hi={10}
        tip={() => 'tip'}
        axis={['a', 'b', 'c']}
        renderer={r}
      />
    ),
  ],
  ['ColumnChart', (r) => <ColumnChart cols={[{ label: 'a', n: 1, tip: 'a' }]} renderer={r} />],
  ['BarList', (r) => <BarList rows={[{ label: 'a', n: 1, tip: 'a' }]} renderer={r} />],
  [
    'StatusBlocks',
    (r) => (
      <StatusBlocks
        blocks={[{ label: 'Now', value: 99 }]}
        axis={['Then', 'Now']}
        label="x"
        renderer={r}
      />
    ),
  ],
  ['Histogram', (r) => <Histogram vals={[1, 2, 3]} budget={10} unit="%" renderer={r} />],
  [
    'StackedBars',
    (r) => (
      <StackedBars
        title="x"
        series={[{ key: 'ok', label: 'Fine', tone: 'good' }]}
        rows={[{ id: 'a', name: 'a', total: 1, values: { ok: 1 } }]}
        unit={{ one: 'agent', many: 'agents' }}
        onPick={() => undefined}
        renderer={r}
      />
    ),
  ],
  ['KpiGauge half', (r) => <KpiGauge percent={50} renderer={r} />],
  ['KpiGauge ring', (r) => <KpiGauge percent={50} shape="ring" renderer={r} />],
  [
    'KpiGauge zones',
    (r) => (
      <KpiGauge
        percent={95}
        shape="zones"
        min={90}
        zones={[{ from: 90, to: 100, tone: 'good', word: 'On target' }]}
        renderer={r}
      />
    ),
  ],
  ['KpiBars', (r) => <KpiBars values={[1, 2]} base={1} threshold={2} renderer={r} />],
  ['Sparkline', (r) => <Sparkline label="x" points={[1, 2, 3]} renderer={r} />],
  [
    'SegmentGauge',
    (r) => <SegmentGauge label="x" parts={[{ value: 10, label: 'a' }]} renderer={r} />,
  ],
];

describe('every chart takes `renderer`', () => {
  it.each(CHARTS)('%s draws in SVG when left alone', (_name, make) => {
    render(make());
    expect(init).toHaveBeenCalled();
    expect(new Set(renderersUsed())).toEqual(new Set(['svg']));
  });

  it.each(CHARTS)('%s draws on a canvas when asked', (_name, make) => {
    render(make('canvas'));
    expect(init).toHaveBeenCalled();
    expect(new Set(renderersUsed())).toEqual(new Set(['canvas']));
  });

  it.each(CHARTS)('%s redraws when the renderer changes', (_name, make) => {
    const { rerender } = render(make('svg'));
    const before = init.mock.calls.length;
    rerender(make('canvas'));
    expect(init.mock.calls.length).toBeGreaterThan(before);
    expect(renderersUsed().at(-1)).toBe('canvas');
  });
});

describe('LineChart and BarChart choose by size unless told', () => {
  it('a chart past LARGE goes to canvas on its own', () => {
    render(<LineChart series={BIG} spoken="x" />);
    expect(renderersUsed()).toEqual(['canvas']);
  });

  it('an explicit svg wins over the size', () => {
    render(<LineChart series={BIG} spoken="x" renderer="svg" />);
    expect(renderersUsed()).toEqual(['svg']);
  });

  it('an explicit undefined still lets the size decide', () => {
    render(<BarChart series={BIG} spoken="x" renderer={undefined} />);
    expect(renderersUsed()).toEqual(['canvas']);
  });
});
