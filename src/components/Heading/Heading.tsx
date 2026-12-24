import { forwardRef } from 'react';
import type { ElementType } from 'react';

import { cn } from '@/utils';

import { LEADING_CLASS, TONE_CLASS } from '../Text';
import type { HeadingLevel, HeadingProps, HeadingSize } from './Heading.types';

const SIZE_CLASS: Record<HeadingSize, string> = {
  body: 'mdt-text-size-body',
  'body-large': 'mdt-text-size-body-large',
  'heading-small': 'mdt-text-size-heading-small',
  heading: 'mdt-text-size-heading',
  display: 'mdt-text-size-display',
  'display-large': 'mdt-text-size-display-large',
  'display-xlarge': 'mdt-text-size-display-xlarge',
};

/** The sizes large enough to take the tight letter spacing unasked (24px up). */
const TIGHT_BY_DEFAULT: ReadonlySet<HeadingSize> = new Set([
  'display',
  'display-large',
  'display-xlarge',
]);

/** The section head: what every level from 3 down takes when no size is given. */
const SECTION: HeadingSize = 'body-large';

/** The size a level takes when none is given: page title, drawer title, section head. */
const SIZE_BY_LEVEL: Record<HeadingLevel, HeadingSize> = {
  1: 'heading',
  2: 'heading-small',
  3: SECTION,
  4: SECTION,
  5: SECTION,
  6: SECTION,
};

/**
 * Heading - a title on the type scale, where the level says what it means and
 * the size says how big it looks.
 *
 * Always semibold: a heading takes its rank from size, never from weight
 * (T-19), so there is no weight prop. The tight letter spacing comes with the
 * three display sizes and can be asked for below them.
 *
 * `as` draws a span or div for a title inside an element that cannot hold a
 * heading tag; it keeps the heading role and level for a screen reader, unless
 * `semantic` is turned off (a title inside a button may not be a heading).
 *
 * A prop wins over `className`, as in `Text`.
 *
 * @example
 * ```tsx
 * <Heading level={1}>Credential profiles</Heading>
 * <Heading level={2} size="body-large" tone="primary">Identity and protocol</Heading>
 * ```
 */
const Heading = forwardRef<HTMLElement, HeadingProps>(
  (
    {
      children,
      level,
      size,
      tone = 'inherit',
      leading,
      tight,
      truncate,
      as,
      semantic = true,
      keepMargin,
      className,
      ...rest
    },
    ref
  ) => {
    const Tag = (as ?? `h${String(level)}`) as ElementType;
    const step = size ?? SIZE_BY_LEVEL[level];
    const role = as !== undefined && semantic ? { role: 'heading', 'aria-level': level } : {};
    return (
      <Tag
        ref={ref}
        className={cn(
          keepMargin !== true && 'mdt-m-space-0',
          'mdt-font-semibold',
          // defaults the caller did not ask for: their class may replace them
          size === undefined && SIZE_CLASS[step],
          tight === undefined && TIGHT_BY_DEFAULT.has(step) && 'mdt-tracking-tight',
          className,
          // what the caller did ask for goes last, so a class handed down by a
          // wrapper cannot undo it
          size !== undefined && SIZE_CLASS[size],
          // after the size, which sets a line height of its own
          leading !== undefined && LEADING_CLASS[leading],
          tight === true && 'mdt-tracking-tight',
          tight === false && 'mdt-tracking-normal',
          TONE_CLASS[tone],
          truncate === true && 'mdt-truncate',
          // an inline span cannot show an ellipsis
          truncate === true && as === 'span' && 'mdt-block'
        )}
        {...role}
        {...rest}
      >
        {children}
      </Tag>
    );
  }
);

Heading.displayName = 'Heading';

export { Heading };
