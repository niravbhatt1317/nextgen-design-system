import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { KpiBars, KpiGauge } from './KpiCharts';
import type { KpiGaugeZone } from '../KpiCard/KpiCard.types';

const listen = vi.fn();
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

const ZONES: KpiGaugeZone[] = [
  { from: 90, to: 95, tone: 'crit', word: 'Low' },
  { from: 95, to: 98, tone: 'warn', word: 'Watch' },
  { from: 98, to: 100, tone: 'good', word: 'On target' },
];

interface Gauge {
  type: string;
  startAngle: number;
  endAngle: number;
  min: number;
  max: number;
  radius: string;
  progress?: { show: boolean; roundCap?: boolean; itemStyle: { color: string } };
  pointer?: { icon?: string; show?: boolean; itemStyle?: { color: string } };
  axisLine: { lineStyle: { width: number; color: [number, string][] } };
  detail: { offsetCenter: number[]; formatter: (v: number) => string };
  title: { show?: boolean; offsetCenter?: number[]; color?: string };
  data: { value: number; name?: string }[];
}
interface Option {
  series: Gauge[];
  graphic?: { elements: Record<string, unknown>[] };
  tooltip?: { formatter: () => string };
  grid?: { left: number; right: number };
}
const sent = (): Option => setOption.mock.calls.at(-1)?.[0] as Option;
const gauge = (): Gauge => sent().series[0] as Gauge;

/** Paint the tone tokens so they resolve. Sentinels, not colours. */
const paint = (): HTMLStyleElement => {
  const style = document.createElement('style');
  style.textContent =
    '[role="img"]{--mdt-chart-good: GOOD; --mdt-chart-warn: WARN; --mdt-chart-crit: CRIT;' +
    ' --mdt-chart-info: INFO; --mdt-neutral-110: INK; --mdt-success: OK; --mdt-destructive: BAD;' +
    ' --mdt-neutral-30: TRACK;}';
  document.head.appendChild(style);
  return style;
};

beforeEach(() => {
  setOption.mockClear();
  dispatchAction.mockClear();
  listen.mockClear();
});

