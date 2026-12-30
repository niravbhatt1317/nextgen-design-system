'use client';

import * as SelectPrimitive from '@radix-ui/react-select';
import { useId } from 'react';
import { cn } from '@/utils';
import { CHECKED_ROW_CLASSES } from '@/utils/picked-row';
import { Icon } from '@/components/Icon';
import { selectTriggerVariants } from '@/components/Select';

/**
 * OperatorField - the operator of a filter row whose key offers Any / All: the field and the menu it opens.
 *
 * Nikhil's brief of 2026-12-15 ("there is no separate control. The operator dropdown carries the choice"). With no
 * value or one value picked the menu is the key's own operators, as it always was. At the second value the field turns
 * into its plural form by itself - *is* becomes *is any of* - and the menu offers the four plural operators, each over
 * one line that says what it means, then a separator and the operators that take no value.
 *
 * ## Why it is not the library Select
 *
 * It is the Select's single list - the same primitive, the field's box (`selectTriggerVariants`), the option row, the
 * name over its description, the tick and the picked ground (`CHECKED_ROW_CLASSES`), class for class - with the one
 * thing that list does not have: a separator between two sets of options. The Select itself is not changed.
 *
 * ## The highlight
 *
 * When the operator's words change by themselves, the field wears a very light blue wash for one second (`flash`): the
 * selected row's blue-10 under the words and a barely bluer edge over the field's own, both a layer that animates its
 * opacity and nothing else. It comes up over the first 350ms and goes over the rest; a person who asked for less
 * motion sees it simply there for the second. The layers are keyed by the count of the highlight, so the row drawing
 * again does not start it over - only another change does. The change is also said, in a polite live region.
 *
 * The row decides when: this part only draws what it is handed.
 */

export interface OperatorOption {
  value: string;
  label: string;
  /** One line under the name, saying what the operator means. */
  description?: string | undefined;
}

export interface OperatorFieldProps {
  /** The operators, in order. */
  options: OperatorOption[];
  /** The operators that take no value, after a separator. Left out, the menu is `options` alone. */
  tail?: OperatorOption[] | undefined;
  /** The operator the field shows, by its `value`; null shows the placeholder. */
  value: string | null;
  onChange: (next: string) => void;
  /** The count of the highlight that is playing, or null when none is. A new number plays it from the start. */
  flash: number | null;
  /** The highlight has run its second. */
  onFlashEnd: () => void;
  /** What the live region says: the last change the operator made by itself. */
  said: string;
  placeholder?: string | undefined;
  /** Extra classes on the field. */
  className?: string | undefined;
}

/* the Select's option row (Select.tsx OPTION_ITEM_*), with the keyboard's grey ground and the picked row's blue-10 */
const OPTION = cn(
  'mdt-group mdt-relative mdt-flex mdt-w-full mdt-cursor-default mdt-select-none mdt-items-center mdt-justify-between mdt-gap-space-200 mdt-text-left',
  'mdt-rounded-[calc(var(--mdt-radius-250)_-_var(--mdt-space-100))] mdt-py-space-200 mdt-pl-space-200 mdt-pr-space-200 mdt-text-size-body-large mdt-outline-none',
  'mdt-text-foreground hover:mdt-bg-neutral-10 data-[highlighted]:mdt-bg-neutral-10',
  CHECKED_ROW_CLASSES,
  'data-[disabled]:mdt-pointer-events-none data-[disabled]:mdt-opacity-disabled'
);
/* THE HIGHLIGHT'S LAYERS: over the whole field, out of the pointer's way, unseen before and after their second */
const FLASH = cn(
  'mdt-pointer-events-none mdt-absolute mdt-inset-0 mdt-rounded-lg mdt-opacity-0',
  'mdt-animate-operator-turned motion-reduce:mdt-animate-operator-turned-still'
);

/**
 * The operator of a filter row whose key offers Any / All: the Select's field and single list, with a separator before
 * the operators that take no value, a line of description under an option that has one, and the one-second highlight
 * the row plays when the operator turns by itself. Internal to AdvancedFilter; see the note at the top of this file.
 */
