import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { TrendLine } from './TrendLine';
import type { TrendPoint } from '../Chart/Chart.types';

const init = vi.fn();
const setOption = vi.fn();
vi.mock('echarts/core', () => ({
  use: vi.fn(),
  init: (...args: unknown[]) => {
    init(...args);
    return { setOption, resize: vi.fn(), dispose: vi.fn(), on: vi.fn() };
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

const POINTS: TrendPoint[] = [
  { t: 0, v: 10 },
  { t: 1, v: 20 },
  { t: 2, v: 30 },
];
const AXIS: [string, string, string] = ['17:00', '05:00', 'Now'];
const tip = (p: TrendPoint) => `${String(p.t)}:00 · ${String(p.v)}%`;

interface Option {
  yAxis: {
    min: number;
    max: number;
    interval: number;
    axisLabel: { formatter: (v: number) => string };
  };
  xAxis: {
    data: string[];
    axisLabel: { formatter: (v: string, i: number) => string; interval: (i: number) => boolean };
  };
  series: { data: number[]; lineStyle: { color: string }; areaStyle: unknown }[];
  tooltip: { formatter: (p: unknown) => string };
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;

const paint = (): HTMLStyleElement => {
  const s = document.createElement('style');
  s.textContent = `[role="img"]{--mdt-chart-good: 150 73% 29%; --mdt-chart-info: 214 68% 50%;}`;
  document.head.appendChild(s);
  return s;
};

let tokens: HTMLStyleElement;
beforeEach(() => {
  vi.clearAllMocks();
  tokens = paint();
});
afterEach(() => {
  tokens.remove();
});

describe('TrendLine', () => {
  it('plots the readings in order', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
    expect(sent().series[0].data).toEqual([10, 20, 30]);
  });

  /* lo and hi are a scale the caller chose, so the axis must show exactly them. */
  it('honours the given scale and prints exactly lo, the middle and hi', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
    expect(sent().yAxis).toMatchObject({ min: 0, max: 60, interval: 30 });
  });

  it('follows every number on the scale with the unit', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
    expect(sent().yAxis.axisLabel.formatter(30)).toBe('30%');
  });

  it('takes another unit', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} unit="ms" />);
    expect(sent().yAxis.axisLabel.formatter(30)).toBe('30ms');
  });

  it('prints the three axis words under the line, and nothing between them', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
    const { formatter, interval } = sent().xAxis.axisLabel;
    expect([formatter('', 0), formatter('', 1), formatter('', 2)]).toEqual(AXIS);
    expect(interval(0)).toBe(true);
    expect(interval(1)).toBe(true);
  });

  /* The caller's own one-liner, word for word — the words must not change on the way over. */
  it('hands the hover back to the caller’s tip, point for point', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
    expect(sent().tooltip.formatter([{ dataIndex: 1 }])).toBe('1:00 · 20%');
  });

  it('writes nothing where the hovered point does not exist', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
    expect(sent().tooltip.formatter([{ dataIndex: 9 }])).toBe('');
  });

  it('falls back to the first point where the engine reports no index', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
    expect(sent().tooltip.formatter([])).toBe('0:00 · 10%');
  });

  describe('tone', () => {
    it('is the neutral blue by default', () => {
      render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
      expect(sent().series[0].lineStyle.color).toBe('hsl(214, 68%, 50%)');
    });

    it('is the good green when asked', () => {
      render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} tone="good" />);
      expect(sent().series[0].lineStyle.color).toBe('hsl(150, 73%, 29%)');
    });
  });

  it('keeps the wash under the line', () => {
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} />);
    expect(sent().series[0].areaStyle).toBeDefined();
  });

  it('is labelled for a screen reader and forwards a ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<TrendLine points={POINTS} lo={0} hi={60} axis={AXIS} tip={tip} ref={ref} />);
    expect(screen.getByRole('img', { name: '17:00 to 05:00 to Now' })).toBeInTheDocument();
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
