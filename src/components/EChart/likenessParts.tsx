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
