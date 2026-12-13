/* ────────────────────────────────────────────────────────────────
 * The furniture the likeness pages are built from.
 *
 * It lives here rather than in a stories file because the pair of
 * them would otherwise pass the 1000-line blocker — and because
 * both pages have to frame their comparisons identically, or the
 * comparison is between two framings rather than two charts.
 * ──────────────────────────────────────────────────────────────── */
import type { CSSProperties, ReactNode } from 'react';
import { Card, CardBody, CardHeader } from '../Card';

/** The width the originals' own stories use, so a likeness is measured at the same size. */
export const CARD = 436;

export const head: CSSProperties = { font: '600 13px/1.4 inherit', margin: '0 0 8px' };

export const foot: CSSProperties = {
  font: '13px/1.6 inherit',
  color: 'hsl(var(--mdt-muted-foreground))',
  borderTop: '1px solid hsl(var(--mdt-border))',
  paddingTop: 12,
};

/**
 * What every one of them loses, said once.
 *
 * It is the same sentence each time because it has one cause: the hand-rolled charts are a tree
 * of DOM elements and the engine draws a single SVG.
 */
export const NOT_DOM = (
  <>
    Each mark stops being a focusable element with its own <code>ChartTip</code> hover, because the
    engine draws one <code>&lt;svg&gt;</code> instead of a tree of buttons. Labels become SVG text:
    not selectable, and truncated by <code>axisLabel.overflow</code> rather than{' '}
    <code>text-overflow</code>.
  </>
);

/** The console's Overview card — the wrapper the originals' stories use. */
export const InCard = ({ title, children }: { title: string; children: ReactNode }): ReactNode => (
  <Card className="mdt-flex mdt-w-[436px] mdt-flex-col mdt-rounded-xl">
    <CardHeader plain heading={title} />
    <CardBody className="mdt-flex mdt-flex-1 mdt-flex-col">{children}</CardBody>
  </Card>
);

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
