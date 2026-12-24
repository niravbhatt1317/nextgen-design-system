import { forwardRef } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { EChart } from './EChart';
import { bandAxis, hiddenTwin, hoverBand } from './likenessParts';
import { placePill } from './chartTheme';
import type { ChartPalette } from './chartTheme';
import { formatCount, shareOf } from '../Chart/chartFormat';
import type { BarListProps, BarListRow } from '../Chart/Chart.types';
import '../Chart/chart.css';
import { CHART_SIZE } from './chartType';

/* ── The row, out of `chart.css` ──────────────────────────────────────────────
   `.mdt-chart-bar` is 4px of padding, a 20px line box and 4px again; the list
   gaps its rows by 2, or by 6 once there is a track. */
const ROW = 28;
const GAP = 2;
const TRACK_GAP = 6;

/* ── The columns, out of the same grid ────────────────────────────────────────
   grid-template-columns: minmax(64px, 34%) minmax(48px, 1fr) auto, gap 12,
   padding 4px 8px. The label track is at least 64px and otherwise 34% of the
   grid's CONTENT box, which is the host less its two 8px pads. */
const PAD = 8;
const COL_GAP = 12;
const LABEL_MIN = 64;
const LABEL_SHARE = 0.34;

/** The share column's own fixed width, and the 6px before it (`--mdt-chart-share-col`). */
const SHARE_COL = 44;
const SHARE_GAP = 6;

/**
 * Where the three columns of text sit in the stack.
 *
 * An axis draws at z 0 and a series at 2, and the hover band is a series: with the plot spanning
 * the whole host, the wash came up OVER the label, the count and the share and the hovered row
 * went blank. The text belongs above the wash and the bars above neither, so the axes are lifted
 * past the band and left under the marks.
 */
const TEXT_Z = 3;

/**
 * What a count measures at 13px, per glyph.
 *
 * The value cell is `auto`, so in CSS it is as wide as its widest count — a measurement the engine
 * has to make for itself, because a grid edge is a number here and not a track. Tabular figures
 * are all one width by definition, which is what makes this countable rather than a guess; the
 * separator is narrower.
 *
 * Both read off the rendered spans at 13px rather than guessed: "1" is 8.4, "58" 16.9, "702" 25.3
 * and "1,086" 37.2, which is four figures and a separator (Nirav, 2026-12-13).
 */
const DIGIT = 8.433;
const SEPARATOR = 3.47;

/**
 * The width the host is assumed to have before anything has measured it.
 *
 * `clientWidth` is 0 until the host is laid out, and stays 0 in jsdom, where nothing has a layout
 * at all. A chart drawn at width 0 would put every column on top of the others, so an unmeasured
 * host gets the width of the card this chart was drawn for and is corrected on the first resize.
 */
const UNMEASURED = 420;

/** How wide the label column resolves to at this width. */
const labelColumn = (width: number): number =>
  Math.max(LABEL_MIN, LABEL_SHARE * ((width || UNMEASURED) - PAD * 2));

/** How wide the counts are, which is as wide as the widest of them. */
const countColumn = (rows: BarListRow[]): number =>
  rows.reduce((widest, r) => {
    const s = formatCount(r.n);
    const digits = s.replace(/\D/g, '').length;
    return Math.max(widest, digits * DIGIT + (s.length - digits) * SEPARATOR);
  }, 0);

const barColour = (r: BarListRow, p: ChartPalette): string => {
  if (r.tone === 'crit') return p.crit;
  if (r.tone === 'quiet') return p.quiet;
  return r.current === true ? p.good : p.bar;
};

/**
 * The two value columns, as two axes rather than one rich-text label.
 *
 * ECharts rich text takes an `align` on a fragment and does not honour it — every fragment is
 * anchored at the centre of its declared width, measured as `text-anchor="middle"` on all of
 * them, so a short share and a long one sat centred over each other instead of sharing a left
 * edge. An axis label's own `align` IS honoured, so each column gets an axis of its own. Both are
 * placed from the plot's RIGHT edge, which is why neither depends on the host's width.
 */
