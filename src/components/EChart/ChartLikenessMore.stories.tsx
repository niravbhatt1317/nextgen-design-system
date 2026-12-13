import type { Meta, StoryObj } from '@storybook/react';
import type { EChartsOption } from 'echarts';
import { EChart } from './EChart';
import { pillOverBand } from './chartTheme';
import type { ChartPalette } from './chartTheme';
import {
  InCard,
  NOT_DOM,
  Pair,
  Variant,
  bandAxis,
  foot,
  hiddenTwin,
  hoverBand,
} from './likenessParts';
import { HistogramOld } from '../Chart/HistogramOld';

/** The histogram's own default noun, so the engine's words match the original's exactly. */
const HOSTS = { one: 'host', many: 'hosts' } as const;
import { HeatTable } from '../Chart/HeatTable';
import { StackedBarsOld } from '../Chart/StackedBarsOld';
import { formatCount, nounFor, shareOf } from '../Chart/chartFormat';

/* ────────────────────────────────────────────────────────────────
 * The second half of the likeness pages: the three charts that are least like a
 * plot — a histogram with a budget rule, a heat TABLE, and stacked bars with a
 * column of text beside them.
 *
 * Same rules as the first page. Numbers measured out of `chart.css`; what the
 * move costs sits under each pair.
 * ──────────────────────────────────────────────────────────────── */

