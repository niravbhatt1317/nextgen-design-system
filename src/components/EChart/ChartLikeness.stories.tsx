import type { Meta, StoryObj } from '@storybook/react';
import type { EChartsOption } from 'echarts';
import { EChart } from './EChart';
import { pillOverBand } from './chartTheme';
import type { ChartPalette } from './chartTheme';
import {
  CARD,
  InCard,
  NOT_DOM,
  Pair,
  Variant,
  bandAxis,
  foot,
  head,
  hiddenTwin,
  hoverBand,
} from './likenessParts';
import { BarListOld } from '../Chart/BarListOld';
import { ColumnChartOld as ColumnChart } from '../Chart/ColumnChartOld';
import { StatusBlocksOld } from '../Chart/StatusBlocksOld';
import { TrendLineOld } from '../Chart/TrendLineOld';
import { formatCount, shareOf } from '../Chart/chartFormat';

/* ────────────────────────────────────────────────────────────────
 * The hand-rolled charts, drawn twice: once by the CSS that ships, once by the
 * engine. Same data, same card width, one above the other, so the comparison is
 * something you look at rather than something you are told.
 *
 * Numbers are MEASURED out of `chart.css`, never copied off a screenshot. Every
 * variant each chart ships is here, not just its default — getting that wrong is
 * how the columns likeness came to be missing its dashed marker.
 *
 * This is a question being answered — "can the engine wear our design?" — not a
 * migration. What each one loses is under it.
 * ──────────────────────────────────────────────────────────────── */

