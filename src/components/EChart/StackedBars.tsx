import { forwardRef, useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { Card, CardBody, CardHeader } from '../Card';
import { EChart } from './EChart';
import type { EChartsInstance } from './EChart.types';
import { fadedOut } from './likenessParts';
import type { ChartPalette } from './chartTheme';
import { formatCount, nounFor } from '../Chart/chartFormat';
import { scaleOf } from '../Chart/stackedScale';
import type { Scale } from '../Chart/stackedScale';
import type {
  StackedBarsProps,
  StackedBarsRow,
  StackedBarsSeries,
  StackedBarsSide,
} from '../Chart/Chart.types';
import '../Chart/chart.css';
import { CHART_SIZE, CHART_WEIGHT } from './chartType';

/* ── The row, out of `chart.css` ──────────────────────────────────────────────
   `.mdt-chart-stack-row` is 54px tall and holds a 22px bar; the name column is
   150 with a 16 gap, and the row pads 12 either side so its hover fill reaches
   past the names and the bars' end. */
const ROW = 54;
const BAR = 22;
const NAME = 150;
const NAME_GAP = 16;
const PAD = 12;
/** `.mdt-chart-stack-row:hover` — the whole row, name and bar together. */
const ROW_RADIUS = 8;

/**
 * The page showing between two segments, and how the engine draws it.
 *
 * The stylesheet gets it from `background-clip: content-box` with a 2px pad on ONE side. A border
 * is the engine's only equivalent and it eats from all four, so it is drawn at 1 and the 2px lost
 * across is the same 2px the clip costs; the height is given back by asking for a bar two taller.
 */
const SEAM = 1;

/** `min-width` on a segment, and on one that follows another (2 of which is its own pad). */
const FIRST_FLOOR = 2;
const NEXT_FLOOR = 4;

/** A number sits on a segment only when it fits: about this much per digit, plus room. */
const DIGIT_W = 7.5;
const DIGIT_ROOM = 8;

/** The width the host is assumed to have before anything has measured it. */
const UNMEASURED = 760;

const toneColour = (tone: StackedBarsSeries['tone'], p: ChartPalette): string => {
  if (tone === 'crit') return p.crit;
  if (tone === 'warn') return p.warn;
  return tone === 'quiet' ? p.neutral : p.good;
};

/**
 * How wide a segment is drawn, floored so that a count of one is still a mark.
 *
 * `min-width: 2px`, or 4 for a segment that follows another. The stylesheet lengthens the whole
 * bar to pay for it and so does this — the floor is in the reading's own units, worked out from
 * the plot's measured width, because the engine has no `min-width`.
 */
const floored = (v: number, first: boolean, scale: Scale, plot: number): number | null => {
  /* NULL, not 0. The stylesheet filters a count of none out of the row altogether; a zero-width
     rect still carries its 1px border, which drew a hairline of the page colour inside the bar. */
  if (v <= 0) return null;
  const floor = ((first ? FIRST_FLOOR : NEXT_FLOOR) * scale.max) / Math.max(1, plot);
  return Math.max(v, floor);
};

/** The line beside a bar: the lead (red with a dot when it is the problem), then the rest. */
const SideRow = ({ row, side }: { row: StackedBarsRow; side: StackedBarsSide }) => (
  <div className="mdt-chart-stack-side-row" role="listitem">
    <span className="mdt-chart-stack-side-name">{row.name}</span>
    <span className="mdt-chart-stack-side-fig">
      <span className="mdt-chart-stack-lead" data-bad={side.alert ? '' : undefined}>
        {side.lead}
      </span>
      {side.rest}
    </span>
  </div>
);

/** The axis number's anchor: the first starts on 0, the last ends on the bar's end, the rest centred. */
const edgeOf = (i: number, n: number): string | undefined => {
  if (i === 0) return 'first';
  return i === n - 1 ? 'last' : undefined;
};

const build =
  (
    rows: StackedBarsRow[],
    shown: StackedBarsSeries[],
    unit: { one: string; many: string },
    scale: Scale
  ) =>
  (p: ChartPalette, width: number): EChartsOption => {
    const host = width || UNMEASURED;
    /* Where the bars run, inside a plot that is the WHOLE card. The row's wash covers its name as
       well as its bar, and a band is clipped to its grid — so the grid takes everything and the
       scale pushes the bars into the track, exactly as the bar list does it. */
    const track = Math.max(1, host - NAME - NAME_GAP - PAD * 2);
    const perPx = scale.max / track;
    const names = rows.map((r) => r.name);
    const last = shown.length - 1;
    return {
      grid: { left: 0, right: 0, top: 0, bottom: 0 },
      xAxis: [
        /* The SEGMENTS' scale: zero is where the track starts, and the plot reaches back past the
           names and 12 either side, so a row's wash covers everything the row button covers. */
        {
          type: 'value',
          min: -(NAME + NAME_GAP + PAD) * perPx,
          max: scale.max + PAD * perPx,
          show: false,
          axisPointer: { show: false },
        },
        /* The WASH's scale, whose zero is the plot's left EDGE. A bar grows from its axis's zero,
           not from the plot's edge, so on the segments' scale the wash began at the track and the
           names sat outside it — the row's own fill covers them (Nirav, 2026-12-13). A second
           axis is cheaper than stacking a negative half just to reach back. */
        { type: 'value', min: 0, max: host * perPx, show: false, axisPointer: { show: false } },
      ],
      yAxis: [
        {
          type: 'category',
          inverse: true,
          data: names,
          axisLine: { show: false },
          axisTick: { show: false },
          axisPointer: { show: false },
          /* above the wash, which is a series and would otherwise paint over the names */
          z: 3,
          /* the name over "on 2,114 agents", as the row writes it */
          axisLabel: {
            align: 'left',
            margin: -PAD,
            width: NAME,
            overflow: 'truncate',
            formatter: (name: string, i: number) => {
              const r = rows[i];
              return r === undefined
                ? name
                : `{n|${name}}\n{t|on ${formatCount(r.total)} ${nounFor(r.total, unit)}}`;
            },
            rich: {
              n: {
                fontSize: CHART_SIZE.body,
                fontWeight: CHART_WEIGHT.medium,
                color: p.text,
                lineHeight: 20,
                align: 'left',
              },
              t: {
                fontSize: CHART_SIZE.bodySmall,
                color: p.captionInk,
                lineHeight: 16,
                align: 'left',
              },
            },
          },
        },
        /* the wash's own category axis — two bar series on one axis divide the band between them */
        { type: 'category', inverse: true, data: names, show: false, axisPointer: { show: false } },
      ],
      series: [
        {
          /* The row's wash. Not a `hoverBand`, because this one carries no words of its own: the
             stylesheet gives every SEGMENT a tooltip and the row only a fill, so the band is here
             to be washed and clicked, never to speak. */
          type: 'bar',
          xAxisIndex: 1,
          yAxisIndex: 1,
          barWidth: ROW,
          z: 1,
          itemStyle: { color: fadedOut(p.rowWash), borderRadius: ROW_RADIUS },
          emphasis: { disabled: false, itemStyle: { color: p.rowWash } },
          tooltip: { show: false },
          data: rows.map(() => host * perPx),
        },
        ...shown.map((g, i) => ({
          name: g.label,
          type: 'bar' as const,
          stack: 'all',
          /* One taller than the stylesheet's bar. A 1px border is centred on the rect's edge, so
             it covers half a pixel inside each face and the fill comes out one short — measured,
             a `barWidth` of 24 painted 23 (Nirav, 2026-12-13). */
          barWidth: BAR + SEAM,
          z: 2,
          itemStyle: {
            color: toneColour(g.tone, p),
            borderColor: p.ground,
            borderWidth: SEAM,
            /* the bar is rounded where it ENDS and nowhere else, so only the last colour shown
               carries it and only on its right */
            borderRadius: i === last ? [0, 4, 4, 0] : 0,
          },
          emphasis: { disabled: false, itemStyle: { borderColor: p.text } },
          tooltip: {
            formatter: (params: unknown) => {
              const { dataIndex = 0 } = params as { dataIndex?: number };
              const r = rows[dataIndex];
              if (r === undefined) return '';
              const v = r.values[g.key] ?? 0;
              return `${r.name} · ${g.label} · ${formatCount(v)} ${nounFor(v, unit)}`;
            },
          },
          label: {
            show: true,
            /* the count belongs to its segment and is not a target of its own */
            silent: true,
            position: 'inside' as const,
            fontSize: CHART_SIZE.bodySmall,
            fontWeight: CHART_WEIGHT.semibold,
            color: p.ground,
            formatter: ({ dataIndex }: { dataIndex: number }) =>
              formatCount(rows[dataIndex]?.values[g.key] ?? 0),
          },
          data: rows.map((r) => {
            const v = r.values[g.key] ?? 0;
            /* `overflow: hidden` hides the stylesheet's number on a sliver; the engine has no
               such thing, so whether it fits is worked out and the label switched off per datum */
            const drawn = (v / scale.max) * track - (i === 0 ? 0 : 2);
            const fits = drawn >= formatCount(v).length * DIGIT_W + DIGIT_ROOM;
            return {
              value: floored(v, i === 0, scale, track),
              label: { show: v > 0 && fits },
            };
          }),
        })),
      ],
    };
  };

/**
 * One stacked bar per row on a card, on a shared number axis, with a legend whose colours hide or
 * show themselves and an optional column of figures beside the bars.
 *
 * Prop for prop the chart it replaces, with the BARS drawn by the engine. The card, the legend
 * switch, the numbers under the bars and the column beside them stay DOM, as they are in the
 * original — only the plot moved.
 *
 * The legend is the switch, at least one colour stays on, and the scale follows what is shown. A
 * click hands back the row and either the colour under the pointer or `'all'`.
 *
 * @example
 * ```tsx
 * <StackedBars title="Module health" series={SERIES} rows={rows} unit={{ one: 'agent', many: 'agents' }}
 *   side={(r) => ({ lead: `${r.values.crashing} crashing`, alert: r.values.crashing > 0, rest: ' · 184 restarts' })}
 *   onPick={(row, key) => open(row, key)} />
 * ```
 */
const StackedBars = forwardRef<HTMLDivElement, StackedBarsProps>(
  ({ title, series, rows, unit, side, sideLabel, onPick, children, renderer, className }, ref) => {
    const [off, setOff] = useState<string[]>([]);
    const shown = series.filter((g) => !off.includes(g.key));
    /* at least one colour stays on */
    const toggle = (key: string) => {
      setOff((p) => {
        if (p.includes(key)) return p.filter((k) => k !== key);
        return series.length - p.length > 1 ? [...p, key] : p;
      });
    };
    /* The chart's own box, measured: the step between the numbers under the bars grows until they
       stand clear of each other, so the scale depends on how wide the card is. */
    const chart = useRef<HTMLDivElement | null>(null);
    const [width, setWidth] = useState(0);
    useLayoutEffect(() => {
      const el = chart.current;
      if (el === null) return undefined;
      const measure = () => {
        setWidth(el.getBoundingClientRect().width);
      };
      measure();
      if (typeof ResizeObserver === 'undefined') return undefined;
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => {
        ro.disconnect();
      };
    }, []);
    const scale = scaleOf(rows, shown, Math.max(0, width - NAME - NAME_GAP - PAD * 2));

    /* What the bound handlers need, read when they fire rather than when they were bound: `bind`
       runs once per ENGINE instance and the legend changes `shown` on every click. */
    const live = useRef({ rows, shown, onPick });
    live.current = { rows, shown, onPick };

    /**
     * Wash the row the pointer is on, wherever in it the pointer is.
     *
     * The wash is series 0 and the segments sit over it, so hovering a SEGMENT never reaches it
     * and the row stayed unlit exactly where someone is about to click. The chart is told to
     * light the band for the row under the pointer instead.
     */
    const bind = useCallback((engine: EChartsInstance) => {
      const wash = (type: 'highlight' | 'downplay') => (e: unknown) => {
        const { seriesIndex, dataIndex } = e as { seriesIndex?: number; dataIndex?: number };
        if (dataIndex === undefined) return;
        /* The wash says nothing of its own, and ECharts leaves the last pill up rather than
           closing one it has no words for — so moving off a segment onto its row's ground kept
           showing that segment's words. */
        if (seriesIndex === 0) {
          if (type === 'highlight') engine.dispatchAction({ type: 'hideTip' });
          return;
        }
        engine.dispatchAction({ type, seriesIndex: 0, dataIndex });
      };
      engine.on('mouseover', wash('highlight'));
      engine.on('mouseout', wash('downplay'));
      engine.on('click', (e: unknown) => {
        const { seriesIndex = 0, dataIndex = 0 } = e as {
          seriesIndex?: number;
          dataIndex?: number;
        };
        const now = live.current;
        const row = now.rows[dataIndex];
        if (row === undefined) return;
        /* the wash IS the row, so a click on it means the whole row rather than one colour */
        now.onPick(row, seriesIndex === 0 ? 'all' : (now.shown[seriesIndex - 1]?.key ?? 'all'));
      });
    }, []);

    if (rows.length === 0) return null;
    const many = unit.many.charAt(0).toUpperCase() + unit.many.slice(1);
    const said = rows
      .map((r) => {
        const counts = series
          .map((g) => `${formatCount(r.values[g.key] ?? 0)} ${g.label.toLowerCase()}`)
          .join(', ');
        return `${r.name}: ${counts}, on ${formatCount(r.total)} ${nounFor(r.total, unit)}`;
      })
      .join('. ');
    return (
      <Card ref={ref} className={cn('mdt-rounded-xl', className)}>
        <CardHeader
          plain
          heading={
            <span className="mdt-chart-stack-head">
              {title}
              {/* the legend is the switch: each colour hides or shows itself */}
              <span className="mdt-chart-stack-legend" role="group" aria-label="Show or hide">
                {series.map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    className="mdt-chart-stack-legend__b"
                    aria-pressed={!off.includes(g.key)}
                    onClick={() => {
                      toggle(g.key);
                    }}
                  >
                    <i className="mdt-chart-stack-key" data-tone={g.tone} />
                    {g.label}
                  </button>
                ))}
              </span>
            </span>
          }
        />
        <CardBody>
          <div className="mdt-chart-stack">
            <div className={cn('mdt-chart-stack-split', !side && 'mdt-chart-stack-split--solo')}>
              <div className="mdt-chart-stack-left">
                {/* the plot reaches 12 past the column either side, as the rows' hover does */}
                <div className="mdt-chart-stack-chart" ref={chart}>
                  {/* The rules stay DOM. They run across the TRACK only, and the plot is the whole
                      card — an axis's own `splitLine` would carry them back under the names. They
                      sit behind the chart, which is transparent where it is not drawn, so a row's
                      wash covers them exactly as the row's own background does. */}
                  <div className="mdt-chart-stack-grid" aria-hidden="true">
                    {scale.ticks.map((t) => (
                      <i key={t} style={{ left: `${String((t / scale.max) * 100)}%` }} />
                    ))}
                  </div>
                  <EChart
                    renderer={renderer}
                    height={rows.length * ROW}
                    /* The rows themselves, nothing added. An earlier draft counted them and
                       called them by the UNIT, which read "2 agents by state" for two modules
                       holding two thousand agents each. */
                    spoken={said}
                    option={build(rows, shown, unit, scale)}
                    /* Switching a colour OFF leaves the option with fewer series than the last
                       one, and a merge would leave the dropped colour on screen. */
                    replaceMerge
                    onReady={bind}
                    steps={rows.length}
                    stepSeries={0}
                    onStep={(i) => {
                      const row = rows[i];
                      if (row !== undefined) onPick(row, 'all');
                    }}
                  />
                </div>
                <div className="mdt-chart-stack-axis" aria-hidden="true">
                  {scale.ticks.map((t, i) => (
                    <span
                      key={t}
                      data-edge={edgeOf(i, scale.ticks.length)}
                      style={{ left: `${String((t / scale.max) * 100)}%` }}
                    >
                      {formatCount(t)}
                    </span>
                  ))}
                </div>
                <div className="mdt-chart-stack-cap" aria-hidden="true">
                  {many}
                </div>
              </div>
              {side && (
                <div className="mdt-chart-stack-right" role="list" aria-label={sideLabel}>
                  {rows.map((row) => (
                    <SideRow key={row.id} row={row} side={side(row)} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardBody>
        {children}
      </Card>
    );
  }
);

StackedBars.displayName = 'StackedBars';

export { StackedBars };
