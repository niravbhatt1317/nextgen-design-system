import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import type { TextLeading, TextTone } from '../Text';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize =
  | 'body'
  | 'body-large'
  | 'heading-small'
  | 'heading'
  | 'display'
  | 'display-large'
  | 'display-xlarge';

export interface HeadingProps extends Omit<ComponentPropsWithoutRef<'h2'>, 'color'> {
  children: ReactNode;
  /** What the heading means: 1 to 6 draws h1 to h6. It does not choose the size. */
  level: HeadingLevel;
  /**
   * How big it looks: body 13/20, body-large 14/20, heading-small 16/24, heading
   * 20/28, display 24/32, display-large 30/36, display-xlarge 32/36.
   * @default by level - 1 heading, 2 heading-small, 3 and deeper body-large
   */
  size?: HeadingSize;
  /**
   * The ink. `inherit` writes no colour.
   * @default 'inherit'
   */
  tone?: TextTone;
  /** A leading step, to depart from the size's own line height. */
  leading?: TextLeading;
  /**
   * The tight letter spacing.
   * @default true from 24px up, false below
   */
  tight?: boolean;
  /** Keeps one line with an ellipsis. */
  truncate?: boolean;
  /**
   * Draws a span or div that still announces as a heading of this level - for a
   * title inside an element that cannot hold a heading tag.
   */
  as?: 'span' | 'div';
  /**
   * With `as`: whether it announces as a heading. Turn it off where a heading is
   * not allowed, such as a title inside a button.
   * @default true
   */
  semantic?: boolean;
  /** Leaves the heading's own margin alone, for when a class of yours gives it one. */
  keepMargin?: boolean;
  /**
   * Classes of your own. A prop you pass wins over a class here that sets the
   * same thing; a class here wins over a default you did not pass.
   */
  className?: string | undefined;
}
