import type { KeyboardEvent } from 'react';
import { cn } from '../../utils/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '../DropdownMenu';
import { Icon } from '../Icon';
import { TITLE_CHOICE, stepTo } from './sheetTitleChoice';
import type { SheetSwitcherProps } from './Sheet.types';

/**
 * The switcher's own box: an 8 corner, and the secondary fill (neutral-10) under the pointer
 * and while its list is open - the console's module switcher.
 */
const SWITCHER = 'mdt-rounded-lg hover:mdt-bg-secondary data-[state=open]:mdt-bg-secondary';

/**
 * SheetSwitcher - the ⇅ title of a page with siblings: «Metrics 2/4 ⇅» at the end of the trail
 * on a module page, where the next module is one key away. The current name reads as the
 * title with a small «2/4» after it (`count={false}` drops the number; the list's heading and
 * the accessible name still say where); a click lists the siblings with a tick on the current
 * one; ↑ and ↓ on the closed title step to the one before or after without opening the list,
 * and focus stays on the title. Picking replaces the page's body in place - it is not a
 * navigation, so ‹ still goes up.
 *
 * Put it as the last crumb's label (`Breadcrumb variant="drawer"`), or alone inside `SheetTitle`.
 *
 * @example
 * <Breadcrumb
 *   variant="drawer"
 *   onBack={back}
 *   items={[
 *     { id: 'modules', label: 'Modules' },
 *     { id: 'module', label: <SheetSwitcher label="Module" items={MODULES} value={mod} onValueChange={setMod} /> },
 *   ]}
 * />
 */
const SheetSwitcher = ({
  items,
  value,
  onValueChange,
  label,
  count = true,
  className,
}: SheetSwitcherProps) => {
  const index = Math.max(
    0,
    items.findIndex((item) => item.value === value)
  );
  const current = items[index];
  if (current === undefined) return null;
  const where = `${String(index + 1)} of ${String(items.length)}`;

  /* ↑ ↓ step; they never open the list, even with nowhere to step to */
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const next = stepTo(items, current.value, event.key);
    if (next !== null) onValueChange(next);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          data-slot="sheet-switcher"
          aria-label={`${current.label}, ${where} - ${label}, press up or down to switch`}
          className={cn(TITLE_CHOICE, SWITCHER, className)}
          onKeyDown={onKeyDown}
        >
          <span>{current.label}</span>
          {/* 3 above and below 11/none lands the pill at 17; the 4 step would make it 19 */}
          {count && (
            <span
              data-slot="sheet-switcher-count"
              aria-hidden
              className="mdt-rounded mdt-bg-neutral-20 mdt-px-space-150 mdt-py-space-075 mdt-text-size-caption mdt-font-medium mdt-leading-flat mdt-text-faint"
            >
              {index + 1}/{items.length}
            </span>
          )}
          {/* 16 in the faint ink on the line the back button's chevron is drawn with */}
          <Icon
            name="chevrons-up-down"
            size={16}
            strokeWidth={1.5}
            aria-hidden
            data-slot="sheet-switcher-glyph"
            className="mdt-shrink-0 mdt-text-faint"
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="mdt-min-w-48">
        <DropdownMenuLabel>
          {label} · {where}
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup value={current.value} onValueChange={onValueChange}>
          {items.map((item) => (
            <DropdownMenuRadioItem key={item.value} value={item.value}>
              {item.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
SheetSwitcher.displayName = 'SheetSwitcher';

export { SheetSwitcher };
