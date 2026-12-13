import type { Meta, StoryObj } from '@storybook/react';
import type { EChartsOption } from 'echarts';
import { EChart } from './EChart';
import type { ChartPalette } from './chartTheme';
import { Pair, Variant } from './likenessParts';
import { HeatTable } from '../Chart/HeatTable';
import { formatCount, shareOf } from '../Chart/chartFormat';
/* ────────────────────────────────────────────────────────────────
 * The heat table, hand-drawn beside the same table drawn by the engine.
 *
 * THIS PAGE IS EVIDENCE, NOT A PLAN. Nine charts moved onto ECharts; this one did
 * not, and the ruling is in DECISIONS.md under 2026-12-13. The right-hand side is
 * the proof that the engine CAN draw it, kept so that nobody has to re-derive it
 * before arguing with the decision — and so that the cost of drawing it is a thing
 * you can look at rather than a claim.
 *
 * Its eight sibling pages were deleted when the migration finished. Each of them
 * rebuilt its chart's option inline, which is a second copy of arithmetic the
 * shipped component already owns, and all three I checked had drifted: the bar
 * list proof was 6px wrong, the KPI zones number 0.3px out, and the KPI bars page
 * still called a 1.4px drift unavoidable after the component had fixed it. A proof
 * that disagrees with the thing it is proving is worse than no proof. This one
 * survives because there IS no shipped engine heat table to drift from
 * (Nirav, 2026-12-13).
 * ──────────────────────────────────────────────────────────────── */

const meta = {
  title: 'New Components/Chart/The move onto ECharts/The heat table',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'The one chart that stayed hand-drawn, beside the engine drawing the same thing.',
          '',
          'The heat table is a real `<table>` and it stays one: its job is lookup, and table markup',
          'is what gives a screen reader the row and column headers, and everyone else text',
          'selection and find-in-page. An `<svg>` gives one label for the whole picture. The ruling',
          'is in `DECISIONS.md` under 2026-12-13; this page is the evidence behind it.',
          '',
          'Everything below the pair is what the move would have cost, measured rather than guessed.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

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

/* A heat table of collectors, where most cells are none or all. */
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