export function OperatorField({
  options,
  tail,
  value,
  onChange,
  flash,
  onFlashEnd,
  said,
  placeholder = 'Select operator',
  className,
}: OperatorFieldProps) {
  const id = useId();
  /* THE TICKED OPERATOR PICKED AGAIN is a pick too: the list only reports a change, and the row has to hear that the
   * person chose this one (a simple operator picked with fewer than two values puts Any / All back on Any, also when
   * it is the one already shown). Told on the same events the list picks on: the pointer's release for a mouse, the
   * click for touch and pen, Enter and Space. A pick that changes the operator is left to the list. */
  const again = (picked: string) => {
    if (picked === value) onChange(picked);
  };

  const item = (option: OperatorOption) => {
    const descriptionId = option.description ? id + '-' + option.value + '-description' : undefined;
    return (
      <SelectPrimitive.Item
        key={option.value}
        value={option.value}
        {...(descriptionId && { 'aria-describedby': descriptionId })}
        className={OPTION}
        onPointerUp={(e) => {
          if (e.pointerType === 'mouse') again(option.value);
        }}
        onClick={(e) => {
          if ((e.nativeEvent as PointerEvent).pointerType !== 'mouse') again(option.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') again(option.value);
        }}
      >
        <div className="mdt-flex mdt-min-w-0 mdt-flex-1 mdt-items-center mdt-gap-space-200">
          <div className="mdt-flex mdt-min-w-0 mdt-flex-col">
            {/* only the name is ItemText: the closed field mirrors it, and must not carry the description */}
            <span className="mdt-max-w-full mdt-truncate mdt-font-medium mdt-text-neutral-130">
              <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
            </span>
            {option.description && (
              <span
                id={descriptionId}
                className="mdt-mt-space-050 mdt-max-w-full mdt-truncate mdt-text-size-body-small mdt-text-[hsl(var(--mdt-option-subtext))]"
              >
                {option.description}
              </span>
            )}
          </div>
        </div>
        <span className="mdt-flex mdt-h-4 mdt-w-4 mdt-flex-shrink-0 mdt-items-center mdt-justify-center">
          {option.value === value && <Icon name="check" size={16} aria-hidden />}
        </span>
      </SelectPrimitive.Item>
    );
  };

  return (
    /* the field's ground is this box's, so the wash can lie between the ground and the words */
    <span
      className="mdt-relative mdt-block mdt-min-w-0 mdt-rounded-lg mdt-bg-background"
      data-operator=""
      data-operator-value={value ?? undefined}
    >
      {flash !== null && (
        <span
          key={'fill-' + String(flash)}
          aria-hidden
          className={cn(FLASH, 'mdt-bg-blue-10')}
          data-operator-flash={flash}
          onAnimationEnd={onFlashEnd}
        />
      )}
      <SelectPrimitive.Root
        value={value ?? ''}
        onValueChange={(next) => {
          if (next) onChange(next);
        }}
      >
        <SelectPrimitive.Trigger
          className={cn(
            'mdt-group',
            selectTriggerVariants({ size: 'sm' }),
            'mdt-relative mdt-bg-transparent',
            className
          )}
        >
          <span className="mdt-min-w-0 mdt-flex-1 mdt-truncate mdt-text-left">
            <SelectPrimitive.Value placeholder={placeholder} />
          </span>
          <span className="mdt-relative mdt-flex mdt-shrink-0 mdt-items-center">
            <SelectPrimitive.Icon asChild>
              <Icon
                name="chevron-down"
                size={16}
                className="mdt-shrink-0 mdt-opacity-50 mdt-transition-opacity"
                aria-hidden
              />
            </SelectPrimitive.Icon>
          </span>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            side="bottom"
            align="start"
            sideOffset={4}
            className={cn(
              /* at least the field, growing to its longest line - a description reads whole - and never past 320 */
              'mdt-relative mdt-z-50 mdt-overflow-hidden',
              'mdt-min-w-[max(8rem,var(--radix-select-trigger-width,0px))]',
              'mdt-max-w-[min(320px,calc(100vw_-_32px))]',
              'mdt-rounded-radius-250 mdt-border mdt-bg-popover mdt-text-popover-foreground mdt-shadow-lg',
              'data-[state=open]:mdt-animate-in data-[state=closed]:mdt-animate-out',
              'data-[state=closed]:mdt-fade-out-0 data-[state=open]:mdt-fade-in-0',
              'data-[state=closed]:mdt-zoom-out-95 data-[state=open]:mdt-zoom-in-95',
              'data-[side=bottom]:mdt-slide-in-from-top-2 data-[side=top]:mdt-slide-in-from-bottom-2'
            )}
            data-operator-menu=""
          >
            {/* THE LIST IS SHORT BY ITS NATURE - six operators at most - so it is never capped at a number (the
                Select's 300 would cut the plural set, 305 tall, by its last 5 and make it scroll): it is whole
                wherever the window has the room, and scrolls only in a window too short to hold it. */}
            <SelectPrimitive.Viewport className="mdt-h-[var(--radix-select-trigger-height)] mdt-max-h-[var(--radix-select-content-available-height)] mdt-w-full mdt-min-w-[var(--radix-select-trigger-width)] mdt-p-space-100">
              {options.map(item)}
              {tail && tail.length > 0 && (
                <SelectPrimitive.Separator
                  className="mdt-my-space-100 mdt-h-px mdt-bg-border"
                  data-operator-separator=""
                />
              )}
              {tail?.map(item)}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
      {flash !== null && (
        <span
          key={'edge-' + String(flash)}
          aria-hidden
          className={cn(FLASH, 'mdt-border mdt-border-blue-20/20')}
        />
      )}
      <span className="mdt-sr-only" role="status" aria-live="polite" aria-atomic="true">
        {said}
      </span>
    </span>
  );
}
