import type { Meta, StoryObj } from '@storybook/react';
import type { EChartsOption } from 'echarts';
import type { ReactNode } from 'react';
import { EChart } from './EChart';
import type { ChartPalette } from './chartTheme';
import { BarList } from '../Chart/BarList';
import { ColumnChart } from '../Chart/ColumnChart';
import { StatusBlocks } from '../Chart/StatusBlocks';
import { TrendLine } from '../Chart/TrendLine';
import { Histogram } from '../Chart/Histogram';
import { HeatTable } from '../Chart/HeatTable';
import { StackedBars } from '../Chart/StackedBars';
import { formatCount, shareOf } from '../Chart/chartFormat';

/* ────────────────────────────────────────────────────────────────
 * Every hand-rolled chart, drawn twice: once by the CSS that ships, once by the
 * engine. Same data, same card width, one above the other, so the comparison is
 * something you look at rather than something you are told.
 *
 * Numbers are MEASURED out of `chart.css`, never copied off a screenshot — the
 * 132px column box, the 36px status block, the 150px trend, the 120px histogram,
 * the radii and the exact tokens. Where the engine cannot reach a number the CSS
 * reaches, the story says so underneath rather than quietly settling for close.
 *
 * This is a question being answered — "can the engine wear our design?" — not a
 * migration. What each one loses is under it.
 * ──────────────────────────────────────────────────────────────── */

const meta = {
  title: 'New Components/Chart/EChart likeness',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'Each chart this library already has, rebuilt on ECharts and shown directly under the',
          'original. The paint matches in every case. What does not carry over is listed under',
          'each pair — and it is the same four things nearly every time, because they all come',
          'from the same place: the hand-rolled charts are **DOM**, and the engine draws **one SVG**.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const CARD = 436;

/** The two charts, one above the other, with what the move costs underneath. */
const Pair = ({
  original,
  engine,
  loses,
  width = CARD,
}: {
  original: ReactNode;
  engine: ReactNode;
  loses: ReactNode;
  width?: number;
}): ReactNode => (
  <div style={{ width, display: 'grid', gap: 26 }}>
    <section>
      <h3 style={head}>The hand-rolled chart</h3>
      {original}
    </section>
    <section>
      <h3 style={head}>The same chart, drawn by the engine</h3>
      {engine}
    </section>
    <section style={foot}>
      <b style={{ color: 'hsl(var(--mdt-foreground))' }}>What the move costs</b>
      <div style={{ marginTop: 6 }}>{loses}</div>
    </section>
  </div>
);

const head = { font: '600 13px/1.4 inherit', margin: '0 0 8px' } as const;
const foot = {
  font: '13px/1.6 inherit',
  color: 'hsl(var(--mdt-muted-foreground))',
  borderTop: '1px solid hsl(var(--mdt-border))',
  paddingTop: 12,
} as const;

/* Every one of these loses the same thing, so it is said once and referred to. */
const NOT_DOM = (
  <>
    Each mark stops being a focusable element with its own <code>ChartTip</code> hover, because the
    engine draws one <code>&lt;svg&gt;</code> instead of a tree of buttons. Labels become SVG text:
    not selectable, and truncated by <code>axisLabel.overflow</code> rather than{' '}
    <code>text-overflow</code>.
  </>
);

/* ── 1 · Bar list ────────────────────────────────────────────────────────────
   chart.css: 8px bar, radius 0/4/4/0 (the data end only), 13px/20px label, a
   12px muted share 6px after the count, `chart-bar` turning `chart-good` on the
   current row, 2px row gap. The columns are derived from the CSS grid at this
   card: minmax(64px, 34%) of the 420px content is 143, + 8 padding + 12 gap. */
const FLEET = [
  { label: '7.4.0', n: 1086, current: true },
  { label: '7.3.2', n: 702, current: false },
  { label: '7.2.9', n: 287, current: false },
  { label: '7.1.4', n: 58, current: false },
  { label: '6.9.0', n: 1, current: false },
];
const FLEET_TOTAL = FLEET.reduce((s, r) => s + r.n, 0);
const atFleet = (i: number) => FLEET[i] ?? { label: '', n: 0, current: false };
const pct = (n: number) => `${String(shareOf(n, FLEET_TOTAL))}%`;

const barListOption = (p: ChartPalette): EChartsOption => ({
  grid: { left: 163, right: 106, top: 0, bottom: 0 },
  xAxis: { type: 'value', max: Math.max(...FLEET.map((r) => r.n)), show: false },
  yAxis: [
    {
      type: 'category',
      inverse: true,
      data: FLEET.map((r) => r.label),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: p.text,
        fontSize: 13,
        align: 'left',
        margin: 155,
        formatter: (v: string, i: number) => (atFleet(i).current ? `${v} {q|current}` : v),
        rich: { q: { color: p.mutedText, fontSize: 12 } },
      },
    },
    {
      /* the value column. A series label would sit at the end of its bar and stagger. */
      type: 'category',
      inverse: true,
      position: 'right',
      data: FLEET.map((r) => r.label),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: p.text,
        fontSize: 13,
        align: 'right',
        margin: 98,
        formatter: (_v: string, i: number) =>
          `${formatCount(atFleet(i).n)} {s|${pct(atFleet(i).n)}}`,
        rich: { s: { color: p.mutedText, fontSize: 12, padding: [0, 0, 0, 6] } },
      },
    },
  ],
  series: [
    {
      type: 'bar',
      barWidth: 8,
      barMinHeight: 2 /* the CSS keeps a 2px stub so a count of 1 still shows */,
      itemStyle: { borderRadius: [0, 4, 4, 0] },
      data: FLEET.map((r) => ({ value: r.n, itemStyle: { color: r.current ? p.good : p.bar } })),
    },
  ],
});

