/* ────────────────────────────────────────────────────────────────
 * Two things that have nothing to do with each other and one file,
 * because both are shared and neither is big enough to live alone.
 *
 * `hoverBand` and its axes are the real work: every bar-like chart
 * in here needs them, and they SHIP.
 *
 * `Pair` and `Variant` frame the heat table proof page. There used
 * to be three such pages and they had to frame their comparisons
 * identically, or the comparison was between two framings rather
 * than two charts. One page is left; the framing stays here because
 * the page is already long enough on its own.
 * ──────────────────────────────────────────────────────────────── */
import type { CSSProperties, ReactNode } from 'react';

/** The width the originals' own stories use, so a comparison is measured at the same size. */
const CARD = 436;

const head: CSSProperties = {
  fontSize: 'var(--mdt-font-size-body)',
  fontWeight: 600,
  lineHeight: 'var(--mdt-leading-450)',
  margin: '0 0 8px',
};

const foot: CSSProperties = {
  fontSize: 'var(--mdt-font-size-body)',
  lineHeight: 'var(--mdt-leading-500)',
  color: 'hsl(var(--mdt-muted-foreground))',
  borderTop: '1px solid hsl(var(--mdt-border))',
  paddingTop: 12,
};

/** The two charts, one above the other, with what the move costs underneath. */
export const Pair = ({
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
      <h3 style={head}>Ours today — hand-rolled in CSS</h3>
      {original}
    </section>
    <section>
      <h3 style={head}>The same chart drawn with ECharts</h3>
      {engine}
    </section>
    <section style={foot}>
      <b style={{ color: 'hsl(var(--mdt-foreground))' }}>What the move costs</b>
      <div style={{ marginTop: 6 }}>{loses}</div>
    </section>
  </div>
);

/** One named variant: the original and the engine's version of it, one above the other. */
export const Variant = ({
  title,
  original,
  engine,
}: {
  title: ReactNode;
  original: ReactNode;
  engine: ReactNode;
}): ReactNode => (
  <section>
    <h3 style={head}>{title}</h3>
    <div style={{ display: 'grid', gap: 14 }}>
      <div>{original}</div>
      <div>{engine}</div>
    </div>
  </section>
);

/* ── The hover band ──────────────────────────────────────────────────────────
   A mark is only hoverable where it is DRAWN, so a category reading 0 has
   nothing to hover and nothing to click — it drops out of the chart. The
   hand-rolled charts make the whole row or column a button; this is the
   engine's equivalent, and every bar-like chart here needs it. */

/** `.mdt-chart-bar`'s own radius: a hovered band is a rounded rectangle, not a lidded column. */
export const ROW_RADIUS = 6;

/**
 * The same colour at zero alpha — invisible, but still the same hue to tween from.
 *
 * `tokenColor` hands back `hsl(h, s%, l%)`, so the alpha form is one character and a suffix.
 * A band with no wash rests fully transparent, because it never changes colour anyway.
 */
/**
 * A band's resting colour: its own hue at zero alpha.
 *
 * NOT `transparent`, which is rgba(0,0,0,0) — the state tween then drags the wash through grey.
 */
export const fadedOut = (colour: string | undefined): string =>
  colour === undefined
    ? 'transparent'
    : `${colour.replace('hsl(', 'hsla(').replace(/\)$/, '')}, 0)`;

/**
 * An invisible mark spanning each category, carrying that band's hover, wash and click.
 *
 * It sits on an axis of ITS OWN (`axisIndex`). Two bar series on one axis divide the band between
 * them and align on its top edge, which left a full-height wash 9px below a thin bar — measured.
 * Series on separate axes lay out independently, so each is centred in its own band.
 */
export const hoverBand = (opts: {
  count: number;
  /**
   * The wash painted behind the hovered band.
   *
   * Left out, the band is hit-only: it carries the hover and the click and paints nothing. That
   * is what a chart with a `track` wants — the pale rail under every bar is already the band, and
   * a second wash on top of it is one wash too many (Nirav, 2026-12-11).
   */
  wash?: string | undefined;
  /** The hidden twin of the CATEGORY axis — see above. */
  axisIndex: number;
  /**
   * The hidden VALUE axis, which runs 0 to 1 so the band always fills the plot.
   *
   * Sharing the chart's own value axis made the band as tall as the DATA, so for the tallest
   * column the band's top and the bar's top were the same line and the bar looked welded to it
   * (Nirav, 2026-12-11). A band is the whole category, not the reading in it.
   */
  valueAxisIndex: number;
  horizontal: boolean;
  /** What the band says when hovered. */
  tip: (index: number) => string;
}): Record<string, unknown> => ({
  type: 'bar',
  ...(opts.horizontal
    ? { yAxisIndex: opts.axisIndex, xAxisIndex: opts.valueAxisIndex }
    : { xAxisIndex: opts.axisIndex, yAxisIndex: opts.valueAxisIndex }),
  barWidth: '96%',
  z: 1,
  /* The band rests in the wash's OWN hue at zero ALPHA, and the hover takes it to full.
     Not `transparent`, which is rgba(0,0,0,0): ECharts tweens a state change, and tweening from
     that toward a pale blue drags the colour through grey — captured mid-hover at
     rgb(164,170,178), 120ms in, the wash arriving only at 1.3s. That is the "looks light gray
     then the colour changes" (Nirav, 2026-12-11).
     Two other fixes were tried and measured: `stateAnimation: { duration: 0 }` removes the flash
     and the wash with it, and `itemStyle.opacity: 0` makes zrender treat the band as invisible,
     so it stops answering the pointer at all. Same hue, alpha 0 to 1, keeps both. */
  /* A ROW is rounded all round; a COLUMN stands on the axis, so its foot is square — the same
     shape its bars have (Nirav, 2026-12-11). */
  itemStyle: {
    color: fadedOut(opts.wash),
    borderRadius: opts.horizontal ? ROW_RADIUS : [ROW_RADIUS, ROW_RADIUS, 0, 0],
  },
  emphasis:
    opts.wash === undefined
      ? { disabled: true }
      : { disabled: false, itemStyle: { color: opts.wash } },
  data: Array.from({ length: opts.count }, () => 1),
  tooltip: {
    formatter: (params: unknown) => opts.tip((params as { dataIndex?: number }).dataIndex ?? 0),
  },
});

/** The hidden value axis a band fills, 0 to 1, so it spans the plot whatever the data reads. */
export const bandAxis = (): Record<string, unknown> => ({
  type: 'value',
  min: 0,
  max: 1,
  show: false,
  axisPointer: { show: false },
});

/** The hidden twin of a category axis, for `hoverBand` to lay itself out on. */
export const hiddenTwin = (data: string[], inverse = false): Record<string, unknown> => ({
  type: 'category',
  data,
  inverse,
  show: false,
  axisPointer: { show: false },
});