const valueColumns = (
  rows: BarListRow[],
  total: number,
  p: ChartPalette
): Record<string, unknown>[] => {
  const labels = rows.map((r) => r.label);
  const column = (
    margin: number,
    align: 'left' | 'right',
    colour: string,
    size: number,
    text: (i: number) => string
  ): Record<string, unknown> => ({
    type: 'category',
    inverse: true,
    position: 'right',
    z: TEXT_Z,
    data: labels,
    axisLine: { show: false },
    axisTick: { show: false },
    axisPointer: { show: false },
    axisLabel: {
      color: colour,
      fontSize: size,
      align,
      margin,
      formatter: (_v: string, i: number) => text(i),
    },
  });
  return [
    /* the counts END on one edge, so they line up down the list */
    column(-(PAD + SHARE_COL + SHARE_GAP), 'right', p.text, 13, (i) =>
      formatCount(rows[i]?.n ?? 0)
    ),
    /* and the shares START on one edge, so they line up too */
    column(-(PAD + SHARE_COL), 'left', p.mutedText, 12, (i) => {
      const row = rows[i];
      return row === undefined ? '' : `${String(shareOf(row.n, total))}%`;
    }),
  ];
};

const build =
  (rows: BarListRow[], track: boolean) =>
  (p: ChartPalette, width: number): EChartsOption => {
    const max = Math.max(1, ...rows.map((r) => r.n));
    const total = rows.reduce((s, r) => s + r.n, 0);
    const host = width || UNMEASURED;
    /* Where the bars would start and end if the plot were the middle column of the CSS grid. */
    const left = PAD + labelColumn(width) + COL_GAP;
    const right = PAD + countColumn(rows) + SHARE_GAP + SHARE_COL + COL_GAP;
    /* ...but the plot is the WHOLE host, and the scale is stretched so that the bars land there
       anyway. The band behind a row is a mark inside the grid and is clipped to it, so a grid that
       stops at the bars gives a wash that stops at the bars — while `.mdt-chart-bar:hover` washes
       the row from its label to its share. Widening the grid to the full host and pushing the bars
       inward with the SCALE buys the whole row back (Nirav, 2026-12-13). */
    const perPx = max / Math.max(1, host - left - right);
    return {
      /* the pill sits above the row it belongs to, centred on it, as `ChartTip` puts it */
      tooltip: {
        position: (point, _params, dom, rect, size) => {
          /* ECharts hands back no rect when it cannot place the mark — follow the pointer then,
             rather than reading x off nothing. */
          const box = rect as
            | { x: number; y: number; width: number; height: number }
            | null
            | undefined;
          if (box === null || box === undefined) return point;
          return placePill(dom, box.x + box.width / 2, box.y, box.y + box.height, size);
        },
      },
      grid: { left: 0, right: 0, top: 0, bottom: 0 },
      xAxis: [
        /* both ends named, so `headroom` leaves this scale alone — it is a geometry, not a range */
        { type: 'value', min: -left * perPx, max: max + right * perPx, show: false },
        bandAxis(),
      ],
      yAxis: [
        {
          type: 'category',
          inverse: true,
          z: TEXT_Z,
          data: rows.map((r) => r.label),
          axisLine: { show: false },
          axisTick: { show: false },
          axisPointer: { show: false },
          axisLabel: {
            color: p.text,
            fontSize: CHART_SIZE.body,
            align: 'left',
            /* INSIDE the plot now, which a negative margin is how an axis says. The plot is the
               whole host, so this is the row's own 8px pad and nothing else — the one number here
               that does not move with the width. */
            margin: -PAD,
            width: labelColumn(width),
            overflow: 'truncate',
            formatter: (v: string, i: number) =>
              rows[i]?.current === true ? `${v} {q|current}` : v,
            rich: { q: { color: p.mutedText, fontSize: CHART_SIZE.bodySmall } },
          },
        },
        ...valueColumns(rows, total, p),
        /* the band's OWN category axis — two bar series on one axis divide the band between them
           and align on its top edge, which left a full-height wash below a thin bar */
        hiddenTwin(
          rows.map((r) => r.label),
          true
        ),
        /* and the rail's, for the same reason */
        hiddenTwin(
          rows.map((r) => r.label),
          true
        ),
      ],
      series: [
        /* The band carries the hover and the click for the WHOLE row, the way the original's row
           is one button. With a track there is no wash: the pale rail under every bar already
           marks the row, and a second wash on top of it is one too many. */
        hoverBand({
          count: rows.length,
          ...(track ? {} : { wash: p.hoverWash }),
          axisIndex: 3,
          valueAxisIndex: 1,
          horizontal: true,
          tip: (i) => rows[i]?.tip ?? '',
        }),
        /* The pale rail under every bar, where there is one. NOT `showBackground`, which paints
           across the whole axis — and this axis is now the whole host, so the rails ran the full
           width of the card. A series reading `max` ends exactly where the longest bar does, which
           is what the CSS track column is. */
        ...(track
          ? [
              {
                type: 'bar' as const,
                yAxisIndex: 4,
                silent: true,
                barWidth: 12,
                itemStyle: { color: p.track, borderRadius: 4 },
                z: 1,
                data: rows.map(() => max),
              },
            ]
          : []),
        {
          type: 'bar',
          /* the band answers for this row; two live marks would hover twice, worded twice */
          silent: true,
          barWidth: track ? 12 : 8,
          /* the CSS keeps a 2px stub so a count of 1 still shows — except on a track, where a
             count of none leaves the rail empty rather than seeding it with a stub */
          barMinHeight: 2,
          itemStyle: { borderRadius: track ? 4 : [0, 4, 4, 0] },
          z: 2,
          data: rows.map((r) => ({
            value: track && r.n === 0 ? null : r.n,
            itemStyle: { color: barColour(r, p) },
          })),
        },
      ],
    };
  };