/** One row per group, its bar scaled to the biggest, the count and share beside it. */
export const BarListLikeness: Story = {
  name: '1 · Bar list',
  render: () => (
    <Pair
      original={
        <BarList
          rows={FLEET.map((r) => ({
            label: r.label,
            n: r.n,
            current: r.current,
            tip: `${r.label} · ${formatCount(r.n)} agents`,
          }))}
        />
      }
      engine={
        <EChart
          spoken="Agents by version: 7.4.0 current with 1,086, then 702, 287, 58 and 1"
          height={FLEET.length * 30}
          option={barListOption}
        />
      }
      loses={
        <>
          {NOT_DOM} The row hover goes too — CSS lights the whole 436px band, the engine can only
          emphasise the bar. And the three columns stop being fluid:{' '}
          <code>minmax(64px, 34%) | 1fr | auto</code> becomes pixels derived for one card width.
        </>
      }
    />
  ),
};

/* ── 2 · Columns ─────────────────────────────────────────────────────────────
   chart.css: a 132px box with 20px of head-room for the counts, 8px gaps,
   columns radius 4/4/0/0, a 1px bottom rule, the count 12/16 at weight 500
   (muted at zero) 4px above, the x labels 12/16 muted 6px below. */
const SILENT = [
  { label: 'Under 1h', n: 0, crit: false },
  { label: '1–6h', n: 4, crit: false },
  { label: '6–24h', n: 10, crit: false },
  { label: '1–2 days', n: 18, crit: true },
  { label: 'Over 2 days', n: 0, crit: true },
];

const columnsOption = (p: ChartPalette): EChartsOption => ({
  /* 20px of head-room, exactly what padding-top buys the counts in the CSS */
  grid: { left: 0, right: 0, top: 20, bottom: 22 },
  xAxis: {
    type: 'category',
    data: SILENT.map((c) => c.label),
    axisTick: { show: false },
    axisLine: { lineStyle: { color: p.line } },
    axisLabel: { color: p.mutedText, fontSize: 12, margin: 6, interval: 0 },
  },
  yAxis: { type: 'value', show: false, max: Math.max(...SILENT.map((c) => c.n)) },
  series: [
    {
      type: 'bar',
      /* the CSS gives each column 1fr of a 436px row with 8px gaps */
      barCategoryGap: '12%',
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      label: {
        show: true,
        position: 'top',
        distance: 4,
        fontSize: 12,
        fontWeight: 500,
        color: p.text,
      },
      data: SILENT.map((c) => ({
        value: c.n,
        itemStyle: { color: c.crit ? p.crit : p.quiet },
        /* a zero count reads in the muted ink, as the CSS does with [data-zero] */
        label: { color: c.n === 0 ? p.mutedText : p.text },
      })),
    },
  ],
});