const meta = {
  title: 'New Components/Chart/The move onto ECharts/5 to 7',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'The histogram, the heat table and the stacked bars. These are the three where the',
          'answer is least comfortable — the heat table because it is a real `<table>`, and the',
          'stacked bars because their default carries a column of text that no chart option can',
          'produce.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── 5 · Histogram ───────────────────────────────────────────────────────────
   The default is CPU against a 5% budget in a card, on the console's real 2,134
   readings — not a toy 1% one. chart.css: a 120px plot, a 40px gutter, 2px
   between bins, bars radius 4/4/0/0 with a 3px floor, red past the budget, the
   budget a dashed `chart-crit` rule with its word 20px above the plot.

   Every bar is a TENTH of the budget wide, which is the component's own rule and
   the reason the rule lands on a bin edge instead of through a bar. */
const fromBins = (counts: number[], w: number) =>
  counts.flatMap((c, i) => Array.from({ length: c }, () => (i + 0.5) * w));
const CPU = fromBins(
  [43, 406, 392, 390, 405, 429, 45, 0, 0, 4, 1, 0, 1, 1, 1, 4, 0, 0, 2, 3, 2, 1, 0, 1, 1, 2],
  0.5
);
const MEMORY = fromBins([0, 0, 187, 502, 475, 500, 446, 0, 1, 1, 1, 2, 3, 1, 1, 1, 6, 1, 4, 2], 35);

/** Bin by INDEX. `0.1 * 3` is 0.30000000000000004, so comparing against a running edge put the
    three 0.3 readings a bin to the left — plausible-looking and wrong. */
const binsOf = (vals: number[], budget: number) => {
  const step = budget / 10;
  const last = Math.max(...vals);
  const count = Math.floor(last / step + 1e-9) + 1;
  return Array.from({ length: count }, (_, i) => ({
    label: (i * step).toFixed(step < 1 ? 1 : 0),
    n: vals.filter((v) => Math.floor(v / step + 1e-9) === i).length,
    over: i >= 10,
  }));
};

const histogramOption =
  (
    vals: number[],
    budget: number,
    unit: string,
    fmt: (n: number) => string,
    noun: { one: string; many: string }
  ) =>
  (p: ChartPalette): EChartsOption => {
    const bins = binsOf(vals, budget);
    /* the scale ends on the last BIN EDGE, not on the largest reading — which is why the original
       prints "13 %" for a top reading of 12.75 */
    const edge = (bins.length * budget) / 10;
    return {
      grid: { left: 44, right: 8, top: 20, bottom: 22 },
      xAxis: [
        {
          type: 'category',
          data: bins.map((b) => b.label),
          axisTick: { show: false },
          axisLine: { lineStyle: { color: p.line } },
          /* the original prints the two ends only, not a tick per bin */
          axisLabel: {
            color: p.mutedText,
            fontSize: 12,
            interval: (i: number) => i === 0 || i === bins.length - 1,
            formatter: (_v: string, i: number) => (i === 0 ? '0' : `${fmt(edge)} ${unit}`),
          },
        },
        {
          /* the budget rule's own axis: a category axis snaps a markLine to the nearest bar */
          type: 'value',
          min: 0,
          max: bins.length,
          show: false,
          axisPointer: { show: false },
        },
        hiddenTwin(bins.map((b) => b.label)),
      ],
      yAxis: [
        {
          type: 'value',
          minInterval: 1,
          /* three rules, as the original draws — not six */
          splitNumber: 2,
          axisLabel: { color: p.mutedText, fontSize: 12, formatter: (v: number) => fmt(v) },
          splitLine: { lineStyle: { color: p.line } },
        },
        bandAxis(),
      ],
      /* the band is a whole bin, so its pill clears the chart rather than the bin's own top */
      tooltip: { position: pillOverBand },
      series: [
        /* An empty bin is the one you most want to ask about — "nothing is over budget" is an
           answer — and a bar of height 0 cannot be hovered or clicked. The band carries both for
           the whole bin, exactly as it does on the columns and the bar list. */
        hoverBand({
          count: bins.length,
          wash: p.hoverWash,
          axisIndex: 2,
          valueAxisIndex: 1,
          horizontal: false,
          tip: (i) => {
            const b = bins[i];
            if (b === undefined) return '';
            const w = budget / 10;
            return `${fmt(i * w)}–${fmt((i + 1) * w)} ${unit} · ${formatCount(b.n)} ${nounFor(b.n, noun)}`;
          },
        }),
        {
          type: 'bar',
          /* the band answers for the bin; a second live mark would hover twice */
          silent: true,
          barCategoryGap: '8%',
          itemStyle: { borderRadius: [4, 4, 0, 0] },
          data: bins.map((b) => ({ value: b.n, itemStyle: { color: b.over ? p.crit : p.bar } })),
        },
        {
          /* the budget rule on its own value axis — see the columns page for why a category axis
             cannot put a line between two bars */
          type: 'line' as const,
          xAxisIndex: 1,
          data: [],
          markLine: {
            silent: true,
            symbol: 'none',
            data: [{ xAxis: 10 }],
            lineStyle: { color: p.crit, type: 'dashed' as const, width: 1 },
            label: {
              formatter: `Budget ${fmt(budget)} ${unit}`,
              color: p.crit,
              fontSize: 12,
              fontWeight: 500,
              position: 'end' as const,
              align: 'left' as const,
              padding: [0, 0, 0, 10],
            },
          },
        },
      ],
    };
  };

/** How a group spreads for one reading against its budget, everything past it red. */
export const HistogramLikeness: Story = {
  name: '5 · Histogram',
  render: () => (
    <Pair
      original={
        <InCard title="CPU">
          <HistogramOld vals={CPU} budget={5} unit="%" onPick={() => undefined} />
        </InCard>
      }
      engine={
        <InCard title="CPU">
          <EChart
            spoken="2,134 hosts by CPU use against a 5% budget, most under 3%"
            height={162}
            option={histogramOption(CPU, 5, '%', (n) => String(Math.round(n * 10) / 10), HOSTS)}
          />
        </InCard>
      }
      loses={
        <>
          {NOT_DOM} With <code>onPick</code> every bin is a button handing back which readings fall
          in it and its range (&ldquo;0.5–1 %&rdquo;); the engine gives a click event with a
          category index and the caller works the rest out again. The budget rule needs the same
          second value axis the columns marker does.
        </>
      }
    />
  ),
};

/** The other unit: memory against 350 MB, whole numbers on the axis. */
export const HistogramVariants: Story = {
  name: '5b · Histogram — every variant',
  render: () => (
    <div style={{ width: 436 }}>
      <InCard title="Memory">
        <HistogramOld vals={MEMORY} budget={350} unit="MB" format={(n) => formatCount(n)} />
      </InCard>
      <div style={{ height: 14 }} />
      <InCard title="Memory">
        <EChart
          spoken="Hosts by memory use against a 350 MB budget"
          height={162}
          option={histogramOption(MEMORY, 350, 'MB', (n) => formatCount(n), HOSTS)}
        />
      </InCard>
    </div>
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

/** 14x10 swatch, 2px apart, as `.mdt-chart-ramp i` draws them. */
const SWATCH = { w: 14, h: 10, gap: 2, radius: 4 };
/** The key's own line (10) plus the 8px the CSS puts above it, plus room for the ring. */
const RAMP_ROOM = 28;
/* The table's own measurements, straight out of chart.css: a 40px cell, 2px of page between
   rows (`border-spacing`), and a header strip above. The engine draws cells to fill their band,
   so the BAND is 42 and a 1px border leaves the 40 the CSS draws — the same arithmetic the
   stacked bars needed. */
const HEAT_CELL = 40;
const HEAT_BAND = HEAT_CELL + 2;
const HEAT_HEAD = 56;
/** The row's name and its count, which are two table columns before the cells begin. */
const HEAT_NAME = 210;
const COUNT_RIGHT = HEAT_NAME - 10;

/** The height that gives a cell the CSS's 40, for however many rows there are. */
const heatHeight = (rows: number): number => HEAT_HEAD + rows * HEAT_BAND + RAMP_ROOM;

/**
 * Measure a string the way the chart will draw it.
 *
 * The key is laid out right to left from the chart's edge, so the swatches have to know how wide
 * the words beside them are. ECharts measures text itself and tells nobody, so this asks the
 * canvas the same question. The fallback is only for a DOM that has no 2d context.
 */
const widthOf = (text: string, font: string): number => {
  const ctx = document.createElement('canvas').getContext('2d');
  if (ctx === null) return text.length * 6.3;
  ctx.font = font;
  return ctx.measureText(text).width;
};

/**
 * The two table columns the plot has no room for: the row's name heading and its count.
 *
 * The original is a real `<table>`, so `head` and `countLabel` are header cells and every row
 * carries its own total — "Agents · 1,075". A plot has one axis label per row and nowhere to put
 * a second column, so these are drawn beside it (Nirav, 2026-12-12: "this thing is also
 * missing"). Right-aligned by measuring, because that is what `.mdt-chart-heat__n` does.
 */
const nameColumn = (
  rows: { label: string; n: number }[],
  head: string,
  countLabel: string,
  p: ChartPalette
): Record<string, unknown>[] => {
  const headFont = '500 12px ' + p.font;
  const cellFont = '13px ' + p.font;
  const at = (text: string, left: number, top: number, font: string, fill: string) => ({
    type: 'text',
    left,
    top,
    style: { text, fill, font },
  });
  return [
    at(head, 8, HEAT_HEAD - 22, headFont, p.mutedText),
    at(
      countLabel,
      COUNT_RIGHT - widthOf(countLabel, headFont),
      HEAT_HEAD - 22,
      headFont,
      p.mutedText
    ),
    ...rows.map((r, i) => {
      const n = formatCount(r.n);
      return at(
        n,
        COUNT_RIGHT - widthOf(n, cellFont),
        HEAT_HEAD + i * HEAT_BAND + (HEAT_CELL - 20) / 2,
        cellFont,
        p.mutedText
      );
    }),
  ];
};

/** The colour key the original prints under the table: worse to the right, better to the left. */
const rampKey = (p: ChartPalette): Record<string, unknown>[] => {
  const font = '12px ' + p.font;
  const right = 'Worse than the fleet';
  const left = 'Better than the fleet';
  const swatches = SWATCH.w * 5 + SWATCH.gap * 4;
  const rightW = widthOf(right, font);
  const text = (t: string, x: number): Record<string, unknown> => ({
    type: 'text',
    right: x,
    bottom: 0,
    style: { text: t, fill: p.mutedText, font },
  });
  return [
    text(right, 0),
    ...p.scaleA.map((colour, i) => ({
      type: 'rect',
      right: rightW + 4 + (4 - i) * (SWATCH.w + SWATCH.gap),
      bottom: 3,
      shape: { width: SWATCH.w, height: SWATCH.h, r: SWATCH.radius },
      style: { fill: colour },
    })),
    text(left, rightW + 4 + swatches + 4),
  ];
};

const heatOptionFor =
  (
    rows: { label: string; n: number; counts: number[] }[],
    cols: string[],
    whole: number[],
    noun: string,
    head: string,
    countLabel: string
  ) =>
  (p: ChartPalette): EChartsOption => {
    /* level 0 is `muted` — no data at all — then the five steps of scale A, which is what
     chart-s1..s5 alias to. Six fixed steps, so a PIECEWISE visualMap is the honest mapping:
     ECharts refuses a heatmap without one, and a continuous range would invent shades we
     do not have. The level rides in dimension 2 and the count in dimension 3. */
    /* `.mdt-chart-heat__c[data-level='0']` is `--mdt-muted`, which is neutral-30. `chart-quiet`
       is neutral-40 — one step darker — so every 0% cell was reading as though it held something
       (Nirav, 2026-12-12: "why 0% colrs are darker?"). */
    const shade = [p.muted, ...p.scaleA];
    const cells = rows.flatMap((r, y) =>
      r.counts.map((n, x) => [x, y, levelOf(n, r.n, whole[x] ?? 0), n])
    );
    return {
      /* `right` and `bottom` carry two things: the ring, which is a stroke centred on the cell's
         edge and was shaved on the last column and the last row (Nirav, 2026-12-11), and the
         scale key below the table. */
      grid: { left: HEAT_NAME, right: 10, top: HEAT_HEAD, bottom: RAMP_ROOM },
      /* the colour key the original prints under the table */
      graphic: { elements: [...nameColumn(rows, head, countLabel, p), ...rampKey(p)] },
      /* The pill stays just above the hovered CELL, which is where the original puts it —
         measured at 9px against our 11. It was moved clear of the whole table for one round, on
         the reasoning that a pill over a heat map covers data where a pill over a bar covers
         empty plot. True, but it put the pill a table's height away from the cell it describes
         and spilled it onto whatever sat above the chart, which is worse (Nirav, 2026-12-12).
         A tooltip belongs next to its subject; the original was right. */
      visualMap: {
        type: 'piecewise',
        show: false,
        dimension: 2,
        pieces: shade.map((color, i) => ({ value: i, color })),
      },
      xAxis: [
        {
          type: 'category',
          data: cols,
          position: 'top',
          axisTick: { show: false },
          axisLine: { show: false },
          /* the headings are drawn by the axis below, which can right-align them */
          axisLabel: { show: false },
        },
        {
          /* The headings, on a VALUE axis rather than the category one.
             `th { text-align: right }` means the heading ends at its column's right edge, and a
             category label cannot do that: its anchor is the band CENTRE, so right-aligning
             ended every heading at the middle of its column and shifted the row half a column
             left (Nirav, 2026-12-12, twice). A value axis puts its ticks on the column
             BOUNDARIES, so a right-aligned label there ends exactly where the CSS ends it —
             no chart width needed, and it survives a resize. */
          type: 'value',
          position: 'top',
          min: 0,
          max: cols.length,
          interval: 1,
          axisTick: { show: false },
          axisLine: { show: false },
          splitLine: { show: false },
          /* `th { text-align: right }`, 12/16 at weight 500. The width decides what wraps: the
           original keeps "Over budget" and "Behind 7.4.0" on one line and breaks "With a
           problem" and "Crashing module", so it sits between those two measurements. At 72 it
           broke all four (Nirav, 2026-12-12). */
          axisLabel: {
            color: p.mutedText,
            fontSize: 12,
            lineHeight: 16,
            fontWeight: 500,
            align: 'right',
            /* The last tick is the one that names the LAST column, and ECharts drops it by
               default — `showMaxLabel` is auto, which means "hide it if it might not fit", so
               "Behind 7.4.0" simply was not there (Nirav, 2026-12-12). */
            showMaxLabel: true,
            /* ECharts hides a label whose BOX overlaps its neighbour's, and a box is `width`
               wide whatever the text inside it measures — so an 86px box in an 84px column
               silently dropped "Over budget" while the words themselves had 8px between them
               (Nirav, 2026-12-12). The columns decide what fits; this axis does not get to
               second-guess them. */
            hideOverlap: false,
            /* tick 0 closes no column, so it says nothing */
            formatter: (v: number) => cols[v - 1] ?? '',
            /* the CSS's `padding: 4px 8px` */
            padding: [0, 8, 0, 0],
            /* A heading's box is this wide whatever its text measures, and a box wider than its
               column overlaps its neighbour's — which makes ECharts drop one of them, as it did
               with "Over budget" beside the forced last label. 76 is the column less the CSS's
               own 8px padding, so the boxes stop where the columns do. */
            width: 76,
            overflow: 'break',
          },
        },
      ],
      yAxis: {
        type: 'category',
        inverse: true,
        data: rows.map((r) => r.label),
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: {
          color: p.text,
          fontSize: 13,
          fontWeight: 500,
          align: 'left',
          margin: HEAT_NAME - 8,
        },
      },
      series: [
        {
          type: 'heatmap',
          data: cells,
          label: {
            show: true,
            /* A label is part of its mark, not a target of its own. Without this ECharts hands
               the tooltip the rect of whatever element the pointer touched, so the pill anchored
               to the count or to the share and jumped 25px depending on where you entered the
               cell — one tooltip, three positions (Nirav, 2026-12-12). */
            silent: true,
            /* `align-items: flex-end` in the CSS — the count and its share sit at the cell's
               right edge, 8px in, not centred (Nirav, 2026-12-12). */
            position: 'insideRight',
            align: 'right',
            padding: [0, 6, 0, 0],
            /* the count over its share, like the table cell. The share goes quiet except on the two
             darkest shades, where the CSS switches it to the full ink to keep its contrast. */
            formatter: ({ value }) => {
              const [, y, level, n] = value as number[];
              const of = rows[y ?? 0]?.n ?? 1;
              return `{n|${String(n)}}\n{${(level ?? 0) >= 4 ? 'dark' : 'pale'}|${String(shareOf(n ?? 0, of))}%}`;
            },
            rich: {
              /* the CSS's own leading: the count is 13/20 and the share 12/14, which is what
                 opens the gap between the two lines */
              /* 18 and 16 rather than the CSS's 20 and 14. The GAP between the two lines is the
                 same — each line's leading is split above and below it, so 20/14 put 3.5px above
                 the count and 1px under the share, which read as a cell sitting high in its box
                 (Nirav, 2026-12-12). 18/16 keeps the 4.5px between them and shares the rest. */
              n: { fontSize: 13, color: p.text, lineHeight: 18 },
              pale: { fontSize: 12, color: p.mutedText, lineHeight: 16 },
              dark: { fontSize: 12, color: p.text, lineHeight: 16 },
            },
          },
          /* 1px, not 2: the border eats from both sides, so a 42 band less 1 each side is the
             CSS's 40px cell with its 2px of page between rows. */
          itemStyle: { borderColor: p.ground, borderWidth: 1, borderRadius: 4 },
          /* The CSS lays an 8% ink wash over the hovered cell. A heatmap cell's colour is the
             DATA, so washing it would say something false; the 2px gap between cells is already
             drawn in the ground colour, so inking that gap marks the cell without touching the
             shade it is reporting. */
          emphasis: {
            disabled: false,
            /* `color: 'inherit'` or ECharts lightens the cell on hover, which on a heat map
               changes the DATA: a hovered cell read a step better than its neighbour holding the
               same number (Nirav, 2026-12-11). Only the gap may change. */
            itemStyle: { color: 'inherit', borderColor: p.text },
          },
          /* a cell's own words, the same ones the original's `tip` carries */
          tooltip: {
            formatter: (params: unknown) => {
              const [x, y, , n] = (params as { value?: number[] }).value ?? [];
              const r = rows[y ?? 0];
              const c = cols[x ?? 0];
              return r === undefined || c === undefined
                ? ''
                : `${r.label} · ${c} · ${formatCount(n ?? 0)} ${noun}`;
            },
          },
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
          height={heatHeight(HEAT_ROWS.length)}
          option={heatOptionFor(HEAT_ROWS, HEAT_COLS, WHOLE_RATE, 'agents', 'Zone', 'Agents')}
        />
      }
      loses={
        <>
          <b>Ruled against, and this pair is why (Nirav, 2026-12-13).</b> Every other chart on these
          pages moved onto the engine. This one did not, and the reason is structural:{' '}
          <b>
            the original is a <code>&lt;table&gt;</code>
          </b>{' '}
          — real headers, a count column, a row a screen reader can walk. A heat map series is a
          grid of coloured squares with no semantics at all. The table is read by looking DOWN a row
          and ACROSS a column, and that is what a table is for: its markup gives a screen reader{' '}
          <i>&ldquo;Retail stores, Silent, 16&rdquo;</i> from the headers alone, and gives everyone
          text selection and find-in-page. An <code>&lt;svg&gt;</code> gives one label for the whole
          picture.
          <br />
          <br />
          The engine CAN draw it — that is what the right-hand side is for, and it is kept so that
          nobody has to re-derive it. It also shades in six fixed steps where ECharts&apos; heat map
          wants a continuous range, so the levels are computed per cell as they are here. The rule
          this settled on:{' '}
          <b>every chart on the engine, and the thing that is not a chart stays what it is.</b> If
          you would reach for Cmd-F in it, it is a table.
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
/** The stacked bars' noun, so the engine's words match the original's exactly. */
const AGENTS = { one: 'agent', many: 'agents' } as const;
const RESTARTS: Record<string, number> = { Metrics: 184, Logs: 136, Patch: 71, Inventory: 60 };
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
  series: STATES.map((st, i) => ({
    name: st.label,
    type: 'bar' as const,
    stack: 'all',
    /* 24 less the 1px border top and bottom is the CSS's 22 */
    barWidth: 24,
    /* The 2px of page between segments. The CSS gets it from `background-clip: content-box` with
       a 2px pad on ONE side; a border is the engine's only equivalent and it eats from all four.
       At 2px it ate thin segments alive — measured against the original, segments the CSS drew
       7–9px wide came out 1–3px here, so "Patch has crashing agents" was invisible, which is not
       a style difference but a reading of the data that is wrong (2026-12-11). At 1px the loss is
       2px across, the same as the CSS's own clip, and the height is given back by `barWidth`. */
    itemStyle: {
      color: toneColour(st.tone, p),
      borderColor: p.ground,
      borderWidth: 1,
      /* `.mdt-chart-stack-seg:last-child { border-radius: 0 4px 4px 0 }` — the bar is rounded
         where it ENDS and nowhere else, so only the last state carries it and only on its right
         (Nirav, 2026-12-12). The first segment is square in the original too. */
      borderRadius: i === STATES.length - 1 ? [0, 4, 4, 0] : 0,
    },
    /* The CSS gives every segment its own tooltip and no row-wide hover, so the engine does the
       same: no band here. A zero-wide segment is unreachable in BOTH, which is a real gap and is
       logged rather than papered over — see the note under the pair. */
    emphasis: { disabled: false, itemStyle: { borderColor: p.text } },
    tooltip: {
      formatter: (params: unknown) => {
        const { dataIndex = 0, value = 0 } = params as { dataIndex?: number; value?: number };
        const row = MODULES[dataIndex];
        return row === undefined
          ? ''
          : `${row.name} · ${st.label} · ${formatCount(value)} ${nounFor(value, AGENTS)}`;
      },
    },
    label: {
      show: true,
      /* the count is part of its segment, not a target of its own — same 6px drift as the heat
         table's cells had, measured */
      silent: true,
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
        <StackedBarsOld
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
          side={(r) => ({
            lead: `${String(r.values.crashing ?? 0)} crashing · ${String(
              shareOf(r.values.crashing ?? 0, r.total)
            )}%`,
            alert: (r.values.crashing ?? 0) > 0,
            rest: ` · ${String(RESTARTS[r.name] ?? 0)} restarts`,
          })}
          sideLabel="Crashing and restarts per module"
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
          <br />
          <br />
          And the default carries a <b>side column</b> — each row named again with &ldquo;40
          crashing · 1.9% · 184 restarts&rdquo;, the lead red with a dot when there is any. That is
          a second grid of text beside the plot, and nothing in a chart option can produce it; it
          stays DOM whatever draws the bars. The <code>ChartOnly</code> variant is the one the
          engine actually matches.
        </>
      }
    />
  ),
};

/* ── The remaining variants ──────────────────────────────────────────────────
   A heat table of collectors, where most cells are none or all, and the stacked
   chart WITHOUT its side column — which is the shape the engine actually
   matches, and the honest one to judge it on. */
const CF_COLS = [
  'Not reporting',
  'Module fault',
  'At capacity',
  'Unverified build',
  'Behind 4.9.0',
];
const CF_WHOLE = [1, 1, 2, 2, 14].map((k) => k / 14);
const CF_ZONES = [
  { label: 'zone-fra-eu-1', n: 2, counts: [1, 1, 0, 0, 2] },
  { label: 'zone-iad-east-1', n: 2, counts: [0, 0, 0, 0, 2] },
  { label: 'zone-sfo-west', n: 2, counts: [0, 0, 1, 0, 2] },
  { label: 'No zone', n: 1, counts: [0, 0, 0, 0, 1] },
];

/** Collectors by network zone: a handful each, so most cells are none or all. */
export const HeatTableVariants: Story = {
  name: '6b · Heat table — every variant',
  render: () => (
    <div style={{ width: 560 }}>
      <Variant
        title="Collectors by network zone — most cells none or all"
        original={
          <HeatTable
            head="Network zone"
            countLabel="Collectors"
            cols={CF_COLS}
            rows={CF_ZONES.map((r) => ({
              label: r.label,
              n: r.n,
              cells: r.counts.map((n, i) => ({
                n,
                of: r.n,
                fleetRate: CF_WHOLE[i] ?? 0,
                tip: `${r.label} · ${CF_COLS[i] ?? ''} · ${formatCount(n)} collectors`,
                onPick: () => undefined,
              })),
            }))}
          />
        }
        engine={
          <EChart
            spoken="Four network zones by five problems"
            height={heatHeight(CF_ZONES.length)}
            option={heatOptionFor(
              CF_ZONES,
              CF_COLS,
              CF_WHOLE,
              'collectors',
              'Network zone',
              'Collectors'
            )}
          />
        }
      />
    </div>
  ),
};

/** The stacked chart with no side column — the shape the engine actually matches. */
export const StackedBarsVariants: Story = {
  name: '7b · Stacked bars — every variant',
  render: () => (
    <div style={{ width: 560 }}>
      <Variant
        title="Chart only — no side column, so the chart takes the card's width"
        original={
          <StackedBarsOld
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
      />
      <p style={{ ...foot, marginTop: 14 }}>
        <b style={{ color: 'hsl(var(--mdt-foreground))' }}>This is the fair comparison.</b> The
        default carries a side column of text beside the plot, and no chart option can produce one —
        so judging the engine on the default judges it on something it was never going to do.
      </p>
    </div>
  ),
};
