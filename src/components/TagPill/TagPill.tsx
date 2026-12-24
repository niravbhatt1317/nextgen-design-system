import { cva } from 'class-variance-authority';
import { forwardRef } from 'react';
import { cn } from '@/utils';
import { Icon } from '../Icon';
import type { TagPillProps } from './TagPill.types';

/**
 * TagPill styles.
 *
 * A tag is something a person put there and can take away. `Badge` is the other
 * half of the pair - a label the system applies, which nobody removes.
 *
 * ## The geometry, and why
 *
 * The chip is 28px tall, with a 12px left inset and, on the square shape, an
 * 8px corner: the console's numbers, by Pranjal's ruling of 4 September 2026.
 * The 8px gap before the cross, the hover lift and the cross itself are the
 * library's. There is still one size: a shorter chip could not hold the
 * cross's 24 x 24 pointer target.
 *
 * A plain word or an icon sits 12px in. An avatar sits 4px in, because a 20px
 * filled circle already leaves 4px above and below - give it the same 12px as
 * a word and it reads pushed off-centre against its own breathing room.
 */
export const tagPillVariants = cva(
  [
    'mdt-inline-flex mdt-shrink-0 mdt-items-center',
    'mdt-h-7 mdt-gap-space-200',
    'mdt-whitespace-nowrap mdt-text-size-body-small mdt-font-medium',
    // No border. The edge sat a full step darker than the fill, which made the
    // chip read as a dark-edged object rather than a soft one - and on a white
    // page that is heavier still. The fill alone carries the shape at 1.22
    // against the page, which is what a subtle chip is supposed to do.
    // Neutral only, by ruling (4 September 2026): the same neutral as Badge, so the
    // pair reads as one family. Colour on a chip means the system set it: a Badge.
    'mdt-bg-neutral-10 mdt-text-neutral-130',
    'mdt-transition-colors',
  ],
  {
    variants: {
      /**
       * Fill is the default: the same neutral tint as a neutral Badge, no stroke.
       * Outline clears the fill and draws a light inset stroke, so the geometry
       * does not change and nothing beside it moves.
       */
      emphasis: {
        fill: '',
        outline: 'mdt-bg-transparent mdt-shadow-[inset_0_0_0_1px_hsl(var(--mdt-neutral-30))]',
      },
      shape: {
        pill: 'mdt-rounded-full',
        square: 'mdt-rounded-lg',
      },
      /** An avatar hugs the edge; anything else sits back. */
      hasAvatar: {
        true: 'mdt-pl-space-100',
        false: 'mdt-pl-space-300',
      },
      /**
       * With a cross, the right inset drops to 8px: the 16px well adds 2px around
       * its 12px glyph, so the glyph lands 10px from the edge, as on the console.
       */
      removable: {
        true: 'mdt-pr-space-200',
        false: 'mdt-pr-space-300',
      },
      /**
       * The chip lifts on hover. It does not change width; a tag that grows
       * shoves its neighbours sideways while you are aiming at them.
       *
       * It lifts one palette step, which measures 1.07 against the rest state -
       * deliberately quiet. Two steps measures 1.32 and reads as a press rather
       * than a hover. The palette has nothing between them.
       */
      interactive: {
        true: 'hover:mdt-bg-neutral-20',
        false: '',
      },
      disabled: {
        true: 'mdt-pointer-events-none mdt-opacity-50',
        false: '',
      },
      truncate: {
        true: 'mdt-max-w-32',
        false: '',
      },
    },
    defaultVariants: {
      shape: 'pill',
      emphasis: 'fill',
      hasAvatar: false,
      removable: false,
      interactive: false,
      disabled: false,
      truncate: false,
    },
  }
);

/**
 * The remove control.
 *
 * The visible well is 16 x 16 around a 12px cross; an invisible 4px ring drawn
 * before it keeps the pointer target at 24 x 24. It has its own hover surface
 * on top of the chip's, so it is clear which of the two you are about to hit.
 *
 * It sits *beside* the label rather than inside it: a button nested in another
 * button is invalid and leaves the cross unreachable by keyboard.
 */
