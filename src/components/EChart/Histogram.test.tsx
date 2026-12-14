import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Histogram } from './Histogram';

/**
 * What `EChart` binds to the live instance: a click on a mark means the same as Enter on it.
 *
 * Captured rather than ignored, so a test can fire the handler the component registered and prove
 * a pointer reaches `onPick` — jsdom has no ECharts to click.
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

/** Readings laid out bar by bar, so a test can say what each bar should hold. */
const fromBins = (counts: number[], w: number): number[] =>
  counts.flatMap((c, i) => Array.from({ length: c }, () => (i + 0.5) * w));
/* a 5% budget: bars are 0.5 wide, bars 0–9 are within it, 10 on are over */
const CPU = fromBins([43, 406, 392, 390, 405, 429, 45, 0, 0, 4, 1, 0, 1], 0.5);

interface Axis {
  type: string;
  max?: number;
  interval?: number;
  data?: string[];
}
interface Band {
  data: number[];
  tooltip: { formatter: (p: unknown) => string };
}
interface Bars {
  silent: boolean;
  barCategoryGap: string;
  data: { value: number; itemStyle: { color: string } }[];
}
interface Rule {
  z: number;
  markLine: {
    data: { xAxis: number }[];
    label: { formatter: string; align: string; padding: number[] };
  };
}
interface Option {
  grid: { left: number; right: number; top: number; bottom: number };
  xAxis: Axis[];
  yAxis: Axis[];
  series: [Band, Bars, Rule];
}
const sent = (): Option => setOption.mock.calls[0][0] as Option;
const bars = (): Bars => sent().series[1];
const values = (): number[] => bars().data.map((d) => d.value);

