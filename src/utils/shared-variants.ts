/**
 * Shared CVA variant definitions to reduce code duplication.
 * These variants are used across multiple layout components (Flex, Grid).
 */

/**
 * Gap size type used across layout components
 */
export type GapSize = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

/**
 * CVA variant record type for string values
 */
type CVAVariantRecord = Record<string, string>;

/**
 * Shared gap variants for uniform spacing across Flex and Grid components.
 * Maps semantic size names to Tailwind gap classes with mdt- prefix.
 */
export const gapVariants: CVAVariantRecord = {
  none: 'mdt-gap-space-0',
  xs: 'mdt-gap-space-100',
  sm: 'mdt-gap-space-200',
  md: 'mdt-gap-space-400',
  lg: 'mdt-gap-space-600',
  xl: 'mdt-gap-space-800',
  '2xl': 'mdt-gap-space-1200',
  '3xl': 'mdt-gap-space-1600',
};

/**
 * Shared horizontal gap variants (gap-x) for layout components.
 */
export const gapXVariants: CVAVariantRecord = {
  none: 'mdt-gap-x-space-0',
  xs: 'mdt-gap-x-space-100',
  sm: 'mdt-gap-x-space-200',
  md: 'mdt-gap-x-space-400',
  lg: 'mdt-gap-x-space-600',
  xl: 'mdt-gap-x-space-800',
  '2xl': 'mdt-gap-x-space-1200',
  '3xl': 'mdt-gap-x-space-1600',
};

/**
 * Shared vertical gap variants (gap-y) for layout components.
 */
export const gapYVariants: CVAVariantRecord = {
  none: 'mdt-gap-y-space-0',
  xs: 'mdt-gap-y-space-100',
  sm: 'mdt-gap-y-space-200',
  md: 'mdt-gap-y-space-400',
  lg: 'mdt-gap-y-space-600',
  xl: 'mdt-gap-y-space-800',
  '2xl': 'mdt-gap-y-space-1200',
  '3xl': 'mdt-gap-y-space-1600',
};

/**
 * Shared alignment variants for items alignment.
 */
export const alignItemsVariants: CVAVariantRecord = {
  start: 'mdt-items-start',
  end: 'mdt-items-end',
  center: 'mdt-items-center',
  stretch: 'mdt-items-stretch',
};
