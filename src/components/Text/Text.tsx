import { cva } from 'class-variance-authority';
import { forwardRef } from 'react';
import type { ElementType } from 'react';

import { cn } from '@/utils';

import type { TextProps } from './Text.types';
import { LEADING_CLASS, TONE_CLASS, truncateClass } from './textStyles';

/**
 * Text - running text on the type scale: one prop picks the size and its line
 * height, and weight and ink are inherited unless asked for.
 *
 * Fitted to the product rather than designed ahead of it. Every text on 68
 * console pages and 1,131 stories was measured, and a first draft with fixed
 * defaults fitted 8% of it: the sizes and weights matched, the colour and line
 * height did not, because most text sits inside a part that has already chosen
 * them. So weight and tone default to `inherit`, the inks are the rulebook's
 * own, and `leading` reaches every step of the ladder.
 *
 * It resets margin only on a paragraph (`keepMargin` leaves even that alone).
 * A span or div carries none to reset, and a reset there silently removed
 * spacing a class had set.
 *
 * A prop wins over `className`. Under a wrapper that hands its own classes down
 * - a dialog's title or description slot - a class used to beat the ink asked
 * for, and the text came out the wrong colour with nothing to say why.
 *
 * Not for an uppercase micro-heading (that is `Label`), a key (`Kbd`) or a
 * block of code (`CodeWell`).
 *
 * @example
 * ```tsx
 * <Text as="p" tone="secondary">Changes apply to the next run.</Text>
 * <Text size="body-small" leading="450" tone="muted" truncate>{hint}</Text>
 * ```
 */
export const textVariants = cva('', {
  variants: {
    size: {
      caption: 'mdt-text-size-caption',
      'body-small': 'mdt-text-size-body-small',
      body: 'mdt-text-size-body',
      'body-large': 'mdt-text-size-body-large',
      'heading-small': 'mdt-text-size-heading-small',
      code: 'mdt-font-mono mdt-text-size-code',
      inherit: '',
    },
    weight: {
      regular: 'mdt-font-normal',
      medium: 'mdt-font-medium',
      semibold: 'mdt-font-semibold',
      bold: 'mdt-font-bold',
      inherit: '',
    },
    tone: TONE_CLASS,
  },
  defaultVariants: { size: 'inherit', weight: 'inherit', tone: 'inherit' },
});

/** The size text takes when none is asked for. */
const DEFAULT_SIZE = 'mdt-text-size-body';

const Text = forwardRef<HTMLElement, TextProps>(
  (
    {
      children,
      size,
      weight,
      tone,
      leading,
      as = 'span',
      truncate,
      tabular,
      tight,
      keepMargin,
      className,
      ...rest
    },
    ref
  ) => {
    const Tag = as as ElementType;
    return (
      <Tag
        ref={ref}
        className={cn(
          as === 'p' && keepMargin !== true && 'mdt-m-space-0',
          // a default the caller did not ask for: their class may replace it
          size === undefined && DEFAULT_SIZE,
          className,
          // what the caller did ask for goes last, so a class handed down by a
          // wrapper (a dialog's title or description slot) cannot undo it
          textVariants({ size, weight, tone }),
          // after the size, which sets a line height of its own
          leading !== undefined && LEADING_CLASS[leading],
          tight === true && 'mdt-tracking-tight',
          truncateClass(truncate),
          truncate === true && as === 'span' && 'mdt-block',
          tabular === true && 'mdt-tabular-nums'
        )}
        {...rest}
      >
        {children}
      </Tag>
    );
  }
);

Text.displayName = 'Text';

export { Text };