/** One column per group, its count above it and its name under. */
export const ColumnsLikeness: Story = {
  name: '2 · Columns',
  render: () => (
    <Pair
      original={
        <ColumnChart
          cols={SILENT.map((c) => ({
            label: c.label,
            n: c.n,
            tone: c.crit ? 'crit' : 'quiet',
            tip: `${c.label} silent · ${String(c.n)} agents`,
          }))}
        />
      }
      engine={
        <EChart
          spoken="Agents by how long they have been silent: 0, 4, 10, 18 and 0"
          height={132 + 22}
          option={columnsOption}
        />
      }
      loses={
        <>
          {NOT_DOM} A zero column is <code>disabled</code> in the CSS version, so it cannot be
          clicked or focused at all; the engine has no notion of a disabled mark, only of one that
          happens to have no height.
        </>
      }
    />
  ),
};

/* ── 3 · Status blocks ───────────────────────────────────────────────────────
   chart.css: a 36px row of equal blocks, 4px gaps (2px past 60 blocks), radius
   4, green at or above 98, amber at or above 96, red under. Every block is the
   same height — the colour is the whole message. */
const PERIODS = Array.from({ length: 24 }, (_, i) => {
  const dip: Record<number, number> = { 14: 97.2, 15: 96.4, 16: 95.7, 17: 97.6 };
  return {
    label: i === 23 ? 'Now' : `${String(i).padStart(2, '0')}:00`,
    value: i === 23 ? 98.2 : (dip[i] ?? 98.9 + ((i * 37) % 7) / 10),
  };
});
const toneOf = (v: number, p: ChartPalette) => (v >= 98 ? p.good : v >= 96 ? p.warn : p.crit);

const blocksOption = (p: ChartPalette): EChartsOption => ({
  grid: { left: 0, right: 0, top: 0, bottom: 0 },
  xAxis: { type: 'category', data: PERIODS.map((b) => b.label), show: false },
  yAxis: { type: 'value', show: false, max: 1 },
  series: [
    {
      type: 'bar',
      /* every block is full height: the VALUE is carried by colour, not by size */
      barCategoryGap: '11%',
      itemStyle: { borderRadius: 4 },
      data: PERIODS.map((b) => ({ value: 1, itemStyle: { color: toneOf(b.value, p) } })),
    },
  ],
});

/** A status history: one block per period, coloured by its share. */
export const StatusBlocksLikeness: Story = {
  name: '3 · Status blocks',
  render: () => (
    <Pair
      original={
        <StatusBlocks
          blocks={PERIODS}
          axis={['24h ago', '12h ago', 'Now']}
          label="Agents sending data, the last 24 hours"
          what="sending data"
        />
      }
      engine={
        <EChart
          spoken="Agents sending data over 24 hours: steady near 99% with a dip to 95.7% mid-afternoon"
          height={36}
          option={blocksOption}
        />
      }
      loses={
        <>
          {NOT_DOM} The legend, the axis words and the quiet note naming the worst period are{' '}
          <b>not part of the chart at all</b> in the original — they are siblings in the component.
          Rebuilding the block row on the engine leaves all three to be rebuilt in DOM anyway, which
          is most of what the component is.
        </>
      }
    />
  ),
};

/* ── 4 · Trend line ──────────────────────────────────────────────────────────
   chart.css: a 150px plot with a 40px gutter for the side scale, the line 2px
   in `chart-info` (or `chart-good`), its wash the same colour at 0.12, three
   grid rules in `border`, the scale 12/16 muted at lo / mid / hi. */
const READINGS = Array.from({ length: 25 }, (_, i) => ({
  t: i,
  v: 97.4 + Math.sin(i * 0.7) * 1.1 + (i === 13 ? -1.9 : 0),
}));
const TREND_LO = 94;
const TREND_HI = 100;
const AREA_FADE = 0.12;