const REMOVE_CLASSES = [
  'mdt-relative mdt-inline-flex mdt-h-4 mdt-w-4 mdt-shrink-0 mdt-items-center mdt-justify-center',
  // The visible well is 16px; this invisible ring keeps the pointer target at 24 x 24.
  "before:mdt-absolute before:-mdt-inset-1 before:mdt-content-['']",
  // Corners 8 on the 16px well: the full circle, drawn the way the console's icon-only rule
  // (2026-08-24: icon-only buttons are rounded squares of 8) renders it - measured equal by the twin.
  'mdt-rounded-lg mdt-border-0 mdt-bg-transparent mdt-p-space-0',
  'mdt-text-muted-foreground mdt-transition-colors',
  // One step above the hovered chip. Two steps measured 2.18 against it and
  // read as a hard grey blob rather than a surface.
  'hover:mdt-bg-neutral-30 hover:mdt-text-neutral-130',
  'focus-visible:mdt-outline-none focus-visible:mdt-ring-2 focus-visible:mdt-ring-ring',
  'disabled:mdt-pointer-events-none',
];

/** 20px, and one letter rather than two - the size Avatar itself ships. */
const AVATAR_SLOT = 'mdt-inline-flex mdt-h-5 mdt-w-5 mdt-shrink-0 mdt-items-center';

/** 12px, at the icon set's own stroke weight. */
const ICON_SLOT =
  'mdt-inline-flex mdt-h-3 mdt-w-3 mdt-shrink-0 mdt-items-center [&_svg]:mdt-size-3 [&_svg]:mdt-shrink-0';

/**
 * TagPill - a label a person put there and can take away.
 *
 * @example
 * ```tsx
 * <TagPill onRemove={() => drop('production')}>Production</TagPill>
 * <TagPill shape="square" icon={<Icon name="tag" />}>Platform</TagPill>
 * <TagPill avatar={<Avatar name="Nirav Bhatt" size="xs" />}>Nirav Bhatt</TagPill>
 * <TagPill readOnly>Owned by IAM</TagPill>
 * ```
 */
const TagPill = forwardRef<HTMLSpanElement, TagPillProps>(
  (
    {
      shape,
      emphasis,
      icon,
      avatar,
      onRemove,
      readOnly = false,
      disabled = false,
      truncate = false,
      className,
      children,
      ...rest
    },
    ref
  ) => {
    // A read-only tag was never yours to remove, so the cross is not merely
    // disabled - it is absent, and nothing about the chip invites a click.
    const removable = onRemove !== undefined && !readOnly;
    const hasAvatar = avatar !== undefined;

    return (
      <span
        ref={ref}
        className={cn(
          tagPillVariants({
            shape,
            emphasis,
            hasAvatar,
            removable,
            interactive: removable && !disabled,
            disabled,
            truncate,
          }),
          className
        )}
        data-testid="tag"
        {...rest}
      >
        {hasAvatar ? (
          <span className={AVATAR_SLOT} aria-hidden="true" data-testid="tag-avatar">
            {avatar}
          </span>
        ) : null}
        {/* One leading mark, not two. An avatar wins if both are given. */}
        {!hasAvatar && icon !== undefined ? (
          <span className={ICON_SLOT} aria-hidden="true" data-testid="tag-icon">
            {icon}
          </span>
        ) : null}
        <span className={cn(truncate && 'mdt-truncate')} data-testid="tag-label">
          {children}
        </span>
        {removable ? (
          <button
            type="button"
            onClick={onRemove}
            disabled={disabled}
            className={cn(REMOVE_CLASSES)}
            aria-label="Remove"
            data-testid="tag-remove"
          >
            <Icon name="x" size="xs" aria-hidden />
          </button>
        ) : null}
      </span>
    );
  }
);

TagPill.displayName = 'TagPill';

export { TagPill };
