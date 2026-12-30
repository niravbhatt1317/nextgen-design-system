import { LEADING_UTILITIES } from './leading';
import { BORDER_WIDTH_UTILITIES, OPACITY_UTILITIES, RADIUS_UTILITIES } from './shape';
import { SPACE_UTILITIES } from './spacing';
import { TRACKING_UTILITIES } from './tracking';
import { TYPE_FONT_SIZE } from './type';
import { WEIGHT_UTILITIES } from './weight';

/**
 * The spacing and type utility classes the stylesheet always ships, whether or not a component in
 * this library still writes them.
 *
 * Tailwind only emits a class it finds in `src/`. So when the library stopped writing `mdt-gap-1.5`
 * (2.8.0, the move to `mdt-gap-space-150`), the class left `styles.css` — and a product that wrote
 * it lost its gap with no error. This list is handed to Tailwind's `safelist`, so the set a
 * consumer can rely on no longer depends on what the library happens to use this month.
 */

/** The class prefix every utility in this library carries. */
export const SHIPPED_PREFIX = 'mdt-';

/** Tailwind's own spacing steps: the numbers the old-form classes (`p-3`, `gap-1.5`) are written in. */
export const TAILWIND_SPACE_STEPS = [
  '0',
  'px',
  '0.5',
  '1',
  '1.5',
  '2',
  '2.5',
  '3',
  '3.5',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '14',
  '16',
  '20',
  '24',
  '28',
  '32',
  '36',
  '40',
  '44',
  '48',
  '52',
  '56',
  '60',
  '64',
  '72',
  '80',
  '96',
] as const;

/** Padding and gap: the families that take a spacing step and are never negative. */
const POSITIVE_FAMILIES = [
  'p',
  'px',
  'py',
  'pt',
  'pr',
  'pb',
  'pl',
  'ps',
  'pe',
  'gap',
  'gap-x',
  'gap-y',
] as const;

/** Margin and the space-between pair: the families that also have a negative form. */
const SIGNED_FAMILIES = [
  'm',
  'mx',
  'my',
  'mt',
  'mr',
  'mb',
  'ml',
  'ms',
  'me',
  'space-x',
  'space-y',
] as const;

/** Tailwind's own names for size, line height, weight and letter spacing, as products wrote them. */
const TAILWIND_TYPE_CLASSES = [
  'text-xs',
  'text-sm',
  'text-base',
  'text-lg',
  'text-xl',
  'text-2xl',
  'text-3xl',
  'text-4xl',
  'leading-none',
  'leading-tight',
  'leading-snug',
  'leading-normal',
  'leading-relaxed',
  'leading-loose',
  'leading-3',
  'leading-4',
  'leading-5',
  'leading-6',
  'leading-7',
  'leading-8',
  'leading-9',
  'leading-10',
  'tracking-normal',
  'tracking-wide',
  'tracking-wider',
  'tracking-widest',
] as const;

/** Every spacing class the stylesheet always carries: old-form and token-named, both signs. */
export function shippedSpacingClasses(): string[] {
  const steps = [...TAILWIND_SPACE_STEPS, ...Object.keys(SPACE_UTILITIES)];
  const positive = [...POSITIVE_FAMILIES, ...SIGNED_FAMILIES].flatMap((family) =>
    steps.map((step) => `${SHIPPED_PREFIX}${family}-${step}`)
  );
  const negative = SIGNED_FAMILIES.flatMap((family) =>
    steps
      .filter((step) => step !== '0' && step !== 'space-0')
      .map((step) => `-${SHIPPED_PREFIX}${family}-${step}`)
  );
  return [...positive, ...negative];
}

/** Every type class the stylesheet always carries: the token names and Tailwind's own. */
export function shippedTypeClasses(): string[] {
  const tokenNamed = [
    ...Object.keys(TYPE_FONT_SIZE).map((name) => `text-${name}`),
    ...Object.keys(LEADING_UTILITIES).map((name) => `leading-${name}`),
    ...Object.keys(WEIGHT_UTILITIES).map((name) => `font-${name}`),
    ...Object.keys(TRACKING_UTILITIES).map((name) => `tracking-${name}`),
  ];
  return [...tokenNamed, ...TAILWIND_TYPE_CLASSES].map((name) => `${SHIPPED_PREFIX}${name}`);
}

/** Tailwind's own names for a corner, as the components and products wrote them before the tokens. */
const TAILWIND_RADIUS_KEYS = ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;

/** The six elevation steps. `shadow` alone is the default, `sm`. */
const SHADOW_KEYS = [
  'none',
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  'focus-halo',
  'focus-halo-danger',
] as const;

/** Tailwind's own border widths and the opacity steps products are most likely to have written. */
const TAILWIND_BORDER_WIDTH_KEYS = ['0', '2'] as const;
const TAILWIND_OPACITY_KEYS = ['0', '40', '50', '60', '70', '80', '100'] as const;

/**
 * Every shape class the stylesheet always carries: corner, shadow, border width and opacity, in the
 * token names and in Tailwind's own.
 *
 * The same reason as spacing, met a second time. The shape release moves the components from
 * `rounded-md` to `rounded-radius-200`, from `shadow-md` to `shadow-lg`, and so on; without this
 * list each old class would leave `styles.css` the moment the last component stopped writing it,
 * and a product still writing it would lose the corner or the shadow with no error.
 */
export function shippedShapeClasses(): string[] {
  const names = [
    'rounded',
    ...[...TAILWIND_RADIUS_KEYS, ...Object.keys(RADIUS_UTILITIES)].map((key) => `rounded-${key}`),
    'shadow',
    ...SHADOW_KEYS.map((key) => `shadow-${key}`),
    'border',
    ...[...TAILWIND_BORDER_WIDTH_KEYS, ...Object.keys(BORDER_WIDTH_UTILITIES)].map(
      (key) => `border-${key}`
    ),
    ...[...TAILWIND_OPACITY_KEYS, ...Object.keys(OPACITY_UTILITIES)].map((key) => `opacity-${key}`),
  ];
  return names.map((name) => `${SHIPPED_PREFIX}${name}`);
}

/** The list handed to Tailwind's `safelist`. */
export function shippedClasses(): string[] {
  return [
    ...new Set([...shippedSpacingClasses(), ...shippedTypeClasses(), ...shippedShapeClasses()]),
  ];
}
