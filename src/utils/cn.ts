import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

import { LEADING_NAMED_STEPS } from '@/styles/leading';
import { BORDER_WIDTH_KEYS, FOCUS_SHADOW_KEYS, OPACITY_KEYS, RADIUS_STEPS } from '@/styles/shape';
import { TRACKING_STEPS } from '@/styles/tracking';
import { SPACE_STEPS } from '@/styles/spacing';
import { TYPE_STEPS } from '@/styles/type';

/**
 * Every class in this library carries the `mdt-` prefix, and the merger has to
 * be told that or it cannot tell two classes apart.
 *
 * Without it, `mdt-bg-primary` and `mdt-bg-destructive` look like unrelated
 * classes rather than two answers to the same question, so both survive and the
 * browser falls back to whichever Tailwind happened to emit later - which is
 * alphabetical. That is why a `color="error"` button rendered black while
 * `color="success"` rendered green: `destructive` sorts before `primary` and
 * `success` sorts after it. Nothing to do with either being right.
 */
/**
 * The spacing scale has to be declared here as well as in `tailwind.config.ts`,
 * because the merger does not read the Tailwind config. Without it,
 * `mdt-p-space-200` is not a length it recognises, so `cn('mdt-p-space-100',
 * 'mdt-p-space-400')` keeps BOTH classes and the browser applies whichever
 * Tailwind emitted later - alphabetically, not the one written last. That is the
 * same defect as the `color="error"` button, arriving by a different door, and
 * it was measured here rather than assumed: before this line both survived every
 * pair tested, and after it every pair collapses to the last one written.
 *
 * `extend`, not `override`: Tailwind's own steps stay valid lengths too, so
 * `cn('mdt-p-2', 'mdt-p-space-200')` also resolves, which it must while the
 * components hold both vocabularies.
 */
/**
 * The type scale needs the same treatment, through a different door. Spacing is
 * a THEME key in tailwind-merge; font size is not - it is the `font-size` CLASS
 * GROUP, whose default members are t-shirt sizes and arbitrary lengths. A step
 * called `size-body` is neither, so without this line `cn('mdt-text-size-body',
 * 'mdt-text-size-heading')` keeps BOTH and the browser takes the alphabetical
 * winner. Measured, not assumed: see cn.test.ts.
 *
 * It also has to be its own group rather than folded in with colour. `mdt-text-
 * subtle` is a colour and `mdt-text-size-body` is a size; they must NOT cancel
 * each other, and they do not, because tailwind-merge resolves the longest
 * matching group and `size-` only ever matches this one.
 */
const twMerge = extendTailwindMerge({
  prefix: 'mdt-',
  extend: {
    // The shape steps go in as THEME values, the same door spacing uses: the merger then knows
    // `mdt-rounded-radius-200` is a radius, `mdt-border-width-strong` a border width and
    // `mdt-opacity-disabled` an opacity, on every side and corner each family has, without a
    // class group being spelled out for each. Without these, a size's corner and a shape's corner
    // would both survive one `cn()` call. Measured in cn.test.ts.
    theme: {
      spacing: [...SPACE_STEPS],
      borderRadius: [...RADIUS_STEPS],
      borderWidth: [...BORDER_WIDTH_KEYS],
      opacity: [...OPACITY_KEYS],
    },
    classGroups: {
      'font-size': [{ text: [...TYPE_STEPS] }],
      // The numbered leading steps already read as lengths. `flat` does not, so
      // without this line it and a numbered step would BOTH survive a merge.
      leading: [{ leading: [...LEADING_NAMED_STEPS] }],
      // `caps` is not a name the merger knows as a letter spacing.
      tracking: [{ tracking: [...TRACKING_STEPS] }],
      // A field's halo is a box shadow the merger has no name for; without this it and a
      // `shadow-none` would both survive.
      shadow: [{ shadow: [...FOCUS_SHADOW_KEYS, 'nudge'] }],
    },
  },
});

/**
 * Utility function for merging Tailwind CSS classes with proper conflict resolution.
 * Combines clsx for conditional classes and tailwind-merge for deduplication.
 *
 * @example
 * ```tsx
 * cn('px-2 py-1', 'px-4') // => 'py-1 px-4'
 * cn('bg-red-500', condition && 'bg-blue-500') // Conditional classes
 * cn({ 'text-red-500': isError, 'text-green-500': !isError })
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
