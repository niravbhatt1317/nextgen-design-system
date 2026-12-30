import { Panel } from './docKit';

import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * What the Shape guide pages share: the figure tiles, the principle
 * blocks and a labelled specimen. Story-only; nothing here ships.
 * ──────────────────────────────────────────────────────────────── */

/** The root font size the rem steps are quoted against. */
const ROOT_FONT_PX = 16;

/** `0.5rem` -> `8px`. A value already in px, or with no unit, is returned as it is. */
export const toPx = (value: string): string =>
  value.endsWith('rem') ? `${String(Number.parseFloat(value) * ROOT_FONT_PX)}px` : value;

/** The guide section these pages sit under, for links between them. */
export const SHAPE = 'Foundation/Shape';

/** One large figure with a label and a line under it. */
export const Glance = ({
  figure,
  label,
  children,
}: {
  figure: string;
  label: string;
  children: ReactNode;
}): ReactNode => (
  <Panel>
    <div className="mdt-text-size-display-large mdt-font-semibold mdt-tracking-tight">{figure}</div>
    <div className="mdt-mt-space-100 mdt-text-size-body-large mdt-font-semibold">{label}</div>
    <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">{children}</div>
  </Panel>
);

/** One idea the scale is built on. */
export const Principle = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): ReactNode => (
  <div className="mdt-border-t-2 mdt-border-foreground mdt-pt-space-400">
    <div className="mdt-text-size-heading-small mdt-font-semibold">{title}</div>
    <div className="mdt-mt-space-150 mdt-text-size-body-large mdt-text-muted-foreground">
      {children}
    </div>
  </div>
);

/** A specimen with its name under it. */
export const Labelled = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}): ReactNode => (
  <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
    {children}
    <span className="mdt-font-mono mdt-text-size-code mdt-text-muted-foreground">{label}</span>
  </div>
);

/** A row of specimens that wraps. */
export const Specimens = ({ children }: { children: ReactNode }): ReactNode => (
  <Panel>
    <div className="mdt-flex mdt-flex-wrap mdt-items-end mdt-gap-space-600">{children}</div>
  </Panel>
);

/** A small heading over a block inside a panel or a column. */
export const BlockTitle = ({ children }: { children: ReactNode }): ReactNode => (
  <div className="mdt-text-size-heading-small mdt-font-semibold">{children}</div>
);

/** The quiet paragraph under a block title. */
export const BlockText = ({ children }: { children: ReactNode }): ReactNode => (
  <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">{children}</div>
);

/** The blocks of one section, one under another with the same gap between them. */
export const Stack = ({ children }: { children: ReactNode }): ReactNode => (
  <div className="mdt-flex mdt-flex-col mdt-gap-space-400">{children}</div>
);
