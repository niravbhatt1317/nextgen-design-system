import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { StackedBars } from './StackedBars';
import type { StackedBarsRow, StackedBarsSeries } from '../Chart/Chart.types';

/** What the component binds to the live instance, so a test can fire it. */
const listen = vi.fn();
const fire = (event: string, payload: unknown): void => {
  listen.mock.calls
    .filter((c) => c[0] === event)
    .forEach((c) => (c[1] as (e: unknown) => void)(payload));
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

const SERIES: StackedBarsSeries[] = [
  { key: 'crashing', label: 'Crashing', tone: 'crit' },
  { key: 'degraded', label: 'Degraded', tone: 'warn' },
  { key: 'silent', label: 'Silent', tone: 'quiet' },
  { key: 'healthy', label: 'Healthy', tone: 'good' },
];
const row = (name: string, v: [number, number, number, number]): StackedBarsRow => ({
  id: name,
  name,
  total: v[0] + v[1] + v[2] + v[3],
  values: { crashing: v[0], degraded: v[1], silent: v[2], healthy: v[3] },
});
const ROWS = [row('Metrics', [40, 63, 32, 1979]), row('Logs', [0, 61, 32, 1992])];
const UNIT = { one: 'agent', many: 'agents' };

interface Seg {
  name?: string;
  stack?: string;
  barWidth: number;
  z: number;
  xAxisIndex?: number;
  itemStyle: { color: string; borderRadius: number | number[]; borderWidth?: number };
  tooltip: { show?: boolean; formatter?: (p: unknown) => string };
  label?: { formatter: (p: { dataIndex: number }) => string };
  data: ({ value: number | null; label?: { show: boolean } } | number)[];
}
interface Option {
  xAxis: { min: number; max: number }[];
  yAxis: {
    data?: string[];
    z?: number;
    axisLabel?: { formatter: (v: string, i: number) => string };
  }[];
  series: Seg[];
}
const sent = (): Option => setOption.mock.calls.at(-1)?.[0] as Option;
const segs = (): Seg[] => sent().series.slice(1);
const valuesOf = (i: number): (number | null)[] =>
  segs()[i]?.data.map((d) => (d as { value: number | null }).value) ?? [];

/** Paint the tone tokens onto the host so they resolve. Sentinels, not colours. */
const paint = (): HTMLStyleElement => {
  const style = document.createElement('style');
  style.textContent =
    '[role="application"]{--mdt-chart-crit: CRIT; --mdt-chart-warn: WARN;' +
    ' --mdt-chart-neutral: QUIET; --mdt-chart-good: GOOD; --mdt-secondary: ROW;}';
  document.head.appendChild(style);
  return style;
};

const onPick = vi.fn();
const show = (extra: Record<string, unknown> = {}) =>
  render(
    <StackedBars
      title="Module health"
      series={SERIES}
      rows={ROWS}
      unit={UNIT}
      onPick={onPick}
      {...extra}
    />
  );

beforeEach(() => {
  setOption.mockClear();
  dispatchAction.mockClear();
  listen.mockClear();
  onPick.mockClear();
});

describe('StackedBars', () => {
  describe('what it draws', () => {
    it('gives every colour its own series, stacked', () => {
      show();
      expect(segs()).toHaveLength(4);
      expect(segs().map((g) => g.name)).toEqual(['Crashing', 'Degraded', 'Silent', 'Healthy']);
      expect(segs().every((g) => g.stack === 'all')).toBe(true);
    });

    it('paints each colour its tone', () => {
      const style = paint();
      show();
      expect(segs().map((g) => g.itemStyle.color)).toEqual([
        'hsl(CRIT)',
        'hsl(WARN)',
        'hsl(QUIET)',
        'hsl(GOOD)',
      ]);
      style.remove();
    });

    /* `.mdt-chart-stack-seg:last-child { border-radius: 0 4px 4px 0 }` — the bar is rounded where
       it ENDS and nowhere else, so only the last colour shown carries it, and only on its right. */
    it('rounds the bar where it ends and nowhere else', () => {
      show();
      expect(segs()[3]?.itemStyle.borderRadius).toEqual([0, 4, 4, 0]);
      expect(
        segs()
          .slice(0, 3)
          .every((g) => g.itemStyle.borderRadius === 0)
      ).toBe(true);
    });

    it('names each row over what it is on', () => {
      show();
      const say = sent().yAxis[0]?.axisLabel?.formatter;
      expect(say?.('Metrics', 0)).toBe('{n|Metrics}\n{t|on 2,114 agents}');
    });

    /* A 1px border is centred on the rect's edge, so it covers half a pixel inside each face and
       the fill comes out one short of the width asked for. */
    it('asks for a bar one taller than the stylesheet draws', () => {
      show();
      expect(segs()[0]?.barWidth).toBe(23);
    });

    it('prints each count on its own segment', () => {
      show();
      expect(segs()[1]?.label?.formatter({ dataIndex: 0 })).toBe('63');
      expect(segs()[3]?.label?.formatter({ dataIndex: 1 })).toBe('1,992');
    });

    /* Every formatter is handed an index by ECharts, not by us; one past the end must come back
       with something rather than throw inside a redraw. */
    it('copes with an index past the last row', () => {
      show();
      expect(sent().yAxis[0]?.axisLabel?.formatter('Metrics', 9)).toBe('Metrics');
      expect(segs()[0]?.label?.formatter({ dataIndex: 9 })).toBe('0');
    });

    /* A row need not carry a figure for every colour; a missing one counts as none. */
    it('treats a colour a row says nothing about as none', () => {
      const bare: StackedBarsRow[] = [{ id: 'r', name: 'Bare', total: 4, values: { healthy: 4 } }];
      show({ rows: bare });
      expect(valuesOf(0)).toEqual([null]);
      expect(segs()[0]?.tooltip.formatter?.({ dataIndex: 0 })).toBe('Bare · Crashing · 0 agents');
      expect(screen.getByRole('application')).toHaveAccessibleName(
        'Bare: 0 crashing, 0 degraded, 0 silent, 4 healthy, on 4 agents'
      );
    });

    it('draws nothing at all with no rows', () => {
      const { container } = render(
        <StackedBars title="t" series={SERIES} rows={[]} unit={UNIT} onPick={onPick} />
      );
      expect(container).toBeEmptyDOMElement();
    });
  });

  describe('the floors under a segment', () => {
    /* `min-width: 2px`, or 4 for a segment that follows another — the stylesheet lengthens the
       bar to pay for it and so does this. */
    it('keeps a count of one visible, and wider when it follows another', () => {
      show();
      const [first, second] = [valuesOf(0)[0], valuesOf(2)[1]];
      expect(first).toBeGreaterThanOrEqual(40);
      expect(second).toBeGreaterThanOrEqual(32);
    });

    /* NULL, not 0: a zero-width rect still carries its 1px border, which drew a hairline of the
       page colour inside the bar. The stylesheet filters a count of none out of the row. */
    it('draws nothing at all for a count of none', () => {
      show();
      expect(valuesOf(0)).toEqual([40, null]);
    });
  });

  describe('the hover', () => {
    it('says the row, the colour and the count', () => {
      show();
      expect(segs()[0]?.tooltip.formatter?.({ dataIndex: 0 })).toBe(
        'Metrics · Crashing · 40 agents'
      );
      expect(segs()[2]?.tooltip.formatter?.({ dataIndex: 1 })).toBe('Logs · Silent · 32 agents');
    });

    it('says nothing for a row that is not there', () => {
      show();
      expect(segs()[0]?.tooltip.formatter?.({ dataIndex: 9 })).toBe('');
    });

    /* The stylesheet gives every SEGMENT a tooltip and the row only a fill, so the wash is there
       to be washed and clicked, never to speak. */
    it('leaves the row’s own wash silent', () => {
      show();
      expect(sent().series[0]?.tooltip.show).toBe(false);
    });

    /* The wash is under the segments, so hovering one never reaches it and the row stayed unlit
       exactly where someone is about to click. */
    it('lights the row when the pointer is on one of its colours', () => {
      show();
      fire('mouseover', { seriesIndex: 2, dataIndex: 1 });
      expect(dispatchAction).toHaveBeenCalledWith({
        type: 'highlight',
        seriesIndex: 0,
        dataIndex: 1,
      });
    });

    it('puts it out again on the way off', () => {
      show();
      fire('mouseout', { seriesIndex: 2, dataIndex: 1 });
      expect(dispatchAction).toHaveBeenCalledWith({
        type: 'downplay',
        seriesIndex: 0,
        dataIndex: 1,
      });
    });

    /* ECharts leaves the last pill up rather than closing one it has no words for, so moving off
       a segment onto its row's ground kept showing that segment's words. */
    it('clears the pill when the pointer reaches the row’s bare ground', () => {
      show();
      fire('mouseover', { seriesIndex: 0, dataIndex: 1 });
      expect(dispatchAction).toHaveBeenCalledWith({ type: 'hideTip' });
    });

    it('ignores a pointer that is on no mark at all', () => {
      show();
      fire('mouseover', { seriesIndex: 2 });
      expect(dispatchAction).not.toHaveBeenCalled();
    });
  });

  describe('choosing', () => {
    it('hands back the colour under the pointer', () => {
      show();
      /* series 0 is the row's wash, so the colours start at 1 */
      fire('click', { seriesIndex: 3, dataIndex: 0 });
      expect(onPick).toHaveBeenCalledWith(ROWS[0], 'silent');
    });

    /* The wash IS the row, so a click on it means the whole row rather than one colour. */
    it('hands back the whole row when the click misses every colour', () => {
      show();
      fire('click', { seriesIndex: 0, dataIndex: 1 });
      expect(onPick).toHaveBeenCalledWith(ROWS[1], 'all');
    });

    it('ignores a click on a row that is not there', () => {
      show();
      fire('click', { seriesIndex: 0, dataIndex: 9 });
      expect(onPick).not.toHaveBeenCalled();
    });

    it('opens the whole row from the keyboard', async () => {
      show();
      screen.getByRole('application').focus();
      await userEvent.keyboard('{ArrowDown}{Enter}');
      expect(onPick).toHaveBeenCalledWith(ROWS[0], 'all');
    });
  });

  describe('the legend, which is the switch', () => {
    it('lists every colour, all on to start with', () => {
      show();
      SERIES.forEach((g) => {
        expect(screen.getByRole('button', { name: g.label })).toHaveAttribute(
          'aria-pressed',
          'true'
        );
      });
    });

    it('drops a colour from the bars when it is switched off', async () => {
      show();
      await userEvent.click(screen.getByRole('button', { name: 'Healthy' }));
      expect(segs()).toHaveLength(3);
      expect(segs().map((g) => g.name)).toEqual(['Crashing', 'Degraded', 'Silent']);
    });

    /* The scale follows what is SHOWN, which is the point of the legend being a switch. */
    it('rescales around what is left', async () => {
      show();
      const before = sent().xAxis[0]?.max ?? 0;
      await userEvent.click(screen.getByRole('button', { name: 'Healthy' }));
      expect(sent().xAxis[0]?.max ?? 0).toBeLessThan(before);
    });

    /* Switching one off leaves fewer series than the last option, and a merge would leave the
       dropped colour on screen. */
    it('rounds the bar on whichever colour now ends it', async () => {
      show();
      await userEvent.click(screen.getByRole('button', { name: 'Healthy' }));
      expect(segs()[2]?.itemStyle.borderRadius).toEqual([0, 4, 4, 0]);
    });

    it('switches one back on again', async () => {
      show();
      const healthy = screen.getByRole('button', { name: 'Healthy' });
      await userEvent.click(healthy);
      await userEvent.click(healthy);
      expect(segs()).toHaveLength(4);
    });

    /* At least one colour stays on, or there is no chart left to read. */
    it('refuses to switch off the last one standing', async () => {
      show();
      for (const g of SERIES) await userEvent.click(screen.getByRole('button', { name: g.label }));
      expect(segs()).toHaveLength(1);
    });
  });

  describe('the words around it', () => {
    it('writes the numbers under the bars and names the unit', () => {
      show();
      expect(screen.getByText('0')).toBeInTheDocument();
      expect(screen.getByText('Agents')).toBeInTheDocument();
    });

    it('keeps a column of figures beside the bars when asked', () => {
      show({
        side: (r: StackedBarsRow) => ({
          lead: `${String(r.values.crashing ?? 0)} crashing`,
          alert: (r.values.crashing ?? 0) > 0,
          rest: ' · 184 restarts',
        }),
        sideLabel: 'Crashing and restarts',
      });
      expect(screen.getByRole('list', { name: 'Crashing and restarts' })).toBeInTheDocument();
      expect(screen.getByText('40 crashing')).toBeInTheDocument();
    });

    it('gives the chart the whole card when there is no column beside it', () => {
      const { container } = show();
      expect(container.querySelector('.mdt-chart-stack-split--solo')).toBeInTheDocument();
    });

    it('draws a rule for every number under the bars', () => {
      const { container } = show();
      const grid = container.querySelector('.mdt-chart-stack-grid');
      expect(grid?.querySelectorAll('i').length).toBe(
        container.querySelectorAll('.mdt-chart-stack-axis span').length
      );
    });
  });

  describe('the rest of its contract', () => {
    it('reads every row aloud', () => {
      show();
      expect(screen.getByRole('application')).toHaveAccessibleName(
        'Metrics: 40 crashing, 63 degraded, 32 silent, 1,979 healthy, on 2,114 agents. ' +
          'Logs: 0 crashing, 61 degraded, 32 silent, 1,992 healthy, on 2,085 agents'
      );
    });

    it('forwards a ref', () => {
      const ref = createRef<HTMLDivElement>();
      render(
        <StackedBars title="t" series={SERIES} rows={ROWS} unit={UNIT} onPick={onPick} ref={ref} />
      );
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('keeps a className, and renders whatever the caller puts after the body', () => {
      const { container } = show({ className: 'mine', children: <p>drawer</p> });
      expect(container.firstElementChild).toHaveClass('mine');
      expect(screen.getByText('drawer')).toBeInTheDocument();
    });
  });
});
