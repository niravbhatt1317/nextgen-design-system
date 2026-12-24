import { forwardRef, useContext } from 'react';
import { cn } from '../../utils/cn';
import { KpiCard } from '../KpiCard';
import type { KpiMetricProps } from '../KpiCard';
import { Text } from '../Text';
import { SheetFrameContext } from './Sheet';
import type { SheetFigure, SheetFiguresProps } from './Sheet.types';
import './sheetFigures.css';

const MOST = 4;

/* THE FIGURES ARE THE KPI CARD ON THE QUIET FILL - the card itself, not a copy of it (Nikhil, 2026-11-10: "these
 * smaller KPI cards are new but the interaction behaviour is already defined in Storybook - KPI cards"). The
 * console's Users contact card and both fleets' Figures pass the library KpiCard a value at text size on the fill
 * with no edge (the collector drawer's Capacity card, measured 2026-11-10): the segment 12 · 16 inside, the label
 * 12/500 in the secondary ink, the value 13/500 on a 1.5 line in the reading ink 8 under it, a hairline between
 * segments 12 clear of the edges. A figure that needs looking at keeps its tone on the number, as the fleet's
 * FigValue does. A figure with `onOpen` is the card's clickable segment, with the card's own cue. */
const INK: Record<NonNullable<SheetFigure['tone']>, string> = {
  neutral: 'mdt-text-neutral-130',
  warning: 'mdt-text-[var(--mdt-badge-warning-ink)]',
  danger: 'mdt-text-[var(--mdt-badge-danger-ink)]',
};

const metricOf = ({ label, value, tone = 'neutral', onOpen }: SheetFigure): KpiMetricProps => ({
  label,
  value: (
    <Text
      size="body"
      weight="medium"
      truncate
      data-slot="sheet-figure-value"
      data-tone={tone}
      className={cn('mdt-min-w-0', INK[tone])}
    >
      {value}
    </Text>
  ),
  /* the segments share the strip's width: no floor (the card's 174 is for number cards) */
  minWidth: 0,
  ...(onOpen === undefined ? {} : { onClick: onOpen }),
});

/**
 * SheetFigures - a record's standing numbers on the identity's own ground: the Users contact
 * card, the discovery run's counts, the zone's two numbers, the agent's four. The library
 * `KpiCard` on its quiet fill (`variant="filled"`), the figures as its segments: the label
 * 12/500 in the secondary ink over the value 13/500 in the reading ink. A figure that needs
 * looking at keeps its tone on the number (the fleet drawers' card). A figure given `onOpen` is
 * the card's clickable segment - the inset fill and the dotted label under the pointer, the
 * link glyph beside the label - to where the number comes from. Four figures go two by two in
 * the 480 drawer.
 *
 * Put it in a `SheetIdentity`'s children. KPI cards with a 24 number are something else: they
 * belong to a tab's content, not under the header.
 *
 * @example
 * <SheetIdentity name="mssql-24-0001" …>
 *   <SheetFigures
 *     figures={[
 *       { label: 'Modules', value: 4 },
 *       { label: 'Degraded', value: 1, tone: 'warning', onOpen: openMetrics },
 *       { label: 'Points a minute', value: 86 },
 *       { label: 'Buffered', value: 0 },
 *     ]}
 *   />
 * </SheetIdentity>
 */
const SheetFigures = forwardRef<HTMLDivElement, SheetFiguresProps>(
  ({ figures, label = 'Key figures', className, ...props }, ref) => {
    const { size } = useContext(SheetFrameContext);
    const n = Math.min(Math.max(figures.length, 1), MOST);
    const twoByTwo = size === 'sm' && n === MOST;
    return (
      <div
        ref={ref}
        data-slot="sheet-figures"
        data-layout={twoByTwo ? 'two-by-two' : 'row'}
        className={cn('sheet-figures', className)}
        {...props}
      >
        <KpiCard
          variant="filled"
          size="sm"
          label={label}
          /* the segments as tall as their words - the card's 98 floor is for number cards */
          className="[&_.kpi-seg]:mdt-min-h-0"
          style={{ width: '100%', minWidth: 0 }}
          items={figures.slice(0, MOST).map(metricOf)}
        />
      </div>
    );
  }
);
SheetFigures.displayName = 'SheetFigures';

export { SheetFigures };
