import { forwardRef, isValidElement } from 'react';
import type { CSSProperties } from 'react';
import { cn } from '@/utils';
import { Badge } from '../Badge';
import type { BadgeTone } from '../Badge';
import { Icon } from '../Icon';
import type {
  KpiCardProps,
  KpiCardSize,
  KpiCardVariant,
  KpiMetricProps,
  KpiTrendTone,
} from './KpiCard.types';
import './kpiCard.css';

/** A plain card's floor: the Figma card's own width. */
export const KPI_FLOOR = 174;
/** A chart card's natural width. */
export const KPI_CHART_WIDTH = 270;

const TONE: Record<KpiTrendTone, BadgeTone> = {
  good: 'success',
  bad: 'danger',
  caution: 'warning',
  flat: 'slate',
};

/**
 * One decimal with k or M, the console's rounding: 7640 → "7.6k", 8200 → "8.2k",
 * 10001 → "10k", 256 → "256", 1204 → "1.2k".
 */
export function formatKpiValue(n: number): string {
  const abs = Math.abs(n);
  const unit = abs >= 1e9 ? [1e9, 'B'] : abs >= 1e6 ? [1e6, 'M'] : abs >= 1e3 ? [1e3, 'k'] : null;
  if (!unit) return n.toLocaleString('en-US');
  const [div, suffix] = unit as [number, string];
  const scaled = n / div;
  const text =
    Math.abs(scaled) >= 10
      ? Math.round(scaled).toString()
      : (Math.round(scaled * 10) / 10).toString();
  return text + suffix;
}

/**
 * The number's type by size: 24/1.2 at 500, or 16/24 at 600 for `size="sm"` (Pranjal, 2026-10-15: the two-column
 * pages' figures were "too much highlighted ... use smaller text"). The smaller step takes the heavier weight so it
 * still reads as the figure, not as body text.
 */
const VALUE_TYPE: Record<KpiCardSize, string> = {
  md: 'mdt-text-size-display mdt-font-medium mdt-leading-700',
  sm: 'mdt-text-size-heading-small mdt-font-semibold mdt-leading-600',
};

const SETTINGS_GEAR = (
  <span className="kpi-gear mdt-hidden mdt-shrink-0 mdt-text-neutral-50" aria-hidden="true">
    <Icon name="external-link" size={14} />{' '}
    {/* opens another place, so the link glyph, a size down (Pranjal 2026-10-04) */}
  </span>
);

/** The rows every metric shares, single card or segment, so the two can never drift. */
function KpiBody({
  label,
  value,
  hint,
  delta,
  icon,
  clickable,
  valueSize,
}: KpiMetricProps & { clickable: boolean; valueSize: KpiCardSize }) {
  const tone = delta?.tone ?? 'flat';
  // A drawn arrow, not the ↗ character: on Windows that character renders as an emoji.
  const arrow =
    delta?.direction === 'up' ? (
      <Icon name="arrow-up-right" size={10} aria-hidden />
    ) : delta?.direction === 'down' ? (
      <Icon name="arrow-down-right" size={10} aria-hidden />
    ) : null;
  const spoken =
    delta &&
    (delta.direction === 'up'
      ? `up ${delta.label}`
      : delta.direction === 'down'
        ? `down ${delta.label}`
        : delta.label);
  return (
    <>
      <div className="kpi-top mdt-flex mdt-min-h-[18px] mdt-items-center mdt-justify-between mdt-gap-space-200">
        <span className="kpi-label mdt-min-w-0 mdt-truncate mdt-text-size-body-small mdt-font-medium mdt-leading-450 mdt-text-neutral-90">
          {label}
        </span>
        {icon ? (
          <span className="mdt-inline-flex mdt-shrink-0 mdt-text-neutral-50 [&_svg]:mdt-size-4">
            {icon}
          </span>
        ) : clickable ? (
          SETTINGS_GEAR
        ) : null}
      </div>
      <div className="mdt-mt-space-200 mdt-flex mdt-items-baseline mdt-gap-space-200">
        <span
          className={cn(
            'kpi-value mdt-tabular-nums mdt-tracking-tight mdt-text-neutral-130',
            VALUE_TYPE[valueSize]
          )}
        >
          {typeof value === 'number' ? formatKpiValue(value) : value}
        </span>
        {delta && (
          <Badge size="sm" shape="square" tone={TONE[tone]} aria-label={spoken}>
            {/* 3, not the badge's own 4: the arrow glyph carries its own side bearing */}
            <span className="mdt-inline-flex mdt-items-center mdt-gap-space-075">
              {arrow}
              {delta.label}
            </span>
          </Badge>
        )}
      </div>
      {hint !== undefined && hint !== null && (
        <span className="kpi-hint mdt-mt-space-050 mdt-truncate mdt-text-size-body-small mdt-font-medium mdt-leading-450 mdt-text-neutral-50">
          {hint}
        </span>
      )}
    </>
  );
}

/**
 * The surface by variant: the page card inside its hairline, or the drawer's grey card with no edge. The filled
 * ground is neutral-10, one step under the hover wash (neutral-20), so a clickable segment still shows its cue.
 */
const SURFACE: Record<KpiCardVariant, string> = {
  outlined: 'mdt-border mdt-border-solid mdt-border-neutral-30 mdt-bg-card',
  filled: 'mdt-border-0 mdt-bg-neutral-10',
};

/**
 * A text segment: a node for a value and nothing else - no hint, chip or chart. The drawers' facts cards (a 13px line
 * under each label) have no use for the 98 floor meant for a 24 number with a hint line, nor for the 174 width floor
 * that stood four of them 696 wide in a 680 drawer (Pranjal 2026-09-30; Ronak 2026-10-17, "is this our scrollbar
 * design"). A number, a string, or any hint keeps both floors, so KPI rows still line up.
 */
