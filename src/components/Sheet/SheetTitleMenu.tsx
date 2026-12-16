import { Fragment, useMemo, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { cn } from '../../utils/cn';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '../Command';
import { Icon } from '../Icon';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';
import { TITLE_CHOICE, stepTo } from './sheetTitleChoice';
import type { SheetTitleMenuOption, SheetTitleMenuProps } from './Sheet.types';

/** A menu of this many or more gets a search box unless told otherwise. */
const SEARCH_FROM = 8;

/**
 * The title menu's own box: a 6 corner, and neutral-20 under the pointer and while the menu is
 * open - the console's attribute-type title.
 */
const TITLE_MENU = 'mdt-rounded-md hover:mdt-bg-neutral-20 data-[state=open]:mdt-bg-neutral-20';

interface OptionGroup {
  group: string | undefined;
  items: SheetTitleMenuOption[];
}

/** Adjacent options with the same `group` sit together; the order given is kept. */
const groupsOf = (options: readonly SheetTitleMenuOption[]): OptionGroup[] => {
  const groups: OptionGroup[] = [];
  for (const option of options) {
    const last = groups[groups.length - 1];
    if (last !== undefined && last.group === option.group) last.items.push(option);
    else groups.push({ group: option.group, items: [option] });
  }
  return groups;
};

/**
 * SheetTitleMenu - a drawer title that is a choice: «Text ▾» on the attribute drawers, where
 * the title is the field's type. The words read as the title; a chevron after them says they
 * open. The menu under it lists the options in their groups, split by hairlines, each with its
 * glyph and a tick on the current one, with a search box when there are eight or more. ↑ and ↓
 * on the closed title step to the option before or after without opening it. `locked` renders
 * the current option as plain text - an attribute's type once it exists.
 *
 * Put it inside `SheetTitle`, so the drawer is named by its choice.
 *
 * @example
 * <SheetHeader>
 *   <SheetTitle>
 *     <SheetTitleMenu
 *       label="Field type"
 *       value={type}
 *       onValueChange={setType}
 *       options={FIELD_TYPES}
 *     />
 *   </SheetTitle>
 * </SheetHeader>
 */
const SheetTitleMenu = ({
  value,
  onValueChange,
  options,
  label,
  searchable,
  searchPlaceholder = 'Search',
  emptyMessage = 'Nothing matches',
  headings = false,
  locked = false,
  className,
}: SheetTitleMenuProps) => {
  const [open, setOpen] = useState(false);
  const groups = useMemo(() => groupsOf(options), [options]);
  const current = options.find((option) => option.value === value) ?? options[0];
  const search = searchable ?? options.length >= SEARCH_FROM;

  if (current === undefined) return null;

  if (locked) {
    return (
      <span data-slot="sheet-title-menu" data-locked="true" className={className}>
        {current.label}
      </span>
    );
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    const next = stepTo(options, value, event.key);
    if (next === null) return;
    event.preventDefault();
    onValueChange(next);
  };

  const pick = (option: SheetTitleMenuOption): void => {
    onValueChange(option.value);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="sheet-title-menu"
          aria-label={`${label}: ${current.label}`}
          className={cn(TITLE_CHOICE, TITLE_MENU, className)}
          onKeyDown={onKeyDown}
        >
          <span>{current.label}</span>
          <Icon
            name="chevron-down"
            size={16}
            aria-hidden
            className="mdt-shrink-0 mdt-text-neutral-90"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={6} className="mdt-w-64 mdt-p-space-0">
        <Command label={label} data-slot="sheet-title-menu-list">
          {search && (
            <CommandInput placeholder={searchPlaceholder} aria-label={searchPlaceholder} />
          )}
          <CommandList>
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            {groups.map((group, index) => (
              <Fragment key={group.items[0]?.value ?? String(index)}>
                {index > 0 && <CommandSeparator />}
                <CommandGroup {...(headings && group.group ? { heading: group.group } : {})}>
                  {group.items.map((option) => (
                    <CommandItem
                      key={option.value}
                      value={option.label}
                      keywords={[option.value]}
                      data-current={option.value === current.value ? 'true' : undefined}
                      onSelect={() => {
                        pick(option);
                      }}
                    >
                      {option.icon !== undefined && (
                        <span
                          aria-hidden
                          className="mdt-mr-space-200 mdt-flex mdt-size-4 mdt-shrink-0 mdt-items-center mdt-justify-center mdt-text-neutral-90 [&_svg]:mdt-size-4"
                        >
                          {option.icon}
                        </span>
                      )}
                      <span className="mdt-min-w-0 mdt-flex-1 mdt-truncate">{option.label}</span>
                      {option.value === current.value && (
                        <Icon
                          name="check"
                          size="sm"
                          aria-hidden
                          className="mdt-ml-space-200 mdt-shrink-0"
                        />
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Fragment>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
SheetTitleMenu.displayName = 'SheetTitleMenu';

export { SheetTitleMenu };
