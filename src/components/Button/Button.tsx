import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { iconAtDrawnSize } from '../../utils/icon-at-drawn-size';
import type { ButtonProps, ButtonSize, ButtonVariant } from './Button.types';
import './button.css';

/**
 * Hover and press move along the neutral ramp rather than through opacity.
 *
 * Fading a fill blends it toward whatever sits behind it, so on a white page a
 * mid-tone gets *lighter* on hover and the white label loses contrast. Named
 * steps climb instead. The dark theme comes from the tokens behind these steps
 * (the `data-theme` switch flips the ramp), never from `dark:` twins.
 */
export const buttonVariants = cva(
  [
    'mdt-btn mdt-inline-flex mdt-items-center mdt-justify-center mdt-gap-space-150',
    'mdt-whitespace-nowrap mdt-rounded-lg mdt-border mdt-border-transparent',
    'mdt-text-size-body mdt-font-medium mdt-leading-500',
    'mdt-transition-colors mdt-duration-150',
    'disabled:mdt-pointer-events-none disabled:mdt-opacity-disabled',
    'aria-disabled:mdt-pointer-events-none aria-disabled:mdt-opacity-disabled',
    '[&_svg]:mdt-pointer-events-none [&_svg]:mdt-size-4 [&_svg]:mdt-shrink-0',
  ].join(' '),
  {
    variants: {
      variant: {
        primary: [
          /* rest, hover and pressed are tokens (2026-09-24): light walks the ramp darker, dark lighter, and the
           * console's data-theme switch reads the same three - no dark: twins here */
          'mdt-bg-primary mdt-text-primary-foreground',
          'hover:mdt-bg-primary-hover active:mdt-bg-primary-active',
        ].join(' '),
        secondary: [
          'mdt-bg-neutral-20 mdt-text-neutral-130',
          'hover:mdt-bg-neutral-30 active:mdt-bg-neutral-40',
        ].join(' '),
        outline: [
          'mdt-border-neutral-30 mdt-bg-background mdt-text-neutral-90',
          'hover:mdt-border-neutral-40 hover:mdt-bg-neutral-10 hover:mdt-text-neutral-130',
          'active:mdt-bg-neutral-20',
        ].join(' '),
        ghost: [
          'mdt-text-neutral-90',
          'hover:mdt-bg-neutral-10 hover:mdt-text-neutral-130 active:mdt-bg-neutral-20',
        ].join(' '),
        destructive: [
          /* its own fill steps and a white label in both themes (Pranjal 2026-10-11) - not the red ink token */
          'mdt-bg-[hsl(var(--mdt-destructive-fill))] mdt-text-[hsl(var(--mdt-destructive-fill-foreground))]',
          'hover:mdt-bg-[hsl(var(--mdt-destructive-fill-hover))] active:mdt-bg-[hsl(var(--mdt-destructive-fill-active))]',
        ].join(' '),
        fixed: [
          /* the outline face held in BOTH themes (Kevin 2026-10-13): its own tokens, pinned in the dark block */
          'mdt-border-[hsl(var(--mdt-fixed-border))] mdt-bg-[hsl(var(--mdt-fixed-fill))] mdt-text-[hsl(var(--mdt-fixed-foreground))]',
          'hover:mdt-border-[hsl(var(--mdt-fixed-border-hover))] hover:mdt-bg-[hsl(var(--mdt-fixed-fill-hover))]',
          'hover:mdt-text-[hsl(var(--mdt-fixed-foreground-hover))] active:mdt-bg-[hsl(var(--mdt-fixed-fill-active))]',
        ].join(' '),
        dashed: [
          /* the "+ Add tag" button (Kevin 2026-10-13; the mock's .tged-add): a dashed info-blue edge and label on no fill,
           * and under the pointer the edge goes solid over the info wash. Both are badge-info tokens, so dark follows */
          'mdt-border-dashed mdt-border-[color:var(--mdt-badge-info-ink)] mdt-bg-transparent mdt-text-[color:var(--mdt-badge-info-ink)]',
          'hover:mdt-border-solid hover:mdt-bg-[color:var(--mdt-badge-info-fill)]',
          'active:mdt-border-solid active:mdt-bg-[color:var(--mdt-badge-info-fill)]',
        ].join(' '),
        destructiveGhost: [
          'mdt-text-destructive',
          'hover:mdt-bg-red-10 hover:mdt-text-red-70 active:mdt-bg-red-20',
        ].join(' '),
        link: [
          'mdt-h-auto mdt-rounded-sm mdt-border-0 mdt-bg-transparent mdt-p-space-0',
          'mdt-text-blue-60 mdt-underline-offset-4 hover:mdt-underline',
        ].join(' '),
      },
      size: {
        sm: 'mdt-h-7',
        md: 'mdt-h-8',
        lg: 'mdt-h-9',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
);

/**
 * Padding is decided by what meets each edge, not by the size.
 *
 * Text against the edge takes 16, because a word needs room to sit in. A glyph
 * against the edge takes 12, because it already carries its own air. So the
 * same button is 12 on the left and 16 on the right when a glyph leads it, and
 * the two figures simply swap when the glyph trails.
 */
const EDGE = {
  text: 'mdt-pl-space-400',
  textR: 'mdt-pr-space-400',
  icon: 'mdt-pl-space-300',
  iconR: 'mdt-pr-space-300',
} as const;

/** Icon-only is a square the height of its size, so its padding falls out of the box. */
const SQUARE: Record<ButtonSize, string> = {
  sm: 'mdt-w-7 mdt-p-space-0',
  md: 'mdt-w-8 mdt-p-space-0',
  lg: 'mdt-w-9 mdt-p-space-0',
};

/**
 * Keyboard focus: the ring every pressed part takes, 2px in the focus colour at a 2px gap.
 *
 * Until 2026-12-29 the button lit its own edge in blue-40 instead and drew nothing outside itself.
 * That edge measured 2.56:1 against white, under the 3:1 a focus mark needs, and it made the button
 * the one pressed part that did not look focused the way the rest do. Nirav ruled it onto the ring
 * from pictures of all six variants. The fill still lifts to its hover step.
 */
const FOCUS = 'mdt-focus-ring';

/** Held on (`active`): the variants whose pressed face is not the neutral wash. */
const HELD: Partial<Record<ButtonVariant, string>> = {
  fixed: 'mdt-bg-[hsl(var(--mdt-fixed-fill-active))]',
  dashed: 'mdt-border-solid mdt-bg-[color:var(--mdt-badge-info-fill)]',
};

const SPINNER = (
  <svg
    className="mdt-btn-spin"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    aria-hidden
  >
    <circle cx="12" cy="12" r="9" strokeOpacity="0.3" />
    <path d="M21 12a9 9 0 0 0-9-9" />
  </svg>
);

/** The outbound marker a link wears while the pointer is on it. */
const OUTBOUND = (
  <svg
    className="mdt-btn-out"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M14 4h6v6M20 4l-8.5 8.5M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

/** A slot counts as filled only when something will actually draw in it. */
const filled = (node: ReactNode): boolean => node !== null && node !== undefined && node !== false;

/** An accessible name, only when one was given. */
const named = (label: string | undefined): { 'aria-label'?: string } =>
  label !== undefined && label !== '' ? { 'aria-label': label } : {};

/** Where an anchor opens, and the guard a new tab needs. */
const outbound = (target: ButtonProps['target']): { target?: string; rel?: string } => {
  if (target === undefined) return {};
  return target === '_blank' ? { target, rel: 'noopener noreferrer' } : { target };
};

/** Whether there is a real address to follow. */
const linkable = (href: string | undefined): href is string => href !== undefined && href !== '';

/** Which two padding classes the edges call for. */
function paddingFor(
  iconOnly: boolean,
  isLink: boolean,
  hasLead: boolean,
  hasTrail: boolean,
  size: ButtonSize
): string {
  if (iconOnly) return SQUARE[size];
  if (isLink) return '';
  return cn(hasLead ? EDGE.icon : EDGE.text, hasTrail ? EDGE.iconR : EDGE.textR);
}

/** The glyph size this button draws at — it must match the `[&_svg]:mdt-size-4` rule above. */
const ICON_PX = 16;

/**
 * Button — the merged console's button.
 *
 * Nine looks, three heights, one text size and one glyph size. Everything a
 * reader can see is settled by the variant and the content: the height comes
 * from the 20px line the label sits on, and the padding comes from whether a
 * word or a glyph meets each edge.
 *
 * @example
 * <Button leftIcon={<Icon name="plus" />}>Invite users</Button>
 * <Button variant="outline" size="sm">Cancel</Button>
 * <Button iconOnly variant="ghost" ariaLabel="Row actions" leftIcon={<Icon name="more-vertical" />} />
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    children,
    leftIcon,
    rightIcon,
    iconOnly = false,
    loading = false,
    loadingText,
    fullWidth = false,
    active = false,
    href,
    target,
    ariaLabel,
    className,
    style,
    disabled = false,
    type = 'button',
    ...rest
  },
  ref
) {
  const isLink = variant === 'link';
  const off = disabled || loading;

  // A spinner takes the leading glyph's place, or the whole square when there
  // is no label to sit beside.
  const lead = loading ? SPINNER : iconAtDrawnSize(leftIcon, ICON_PX);
  const trail = isLink && !loading ? OUTBOUND : iconAtDrawnSize(rightIcon, ICON_PX);
  const label = loading && loadingText ? loadingText : children;

  const hasLead = filled(lead);
  const hasTrail = filled(trail);
  const padding = paddingFor(iconOnly, isLink, hasLead, hasTrail, size);

  const classes = cn(
    buttonVariants({ variant, size: isLink ? undefined : size }),
    padding,
    FOCUS,
    fullWidth && 'mdt-w-full',
    active && !off && (HELD[variant] ?? 'mdt-bg-neutral-20'),
    className
  );

  const body = iconOnly ? (
    (lead ?? rightIcon)
  ) : (
    <>
      {hasLead ? lead : null}
      {/* The label is a bare child, not a wrapper: a run of text is its own flex
          item, so the 6px gap still applies, and a caller's getByText lands on
          the button rather than on a span nobody asked for. */}
      {filled(label) ? label : null}
      {hasTrail ? trail : null}
    </>
  );

  const shared = { className: classes, ...(style ? { style } : {}), ...named(ariaLabel) };

  // A link that cannot be followed is not a link. Held off, it falls back to a
  // disabled button rather than an anchor nothing happens on.
  if (linkable(href) && !off) {
    return (
      <a href={href} {...outbound(target)} {...shared}>
        {body}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={off}
      {...(loading ? { 'aria-busy': true } : {})}
      {...(active ? { 'aria-pressed': true } : {})}
      {...shared}
      {...rest}
    >
      {body}
    </button>
  );
});

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };
