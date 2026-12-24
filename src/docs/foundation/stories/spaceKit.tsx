import { ROOT_FONT_PX, SPACE_SCALE } from '@/styles/spacing';
import { cn } from '@/utils';

import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * What the Spacing guide pages share: the scale as numbers, and the two ways
 * space is DRAWN on them - a tinted block the size of a step, and a tinted
 * frame that shows padding around its content.
 *
 * Space is invisible, which is the whole difficulty of documenting it. Every
 * specimen on these pages paints the space itself in one tint and leaves the
 * content plain, so the eye reads the tint as "this is the token".
 *
 * Story-only, like `docKit.tsx` beside it.
 * ──────────────────────────────────────────────────────────────── */

export type SpaceStep = keyof typeof SPACE_SCALE;

/** A step's value in pixels at the usual 16px root. The hairline is already px. */
export const spacePx = (step: SpaceStep): number => {
  const value = SPACE_SCALE[step];
  return value.endsWith('rem') ? Number.parseFloat(value) * ROOT_FONT_PX : Number.parseFloat(value);
};

/** The custom property behind a step. */
export const spaceVar = (step: SpaceStep): string => `var(--mdt-${step})`;

/** The one tint every drawn space wears. */
export const SPACE_TINT = 'mdt-bg-blue-20';

/** A block exactly one step wide: the token, drawn at its true size. */
export const SpaceBar = ({
  step,
  tall = false,
}: {
  step: SpaceStep;
  tall?: boolean;
}): ReactNode => (
  <div
    className={cn(
      'mdt-shrink-0 mdt-rounded-sm',
      SPACE_TINT,
      tall ? 'mdt-h-[40px]' : 'mdt-h-[16px]'
    )}
    style={{ width: spaceVar(step), minWidth: step === 'space-0' ? 0 : 1 }}
  />
);

/** Content inside a drawn specimen: plain, so the tinted space around it stands out. */
export const Slab = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string | undefined;
}): ReactNode => (
  <div
    className={cn(
      'mdt-rounded-sm mdt-border mdt-border-border mdt-bg-card mdt-px-space-300 mdt-py-space-200',
      'mdt-text-size-body-small mdt-text-muted-foreground',
      className
    )}
  >
    {children}
  </div>
);

/** Padding, drawn: the frame is the space, the slab inside is the content. */
export const Inset = ({ step, children }: { step: SpaceStep; children: ReactNode }): ReactNode => (
  <div className={cn('mdt-rounded-md', SPACE_TINT)} style={{ padding: spaceVar(step) }}>
    {children}
  </div>
);

/** A gap, drawn: slabs in a row or a column with the space between them tinted. */
export const Gapped = ({
  step,
  direction,
  labels,
}: {
  step: SpaceStep;
  direction: 'row' | 'column';
  labels: string[];
}): ReactNode => (
  <div className={cn('mdt-flex', direction === 'column' ? 'mdt-flex-col' : 'mdt-items-stretch')}>
    {labels.map((label, index) => (
      <div key={label} className={cn('mdt-flex', direction === 'column' && 'mdt-flex-col')}>
        {index > 0 ? (
          <div
            className={SPACE_TINT}
            style={direction === 'column' ? { height: spaceVar(step) } : { width: spaceVar(step) }}
          />
        ) : null}
        <Slab>{label}</Slab>
      </div>
    ))}
  </div>
);