function isText(m: KpiMetricProps): boolean {
  return (
    isValidElement(m.value) &&
    (m.hint === undefined || m.hint === null) &&
    m.delta === undefined &&
    m.chart === undefined
  );
}

function floorOf(m: KpiMetricProps): number {
  return m.minWidth ?? (m.chart || isText(m) ? 0 : KPI_FLOOR);
}
function basisOf(m: KpiMetricProps): number {
  return Math.max(floorOf(m), m.chart ? KPI_CHART_WIDTH : KPI_FLOOR);
}

/** One segment: the body, or the body beside its chart area; a button when it has a click. */
function KpiSegment({
  metric,
  grouped,
  valueSize,
}: {
  metric: KpiMetricProps;
  grouped: boolean;
  valueSize: KpiCardSize;
}) {
  const clickable = metric.onClick !== undefined;
  const content = metric.chart ? (
    <div className="mdt-flex mdt-min-w-0 mdt-flex-1 mdt-items-stretch mdt-gap-space-300">
      <div className="mdt-flex mdt-min-w-0 mdt-flex-1 mdt-flex-col">
        <KpiBody {...metric} clickable={clickable} valueSize={valueSize} />
      </div>
      <div className="kpi-chart mdt-flex mdt-shrink-0 mdt-items-end">{metric.chart}</div>
    </div>
  ) : (
    <KpiBody {...metric} clickable={clickable} valueSize={valueSize} />
  );
  const style: CSSProperties | undefined = grouped
    ? { flex: `1 1 ${String(basisOf(metric))}px`, minWidth: `${String(floorOf(metric))}px` }
    : undefined;
  const base = cn(
    'kpi-seg mdt-relative mdt-flex mdt-min-w-0 mdt-flex-col mdt-px-space-400 mdt-py-space-300 mdt-text-left',
    !isText(metric) && 'mdt-min-h-[98px]',
    !grouped && 'mdt-flex-1'
  );
  if (clickable) {
    return (
      <button
        type="button"
        className={cn(
          base,
          'kpi-btn mdt-m-space-0 mdt-cursor-pointer mdt-border-0 mdt-bg-transparent mdt-font-[inherit] mdt-text-[inherit]'
        )}
        style={style}
        onClick={metric.onClick}
      >
        {content}
      </button>
    );
  }
  return (
    <div className={base} style={style}>
      {content}
    </div>
  );
}

/**
 * KpiCard - one metric on one card, or a group of related metrics sharing a card.
 *
 * A plain card has a 174px floor and no ceiling; a chart card no floor and 270
 * natural; a group is the sum of its segments. In a KpiStrip the cards grow
 * evenly until the row is full and the strip scrolls past the fit.
 *
 * @example
 * ```tsx
 * <KpiCard label="Total users" value={8200} hint="across all organisations" />
 * <KpiCard items={[{ label: 'Pending invites', value: 11, onClick: openInvites }, { label: 'Active links', value: 4 }]} label="Invitations" />
 * <KpiCard size="sm" items={[{ label: 'Sites', value: 12 }, { label: 'Departments', value: 48 }]} label="Structure" />
 * ```
 *
 * `size="sm"` is the quieter figure for a card that sits beside a section's content. A card holding a chart keeps
 * the 24px number whatever it is given, because the chart beside it is drawn to that size.
 *
 * `variant="filled"` is the drawer's card: the neutral-10 ground and no edge. A segment whose value is a node with
 * nothing else beside it is a line of text and sizes to it, with no floor in height or width.
 */
const KpiCard = forwardRef<HTMLDivElement, KpiCardProps>(function KpiCard(props, ref) {
  const { className, style, size = 'md', variant = 'outlined' } = props;
  const metrics: KpiMetricProps[] = props.items ?? [props as KpiMetricProps];
  const grouped = props.items !== undefined;
  // One size for the whole card: a chart anywhere on it keeps every number at 24, so a group never mixes the two.
  const valueSize: KpiCardSize = metrics.some((m) => m.chart) ? 'md' : size;
  const floor = metrics.reduce((a, m) => a + floorOf(m), 0);
  const basis = metrics.reduce((a, m) => a + basisOf(m), 0);
  const ceiling = grouped
    ? metrics.every((m) => m.maxWidth !== undefined)
      ? metrics.reduce((a, m) => a + (m.maxWidth ?? 0), 0)
      : undefined
    : (props as KpiMetricProps).maxWidth;
  const groupLabel = grouped ? (props as { label?: string | undefined }).label : undefined;
  return (
    <div
      ref={ref}
      role={grouped ? 'group' : undefined}
      aria-label={groupLabel}
      data-kpi={grouped ? 'group' : 'card'}
      data-size={valueSize}
      data-variant={variant}
      className={cn(
        'kpi-card mdt-flex mdt-items-stretch mdt-rounded-xl mdt-font-sans',
        SURFACE[variant],
        className
      )}
      style={
        {
          width: `${String(basis)}px`,
          minWidth: `${String(floor)}px`,
          ...(ceiling !== undefined ? { maxWidth: `${String(ceiling)}px` } : {}),
          '--kpi-basis': `${String(basis)}px`,
          '--kpi-grow': metrics.length,
          ...style,
        } as CSSProperties
      }
    >
      {metrics.map((m, i) => (
        <KpiSegment
          key={`${m.label}-${String(i)}`}
          metric={m}
          grouped={grouped}
          valueSize={valueSize}
        />
      ))}
    </div>
  );
});
KpiCard.displayName = 'KpiCard';

export { KpiCard };
