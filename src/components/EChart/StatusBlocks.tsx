import { forwardRef } from 'react';
import type { EChartsOption } from 'echarts';
import { cn } from '@/utils';
import { EChart } from './EChart';
import type { ChartPalette } from './chartTheme';
import type { StatusBlock, StatusBlocksProps } from '../Chart/Chart.types';
import '../Chart/chart.css';

/** The row's own height, out of `.mdt-chart-blocks`. Every block fills it. */
const ROW = 36;
/** The gap between blocks, and the tighter one a crowded row closes to. */
const GAP = 4;
const DENSE_GAP = 2;
/** Past this many blocks the gaps close (`.mdt-chart-blocks--dense`). */
const DENSE_AFTER = 60;

/**
 * The room the hover ring needs, on every side.
 *
 * `.mdt-chart-block:hover` draws `outline: 2px` at `outline-offset: 1px` — wholly OUTSIDE the box
 * and clipped by nothing, because an outline takes no space. The engine's nearest equivalent is a
 * border, which is a stroke centred on the edge it is drawn on, so half of it lands outside the
 * block: with the blocks filling the plot, the hovered one came out with its top and bottom shaved
 * (Nirav, 2026-12-11). The plot is given this much room on each side and the row takes it back,
 * so the chart still occupies the 36px the CSS row did.
 */
const RING = 2;

/**
 * The width the host is assumed to have before anything has measured it.
 *
 * The gap between blocks is a NUMBER in the stylesheet and a percentage of the band in the engine,
 * so turning one into the other needs the width. `clientWidth` is 0 until the host is laid out and
 * in jsdom for ever, so an unmeasured row is drawn at the width of the card this chart was built
 * for and corrected on the first resize.
 */
const UNMEASURED = 720;

/** Which colour a block wears: green at or above `good`, amber at or above `warn`, red under it. */
const toneOf = (v: number, good: number, warn: number, p: ChartPalette): string => {
  if (v >= good) return p.good;
  return v >= warn ? p.warn : p.crit;
};

const build =
  (blocks: StatusBlock[], good: number, warn: number, word: string, gap: number) =>
  (p: ChartPalette, width: number): EChartsOption => ({
    grid: { left: 0, right: 0, top: RING, bottom: RING },
    xAxis: { type: 'category', data: blocks.map((b) => b.label), show: false },
    /* every block is FULL height: the reading is carried by colour, not by size */
    yAxis: { type: 'value', show: false, min: 0, max: 1 },
    /* the block's own words, not the placeholder 1 its height is drawn from */
    tooltip: {
      trigger: 'item',
      formatter: (params: unknown) => {
        const b = blocks[(params as { dataIndex?: number }).dataIndex ?? 0];
        return b === undefined ? '' : `${b.label} · ${b.value.toFixed(1)}%${word}`;
      },
    },
    series: [
      {
        type: 'bar',
        /* The stylesheet gaps the blocks by a NUMBER of pixels; the engine gaps them by a share of
           the band. One is the other times the number of bands over the width, which is why this
           chart needs measuring at all. */
        barCategoryGap: `${String((gap * blocks.length * 100) / (width || UNMEASURED))}%`,
        itemStyle: { borderRadius: 4 },
        /* A wash would be invisible behind a block that already fills its band, so the hovered one
           is RINGED, as the stylesheet rings it (Nirav, 2026-12-11: "we dont have hover state for
           this as user will not know the diff as which ine is hovered"). */
        emphasis: {
          disabled: false,
          itemStyle: { borderColor: p.text, borderWidth: RING, borderRadius: 4 },
        },
        data: blocks.map((b) => ({
          value: 1,
          itemStyle: { color: toneOf(b.value, good, warn, p) },
        })),
      },
    ],
  });

/**
 * A status history: one block per period, coloured by its share, with a legend, an axis and a note
 * naming the lowest period.
 *
 * Prop for prop the chart it replaces, with the BLOCK ROW drawn by the engine. The legend, the
 * axis words and the note are not part of the chart in the original either — they are siblings of
 * the row inside the component — so they stay what they were, which is DOM a screen reader can
 * read and a browser can find.
 *
 * The keyboard changes shape, and improves: the original gives every block its own tab stop, so a
 * 90-block history is 90 stops to get past. Here the chart is one stop and arrow keys walk the
 * periods inside it.
 *
 * @example
 * ```tsx
 * <StatusBlocks label="Agents sending data, the last 24 hours" what="sending data"
 *   axis={['24h ago', '12h ago', 'Now']} blocks={[{ label: '16:30–17:00', value: 98.9 }]} />
 * ```
 */
const StatusBlocks = forwardRef<HTMLDivElement, StatusBlocksProps>(
  ({ blocks, axis, label, what, good = 98, warn = 96, control, renderer, className }, ref) => {
    const last = blocks[blocks.length - 1];
    if (last === undefined) return null;
    const low = blocks.reduce<StatusBlock>((m, b) => (b.value < m.value ? b : m), last);
    const under = blocks.filter((b) => b.value < good).length;
    const word = what === undefined || what === '' ? '' : ` ${what}`;
    const gap = blocks.length > DENSE_AFTER ? DENSE_GAP : GAP;
    return (
      <div ref={ref} className={cn('mdt-chart-blocks-wrap', className)}>
        <div className="mdt-chart-blocks-head">
          <span className="mdt-chart-legend" aria-hidden="true">
            <span>
              <i data-tone="good" />
              {good}% or more
            </span>
            <span>
              <i data-tone="warn" />
              {warn}–{good}%
            </span>
            <span>
              <i data-tone="crit" />
              Under {warn}%
            </span>
          </span>
          {control}
        </div>
        {/* The row is `flow-root` so the chart's negative margins stay INSIDE it: through a plain
            parent they collapse out and move the row instead of shortening it. */}
        <div style={{ display: 'flow-root', height: ROW }}>
          <EChart
            renderer={renderer}
            /* NOT `.mdt-chart-blocks` — that class is `display: flex` with a gap and a height, to
               lay out block ELEMENTS, and there are none any more. On the chart host its `flex`
               would fight the div ECharts manages inside it and its height would fight the ring's
               room. The gap it carried is now a share of the band, computed above. */
            height={ROW + RING * 2}
            /* The plot is wider than the row by one gap and taller by two rings, and gives both
               back at the edges. ECharts pads HALF a category gap at each end of a plot, where the
               stylesheet's flex row has none, so a plot the width of the row drew every block a
               fraction narrow; one gap wider puts them back on the CSS's own edges. `width: auto`
               is what lets the negative margins widen it — `mdt-w-full` would pin it and overflow
               instead. */
            style={{ width: 'auto', marginInline: -gap / 2, marginBlock: -RING }}
            spoken={`${label}: lowest ${low.value.toFixed(1)}%, now ${String(last.value)}%`}
            option={build(blocks, good, warn, word, gap)}
            steps={blocks.length}
          />
        </div>
        <div className="mdt-chart-axis">
          {axis.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <span className="mdt-chart-note">
          Lowest {low.value.toFixed(1)}% · {low.label} · {under} of {blocks.length} blocks under{' '}
          {good}%
        </span>
      </div>
    );
  }
);

StatusBlocks.displayName = 'StatusBlocks';

export { StatusBlocks };
