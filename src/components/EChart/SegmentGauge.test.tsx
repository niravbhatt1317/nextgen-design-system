import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { SegmentGauge } from './SegmentGauge';
import { partTokens, runsOf } from './segmentOptions';

const setOption = vi.fn();
vi.mock('echarts/core', () => ({
  use: vi.fn(),
  init: () => ({ setOption, resize: vi.fn(), dispose: vi.fn(), on: vi.fn() }),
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

type Stop = [number, string];
interface Ring {
  radius: string;
  axisLine: { lineStyle: { width: number; color: Stop[] } };
  detail: { show?: boolean; formatter?: () => string; color?: string; fontSize?: number };
  title: { show?: boolean; color?: string };
  data?: { name: string }[];
}
interface Option {
  series: Ring[];
  graphic: { elements: { type: string; style?: { text?: string } }[] };
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;
const host = (): HTMLElement => screen.getByRole('img');
const CLEAR = 'transparent';

const paint = (): HTMLStyleElement => {
  const s = document.createElement('style');
  s.textContent = [
    '[role="img"]{',
    '--mdt-chart-info: INFO; --mdt-chart-warn: WARN; --mdt-chart-crit: CRIT; --mdt-chart-good: GOOD;',
    '--mdt-chart-neutral: NEUTRAL; --mdt-neutral-20: TRACK;',
    '--mdt-chart-seq-a-5: SEQ5; --mdt-chart-seq-a-4: SEQ4; --mdt-chart-seq-a-3: SEQ3;',
    '}',
  ].join('');
  document.head.appendChild(s);
  return s;
};

const SPACE = [
  { value: 50, label: 'In use now', tone: 'quiet' as const },
  { value: 20, label: 'Its work', tone: 'good' as const, stand: true },
];

beforeEach(() => {
  vi.clearAllMocks();
});

describe('runsOf', () => {
  it('lays parts end to end as shares of the whole', () => {
    const runs = runsOf(
      [
        { value: 25, label: 'a' },
        { value: 25, label: 'b' },
      ],
      100,
      ['A', 'B']
    );
    expect(runs.map((r) => [r.from, r.to, r.colour])).toEqual([
      [0, 0.25, 'A'],
      [0.25, 0.5, 'B'],
    ]);
  });

  it('never draws a part with a reading thinner than a visible sliver', () => {
    const [run] = runsOf([{ value: 0.1, label: 'a' }], 100, ['A']);
    expect(run?.to).toBeCloseTo(0.03);
  });

  it('skips empty parts and stops at a full ring', () => {
    const runs = runsOf(
      [
        { value: 0, label: 'none' },
        { value: 90, label: 'a' },
        { value: 90, label: 'b' },
        { value: 10, label: 'past' },
      ],
      100,
      ['X', 'A', 'B', 'C']
    );
    expect(runs.map((r) => r.colour)).toEqual(['A', 'B']);
    expect(runs[1]?.to).toBe(1);
  });

  it('falls back to clear for a part with no colour', () => {
    expect(runsOf([{ value: 10, label: 'a' }], 100, [])[0]?.colour).toBe(CLEAR);
  });
});

describe('partTokens', () => {
  it('gives untoned parts the blues in order and toned parts their token', () => {
    expect(
      partTokens([
        { value: 1, label: 'a' },
        { value: 1, label: 'b', tone: 'crit' },
        { value: 1, label: 'c' },
        { value: 1, label: 'd', tone: 'quiet' },
      ])
    ).toEqual(['chart-info', 'chart-crit', 'chart-seq-a-5', 'chart-neutral']);
  });

  it('keeps the last blue once the shades run out', () => {
    const many = Array.from({ length: 8 }, (_, i) => ({ value: 1, label: String(i) }));
    expect(partTokens(many).slice(-2)).toEqual(['chart-seq-a-1', 'chart-seq-a-1']);
  });
});

describe('SegmentGauge', () => {
  describe('rendering', () => {
    it('draws the kpi size by default, 104 × 62', () => {
      render(<SegmentGauge label="Space" parts={SPACE} />);
      expect(host().style.width).toBe('104px');
      expect(host().style.height).toBe('62px');
    });

    it('draws the panel size at 140 × 70', () => {
      render(<SegmentGauge label="Budget" size="panel" parts={SPACE} />);
      expect(host().style.width).toBe('140px');
      expect(host().style.height).toBe('70px');
    });

    it('forwards its ref and className to the wrapper', () => {
      const ref = createRef<HTMLDivElement>();
      render(<SegmentGauge ref={ref} label="Space" parts={SPACE} className="mine" />);
      expect(ref.current).toHaveClass('mine');
    });
  });

  describe('the ring', () => {
    it('paints the parts, a gap between them, then the free track', () => {
      const s = paint();
      render(<SegmentGauge label="Space" parts={SPACE} />);
      const stops = sent().series[0]?.axisLine.lineStyle.color ?? [];
      expect(stops[0]).toEqual([0.5, expect.stringContaining('NEUTRAL')]);
      expect(stops[1]?.[1]).toBe(CLEAR);
      expect(stops[2]).toEqual([0.7, expect.stringContaining('GOOD')]);
      expect(stops[3]).toEqual([1, expect.stringContaining('TRACK')]);
      s.remove();
    });

    it('draws the part that stands out again, wider, with everything else clear', () => {
      render(<SegmentGauge label="Space" parts={SPACE} />);
      const [base, stand] = sent().series;
      expect(stand?.axisLine.lineStyle.width).toBeGreaterThan(base?.axisLine.lineStyle.width ?? 0);
      const shown = stand?.axisLine.lineStyle.color.filter((c) => c[1] !== CLEAR) ?? [];
      expect(shown).toHaveLength(1);
      expect(stand?.detail.show).toBe(false);
    });

    it('draws no second ring when nothing stands out', () => {
      render(<SegmentGauge label="Budget" parts={[{ value: 30, label: 'a' }]} />);
      expect(sent().series).toHaveLength(1);
    });

    it('shows the empty track for no parts', () => {
      const s = paint();
      render(<SegmentGauge label="Nothing" parts={[]} />);
      expect(sent().series[0]?.axisLine.lineStyle.color).toEqual([
        [1, expect.stringContaining('TRACK')],
      ]);
      s.remove();
    });

    it('paints the untoned parts in the blues', () => {
      const s = paint();
      render(
        <SegmentGauge
          label="Budget"
          parts={[
            { value: 10, label: 'a' },
            { value: 10, label: 'b' },
            { value: 10, label: 'c', tone: 'warn' },
          ]}
        />
      );
      const inks = (sent().series[0]?.axisLine.lineStyle.color ?? []).map((c) => c[1]).join(' ');
      expect(inks).toContain('INFO');
      expect(inks).toContain('SEQ5');
      expect(inks).toContain('WARN');
      s.remove();
    });
  });

  describe('limit', () => {
    it('marks the limit with a round-ended tick and leaves the ring past it the plain track', () => {
      const s = paint();
      render(<SegmentGauge label="Space" parts={SPACE} limit={85} />);
      const stops = sent().series[0]?.axisLine.lineStyle.color ?? [];
      expect(stops.at(-1)).toEqual([1, expect.stringContaining('TRACK')]);
      expect(stops.map((c) => c[1]).join(' ')).not.toContain('CRIT');
      const tick = sent().graphic.elements[0] as { type: string; style: { lineCap: string } };
      expect(tick.type).toBe('line');
      expect(tick.style.lineCap).toBe('round');
      s.remove();
    });

    it('draws the same ring with or without a limit', () => {
      render(<SegmentGauge label="Space" parts={SPACE} limit={85} />);
      const withLimit = sent().series[0]?.axisLine.lineStyle.color;
      setOption.mockClear();
      render(<SegmentGauge label="Space" parts={SPACE} />);
      expect(sent().series[0]?.axisLine.lineStyle.color).toEqual(withLimit);
    });
  });

  describe('words', () => {
    it('writes the figure in its verdict colour and the two ends under a kpi gauge', () => {
      render(
        <SegmentGauge
          label="Space"
          parts={SPACE}
          figure="Fits"
          figureTone="good"
          ends={['Empty', 'Full']}
        />
      );
      const o = sent();
      expect(o.series[0]?.detail.formatter?.()).toBe('Fits');
      expect(o.series[0]?.title.show).toBe(false);
      expect(o.graphic.elements.map((e) => e.style?.text)).toEqual(['Empty', 'Full']);
    });

    it('writes a panel gauge’s figure and caption, and leaves its ends out', () => {
      render(
        <SegmentGauge
          label="Budget"
          size="panel"
          parts={SPACE}
          figure="332"
          caption="of 2,048 MB"
          captionTone="warn"
          ends={['Empty', 'Full']}
        />
      );
      const ring = sent().series[0];
      expect(ring?.detail.fontSize).toBe(20);
      expect(ring?.title.show).toBe(true);
      expect(ring?.data?.[0]?.name).toBe('of 2,048 MB');
      expect(sent().graphic.elements).toHaveLength(0);
    });

    it('writes nothing in the hollow when given nothing', () => {
      render(<SegmentGauge label="Space" size="panel" parts={SPACE} />);
      expect(sent().series[0]?.detail.formatter?.()).toBe('');
      expect(sent().series[0]?.data?.[0]?.name).toBe('');
    });
  });

  describe('legend', () => {
    it('names every part, and the limit', () => {
      render(<SegmentGauge label="Space" parts={SPACE} limit={85} legend />);
      expect(screen.getByText('In use now')).toBeInTheDocument();
      expect(screen.getByText('Its work')).toBeInTheDocument();
      expect(screen.getByText('85 limit')).toBeInTheDocument();
    });

    it('is left out by default', () => {
      render(<SegmentGauge label="Space" parts={SPACE} />);
      expect(screen.queryByText('In use now')).not.toBeInTheDocument();
    });

    it('names the parts without a limit', () => {
      render(<SegmentGauge label="Budget" parts={[{ value: 1.5, label: 'Flare' }]} legend />);
      expect(screen.getByText('Flare')).toBeInTheDocument();
      expect(screen.queryByText(/limit/)).not.toBeInTheDocument();
    });
  });

  describe('hover', () => {
    interface Slice {
      value: number;
      name: string;
      tooltip?: { show?: boolean; formatter?: () => string };
    }
    const pie = () =>
      sent().series.find((x) => (x as unknown as { type: string }).type === 'pie') as unknown as
        | { data: Slice[]; startAngle: number; endAngle: number; radius: number[] }
        | undefined;

    it('answers no pointer by default', () => {
      render(<SegmentGauge label="Space" parts={SPACE} />);
      expect(pie()).toBeUndefined();
      expect((setOption.mock.calls[0][0] as { tooltip: { show?: boolean } }).tooltip.show).toBe(
        false
      );
    });

    it('lays an invisible half ring over the band, one slice per part', () => {
      render(
        <SegmentGauge
          label="Budget"
          max={2048}
          parts={[
            { value: 230, label: 'Log slice' },
            { value: 102, label: 'Flare' },
          ]}
          hover
        />
      );
      const ring = pie();
      expect(ring?.startAngle).toBe(180);
      expect(ring?.endAngle).toBe(0);
      expect(ring?.data.map((d) => d.name)).toEqual(['Log slice', 'Flare', '']);
      expect(ring?.data[0]?.tooltip?.formatter?.()).toBe('Log slice · 230 of 2,048 (11%)');
      expect(ring?.data[2]?.tooltip?.show).toBe(false);
    });

    it('sizes each slice to the run it draws, the visible sliver included', () => {
      render(<SegmentGauge label="Space" parts={[{ value: 0.5, label: 'tiny' }]} hover />);
      expect(pie()?.data[0]?.value).toBeCloseTo(0.03);
      expect(pie()?.data[0]?.tooltip?.formatter?.()).toBe('tiny · 0.5 of 100 (1%)');
    });

    it('leaves no spare slice when the parts fill the ring', () => {
      render(<SegmentGauge label="Full" parts={[{ value: 100, label: 'all' }]} hover />);
      expect(pie()?.data).toHaveLength(1);
    });
  });

  describe('accessibility', () => {
    it('speaks the total, every part, the limit and the figure', () => {
      render(<SegmentGauge label="Space in Zone A" parts={SPACE} limit={85} figure="Fits" />);
      expect(host()).toHaveAccessibleName(
        'Space in Zone A: 70 of 100, In use now 50, Its work 20, limit 85, Fits'
      );
    });

    it('speaks a fraction to one decimal', () => {
      render(<SegmentGauge label="Budget" max={2048} parts={[{ value: 1.25, label: 'Flare' }]} />);
      expect(host()).toHaveAccessibleName('Budget: 1.3 of 2,048, Flare 1.3');
    });
  });
});