const trendOption = (p: ChartPalette): EChartsOption => ({
  grid: { left: 40, right: 0, top: 8, bottom: 22 },
  xAxis: {
    type: 'category',
    data: READINGS.map((r) => String(r.t)),
    boundaryGap: false,
    axisTick: { show: false },
    axisLine: { show: false },
    /* the original prints three words under the line, not a tick per reading */
    axisLabel: {
      color: p.mutedText,
      fontSize: 12,
      interval: (i: number) => i === 0 || i === 12 || i === READINGS.length - 1,
      formatter: (_v: string, i: number) => (i === 0 ? '16:30' : i === 12 ? '04:30' : 'Now'),
    },
  },
  yAxis: {
    type: 'value',
    min: TREND_LO,
    max: TREND_HI,
    /* an explicit interval, not splitNumber: left to choose, ECharts picks "nice" numbers and
       printed 94/96/99/100 where the original prints exactly lo, the middle and hi */
    interval: (TREND_HI - TREND_LO) / 2,
    axisLine: { show: false },
    axisLabel: { color: p.mutedText, fontSize: 12, formatter: (v: number) => `${String(v)}%` },
    splitLine: { lineStyle: { color: p.line } },
  },
  series: [
    {
      type: 'line',
      smooth: false,
      symbol: 'circle',
      symbolSize: 10,
      showSymbol: false,
      lineStyle: { width: 2, color: p.info },
      itemStyle: { color: p.info, borderColor: p.ground, borderWidth: 2 },
      areaStyle: { color: p.info, opacity: AREA_FADE },
      data: READINGS.map((r) => r.v),
    },
  ],
  tooltip: { trigger: 'axis', axisPointer: { type: 'line' } },
});

/** A reading over time: a line, a pale wash under it and a three-step side scale. */
export const TrendLineLikeness: Story = {
  name: '4 · Trend line',
  render: () => (
    <Pair
      original={
        <TrendLine
          points={READINGS}
          lo={TREND_LO}
          hi={TREND_HI}
          axis={['16:30', '04:30', 'Now']}
          tip={(pt) => `${String(pt.t)}:00 · ${pt.v.toFixed(1)}%`}
        />
      }
      engine={
        <EChart
          spoken="Agents on the current version over 12 hours, between 94 and 100 percent"
          height={150 + 30}
          option={trendOption}
        />
      }
      loses={
        <>
          {NOT_DOM} In exchange this is the one that <b>gains</b> the most: the original draws its
          hover with a full-height strip per point and a hand-placed dot, while the engine gives a
          crosshair and a tooltip that reads every series at the hovered time — which is what makes
          a second or third line possible at all.
        </>
      }
    />
  ),
};

/* ── 5 · Histogram ───────────────────────────────────────────────────────────
   chart.css: a 120px plot, 40px gutter, 2px between bins, bars radius 4/4/0/0
   with a 3px floor, red past the budget, the budget a dashed `chart-crit` rule
   with its word 20px above the plot. */
const BUDGET = 1;
const READINGS_PCT = [
  0.1, 0.2, 0.2, 0.3, 0.3, 0.3, 0.4, 0.4, 0.5, 0.5, 0.5, 0.6, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.4,
];
const STEP = BUDGET / 10;
/* 15, not 14: the largest reading is 1.4, which lands in bin 14, and 14 bins stop at 13 */
const BIN_COUNT = 15;
/* Bin by INDEX, not by comparing against a running edge. `0.1 * 3` is 0.30000000000000004, so
   `0.3 >= from` was false for the three 0.3 readings and they fell a bin to the left — the chart
   looked plausible and was wrong. The epsilon pulls a value sitting exactly on an edge up. */
const binOf = (v: number) => Math.floor(v / STEP + 1e-9);
const BINS = Array.from({ length: BIN_COUNT }, (_, i) => ({
  from: i * STEP,
  label: (i * STEP).toFixed(1),
  n: READINGS_PCT.filter((v) => binOf(v) === i).length,
  over: i >= 10,
}));