/**
 * One row per group, its bar scaled to the biggest group, the count and its share beside it.
 *
 * Prop for prop the chart it replaces, drawn by the engine. A chart, not a progress bar — no track
 * — unless `track` lays a pale full-width one under every bar. A row can be `current` (green, with
 * a quiet "current") or carry a tone; no rows reads "Nothing in this scope."
 *
 * The count and the share are two COLUMNS, not one right-aligned phrase, so the counts line up
 * with each other and the shares with each other. They are two AXES for the same reason: ECharts
 * accepts an `align` on a rich-text fragment and ignores it.
 *
 * The keyboard walks the rows with arrow keys and chooses one with Enter, which the engine would
 * otherwise have cost — it draws one `<svg>` where the original drew a button per row.
 *
 * @example
 * ```tsx
 * <BarList rows={[
 *   { label: '7.4.0', n: 1086, current: true, tip: '7.4.0 · 1,086 agents' },
 *   { label: '7.3.2', n: 702, tip: '7.3.2 · 702 agents' },
 * ]} />
 * ```
 */
const BarList = forwardRef<HTMLDivElement, BarListProps>(
  ({ rows, track = false, renderer, className }, ref) => {
    if (rows.length === 0) {
      return (
        <div ref={ref} className={cn('mdt-chart-note', className)}>
          Nothing in this scope.
        </div>
      );
    }
    const gap = track ? TRACK_GAP : GAP;
    return (
      /* The wrap is the original's own `.mdt-chart-bars`, and it is what the ref points at — but
         it also has to establish a BLOCK FORMATTING CONTEXT, which is what `flow-root` is for.
         The chart inside carries negative margins (see below); through a plain parent those would
         collapse OUT of it, moving the wrap up instead of shortening it, and the list stayed 150px
         tall — measured. `flow-root` keeps them inside, and unlike `overflow: hidden` it does not
         clip the pill, which is allowed to leave the chart. */
      <div
        ref={ref}
        className={cn('mdt-chart-bars', track && 'mdt-chart-bars--track', className)}
        style={{ display: 'flow-root' }}
      >
        <EChart
          renderer={renderer}
          /* The plot is ONE GAP TALLER than the list, with half a gap trimmed off each end.

             A band is a row and the gap after it, because ECharts divides the plot into equal
             bands and has no notion of a gap between them. Dividing the list's own 148px between
             five rows gave bands of 29.6 where the CSS pitch is 30, so the first row sat 1px low
             and the last 1px high. Drawing five whole 30px pitches fixes the pitch but puts every
             mark half a gap down, because a band's centre is half a gap below its row's; the
             negative margins take that back and leave the list the height it always was.

             Negative `grid.top`/`bottom` would have done it in the option alone. ECharts clamps
             them to 0 — measured, the bands stayed at 29.6 (Nirav, 2026-12-13). */
          height={rows.length * (ROW + gap)}
          style={{ marginBlock: -gap / 2 }}
          spoken={rows.map((r) => `${r.label} ${formatCount(r.n)}`).join(', ')}
          option={build(rows, track)}
          /* the band is series 0, so it is the one a keyboard step shows */
          steps={rows.length}
          stepSeries={0}
          onStep={(i) => rows[i]?.onPick?.()}
        />
      </div>
    );
  }
);

BarList.displayName = 'BarList';

export { BarList };
