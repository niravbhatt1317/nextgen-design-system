import { cn } from '../../utils/cn';

/**
 * The box of a drawer title that is a choice - shared by SheetTitleMenu («Text ▾») and
 * SheetSwitcher («Metrics ⇅»): the drawer title's own 14/600 on a 20 line and its ink, in a
 * quiet box 32 tall with 8 either side of the words and 6 before the glyph, pulled 8 to the
 * left so the words sit exactly where a plain title's (or a plain crumb's) would, and the
 * field's halo on keyboard focus. Each part adds its own corner and its own fill under the
 * pointer - the console's two controls, read off it 2026-11-12.
 */
export const TITLE_CHOICE = cn(
  'mdt-inline-flex mdt-h-8 mdt-items-center mdt-gap-space-150 mdt-whitespace-nowrap',
  '-mdt-ml-space-200 mdt-border-0 mdt-bg-transparent mdt-px-space-200',
  'mdt-text-size-body-large mdt-font-semibold mdt-leading-500 mdt-text-inherit',
  'mdt-cursor-pointer mdt-transition-colors mdt-duration-100',
  'focus-visible:mdt-shadow-[0_0_0_1px_hsl(var(--mdt-primary)),0_0_0_4px_hsl(var(--mdt-primary)/0.08)] focus-visible:mdt-outline-none'
);

/**
 * Where ↑ or ↓ on a closed title choice goes: the option before or after the current one,
 * wrapping at the ends; `null` for any other key.
 */
export const stepTo = (
  options: readonly { value: string }[],
  value: string,
  key: string
): string | null => {
  if (key !== 'ArrowDown' && key !== 'ArrowUp') return null;
  const n = options.length;
  if (n === 0) return null;
  const i = Math.max(
    0,
    options.findIndex((option) => option.value === value)
  );
  const next = options[(i + (key === 'ArrowDown' ? 1 : n - 1)) % n];
  return next === undefined || next.value === value ? null : next.value;
};