const histogramOption = (p: ChartPalette): EChartsOption => ({
  grid: { left: 40, right: 8, top: 20, bottom: 22 },
  xAxis: {
    type: 'category',
    data: BINS.map((b) => b.label),
    axisTick: { show: false },
    axisLine: { lineStyle: { color: p.line } },
    /* the original prints the two ends only, not a tick per bin */
    axisLabel: {
      color: p.mutedText,
      fontSize: 12,
      interval: (i: number) => i === 0 || i === BIN_COUNT - 1,
      formatter: (_v: string, i: number) =>
        i === 0 ? '0' : `${Math.max(...READINGS_PCT).toFixed(1)} %`,
    },
  },
  yAxis: {
    type: 'value',
    /* a count of hosts: never 2.5 of one */
    minInterval: 1,
    axisLabel: { color: p.mutedText, fontSize: 12 },
    splitLine: { lineStyle: { color: p.line } },
  },
  series: [
    {
      type: 'bar',
      barCategoryGap: '8%',
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      data: BINS.map((b) => ({ value: b.n, itemStyle: { color: b.over ? p.crit : p.bar } })),
      markLine: {
        silent: true,
        symbol: 'none',
        /* the budget sits on a bin EDGE, which is why the bins are a tenth of it wide */
        data: [{ xAxis: 9.5 }],
        lineStyle: { color: p.crit, type: 'dashed', width: 1 },
        label: {
          formatter: `Budget ${String(BUDGET)} %`,
          color: p.crit,
          fontSize: 12,
          fontWeight: 500,
          position: 'end',
        },
      },
    },
  ],
});

/** How a group spreads for one reading against its budget, everything past it red. */
export const HistogramLikeness: Story = {
  name: '5 · Histogram',
  render: () => (
    <Pair
      width={520}
      original={<Histogram vals={READINGS_PCT} budget={BUDGET} unit="%" />}
      engine={
        <EChart
          spoken="Hosts by CPU use against a 1% budget: most under half a percent, three over"
          height={120 + 42}
          option={histogramOption}
        />
      }
      loses={
        <>
          {NOT_DOM} The budget rule is the awkward one: the CSS puts it at an exact percentage of
          the plot, while a <code>markLine</code> can only sit on a category index — so{' '}
          <b>the bins have to stay a tenth of the budget wide</b> for the line to land on an edge
          rather than through a bar. The original enforces that in code; here it is a number in the
          option that nothing checks.
        </>
      }
    />
  ),
};

/* ── 6 · Heat table ──────────────────────────────────────────────────────────
   chart.css shades each cell at one of six LEVELS, not on a continuous ramp:
   level 0 is `muted` (no data at all) and 1–5 are `chart-s1…s5`, which are the
   same five values as `chart-seq-a-1…5`. The share is printed IN the cell, and
   turns from the quiet grey to the full ink on the two darkest shades. */
const HEAT_COLS = ['Silent', 'With a problem', 'Crashing module', 'Over budget', 'Behind 7.4.0'];
const WHOLE_RATE = [32, 50, 125, 24, 1048].map((k) => k / 2134);
const HEAT_ROWS = [
  { label: 'Retail stores', n: 1075, counts: [16, 27, 66, 15, 528] },
  { label: 'Retail core', n: 1059, counts: [16, 23, 59, 9, 520] },
];
/* the component's own rule: a cell is darker the worse its rate is against the whole's */
const levelOf = (n: number, of: number, whole: number): number => {
  if (n === 0) return 0;
  const ratio = n / of / (whole || 1);
  if (ratio < 0.5) return 1;
  if (ratio < 0.9) return 2;
  if (ratio < 1.2) return 3;
  if (ratio < 2) return 4;
  return 5;
};

