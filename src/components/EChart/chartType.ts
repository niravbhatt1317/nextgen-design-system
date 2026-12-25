import { TYPE_SCALE } from '@/styles/type';
import { WEIGHT_SCALE } from '@/styles/weight';

/**
 * The type tokens, as the plain numbers a chart needs.
 *
 * A chart is drawn on a canvas or as SVG text by the engine, which takes a font
 * size as a number of pixels and a weight as a number. It cannot read a CSS
 * custom property, so the charts cannot write the tokens the way a component
 * does. These constants are read off the same lists the tokens come from, so a
 * step that changes there changes here, and a chart never carries a size the
 * scale does not have.
 *
 * The sizes below 11 in the gauges are not here on purpose: they are the
 * registered exceptions (docs/foundation/Type.mdx, "Below the floor") and stay
 * written out beside their reason.
 */
const ROOT_PX = 16;
const px = (rem: string): number => Number.parseFloat(rem) * ROOT_PX;

/** Font sizes in pixels, by token name. */
export const CHART_SIZE = {
  caption: px(TYPE_SCALE['size-caption']),
  bodySmall: px(TYPE_SCALE['size-body-small']),
  body: px(TYPE_SCALE['size-body']),
  bodyLarge: px(TYPE_SCALE['size-body-large']),
  displayLarge: px(TYPE_SCALE['size-display-large']),
} as const;

/** Font weights as numbers, by token name. */
export const CHART_WEIGHT = {
  regular: Number(WEIGHT_SCALE.regular),
  medium: Number(WEIGHT_SCALE.medium),
  semibold: Number(WEIGHT_SCALE.semibold),
  bold: Number(WEIGHT_SCALE.bold),
} as const;
