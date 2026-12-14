import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Sparkline } from './Sparkline';
import { sparkScale } from './sparkScale';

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

interface Series {
  type: string;
  data: unknown[];
  lineStyle?: { width: number; color: string };
  markLine?: { data: { yAxis: number }[]; lineStyle: { color: string; type: number[] } };
}
interface Option {
  grid: { top: number; bottom: number; right: number };
  yAxis: { min: number; max: number };
  tooltip: { show?: boolean; formatter?: (p: unknown) => string };
  series: Series[];
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;
const host = (): HTMLElement => screen.getByRole('img');

const paint = (): HTMLStyleElement => {
  const s = document.createElement('style');
  s.textContent =
    '[role="img"]{--mdt-chart-info: INFO; --mdt-chart-warn: WARN; --mdt-chart-crit: CRIT; --mdt-chart-good: GOOD;}';
  document.head.appendChild(s);
  return s;
};

const PTS = [10, 20, 15, 30];

beforeEach(() => {
  vi.clearAllMocks();
});

describe('sparkScale', () => {
  it('fits a line to its own range, padded, never below zero', () => {
    expect(sparkScale([10, 30], 'fit', undefined)).toEqual({ min: 7, max: 33 });
    expect(sparkScale([0, 1], 'fit', undefined).min).toBe(0);
  });

  it('gives a flat line a scale', () => {
    const s = sparkScale([12, 12], 'fit', undefined);
    expect(s.max).toBeGreaterThan(s.min);
  });

  it('widens a fitted scale to a threshold outside the readings', () => {
    expect(sparkScale([10, 30], 'fit', 50).max).toBe(50);
    expect(sparkScale([10, 30], 'fit', 2).min).toBe(2);
  });

  it('starts a zero scale at zero and reaches past both the peak and the threshold', () => {
    expect(sparkScale([10, 30], 'zero', undefined)).toEqual({ min: 0, max: 33 });
    expect(sparkScale([10, 30], 'zero', 50)).toEqual({ min: 0, max: 60 });
  });

  it('gives a line of zeros a scale', () => {
    expect(sparkScale([0, 0], 'zero', undefined).max).toBeGreaterThan(0);
  });
});

describe('Sparkline', () => {
  describe('rendering', () => {
    it('draws one line with a wash and no threshold by default', () => {
      render(<Sparkline label="CPU" points={PTS} />);
      const o = sent();
      expect(o.series).toHaveLength(1);
      expect(o.series[0]?.type).toBe('line');
      expect(o.series[0]?.markLine).toBeUndefined();
      expect(o.tooltip.show).toBe(false);
    });

    it('forwards its ref to the chart host', () => {
      const ref = createRef<HTMLDivElement>();
      render(<Sparkline ref={ref} label="CPU" points={PTS} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('takes a className', () => {
      const { container } = render(<Sparkline label="CPU" points={PTS} className="mine" />);
      expect(container.querySelector('.mine')).not.toBeNull();
    });
  });

  describe('empty', () => {
    it('says "No series" for null', () => {
      render(<Sparkline label="CPU" points={null} />);
      expect(screen.getByText('No series')).toBeInTheDocument();
      expect(init).not.toHaveBeenCalled();
    });

    it('says its own words for a single reading', () => {
      render(<Sparkline label="CPU" points={[3]} empty="Not yet" />);
      expect(screen.getByText('Not yet')).toBeInTheDocument();
    });
  });

  describe('sizes', () => {
    it('cell is 28 tall with a thin stroke', () => {
      render(<Sparkline label="CPU" points={PTS} />);
      expect(host().style.height).toBe('28px');
      expect(sent().series[0]?.lineStyle?.width).toBe(1.25);
    });

    it('kpi is 104 × 62 with air top and bottom', () => {
      render(<Sparkline label="CPU" points={PTS} size="kpi" />);
      expect(host().style.width).toBe('104px');
      expect(host().style.height).toBe('62px');
      expect(sent().grid.bottom).toBe(4);
    });

    it('panel is 56 tall', () => {
      render(<Sparkline label="CPU" points={PTS} size="panel" />);
      expect(host().style.height).toBe('56px');
      expect(sent().series[0]?.lineStyle?.width).toBe(1.5);
    });
  });

  describe('threshold and scale', () => {
    it('draws a dashed threshold and scales from zero', () => {
      render(<Sparkline label="Queue" points={PTS} threshold={40} />);
      const o = sent();
      expect(o.series[0]?.markLine?.data).toEqual([{ yAxis: 40 }]);
      expect(o.series[0]?.markLine?.lineStyle.type).toEqual([4, 3]);
      expect(o.yAxis.min).toBe(0);
      expect(o.yAxis.max).toBe(48);
    });

    it('lets the caller keep a fitted scale under a threshold', () => {
      render(<Sparkline label="Queue" points={PTS} threshold={25} scale="fit" />);
      expect(sent().yAxis.min).toBeGreaterThan(0);
    });

    it('paints the threshold in the tone it is given', () => {
      const s = paint();
      render(<Sparkline label="Queue" points={PTS} threshold={25} thresholdTone="crit" />);
      expect(sent().series[0]?.markLine?.lineStyle.color).toContain('CRIT');
      s.remove();
    });
  });

  describe('tone', () => {
    it.each([
      ['info', 'INFO'],
      ['good', 'GOOD'],
      ['warn', 'WARN'],
      ['crit', 'CRIT'],
    ] as const)('%s paints the line in its token', (tone, token) => {
      const s = paint();
      render(<Sparkline label="CPU" points={PTS} tone={tone} />);
      expect(sent().series[0]?.lineStyle?.color).toContain(token);
      s.remove();
    });
  });

  describe('dot', () => {
    it('marks the latest reading and leaves room for it', () => {
      render(<Sparkline label="CPU" points={PTS} dot />);
      const o = sent();
      expect(o.series[1]?.type).toBe('scatter');
      expect(o.series[1]?.data).toEqual([[3, 30]]);
      expect(o.grid.right).toBe(2);
      expect(o.grid.top).toBe(2);
    });
  });

  describe('hover', () => {
    it('answers no pointer by default', () => {
      render(<Sparkline label="CPU" points={PTS} />);
      expect(sent().tooltip.show).toBe(false);
    });

    it('shows the reading and its unit when switched on', () => {
      render(<Sparkline label="CPU" unit="%" points={PTS} hover />);
      const o = sent();
      expect(o.tooltip.show).toBeUndefined();
      expect(o.tooltip.formatter?.([{ dataIndex: 3 }])).toBe('30%');
    });

    it('spaces a word unit in the hover', () => {
      render(<Sparkline label="Queue" unit="items" points={[1, 2.25]} hover />);
      expect(sent().tooltip.formatter?.([{ dataIndex: 1 }])).toBe('2.3 items');
    });

    it('answers the pointer with the caller’s line when given a tip', () => {
      render(<Sparkline label="CPU" points={PTS} tip={(v, i) => `${String(i)}:${String(v)}`} />);
      const o = sent();
      expect(o.tooltip.show).toBeUndefined();
      expect(o.tooltip.formatter?.([{ dataIndex: 2 }])).toBe('2:15');
      expect(o.tooltip.formatter?.([])).toBe('0:10');
    });
  });

  describe('accessibility', () => {
    it('speaks the range, the latest reading and the unit', () => {
      render(<Sparkline label="CPU" unit="%" points={[10, 20.5]} />);
      expect(host()).toHaveAccessibleName('CPU: between 10% and 20.5%, now 20.5%');
    });

    it('speaks a spaced unit and an alert line', () => {
      render(<Sparkline label="Queue" unit="items" points={PTS} threshold={40} />);
      expect(host()).toHaveAccessibleName(
        'Queue: between 10 items and 30 items, now 30 items, alert line 40 items'
      );
    });

    it('calls a red threshold a limit', () => {
      render(<Sparkline label="Memory" points={PTS} threshold={40} thresholdTone="crit" />);
      expect(host().getAttribute('aria-label')).toContain('limit 40');
    });
  });
});