const heatOption = (p: ChartPalette): EChartsOption => {
  /* level 0 is `muted` — no data at all — then the five steps of scale A, which is what
     chart-s1..s5 alias to. Six fixed steps, so a PIECEWISE visualMap is the honest mapping:
     ECharts refuses a heatmap without one, and a continuous range would invent shades we
     do not have. The level rides in dimension 2 and the count in dimension 3. */
  const shade = [p.quiet, ...p.scaleA];
  const cells = HEAT_ROWS.flatMap((r, y) =>
    r.counts.map((n, x) => [x, y, levelOf(n, r.n, WHOLE_RATE[x] ?? 0), n])
  );
  return {
    grid: { left: 110, right: 8, top: 56, bottom: 0 },
    visualMap: {
      type: 'piecewise',
      show: false,
      dimension: 2,
      pieces: shade.map((color, i) => ({ value: i, color })),
    },
    xAxis: {
      type: 'category',
      data: HEAT_COLS,
      position: 'top',
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: p.mutedText, fontSize: 11, interval: 0, width: 72, overflow: 'break' },
    },
    yAxis: {
      type: 'category',
      inverse: true,
      data: HEAT_ROWS.map((r) => r.label),
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: p.text, fontSize: 13, align: 'left', margin: 102 },
    },
    series: [
      {
        type: 'heatmap',
        data: cells,
        label: {
          show: true,
          /* the count over its share, like the table cell. The share goes quiet except on the two
             darkest shades, where the CSS switches it to the full ink to keep its contrast. */
          formatter: ({ value }) => {
            const [, y, level, n] = value as number[];
            const of = HEAT_ROWS[y ?? 0]?.n ?? 1;
            return `{n|${String(n)}}\n{${(level ?? 0) >= 4 ? 'dark' : 'pale'}|${String(shareOf(n ?? 0, of))}%}`;
          },
          rich: {
            n: { fontSize: 12, color: p.text, lineHeight: 15 },
            pale: { fontSize: 11, color: p.mutedText, lineHeight: 14 },
            dark: { fontSize: 11, color: p.text, lineHeight: 14 },
          },
        },
        itemStyle: { borderColor: p.ground, borderWidth: 2, borderRadius: 4 },
      },
    ],
  };
};

/** Groups by problem, each cell shaded against the whole's rate. */
export const HeatTableLikeness: Story = {
  name: '6 · Heat table',
  render: () => (
    <Pair
      width={560}
      original={
        <HeatTable
          head="Zone"
          countLabel="Agents"
          cols={HEAT_COLS}
          rows={HEAT_ROWS.map((r) => ({
            label: r.label,
            n: r.n,
            cells: r.counts.map((n, i) => ({
              n,
              of: r.n,
              fleetRate: WHOLE_RATE[i] ?? 0,
              tip: `${r.label} · ${HEAT_COLS[i] ?? ''} · ${formatCount(n)} agents`,
              onPick: () => undefined,
            })),
          }))}
        />
      }
      engine={
        <EChart
          spoken="Two zones by five problems, each cell shaded against the whole fleet's rate"
          height={150}
          option={heatOption}
        />
      }
      loses={
        <>
          {NOT_DOM} This is the weakest of the six, and the reason is structural:{' '}
          <b>
            the original is a <code>&lt;table&gt;</code>
          </b>{' '}
          — real headers, a count column, a row a screen reader can walk. A heat map series is a
          grid of coloured squares with no semantics at all. It also shades in six fixed steps,
          where ECharts&apos; heat map wants a continuous range, so the levels have to be computed
          per cell as they are here.
        </>
      }
    />
  ),
};

/* ── 7 · Stacked bars ────────────────────────────────────────────────────────
   chart.css: a 54px row holding a 22px bar, a 150px name column, a 16px gap,
   2px of the page between segments (`background-clip: content-box` with a 2px
   left pad), the last segment rounded 0/4/4/0, the count printed on a segment
   at 12px weight 600. The four tones are crit / warn / neutral / good. */