describe('KpiGauge', () => {
  describe('the half ring', () => {
    it('is a half ring on a 0 to 100 scale', () => {
      render(<KpiGauge percent={72} caption="capacity" />);
      expect(gauge()).toMatchObject({
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 100,
      });
    });

    it('writes the number and its per-cent sign', () => {
      render(<KpiGauge percent={72} caption="capacity" />);
      expect(gauge().detail.formatter(72)).toBe('{n|72}{pc|%}');
      expect(gauge().data[0]?.name).toBe('capacity');
    });

    /* `.kpi-gauge-fill` with no `data-tone` is the plain dark ink, not a status colour — the
       default gauge is "Licensed users limit", and painting it green is a different reading. */
    it('fills in the plain ink when no tone is asked for', () => {
      const style = paint();
      render(<KpiGauge percent={72} caption="capacity" />);
      expect(gauge().progress?.itemStyle.color).toBe('hsl(INK)');
      style.remove();
    });

    it.each([
      ['crit', 'hsl(CRIT)'],
      ['warn', 'hsl(WARN)'],
      ['info', 'hsl(INFO)'],
      ['good', 'hsl(GOOD)'],
    ])('fills in the %s colour when it is asked for', (tone, ink) => {
      const style = paint();
      render(<KpiGauge percent={72} tone={tone as 'crit'} />);
      expect(gauge().progress?.itemStyle.color).toBe(ink);
      style.remove();
    });

    /* A toned gauge reads a status, so it keeps one decimal where a plain one rounds. */
    it('keeps a decimal when it is toned and rounds when it is not', () => {
      render(<KpiGauge percent={96.44} tone="warn" />);
      expect(gauge().data[0]?.value).toBe(96.4);
      render(<KpiGauge percent={96.44} />);
      expect(gauge().data[0]?.value).toBe(96);
    });

    /* `{(toned || p > 0) && <path/>}`: a plain gauge reading nothing draws NO fill, where a
       zero-length progress with a round cap leaves a dot on the left end. */
    it('draws no fill at all for nothing, unless it is toned', () => {
      render(<KpiGauge percent={0} caption="done" />);
      expect(gauge().progress?.show).toBe(false);
      render(<KpiGauge percent={0} caption="done" tone="crit" />);
      expect(gauge().progress?.show).toBe(true);
    });

    /* A gauge has no word for ONE tick at an arbitrary value crossing the band, so it is drawn. */
    it('draws the "good at" tick where it is asked for, and nowhere otherwise', () => {
      render(<KpiGauge percent={72} target={80} />);
      expect(sent().graphic?.elements).toHaveLength(1);
      expect(sent().graphic?.elements[0]).toMatchObject({ type: 'line', z: 10 });
      render(<KpiGauge percent={72} />);
      expect(sent().graphic?.elements).toHaveLength(0);
    });

    it('says the number, the caption and the target aloud', () => {
      render(<KpiGauge percent={72} caption="capacity" target={80} />);
      expect(screen.getByRole('img')).toHaveAccessibleName('72% capacity, good at 80% or more');
    });

    it('takes a spoken line of its own instead', () => {
      render(<KpiGauge percent={72} caption="capacity" label="Nearly full" />);
      expect(screen.getByRole('img')).toHaveAccessibleName('Nearly full');
    });
  });

  describe('the zones gauge', () => {
    it('runs on the caller’s own scale', () => {
      render(<KpiGauge shape="zones" percent={98.5} zones={ZONES} min={90} max={100} />);
      expect(gauge()).toMatchObject({ min: 90, max: 100, startAngle: 180, endAngle: 0 });
    });

    /* `axisLine.lineStyle.color` takes the zones as fractions of the scale, which is the whole of
       what the hand-drawn arc paths were for. */
    it('paints each zone faint, as a share of the scale', () => {
      const style = paint();
      render(<KpiGauge shape="zones" percent={98.5} zones={ZONES} min={90} max={100} />);
      expect(gauge().axisLine.lineStyle.color.map((c) => c[0])).toEqual([0.5, 0.8, 1]);
      expect(gauge().axisLine.lineStyle.color[0]?.[1]).toContain('0.3');
      style.remove();
    });

    /* The dot is the POINTER with a circle icon: it already tracks the value. */
    it('puts the dot in the live zone’s full colour', () => {
      const style = paint();
      render(<KpiGauge shape="zones" percent={98.5} zones={ZONES} min={90} max={100} />);
      expect(gauge().pointer?.icon).toBe('circle');
      expect(gauge().pointer?.itemStyle?.color).toBe('hsl(GOOD)');
      style.remove();
    });

    it('follows the value into another zone', () => {
      const style = paint();
      render(<KpiGauge shape="zones" percent={93.2} zones={ZONES} min={90} max={100} />);
      expect(gauge().pointer?.itemStyle?.color).toBe('hsl(CRIT)');
      expect(gauge().data[0]?.name).toBe('Low');
      style.remove();
    });

    /* An axis label can only move along its own radius, which at 180° and 0° runs sideways, so
       the two ends are drawn where the original draws them. */
    it('labels the two ends of the scale', () => {
      render(<KpiGauge shape="zones" percent={98.5} zones={ZONES} min={90} max={100} />);
      const ends = sent().graphic?.elements ?? [];
      expect(ends).toHaveLength(2);
      expect((ends[0] as { style: { text: string } }).style.text).toBe('90%');
      expect((ends[1] as { style: { text: string } }).style.text).toBe('100%');
    });

    it('says the number, what it counts and the zone aloud', () => {
      render(
        <KpiGauge
          shape="zones"
          percent={98.5}
          caption="sending data"
          zones={ZONES}
          min={90}
          max={100}
        />
      );
      expect(screen.getByRole('img')).toHaveAccessibleName('98.5% sending data: On target');
    });

    it('writes its number and per-cent sign', () => {
      render(<KpiGauge shape="zones" percent={98.5} zones={ZONES} min={90} max={100} />);
      expect(gauge().detail.formatter(98.5)).toBe('{n|98.5}{pc|%}');
    });

    it('takes a spoken line of its own instead', () => {
      render(
        <KpiGauge shape="zones" percent={98.5} zones={ZONES} min={90} max={100} label="All well" />
      );
      expect(screen.getByRole('img')).toHaveAccessibleName('All well');
    });

    /* The word's ink is a `color-mix` resolved through the browser, and resolving one is a style
       recalculation — so the answer is kept. */
    it('works out the zone word’s ink once and keeps it', () => {
      const style = paint();
      render(<KpiGauge shape="zones" percent={98.5} zones={ZONES} min={90} max={100} />);
      const first = gauge().title.color;
      render(<KpiGauge shape="zones" percent={99.1} zones={ZONES} min={90} max={100} />);
      expect(gauge().title.color).toBe(first);
      style.remove();
    });

    /* A scale with no span at all would divide by nothing. */
    it('copes with a scale that starts where it ends', () => {
      render(<KpiGauge shape="zones" percent={90} zones={ZONES} min={90} max={90} />);
      expect(gauge().axisLine.lineStyle.color[0]?.[0]).toBe(5);
    });

    /* The colour list cannot be EMPTY: ECharts reads `[i][1]` off it for every tick and throws,
       which took the whole Storybook page down. A mocked test saw an empty array and was happy;
       only the browser caught it. */
    /* The original draws no ring at all here, which leaves a dot floating in space — and hands
       ECharts an empty colour list, which it reads `[i][1]` off and throws on. */
    it('rests on the plain track when it has no zones', () => {
      const style = paint();
      render(<KpiGauge shape="zones" percent={50} caption="done" />);
      expect(gauge().axisLine.lineStyle.color).toEqual([[1, 'hsl(TRACK)']]);
      expect(screen.getByRole('img')).toHaveAccessibleName('50% done');
      /* no zone means no status, so the dot is the plain gauge ink — the original paints it the
         SVG default black, which cannot be seen on a dark card */
      expect(gauge().pointer?.itemStyle?.color).toBe('hsl(INK)');
      style.remove();
    });
  });

  describe('the full ring', () => {
    /* `startAngle: 90, endAngle: -270` is "start at the top and go clockwise", which the original
       says with a `strokeDasharray` on a circle rotated -90°. */
    it('starts at twelve o’clock and goes the whole way round', () => {
      render(<KpiGauge shape="ring" percent={76} />);
      expect(gauge()).toMatchObject({ startAngle: 90, endAngle: -270 });
    });

    it('fills in the success green, or the danger red when it is bad', () => {
      const style = paint();
      render(<KpiGauge shape="ring" percent={76} />);
      expect(gauge().progress?.itemStyle.color).toBe('hsl(OK)');
      render(<KpiGauge shape="ring" percent={76} bad />);
      expect(gauge().progress?.itemStyle.color).toBe('hsl(BAD)');
      style.remove();
    });

    /* At 100% a round cap leaves a notch where the two ends meet, which is why the original
       swaps its dashed stroke for a plain closed circle. */
    it('drops the round cap and adds the halo once it is done', () => {
      render(<KpiGauge shape="ring" percent={100} />);
      expect(gauge().progress?.roundCap).toBe(false);
      expect(sent().graphic?.elements).toHaveLength(1);
      expect(sent().graphic?.elements[0]).toMatchObject({ type: 'circle' });
    });

    it('keeps the round cap and no halo while it is not', () => {
      render(<KpiGauge shape="ring" percent={76} />);
      expect(gauge().progress?.roundCap).toBe(true);
      expect(sent().graphic?.elements).toHaveLength(0);
    });

    it('draws no fill at all at nothing', () => {
      render(<KpiGauge shape="ring" percent={0} />);
      expect(gauge().progress?.show).toBe(false);
    });

    it('rounds its number', () => {
      render(<KpiGauge shape="ring" percent={76.4} />);
      expect(gauge().detail.formatter(76.4)).toBe('{n|76}{pc|%}');
      expect(screen.getByRole('img')).toHaveAccessibleName('76%');
    });
  });

  /* Hover is OPT-IN: most of these sit on a card that is itself a button, and a pill opening
     inside something you are about to click is noise. */
  describe('the hover, which is opt-in', () => {
    /* `EChart` gives an option with no `tooltip` an empty one so the theme's pill applies — and
       an empty tooltip on a gauge is still a tooltip, which ECharts fills with "name: value". */
    it('turns the pointer off outright unless it is given words', () => {
      render(<KpiGauge percent={72} caption="capacity" />);
      expect(sent().tooltip).toEqual({ show: false });
    });

    it('and on the bars too', () => {
      render(<KpiBars values={[1, 2]} base={1} threshold={2} />);
      expect(sent().tooltip).toEqual({ show: false });
    });

    it('says the caller’s words when it is', () => {
      render(<KpiGauge percent={72} caption="capacity" tip="72% of the licence" />);
      expect(sent().tooltip?.formatter()).toBe('72% of the licence');
    });
  });
});