/** Paint the tone tokens onto the host so they resolve. Sentinels, not colours. */
const paint = (): HTMLStyleElement => {
  const style = document.createElement('style');
  style.textContent = '[role="application"]{--mdt-chart-bar: BAR; --mdt-chart-crit: CRIT;}';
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
  render(<Histogram vals={CPU} budget={5} unit="%" {...extra} />);

beforeEach(() => {
  setOption.mockClear();
  dispatchAction.mockClear();
  listen.mockClear();
});

describe('Histogram', () => {
  describe('what it draws', () => {
    /* A bar is a TENTH of the budget wide — the rule that puts the budget on a bar EDGE rather
       than through the middle of one, so no bar mixes members under and over it. */
    it('gives every bar a tenth of the budget, and reaches past it', () => {
      show();
      expect(sent().xAxis[1]?.max).toBe(13);
      expect(sent().series[2].markLine.data).toEqual([{ xAxis: 10 }]);
    });

    it('sorts every reading into its bar', () => {
      show();
      expect(values().slice(0, 7)).toEqual([43, 406, 392, 390, 405, 429, 45]);
    });

    /* The scale ends on a round figure at or above the tallest bar, so the half-way rule is round
       too: 429 goes to 500, not to 429. */
    it('tops the count scale at a round figure', () => {
      show();
      expect(sent().yAxis[0]?.max).toBe(500);
      expect(sent().yAxis[0]?.interval).toBe(250);
    });

    it('paints everything past the budget red', () => {
      const style = paint();
      show();
      const inks = bars().data.map((d) => d.itemStyle.color);
      expect(inks.slice(0, 10)).toEqual(Array.from({ length: 10 }, () => 'hsl(BAR)'));
      expect(inks.slice(10)).toEqual(Array.from({ length: 3 }, () => 'hsl(CRIT)'));
      style.remove();
    });

    it('names the budget on its line', () => {
      show();
      expect(sent().series[2].markLine.label.formatter).toBe('Budget 5 %');
    });

    /* The word sits right of its line, and flips to the left of it once the line is far enough
       across that the word would otherwise run off the card. */
    it('puts the budget’s word on the near side of its line when the line is far across', () => {
      show();
      expect(sent().series[2].markLine.label.align).toBe('right');
      expect(sent().series[2].markLine.label.padding).toEqual([0, 4, 0, 0]);
    });

    it('and on the far side when the readings run well past it', () => {
      show({ vals: fromBins([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], 0.5) });
      expect(sent().series[2].markLine.label.align).toBe('left');
      expect(sent().series[2].markLine.label.padding).toEqual([0, 0, 0, 4]);
    });

    it('writes the counts up the side', () => {
      show();
      const say = (sent().yAxis[0] as { axisLabel: { formatter: (v: number) => string } }).axisLabel
        .formatter;
      expect([say(0), say(250), say(500)]).toEqual(['0', '250', '500']);
    });

    /* `z-index: 1` on `.mdt-chart-histo__budget`: the rule reads over the bars, not under them. */
    it('draws the rule over the bars', () => {
      show();
      expect(sent().series[2].z).toBeGreaterThan(2);
    });
  });

  describe('the floors under a bar', () => {
    /* `min-height: 3px`, or 4 past the budget. `barMinHeight` is set per SERIES and these need
       two floors — and it would raise the empty bars, which the original draws as nothing. */
    it('keeps a bar of one member visible, and a red one taller still', () => {
      show();
      /* the scale is 0–500 over 119px, so 3px is 12.6 and 4px is 16.8 */
      expect(values()[10]).toBeCloseTo(16.8, 1); // 1 host, PAST the budget — the taller floor
      expect(values()[9]).toBeCloseTo(12.6, 1); // 4 hosts, the last bar WITHIN it
    });

    it('draws nothing at all for a bar with no members', () => {
      show();
      expect(values()[7]).toBe(0);
      expect(values()[8]).toBe(0);
    });

    it('leaves a bar that clears its floor alone', () => {
      show();
      expect(values()[1]).toBe(406);
    });

    /* Under the budget the floor is the shorter one. */
    it('uses the shorter floor on a bar within the budget', () => {
      show({ vals: fromBins([1, 400], 0.5) });
      /* 400 tops the scale at 400, so 3px of a 119px plot is 10.08 */
      expect(values()[0]).toBeCloseTo((3 * 400) / 119, 1);
    });
  });

  describe('the gaps', () => {
    /* The stylesheet gaps bars by a NUMBER; the engine gaps them by a share of the band. */
    it('turns its 2px gap into a share of the band', () => {
      const undo = measured(426);
      show();
      expect(bars().barCategoryGap).toBe(`${String((2 * 13 * 100) / 426)}%`);
      undo();
    });

    it('leaves the gutter for the counts and nothing on the right', () => {
      show();
      expect(sent().grid.left).toBe(40);
      expect(sent().grid.right).toBe(0);
      expect(sent().grid.top).toBe(20);
    });
  });

  describe('the words around it', () => {
    it('writes the two ends of the reading scale under the plot', () => {
      show();
      expect(screen.getByText('0')).toBeInTheDocument();
      expect(screen.getByText(/6.5 %/)).toBeInTheDocument();
    });

    /* The scale ends on the last BAR EDGE, and it always reaches a quarter past the budget so
       there is somewhere to show what is over it — 350 × 1.25 is 437.5, which rounds up to the
       13th bar's edge at 455, however low the readings are. */
    it('ends the scale on a bar edge, a quarter past the budget at least', () => {
      show({ vals: fromBins([1, 1], 35), budget: 350, unit: 'MB' });
      expect(screen.getByText(/455 MB/)).toBeInTheDocument();
    });

    it('leaves those words outside the chart', () => {
      show();
      expect(screen.getByRole('application')).not.toHaveTextContent('6.5 %');
    });
  });

  describe('the hover', () => {
    it('says the bar’s range and how many fall in it', () => {
      show();
      expect(sent().series[0].tooltip.formatter({ dataIndex: 0 })).toBe('0–0.5 % · 43 hosts');
      expect(sent().series[0].tooltip.formatter({ dataIndex: 10 })).toBe('5–5.5 % · 1 host');
    });

    /* "Nothing is over budget" is an answer, and a bar of height 0 cannot be hovered — so the
       band carries it for the whole bin. The hand-rolled chart disables exactly this bin. */
    it('answers for a bar with no members at all', () => {
      show();
      expect(sent().series[0].tooltip.formatter({ dataIndex: 7 })).toBe('3.5–4 % · 0 hosts');
    });

    /* ECharts hands the formatter whatever index it has; one past the end must come back as a
       count of none rather than throw inside a redraw. */
    it('says none for a bar that is not there', () => {
      show();
      expect(sent().series[0].tooltip.formatter({ dataIndex: 99 })).toContain('0 hosts');
    });

    it('takes the caller’s own noun', () => {
      show({ noun: { one: 'collector', many: 'collectors' } });
      expect(sent().series[0].tooltip.formatter({ dataIndex: 10 })).toBe('5–5.5 % · 1 collector');
    });

    it('takes the caller’s own way of writing an edge', () => {
      show({ format: (n: number) => n.toFixed(2) });
      expect(sent().series[0].tooltip.formatter({ dataIndex: 0 })).toBe('0.00–0.50 % · 43 hosts');
    });

    it('has a band per bar, the full height', () => {
      show();
      expect(sent().series[0].data).toEqual(Array.from({ length: 13 }, () => 1));
    });

    /* Two live marks would hover twice, in two places, worded differently. */
    it('leaves the bars silent, so only the band answers', () => {
      show();
      expect(bars().silent).toBe(true);
    });
  });

  describe('choosing a bar', () => {
    it('hands back which readings fall in it, and its range', async () => {
      const onPick = vi.fn();
      show({ onPick });
      screen.getByRole('application').focus();
      await userEvent.keyboard('{ArrowRight}{Enter}');
      expect(onPick).toHaveBeenCalledWith(expect.any(Array), '0–0.5 %');
      expect((onPick.mock.calls[0]?.[0] as number[]).length).toBe(43);
    });

    /* The original's bars are buttons, so a pointer has to be able to press one too. */
    it('answers a pointer as well as the keyboard', () => {
      const onPick = vi.fn();
      show({ onPick });
      clickMark(0, 1);
      expect(onPick).toHaveBeenCalledWith(expect.any(Array), '0.5–1 %');
    });

    /* `disabled={!b}`: an empty bar opens nothing, because there is nothing to open. */
    it('opens nothing for a bar with no members', () => {
      const onPick = vi.fn();
      show({ onPick });
      clickMark(0, 7);
      expect(onPick).not.toHaveBeenCalled();
    });

    it('copes with no handler at all', () => {
      show();
      clickMark(0, 1);
      expect(screen.getByRole('application')).toBeInTheDocument();
    });
  });

  describe('the rest of its contract', () => {
    it('says what the chart shows and how many are over', () => {
      show();
      expect(screen.getByRole('application')).toHaveAccessibleName(
        `How ${String(CPU.length)} hosts spread against a budget of 5 %: 2 over it`
      );
    });

    it('forwards a ref', () => {
      const ref = createRef<HTMLDivElement>();
      render(<Histogram vals={CPU} budget={5} unit="%" ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('keeps a className alongside its own', () => {
      const { container } = render(<Histogram vals={CPU} budget={5} unit="%" className="mine" />);
      expect(container.firstElementChild).toHaveClass('mine');
      expect(container.firstElementChild).toHaveClass('mdt-chart-histo-wrap');
    });

    /* Through a plain parent the chart's negative margins collapse OUT and move it. */
    it('wraps the chart in a block formatting context at the plot’s own height', () => {
      const { container } = render(<Histogram vals={CPU} budget={5} unit="%" />);
      const row = container.querySelector<HTMLElement>('[style*="flow-root"]');
      expect(row?.style.height).toBe('140px'); // 20 + 119 + 1
    });

    /* ECharts will not put a grid's foot nearer the host's than half an axis label, so the host
       is given room it will not argue with and gives the surplus back. */
    it('asks for more room under the plot than it keeps', () => {
      const { container } = render(<Histogram vals={CPU} budget={5} unit="%" />);
      const host = container.querySelector<HTMLElement>('[role="application"]');
      expect(host?.style.height).toBe('151px'); // 20 + 119 + 12
      expect(host?.style.marginBottom).toBe('-11px');
      expect(sent().grid.bottom).toBe(12);
    });
  });
});
