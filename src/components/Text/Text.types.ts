import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import type { TextLeading, TextTone, TextTruncate } from './textStyles';

export type TextSize =
  | 'caption'
  | 'body-small'
  | 'body'
  | 'body-large'
  | 'heading-small'
  | 'code'
  | 'inherit';
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold' | 'inherit';
export type TextElement = 'span' | 'p' | 'div' | 'label' | 'strong';

export interface TextProps extends Omit<ComponentPropsWithoutRef<'span'>, 'color'> {
  children: ReactNode;
  /**
   * The type step. Each brings its own line height: caption 11/16, body-small
   * 12/16, body 13/20, body-large 14/20, heading-small 16/24, code 12/18 in the
   * mono face. `inherit` sets neither, for text that only needs a weight or ink.
   * @default 'body'
   */
  size?: TextSize;
  /**
   * Classes of your own. A prop you pass wins over a class here that sets the
   * same thing; a class here wins over a default you did not pass.
   */
  className?: string | undefined;
  /**
   * `inherit` writes no weight, so the text keeps its parent's. `bold` has one
   * job: a word made strong inside a sentence.
   * @default 'inherit'
   */
  weight?: TextWeight;
  /**
   * The ink. `inherit` writes no colour.
   * @default 'inherit'
   */
  tone?: TextTone;
  /**
   * A leading step, to depart from the size's own line height; `inherit` hands
   * it back to the parent (inside a table cell or a button).
   */
  leading?: TextLeading;
  /**
   * The element drawn.
   * @default 'span'
   */
  as?: TextElement;
  /** `true` keeps one line with an ellipsis; `2` or `3` clamps to that many lines. */
  truncate?: TextTruncate;
  /** Fixed-width figures, for numbers in a column. */
  tabular?: boolean;
  /** The tight letter spacing, for a title drawn as a span. */
  tight?: boolean;
  /**
   * Leaves a paragraph's own margin alone. A paragraph is reset to no margin by
   * default; set this when a class of yours gives it one.
   */
  keepMargin?: boolean;
  /** With `as="label"`: the id of the control this labels. */
  htmlFor?: string;
}