describe('KpiBars', () => {
  const READINGS = [56, 44, 32, 38, 26, 34];

  it('draws a bar per reading', () => {
    render(<KpiBars values={READINGS} base={22} threshold={40} />);
    const bars = sent().series[1] as unknown as { data: number[]; barWidth: number };
    expect(bars.data).toEqual(READINGS);
    expect(bars.barWidth).toBe(9);
  });

  /* `Math.max(2, ...)` in the original: a reading of zero still draws a mark. */
  it('keeps a mark for a reading of nothing', () => {
    render(<KpiBars values={[0, 3]} base={2} threshold={4} />);
    expect((sent().series[1] as unknown as { barMinHeight: number }).barMinHeight).toBe(2);
  });

  /* The two rules run 12px past the plot's left edge to meet their labels, which a `markLine`
     cannot do — it spans the plot. */
  it('draws both rules and both labels, over the bars', () => {
    const elements = (() => {
      render(<KpiBars values={READINGS} base={22} threshold={40} />);
      return sent().graphic?.elements ?? [];
    })();
    expect(elements).toHaveLength(4);
    expect(elements.filter((e) => e.type === 'line')).toHaveLength(2);
    expect(elements.every((e) => e.z === 10)).toBe(true);
  });

  it('takes the caller’s own words for the two rules', () => {
    render(
      <KpiBars values={READINGS} base={22} threshold={40} baseLabel="Normal" thresholdLabel="3x" />
    );
    const words = (sent().graphic?.elements ?? []).filter((e) => e.type === 'text');
    expect(words.map((w) => (w as { style: { text: string } }).style.text)).toEqual([
      '3x',
      'Normal',
    ]);
  });

  /* The plot has to be exactly n pitches wide or the bars creep left, and ECharts clamps a
     negative `grid.right` to 0 — so the host reaches past the chart and gives it back. */
  it('draws past its own right edge and takes it back', () => {
    const { container } = render(<KpiBars values={READINGS} base={22} threshold={40} />);
    const host = container.querySelector<HTMLElement>('[role="img"]');
    expect(host?.style.width).toBe('114px');
    expect(host?.style.marginRight).toBe('-2px');
    expect(sent().grid?.right).toBe(0.5);
  });

  it('says the latest reading and both rules aloud', () => {
    render(<KpiBars values={READINGS} base={22} threshold={40} />);
    expect(screen.getByRole('img')).toHaveAccessibleName('34 now, base 22, 2x threshold 40');
  });

  it('takes a spoken line of its own instead', () => {
    render(<KpiBars values={READINGS} base={22} threshold={40} label="Rising" />);
    expect(screen.getByRole('img')).toHaveAccessibleName('Rising');
  });

  it('copes with no readings at all', () => {
    render(<KpiBars values={[]} base={2} threshold={4} />);
    expect(screen.getByRole('img')).toHaveAccessibleName('0 now, base 2, 2x threshold 4');
  });

  describe('the hover, which is opt-in', () => {
    it('is a picture, with no band and no keyboard, until it is given words', () => {
      render(<KpiBars values={READINGS} base={22} threshold={40} />);
      expect(screen.getByRole('img')).toBeInTheDocument();
      expect(screen.queryByRole('application')).not.toBeInTheDocument();
    });

    /* The band exists either way — it is what the keyboard steps through — but with no words it
       answers with none rather than with an empty pill. */
    it('leaves the band speechless while it is a picture', () => {
      render(<KpiBars values={READINGS} base={22} threshold={40} />);
      const band = sent().series[0] as unknown as {
        tooltip: { formatter: (p: unknown) => string };
        emphasis: { disabled: boolean };
      };
      expect(band.tooltip.formatter({ dataIndex: 0 })).toBe('');
      expect(band.emphasis.disabled).toBe(true);
    });

    it('says nothing for a reading that is not there', () => {
      render(<KpiBars values={READINGS} base={22} threshold={40} tip="Scans" />);
      const band = sent().series[0] as unknown as {
        tooltip: { formatter: (p: unknown) => string };
      };
      expect(band.tooltip.formatter({ dataIndex: 99 })).toBe('Scans · 0');
    });

    it('gains a band and the arrow keys when it is', async () => {
      render(<KpiBars values={READINGS} base={22} threshold={40} tip="Scans" />);
      const chart = screen.getByRole('application');
      chart.focus();
      await userEvent.keyboard('{ArrowRight}');
      expect(dispatchAction).toHaveBeenCalledWith({
        type: 'showTip',
        seriesIndex: 0,
        dataIndex: 0,
      });
      const band = sent().series[0] as unknown as {
        tooltip: { formatter: (p: unknown) => string };
      };
      expect(band.tooltip.formatter({ dataIndex: 1 })).toBe('Scans · 44');
    });
  });
});