const meta = {
  title: 'New Components/Chart/The move onto ECharts/1 to 4',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'Bar list, columns, status blocks and the trend line, each rebuilt on ECharts and shown',
          'directly under the original, with every variant the component ships. The paint matches',
          'in every case. What does not carry over is listed under each pair — and it is the same',
          'thing nearly every time, because it has one cause: the hand-rolled charts are **DOM**,',
          'and the engine draws **one SVG**.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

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
/* Where the two value columns sit, measured from the plot's right edge: the counts END at the
   first, the shares START at the second, leaving a 6px gutter between them. */
/**
 * How much of the plot is kept clear above the tallest column.
 *
 * The count is drawn INSIDE the plot, just above its bar, so its air comes from the axis and not
 * from the grid: padding the grid moved the plot top and the bar top together and the gap never
 * changed, which is why 8 and then 16 both measured 4px (Nirav, 2026-12-11, three times). The
 * room has to come from the SCALE. 0.22 leaves the count 16px of air at every size.
 */
const COLUMN_AIR = 0.22;
const BAR_MAX = Math.max(...FLEET.map((r) => r.n));
const COUNT_END = 52;
const SHARE_START = 58;

/**
 * The value cell, as two axes rather than one rich-text label.
 *
 * ECharts rich text takes an `align` on a fragment and does not honour it: every fragment is
 * anchored at the centre of its declared `width` (measured — `text-anchor="middle"` on all of
 * them), so a short share and a long one sat centred over each other instead of sharing a left
 * edge. An axis label's own `align` IS honoured, so each column gets an axis of its own.
 *
 * @param rows - the rows, in order, each supplying the two strings
 */
const valueColumns = (
  labels: string[],
  countOf: (i: number) => string,
  shareOf_: (i: number) => string,
  p: ChartPalette
) => [
  {
    type: 'category' as const,
    inverse: true,
    position: 'right' as const,
    data: labels,
    axisLine: { show: false },
    axisTick: { show: false },
    /* right-aligned, so the counts end on one edge */
    axisLabel: {
      color: p.text,
      fontSize: 13,
      align: 'right' as const,
      margin: COUNT_END,
      formatter: (_v: string, i: number) => countOf(i),
    },
  },
  {
    type: 'category' as const,
    inverse: true,
    position: 'right' as const,
    data: labels,
    axisLine: { show: false },
    axisTick: { show: false },
    /* left-aligned, so the shares start on one edge */
    axisLabel: {
      color: p.mutedText,
      fontSize: 12,
      align: 'left' as const,
      margin: SHARE_START,
      formatter: (_v: string, i: number) => shareOf_(i),
    },
  },
];

const barListOption = (p: ChartPalette): EChartsOption => ({
  /* The words are the caller's own `tip` string, as the original's are — "7.4.0 · 1,086 agents",
     not "7.4.0 · 1086".

     `trigger: 'item'`, not 'axis', and that is forced. An axis trigger would wash the whole row
     the way `.mdt-chart-bar:hover` does — but this chart needs THREE y axes to line its label,
     count and share columns up (rich-text `align` is a no-op, see docs/echarts-notes.md), and an
     axis-triggered hover cannot decide which of them to report. It hands back nothing and the
     pill renders empty and zero-high. Measured. So the hover is on the bar, and the row wash is
     one of the things a bar list gives up on the engine. */
  tooltip: {
    trigger: 'item',
    formatter: (params: unknown) => {
      const i = (params as { dataIndex?: number }).dataIndex ?? 0;
      const row = FLEET[i];
      return row === undefined ? '' : `${row.label} · ${formatCount(row.n)} agents`;
    },
  },
  grid: { left: 163, right: 106, top: 0, bottom: 0 },
  xAxis: [{ type: 'value', max: BAR_MAX, show: false }, bandAxis()],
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
    ...valueColumns(
      FLEET.map((r) => r.label),
      (i) => formatCount(atFleet(i).n),
      (i) => pct(atFleet(i).n),
      p
    ),
    {
      /* The backdrop's OWN axis. Two bar series on one axis divide the band between them and
         align on its top edge, which left a 26px wash 9px below an 8px bar — measured. Series on
         separate axes lay out independently, so each is centred in its own band. */
      type: 'category' as const,
      inverse: true,
      data: FLEET.map((r) => r.label),
      show: false,
      axisPointer: { show: false },
    },
  ],
  series: [
    hoverBand({
      count: FLEET.length,
      wash: p.hoverWash,
      axisIndex: 3,
      valueAxisIndex: 1,
      horizontal: true,
      tip: (i) => {
        const r = FLEET[i];
        return r === undefined ? '' : `${r.label} · ${formatCount(r.n)} agents`;
      },
    }),
    {
      type: 'bar',
      barWidth: 8,
      barMinHeight: 2 /* the CSS keeps a 2px stub so a count of 1 still shows */,
      itemStyle: { borderRadius: [0, 4, 4, 0] },
      z: 2,
      silent: true /* the backdrop answers for the row, so the bar must not answer twice */,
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
        <BarListOld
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
   The default story is `fill` WITH a `marker`, which is the shape the console
   actually draws — not the plain 132px one. chart.css --fill: the plot is at
   least 170 tall with 26 of head-room, 12px gaps, each column at most 64 wide
   and rounded 6/6/0/0 with a 2px floor, the count 14/20 at weight 600 (zero
   drops to 500 and the muted ink), and the marker a 1px dashed rule in
   `muted-foreground` sitting BEFORE its column with an 11/16 word 6px to its
   right. The plain variant is 132 tall with 8px gaps and 4px radii. */
const SILENT = [
  { label: 'Under 1h', n: 0, crit: false },
  { label: '1–6h', n: 4, crit: false },
  { label: '6–24h', n: 10, crit: false },
  { label: '1–2 days', n: 18, crit: true },
  { label: 'Over 2 days', n: 0, crit: true },
];
const FULL = [
  { label: 'Under 60%', n: 9, crit: false },
  { label: '60 to 85%', n: 1, crit: false },
  { label: '85% and over', n: 2, crit: true },
];

/** Shared by both column variants; `fill` carries the bigger type, radii and gaps. */
const columnsOption =
  (
    cols: { label: string; n: number; crit: boolean }[],
    opts: { fill: boolean; markAt?: number; markLabel?: string; allTone?: 'bar' | 'crit' }
  ) =>
  (p: ChartPalette): EChartsOption => ({
    /* A marked chart keeps a strip for the marker's word; an unmarked one gives it to the plot.
       The word and the tallest column's count were landing on the same line and touching
       (Nirav, 2026-12-11) — they cannot share a strip, because the count follows its bar and the
       bar is tallest exactly where a marker is most likely to be interesting. This is what the
       histogram already does with its budget rule (`top: -20px` in the CSS), so the two marked
       charts in the library now place their words the same way. */
    grid: { left: 0, right: 0, top: opts.markLabel === undefined ? 4 : 20, bottom: 24 },
    xAxis: [
      {
        type: 'category',
        data: cols.map((c) => c.label),
        axisTick: { show: false },
        axisLine: { lineStyle: { color: p.line } },
        axisLabel: { color: p.mutedText, fontSize: 12, margin: 6, interval: 0 },
      },
      {
        /* The marker's own axis. A category axis cannot put a line BETWEEN two columns — asked
           for index 2.5 ECharts snaps to the nearest category and draws straight through the bar
           (measured: x 277 against a boundary at 237). A value axis spanning 0..n maps the
           boundary before column `at` to exactly `at`. */
        type: 'value',
        min: 0,
        max: cols.length,
        show: false,
        axisPointer: { show: false },
      },
      hiddenTwin(cols.map((c) => c.label)),
    ],
    /* No `max`: pinning it to the largest reading made the tallest bar exactly as tall as the
       plot, which pushed its count into the same strip of air as the marker's word and they
       landed on each other. Left to the data, `headroom` keeps a buffer above it. */
    yAxis: [{ type: 'value', show: false }, bandAxis()],
    /* the band is a whole category, so its pill clears the chart rather than hovering ten pixels
       above the band's top, where the marker's word lives */
    tooltip: { position: pillOverBand },
    series: [
      hoverBand({
        count: cols.length,
        wash: p.hoverWash,
        axisIndex: 2,
        valueAxisIndex: 1,
        horizontal: false,
        tip: (i) => {
          const c = cols[i];
          return c === undefined ? '' : `${c.label} silent · ${String(c.n)} agents`;
        },
      }),
      {
        type: 'bar',
        /* The band answers for this category, so the column itself must not: two live marks mean
           two hovers, in two places, with two different wordings (Nirav, 2026-12-11). */
        silent: true,
        barCategoryGap: opts.fill ? '28%' : '12%',
        ...(opts.fill ? { barMaxWidth: 64 } : {}),
        barMinHeight: 2,
        itemStyle: { borderRadius: opts.fill ? [6, 6, 0, 0] : [4, 4, 0, 0] },
        label: {
          show: true,
          position: 'top',
          distance: 4,
          fontSize: opts.fill ? 14 : 12,
          fontWeight: 600,
          color: p.text,
        },
        data: cols.map((c) => ({
          value: c.n,
          itemStyle: {
            color:
              opts.allTone === undefined
                ? c.crit
                  ? p.crit
                  : p.quiet
                : opts.allTone === 'crit'
                  ? p.crit
                  : p.bar,
          },
          /* a zero count drops to weight 500 in the muted ink, as [data-zero] does */
          label: { color: c.n === 0 ? p.mutedText : p.text, fontWeight: c.n === 0 ? 500 : 600 },
        })),
      },
      ...(opts.markAt === undefined
        ? []
        : [
            {
              /* an empty series that exists only to carry the marker, on the value axis, declared
                 after the bars so the rule draws over them rather than under */
              type: 'line' as const,
              xAxisIndex: 1,
              data: [],
              markLine: {
                silent: true,
                symbol: 'none',
                data: [{ xAxis: opts.markAt }],
                lineStyle: { color: p.mutedText, type: 'dashed' as const, width: 1 },
                label: {
                  formatter: opts.markLabel ?? '',
                  color: p.mutedText,
                  fontSize: 11,
                  position: 'end' as const,
                  /* The CSS pins the word to the TOP of the rule and 6px to its right
                     (`top: 0; left: 6px`). Without `verticalAlign` ECharts centres it ABOVE the
                     line instead, which is what made the rule look short and the word look
                     stranded (Nirav, 2026-12-11). */
                  /* Above the plot and 6px to the right of the rule, as the CSS has it
                     (`left: 6px`). Left where ECharts puts it by default — centred ABOVE the
                     line end — which is the one place it cannot collide with a count. */
                  align: 'left' as const,
                  padding: [0, 0, 0, 6],
                },
              },
            },
          ]),
    ],
  });

/** One column per group, its count above it. The default fills its card and carries a marker. */
export const ColumnsLikeness: Story = {
  name: '2 · Columns',
  render: () => (
    <Pair
      original={
        <InCard title="Silent for how long">
          <ColumnChart
            fill
            marker={{ at: 3, label: '1 day' }}
            cols={SILENT.map((c) => ({
              label: c.label,
              n: c.n,
              tone: c.crit ? 'crit' : 'quiet',
              tip: `${c.label} silent · ${String(c.n)} agents`,
            }))}
          />
        </InCard>
      }
      engine={
        <InCard title="Silent for how long">
          <EChart
            headroom={COLUMN_AIR}
            /* the band is series 0 and it is the one that answers, so the keyboard shows it */
            steps={SILENT.length}
            spoken="Agents by how long they have been silent: 0, 4, 10, 18 and 0, with a day marked"
            height={210}
            option={columnsOption(SILENT, { fill: true, markAt: 3, markLabel: '1 day' })}
          />
        </InCard>
      }
      loses={
        <>
          {NOT_DOM} A zero column is <code>disabled</code> in the CSS version so it cannot be
          clicked or focused at all; the engine has no disabled mark, only one with no height.
          <br />
          <br />
          The marker took a second axis to get right. A <code>markLine</code> on a category axis
          cannot sit <i>between</i> two columns — asked for index 2.5 it snaps to the nearest
          category and draws straight through the bar (measured: x 277, where the boundary is 237).
          It needs an invisible <code>value</code> axis spanning 0…n alongside the category one, and
          a series of its own declared after the bars so the rule draws over them.
        </>
      }
    />
  ),
};

/** The other three column variants: `fill` with three columns, and plain in both tones. */
export const ColumnsVariants: Story = {
  name: '2b · Columns — every variant',
  render: () => (
    <div style={{ display: 'grid', gap: 30, width: 560 }}>
      <Variant
        title="Collectors — fill, three columns, &ldquo;At capacity&rdquo; marked"
        original={
          <InCard title="How full they are">
            <ColumnChart
              fill
              marker={{ at: 2, label: 'At capacity' }}
              cols={FULL.map((c) => ({
                label: c.label,
                n: c.n,
                tone: c.crit ? 'crit' : 'quiet',
                tip: `${c.label} · ${String(c.n)} collectors`,
              }))}
            />
          </InCard>
        }
        engine={
          <InCard title="How full they are">
            <EChart
              headroom={COLUMN_AIR}
              spoken="Collectors by how full they are: 9, 1 and 2, with at-capacity marked"
              height={210}
              option={columnsOption(FULL, { fill: true, markAt: 2, markLabel: 'At capacity' })}
            />
          </InCard>
        }
      />
      <Variant
        title="Plain — 132 tall, no marker, every column the chart blue"
        original={
          <ColumnChart
            cols={SILENT.map((c) => ({
              label: c.label,
              n: c.n,
              tip: `${c.label} silent · ${String(c.n)} agents`,
            }))}
          />
        }
        engine={
          <EChart
            headroom={COLUMN_AIR}
            spoken="Agents by how long they have been silent, plain"
            height={132 + 24}
            option={columnsOption(SILENT, { fill: false, allTone: 'bar' })}
          />
        }
      />
      <Variant
        title={'Plain, tone="crit" — every column red'}
        original={
          <ColumnChart
            tone="crit"
            cols={SILENT.map((c) => ({
              label: c.label,
              n: c.n,
              tip: `${c.label} silent · ${String(c.n)} agents`,
            }))}
          />
        }
        engine={
          <EChart
            headroom={COLUMN_AIR}
            spoken="Agents by how long they have been silent, all in the danger red"
            height={132 + 24}
            option={columnsOption(SILENT, { fill: false, allTone: 'crit' })}
          />
        }
      />
    </div>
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

/* A ring is a STROKE, centred on the edge it is drawn on, so half of it falls outside the plot
   and is clipped — the hovered block came out with its top and bottom shaved (Nirav,
   2026-12-11). The CSS version uses `outline` with `outline-offset`, which is drawn wholly
   outside the box and clipped by nothing. The engine's nearest equivalent is to keep the blocks
   the height they should be and give the plot the extra room the stroke needs. */
const RING = 2;

const blocksOption = (p: ChartPalette): EChartsOption => ({
  grid: { left: 0, right: 0, top: RING, bottom: RING },
  xAxis: { type: 'category', data: PERIODS.map((b) => b.label), show: false },
  yAxis: { type: 'value', show: false, max: 1 },
  series: [
    {
      type: 'bar',
      /* every block is full height: the VALUE is carried by colour, not by size */
      barCategoryGap: '11%',
      itemStyle: { borderRadius: 4 },
      /* `.mdt-chart-block:hover` draws a 2px outline in the full ink — a wash would be invisible
         behind a block that already fills its band, so the hovered one is RINGED instead
         (Nirav, 2026-12-11: "we dont have hover state for this"). */
      emphasis: {
        disabled: false,
        itemStyle: { borderColor: p.text, borderWidth: 2, borderRadius: 4 },
      },
      data: PERIODS.map((b) => ({ value: 1, itemStyle: { color: toneOf(b.value, p) } })),
    },
  ],
  /* the block's own words, not the placeholder 1 its height is drawn from */
  tooltip: {
    trigger: 'item',
    formatter: (params: unknown) => {
      const i = (params as { dataIndex?: number }).dataIndex ?? 0;
      const b = PERIODS[i];
      return b === undefined ? '' : `${b.label} · ${b.value.toFixed(1)}% sending data`;
    },
  },
});

/** A status history: one block per period, coloured by its share. */
export const StatusBlocksLikeness: Story = {
  name: '3 · Status blocks',
  render: () => (
    <Pair
      original={
        <StatusBlocksOld
          blocks={PERIODS}
          axis={['24h ago', '12h ago', 'Now']}
          label="Agents sending data, the last 24 hours"
          what="sending data"
        />
      }
      engine={
        <EChart
          spoken="Agents sending data over 24 hours: steady near 99% with a dip to 95.7% mid-afternoon"
          height={36 + RING * 2}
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
   The default is the GOOD green on a 0–60 scale across a 720px card, not the
   blue — the blue is the `Info` variant. chart.css: a 150px plot with a 40px
   gutter, the line 2px, its wash the same colour at 0.12, three rules in
   `border`, the scale 12/16 muted at lo / mid / hi. */
const ROLLOUT = Array.from({ length: 48 }, (_, i) => ({
  t: i,
  v: Math.min(57, Math.round(2 + i * 1.25 + Math.sin(i / 3) * 2)),
}));
const SENDING = Array.from({ length: 48 }, (_, i) => ({
  t: i,
  v: 98.6 + Math.sin(i / 4) * 0.5 - (i > 28 && i < 34 ? 2.4 : 0),
}));
const AREA_FADE = 0.12;
const hourOf = (t: number) => `${String(t)}:00`;

const trendOption =
  (
    points: { t: number; v: number }[],
    lo: number,
    hi: number,
    tone: 'good' | 'info',
    axis: [string, string, string],
    unit = '%'
  ) =>
  (p: ChartPalette): EChartsOption => {
    const ink = tone === 'good' ? p.good : p.info;
    const mid = Math.floor((points.length - 1) / 2);
    return {
      grid: { left: 40, right: 0, top: 8, bottom: 22 },
      xAxis: {
        type: 'category',
        data: points.map((r) => String(r.t)),
        boundaryGap: false,
        axisTick: { show: false },
        axisLine: { show: false },
        /* three words under the line, not a tick per reading */
        axisLabel: {
          color: p.mutedText,
          fontSize: 12,
          interval: (i: number) => i === 0 || i === mid || i === points.length - 1,
          formatter: (_v: string, i: number) => (i === 0 ? axis[0] : i === mid ? axis[1] : axis[2]),
        },
      },
      yAxis: {
        type: 'value',
        min: lo,
        max: hi,
        /* an explicit interval, not splitNumber: left to choose, ECharts picks "nice" numbers and
           printed 94/96/99/100 where the original prints exactly lo, the middle and hi */
        interval: (hi - lo) / 2,
        axisLine: { show: false },
        axisLabel: {
          color: p.mutedText,
          fontSize: 12,
          formatter: (v: number) => `${String(v)}${unit}`,
        },
        splitLine: { lineStyle: { color: p.line } },
      },
      series: [
        {
          type: 'line',
          symbol: 'circle',
          symbolSize: 10,
          showSymbol: false,
          lineStyle: { width: 2, color: ink },
          itemStyle: { color: ink, borderColor: p.ground, borderWidth: 2 },
          areaStyle: { color: ink, opacity: AREA_FADE },
          data: points.map((r) => r.v),
        },
      ],
      /* The same words as the chart above it. A likeness that says "41 · 98.2326507847976"
         where the original says "38:00 · 98.6%" is not a likeness — and the theme's default
         cannot know either the unit or that `t` is an hour, so the chart has to say so. */
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'line' },
        formatter: (params: unknown) => {
          const at = (params as { dataIndex?: number }[])[0]?.dataIndex ?? 0;
          const pt = points[at];
          return pt === undefined
            ? ''
            : `${at === points.length - 1 ? 'Now' : hourOf(pt.t)} · ${pt.v.toFixed(1)}${unit}`;
        },
      },
    };
  };

/** A reading over time: a line, a pale wash under it and a three-step side scale. */
export const TrendLineLikeness: Story = {
  name: '4 · Trend line',
  render: () => (
    <Pair
      width={720}
      original={
        <TrendLineOld
          points={ROLLOUT}
          lo={0}
          hi={60}
          tone="good"
          axis={['17:00', '05:00', 'Now']}
          tip={(pt, i) => `${i === 47 ? 'Now' : hourOf(pt.t)} · ${pt.v.toFixed(1)}%`}
        />
      }
      engine={
        <EChart
          spoken="Agents on the current version over twelve hours, rising from 2 to 57 percent"
          height={180}
          option={trendOption(ROLLOUT, 0, 60, 'good', ['17:00', '05:00', 'Now'])}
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

/** The other tone: the neutral blue, on a zoomed scale. */
export const TrendLineVariants: Story = {
  name: '4b · Trend line — every variant',
  render: () => (
    <div style={{ width: 720 }}>
      <Variant
        title={'Info — the neutral blue on a 95–100 scale'}
        original={
          <TrendLineOld
            points={SENDING}
            lo={95}
            hi={100}
            tone="info"
            axis={['17:00', '05:00', 'Now']}
            tip={(pt) => `${String(pt.t)}:00 · ${pt.v.toFixed(1)}%`}
          />
        }
        engine={
          <EChart
            spoken="Agents sending data over twelve hours, between 95 and 100 percent"
            height={180}
            option={trendOption(SENDING, 95, 100, 'info', ['17:00', '05:00', 'Now'])}
          />
        }
      />
    </div>
  ),
};

/* ── Every remaining variant ─────────────────────────────────────────────────
   The originals ship more than one shape each. These are the ones that render
   differently, not the data-only changes: `track` on a bar list, its empty
   state, a dense block row, a second histogram unit, a heat table with a row
   note, and the stacked chart without its side column. */

/** `track`: a pale full-width track under every bar, 12px bars with round ends, grey and red. */
const SILENT_BARS = [
  { label: 'Under 1h', n: 0, crit: false },
  { label: '1–6h', n: 4, crit: false },
  { label: '6–24h', n: 10, crit: false },
  { label: '1–2 days', n: 18, crit: true },
  { label: 'Over 2 days', n: 0, crit: true },
];
const SILENT_TOTAL = SILENT_BARS.reduce((s, r) => s + r.n, 0);

const TRACK_MAX = Math.max(...SILENT_BARS.map((r) => r.n));

const trackBarsOption = (p: ChartPalette): EChartsOption => ({
  grid: { left: 163, right: 106, top: 0, bottom: 0 },
  xAxis: [{ type: 'value', max: TRACK_MAX, show: false }, bandAxis()],
  yAxis: [
    {
      type: 'category',
      inverse: true,
      data: SILENT_BARS.map((r) => r.label),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: p.text, fontSize: 13, align: 'left', margin: 155 },
    },
    ...valueColumns(
      SILENT_BARS.map((r) => r.label),
      (i) => formatCount(SILENT_BARS[i]?.n ?? 0),
      (i) => `${String(shareOf(SILENT_BARS[i]?.n ?? 0, SILENT_TOTAL))}%`,
      p
    ),
    hiddenTwin(
      SILENT_BARS.map((r) => r.label),
      true
    ),
  ],
  series: [
    hoverBand({
      count: SILENT_BARS.length,
      /* no wash: `track` already lays a pale rail under every bar, and that rail IS the band */
      axisIndex: 3,
      valueAxisIndex: 1,
      horizontal: true,
      tip: (i) => {
        const r = SILENT_BARS[i];
        return r === undefined ? '' : `${r.label} silent · ${formatCount(r.n)} agents`;
      },
    }),
    {
      type: 'bar',
      /* the band answers for the row; a second live mark would hover twice */
      silent: true,
      barWidth: 12,
      /* `track` is exactly what showBackground is for: a pale full-width rail under every bar */
      showBackground: true,
      /* neutral-20, a step paler than the quiet bar that sits on it — same colour for both
         and the bar vanishes into its own rail */
      backgroundStyle: { color: p.track, borderRadius: 4 },
      itemStyle: { borderRadius: 4 },
      data: SILENT_BARS.map((r) => ({
        value: r.n,
        itemStyle: { color: r.crit ? p.crit : p.quiet },
      })),
    },
  ],
});

/** Everything the bar list can be beyond its default. */
export const BarListVariants: Story = {
  name: '1b · Bar list — every variant',
  render: () => (
    <div style={{ display: 'grid', gap: 30, width: CARD }}>
      <Variant
        title="With a track — 12px bars with round ends, on a pale rail"
        original={
          <BarListOld
            track
            rows={SILENT_BARS.map((r) => ({
              label: r.label,
              n: r.n,
              tone: r.crit ? 'crit' : 'quiet',
              tip: `${r.label} silent · ${formatCount(r.n)} agents`,
            }))}
          />
        }
        engine={
          <EChart
            spoken="Agents by how long they have been silent, on a track"
            height={SILENT_BARS.length * 34}
            option={trackBarsOption}
          />
        }
      />
      <section>
        <h3 style={head}>Empty — the original says so; the engine cannot</h3>
        <BarListOld rows={[]} />
        <p style={{ ...foot, marginTop: 12 }}>
          No rows reads <b>&ldquo;Nothing in this scope.&rdquo;</b> An ECharts option with no data
          draws an empty plot — axes and all — and has no notion of a sentence to show instead. The
          caller would have to branch before reaching the chart, which is the component&apos;s job
          and not the engine&apos;s.
        </p>
      </section>
    </div>
  ),
};

/** The dense block row: 90 periods, gaps closed to 2. */
const DENSE = Array.from({ length: 90 }, (_, i) => ({
  label: `Day ${String(i + 1)}`,
  value: [22, 23, 70, 71].includes(i) ? 96.1 + (i % 2) : 99.2,
}));

const denseOption = (p: ChartPalette): EChartsOption => ({
  grid: { left: 0, right: 0, top: RING, bottom: RING },
  xAxis: { type: 'category', data: DENSE.map((b) => b.label), show: false },
  yAxis: { type: 'value', show: false, max: 1 },
  series: [
    {
      type: 'bar',
      /* past 60 blocks the CSS closes the gap from 4 to 2 */
      barCategoryGap: '18%',
      itemStyle: { borderRadius: 2 },
      emphasis: {
        disabled: false,
        itemStyle: { borderColor: p.text, borderWidth: 2, borderRadius: 2 },
      },
      data: DENSE.map((b) => ({ value: 1, itemStyle: { color: toneOf(b.value, p) } })),
    },
  ],
  tooltip: {
    trigger: 'item',
    formatter: (params: unknown) => {
      const i = (params as { dataIndex?: number }).dataIndex ?? 0;
      const b = DENSE[i];
      return b === undefined ? '' : `${b.label} · ${b.value.toFixed(1)}% sending data`;
    },
  },
});

/** Past 60 blocks the gaps close. */
export const StatusBlocksVariants: Story = {
  name: '3b · Status blocks — every variant',
  render: () => (
    <div style={{ width: 720 }}>
      <Variant
        title="Dense — 90 days, the gaps closed to 2"
        original={
          <StatusBlocksOld
            blocks={DENSE}
            axis={['90 days ago', '45 days ago', 'Now']}
            label="Agents sending data, the last 90 days"
          />
        }
        engine={
          <EChart
            spoken="Agents sending data over 90 days, with two short dips"
            height={36 + RING * 2}
            option={denseOption}
          />
        }
      />
    </div>
  ),
};