const STATES = [
  { key: 'crashing', label: 'Crashing', tone: 'crit' as const },
  { key: 'degraded', label: 'Degraded', tone: 'warn' as const },
  { key: 'silent', label: 'Silent', tone: 'quiet' as const },
  { key: 'healthy', label: 'Healthy', tone: 'good' as const },
];
const MODULES = [
  { name: 'Metrics', crashing: 40, degraded: 63, silent: 32, healthy: 1979 },
  { name: 'Logs', crashing: 30, degraded: 61, silent: 32, healthy: 1992 },
  { name: 'Patch', crashing: 19, degraded: 24, silent: 20, healthy: 1103 },
  { name: 'Inventory', crashing: 16, degraded: 30, silent: 20, healthy: 1123 },
];
/* a segment narrower than this cannot hold a four-digit count at 12px */
const LABEL_FITS = 0.08;
const toneColour = (tone: string, p: ChartPalette) =>
  tone === 'crit' ? p.crit : tone === 'warn' ? p.warn : tone === 'quiet' ? p.neutral : p.good;

const stackedOption = (p: ChartPalette): EChartsOption => ({
  grid: { left: 150, right: 8, top: 30, bottom: 0 },
  legend: { top: 0, right: 0, itemGap: 16 },
  xAxis: { type: 'value', show: false },
  yAxis: {
    type: 'category',
    inverse: true,
    data: MODULES.map((m) => m.name),
    axisLine: { show: false },
    axisTick: { show: false },
    /* the name over "on 2,114 agents", as the row does */
    axisLabel: {
      align: 'left',
      margin: 142,
      lineHeight: 16,
      formatter: (name: string, i: number) => {
        const m = MODULES[i];
        const total = m ? m.crashing + m.degraded + m.silent + m.healthy : 0;
        return `{n|${name}}\n{t|on ${formatCount(total)} agents}`;
      },
      rich: {
        n: { fontSize: 13, color: p.text, lineHeight: 18 },
        t: { fontSize: 12, color: p.mutedText, lineHeight: 15 },
      },
    },
  },
  series: STATES.map((st) => ({
    name: st.label,
    type: 'bar' as const,
    stack: 'all',
    barWidth: 22,
    /* the 2px of page between segments. The CSS gets it from background-clip; a border in the
       ground's colour is the engine's nearest equivalent, and it insets the top and bottom too. */
    itemStyle: { color: toneColour(st.tone, p), borderColor: p.ground, borderWidth: 2 },
    label: {
      show: true,
      position: 'inside',
      fontSize: 12,
      fontWeight: 600,
      color: p.ground,
      formatter: ({ value }: { value: unknown }) => formatCount(value as number),
    },
    /* The CSS segment hides its own number: `overflow: hidden` on a 3px sliver simply clips it.
       The engine has no such thing — `labelLayout: { hideOverlap: true }` was not enough, because
       a clipped label still draws inside its own segment — so the share is tested per datum. */
    labelLayout: { hideOverlap: true },
    data: MODULES.map((m) => {
      const v = m[st.key as keyof typeof m] as number;
      const total = m.crashing + m.degraded + m.silent + m.healthy;
      return { value: v, label: { show: v / total >= LABEL_FITS } };
    }),
  })),
});

/** One stacked bar per row on a shared axis, with a legend that hides and shows colours. */
export const StackedBarsLikeness: Story = {
  name: '7 · Stacked bars',
  render: () => (
    <Pair
      width={560}
      original={
        <StackedBars
          title="Module health"
          series={STATES}
          unit={{ one: 'agent', many: 'agents' }}
          rows={MODULES.map((m) => ({
            id: m.name,
            name: m.name,
            total: m.crashing + m.degraded + m.silent + m.healthy,
            values: {
              crashing: m.crashing,
              degraded: m.degraded,
              silent: m.silent,
              healthy: m.healthy,
            },
          }))}
          onPick={() => undefined}
        />
      }
      engine={
        <EChart
          spoken="Four modules split into crashing, degraded, silent and healthy agents"
          height={MODULES.length * 54 + 30}
          option={stackedOption}
        />
      }
      loses={
        <>
          {NOT_DOM} Two specific things. The 2px of page between segments comes from{' '}
          <code>background-clip: content-box</code>, which only pads the left — the engine&apos;s
          nearest equivalent is a border, and that insets the top and bottom as well, so the bar
          reads slightly thinner. And the original&apos;s legend is a row of <b>switches</b> that
          strike through a hidden colour and tell a screen reader they are pressed; the
          engine&apos;s legend only fades.
        </>
      }
    />
  ),
};
