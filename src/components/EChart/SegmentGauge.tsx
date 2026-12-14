import { forwardRef } from 'react';
import { cn } from '@/utils';
import { EChart } from './EChart';
import { GEOMETRY, partTokens, segmentOption } from './segmentOptions';
import type { SegmentGaugeProps } from './SegmentGauge.types';
import '../Chart/chart.css';

/** A number as the sentence says it: whole numbers plain, others to one decimal. */
const said = (v: number): string => (Number.isInteger(v) ? v.toLocaleString() : v.toFixed(1));

/**
 * SegmentGauge - a half ring of stacked parts: what each one takes of a whole, end to end from
 * the left, with an optional limit tick and the ring past it tinted red.
 *
 * The question it answers is "how full, and of what": a budget split by who spent it, or a
 * collector's load with one more job dropped in on top. A part can stand out from the rest, drawn
 * wider, when the gauge is about that one part.
 *
 * @example
 * ```tsx
 * <SegmentGauge label="Space in Zone A for its work" limit={85} ends={['Empty', 'Full']}
 *   figure="Fits" figureTone="good"
 *   parts={[{ value: 52, label: 'In use now', tone: 'quiet' }, { value: 14, label: 'Its work', tone: 'good', stand: true }]} />
 * <SegmentGauge size="panel" label="Troubleshooting budget" max={2048} figure="332" caption="of 2,048 MB"
 *   parts={[{ value: 230, label: 'Log slice' }, { value: 102, label: 'Flare' }]} />
 * ```
 */
export const SegmentGauge = forwardRef<HTMLDivElement, SegmentGaugeProps>((props, ref) => {
  const {
    parts,
    max = 100,
    limit,
    label,
    size = 'kpi',
    legend = false,
    renderer,
    className,
  } = props;
  const g = GEOMETRY[size];
  const used = parts.reduce((n, part) => n + Math.max(0, part.value), 0);
  const spoken = [
    `${label}: ${said(used)} of ${said(max)}`,
    ...parts.map((part) => `${part.label} ${said(part.value)}`),
    ...(limit === undefined ? [] : [`limit ${said(limit)}`]),
    ...(props.figure === undefined ? [] : [props.figure]),
  ].join(', ');
  const tokens = partTokens(parts);
  return (
    <div ref={ref} className={cn('mdt-inline-flex mdt-flex-col mdt-gap-2', className)}>
      <EChart
        renderer={renderer}
        height={g.h}
        style={{ width: g.w }}
        spoken={spoken}
        headroom={0}
        option={segmentOption({ ...props, parts, max, size })}
      />
      {legend && (
        <span className="mdt-chart-legend" aria-hidden="true">
          {parts.map((part, i) => (
            <span key={part.label}>
              <i style={{ background: `hsl(var(--mdt-${tokens[i] ?? 'chart-info'}))` }} />
              {part.label}
            </span>
          ))}
          {limit !== undefined && (
            <span>
              {/* inline, because the legend's own `i` rule sets every swatch's size and out-ranks a utility */}
              <i style={{ width: 2, borderRadius: 0, background: 'hsl(var(--mdt-foreground))' }} />
              {said(limit)} limit
            </span>
          )}
        </span>
      )}
    </div>
  );
});
SegmentGauge.displayName = 'SegmentGauge';
