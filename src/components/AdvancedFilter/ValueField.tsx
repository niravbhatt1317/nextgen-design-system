'use client';

import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area';
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { cn } from '@/utils';
import { PICKED_ROW_CLASSES } from '@/utils/picked-row';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { ScrollBar } from '@/components/ScrollArea';
import { selectTriggerVariants } from '@/components/Select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/Tooltip';
import type { FilterMatch } from './AdvancedFilter.types';
import { SWITCH_DOCKED, SWITCH_DOCKED_WIDTH, SWITCH_GLYPH } from './switchLook';

/**
 * ValueField - the value of a filter row whose key has a list of options: the closed field and the list it opens.
 *
 * Nikhil's second brief of 2026-12-11 ("Rebuild how the filter row in the 'More filters' panel handles Any / All,
 * plus the value list's header and scrollbar"). It replaces the library Select the row used, the All / Any field that
 * stood beside it from 2026-12-09, and the Match switch his first brief of the day had put in the list's header.
 *
 * ## Any / All, docked in the front of the field
 *
 * "It moves inside the value field, at the front, the way a phone number field holds its country code, and it
 * becomes a one-click switch in place of a dropdown."
 *
 * - **When it shows**: the key offers it (`matchable` - the row decides), and two or more values are picked. With
 *   fewer "there is nothing to choose between", and the field is the plain field: no switch, no hairline, the chips
 *   and the placeholder at their usual 12.
 * - **What it is**: the panel's And / Or switch - the word, the exchange glyph, one press to turn it (`switchLook`) -
 *   without a box of its own. The field's border is its edge, a hairline is its right side, and it is one width for
 *   both words, so nothing moves on a press. Enter and Space turn it; no list opens. A hint says what the word in it
 *   means under this operator, and what a press does.
 * - **Coming and going**: it fades in while the chips slide over, and out while they slide back - 200ms, nothing for
 *   a person who asked for less motion, and nothing on the first paint of a saved filter. The list stays open through
 *   both and through a press on it. If it leaves while it holds the focus, the field takes the focus.
 * - It stands **before the field's door** in the tab order: operator, the switch, the value.
 *
 * ## The chips
 *
 * At most two, then "+N" - and only as many as the room that is left can hold, so with the switch in the field a chip
 * gives way and the "+N" counts it. One value has the field to itself; none shows the placeholder. A long name ends in
 * "…" and the field never grows taller.
 *
 * ## The list: one header line, then the options
 *
 * - A **count** at the left: "3 selected", "All 9 selected", and "9 values" with nothing picked.
 * - **Select all** and **Clear** at the right, both always there. Select all rests when everything is picked, Clear
 *   when nothing is. Neither closes the list.
 * - The options keep the library's picked look (the pale ground, the tick on the right). Picking keeps the list open
 *   and where it was scrolled. It scrolls behind the library's own bar, thinned to a 4 thumb with no track.
 *
 * ## Keys
 *
 * Enter, Space or Down on the field opens the list; Escape closes it and hands the focus back. Up and Down walk the
 * header's two actions and then the options; Enter or Space toggles an option. Tab closes the list and leaves the
 * focus on the field.
 *
 * ## What is reused
 *
 * The field is the Select's box (`selectTriggerVariants`) and its chips are the Select's pills, class for class; the
 * option rows are its option rows with `PICKED_ROW_CLASSES`; the two actions are the ghost Button; the thumb is the
 * ScrollArea's bar; the hint is the Tooltip; the switch is the panel's And / Or.
 */

export interface ValueFieldProps {
  /** The key's name: it names the field and the list for a screen reader. */
  label: string;
  /** Everything that can be picked. */
  options: string[];
  /** What is picked. */
  value: string[];
  onChange: (next: string[]) => void;
  /** The key offers Any / All under this operator. The switch still waits for a second value. */
  matchable: boolean;
  /** The row's match: the word the switch shows. */
  match: FilterMatch;
  onMatch: (next: FilterMatch) => void;
  /** The operator is "is not": the hint says what Any and All mean under it. */
  negated?: boolean;
  className?: string | undefined;
}

/* what the word in the switch means under "is" and under "is not", and what a press does */
const HINTS: Record<'is' | 'isnot', Record<FilterMatch, string>> = {
  is: {
    any: 'Any: has at least one of the selected. Click to switch to All.',
    all: 'All: has every one of the selected. Click to switch to Any.',
  },
  isnot: {
    any: 'Any: has none of the selected. Click to switch to All.',
    all: 'All: does not have every one of the selected. Click to switch to Any.',
  },
};
/* the switch's name: the choice it holds, and what a press does */
const NAMES: Record<FilterMatch, string> = {
  any: 'Match any of the selected values. Switch to all.',
  all: 'Match all of the selected values. Switch to any.',
};

/* the label ink of the panel (neutral-90), at the panel's 13 */
const QUIET = 'mdt-text-size-body mdt-leading-500 mdt-text-neutral-90';
/* a keyboard stop wears the panel's own focus mark (the 28 box's) */
const FOCUS =
  'focus-visible:mdt-shadow-[0_0_0_1px_hsl(var(--mdt-primary)),0_0_0_4px_hsl(var(--mdt-primary)/0.08)] focus-visible:mdt-outline-none';
/* the Select's pill and its "+N", class for class (Select.tsx renderPill / renderSelectedValueDisplay) */
const PILL =
  'mdt-select-pill mdt-inline-flex mdt-h-[22px] mdt-min-w-0 mdt-max-w-full mdt-shrink mdt-items-center mdt-gap-space-100 mdt-rounded-md mdt-bg-neutral-20 mdt-py-space-0 mdt-pl-space-200 mdt-pr-space-100 mdt-text-size-body-small mdt-font-medium mdt-text-neutral-90';
const OVERFLOW =
  'mdt-select-overflow mdt-inline-flex mdt-h-[22px] mdt-shrink-0 mdt-items-center mdt-whitespace-nowrap mdt-rounded-md mdt-bg-neutral-20 mdt-px-space-150 mdt-text-size-body-small mdt-font-medium mdt-text-neutral-90';
/* the Select's option row (Select.tsx OPTION_ITEM_*): 8 above and below, the words left on one line */
const OPTION = cn(
  'mdt-relative mdt-flex mdt-w-full mdt-cursor-default mdt-select-none mdt-items-center mdt-justify-between mdt-gap-space-200 mdt-text-left',
  'mdt-rounded-sm mdt-py-space-200 mdt-pl-space-200 mdt-pr-space-200 mdt-text-size-body-large mdt-text-foreground mdt-outline-none',
  'hover:mdt-bg-neutral-10 focus-visible:mdt-bg-neutral-10',
  /* a picked row keeps its pale ground under the keyboard too, so the keyboard's place is an inner line */
  'focus-visible:mdt-shadow-[inset_0_0_0_1px_hsl(var(--mdt-primary))]'
);
const LIST_MAX_HEIGHT = 300;
/* how long the switch takes to come and to go; the dock's own transition carries the same number */
const DOCK_MS = 200;

/* THE CHIPS' ROOM. The field's inside, less what always stands in it: 4 (the gap after the dock's place), the chips'
 * own 8 in, 4, the 16 chevron and the 12 at the right. A lone chip is worth showing from 64 (a few letters, the "…"
 * and its ✕). Two want 80 each: two stumps ("Contra…", "Fina…") say less than one whole chip and a count. The "+N"
 * takes 30. */
const MAX_CHIPS = 2;
const FIELD_CHROME = 44;
const MIN_CHIP = 64;
const PAIR_CHIP = 80;
const MORE_W = 30;
const CHIP_GAP = 4;
/** How many chips a field with this much room shows: at most two, and the "+N" counts the rest. */
export const chipsFor = (room: number, picked: number): number => {
  /* one value has the field to itself, however narrow */
  if (picked <= 1) return picked;
  for (let n = Math.min(MAX_CHIPS, picked); n > 0; n--) {
    const more = picked > n ? MORE_W + CHIP_GAP : 0;
    if (n * (n > 1 ? PAIR_CHIP : MIN_CHIP) + (n - 1) * CHIP_GAP + more <= room) return n;
  }
  return 0;
};

/* the header's count: "3 selected", "All 9 selected", and "9 values" with nothing picked */
const countLine = (picked: number, total: number): string => {
  if (picked === 0) return String(total) + (total === 1 ? ' value' : ' values');
  if (picked === total && total > 1) return 'All ' + String(total) + ' selected';
  return String(picked) + ' selected';
};

/**
 * The value of a filter row whose key has a list of options. Closed: the chips and a "+N", and - once two values are
 * picked on a key that offers it - the Any / All switch docked in the front of the field. Open: one header line (a
 * count, Select all and Clear) over a multi-select listbox. Internal to AdvancedFilter; see the note at the top of
 * this file.
 */
export function ValueField({
  label,
  options,
  value,
  onChange,
  matchable,
  match,
  onMatch,
  negated = false,
  className,
}: ValueFieldProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const summaryId = useId();
  const field = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement | null>(null);

  const picked = value.length;
  const total = options.length;
  /* THE THREE CONDITIONS: the key offers it under this operator (the row's word), and two or more values are picked */
  const shows = matchable && picked > 1;

  /* IT LEAVES IN 200ms: the switch stays drawn, out of reach, while its place closes - then it is gone. `linger` is
   * set as `shows` falls, in the render that sees it fall, so there is no frame between the two. */
  const [was, setWas] = useState(shows);
  const [linger, setLinger] = useState(false);
  if (was !== shows) {
    setWas(shows);
    setLinger(!shows);
  }
  useEffect(() => {
    if (!linger) return undefined;
    const t = window.setTimeout(() => {
      setLinger(false);
    }, DOCK_MS);
    return () => {
      window.clearTimeout(t);
    };
  }, [linger]);
  /* if it held the focus as it left, the field takes it: the focus is never left on something that is going */
  useLayoutEffect(() => {
    if (!shows && dock.current?.contains(document.activeElement)) trigger.current?.focus();
  }, [shows]);

  /* the field's inside width, read when it arrives and whenever it changes: what the chips have to share */
  const [inside, setInside] = useState(0);
  useLayoutEffect(() => {
    const el = field.current;
    if (!el) return undefined;
    const read = () => {
      setInside(el.clientWidth);
    };
    read();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const seen = new ResizeObserver(read);
    seen.observe(el);
    return () => {
      seen.disconnect();
    };
  }, []);
  /* the room is counted from the field and the switch's known width, not read off the chips' row: that row is still
   * sliding while the switch comes and goes. A field not laid out yet (width 0) shows the two it may. */
  const room = inside - (shows ? SWITCH_DOCKED_WIDTH : 0) - FIELD_CHROME;
  const chips = inside > 0 ? chipsFor(room, picked) : Math.min(MAX_CHIPS, picked);
  const shown = value.slice(0, chips);
  const hidden = value.slice(chips);

  const toggle = (option: string) => {
    onChange(value.includes(option) ? value.filter((v) => v !== option) : [...value, option]);
  };

  /* the thumb lies over the list's right edge, so a list that scrolls keeps a 12 gutter for it. Read when the list
   * arrives - the popover mounts it a render after `open` turns, in a render of its own that this part never sees, so
   * an effect here would read nothing - and again whenever the options change under it. */
  const [scrolls, setScrolls] = useState(false);
  const measure = useCallback((el: HTMLDivElement | null) => {
    viewport.current = el;
    if (el) setScrolls(el.scrollHeight > el.clientHeight + 1);
  }, []);
  useLayoutEffect(() => {
    const el = viewport.current;
    if (el) setScrolls(el.scrollHeight > el.clientHeight + 1);
  }, [total]);

  /* SELECT ALL AND CLEAR REST IN TURN: a press on one rests it (everything is picked, or nothing is) while the focus
   * is on it, and a resting button takes no keys. So the focus goes to the other one, once it has woken. */
  const handTo = useRef<'all' | 'clear' | null>(null);
  useLayoutEffect(() => {
    const to = handTo.current;
    handTo.current = null;
    if (to)
      content.current?.querySelector<HTMLElement>('[data-value-action="' + to + '"]')?.focus();
  });

  const stops = (): HTMLElement[] =>
    Array.from(content.current?.querySelectorAll<HTMLElement>('[data-stop]:not(:disabled)') ?? []);
  const walk = (e: KeyboardEvent<HTMLDivElement>) => {
    /* the panel applies on Enter from anywhere inside it; in here Enter belongs to the control it is on */
    if (e.key === 'Enter') e.stopPropagation();
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      setOpen(false);
      return;
    }
    const list = stops();
    const at = list.indexOf(document.activeElement as HTMLElement);
    const to: Record<string, number> = {
      ArrowDown: Math.min(list.length - 1, at + 1),
      ArrowUp: Math.max(0, at - 1),
      Home: 0,
      End: list.length - 1,
    };
    const next = to[e.key];
    if (next === undefined) return;
    e.preventDefault();
    list[next]?.focus();
  };

  /* what the field holds, for a screen reader: the chips are beside the door, not inside it. Always a sentence, so
   * a value's own name stands once on the page (a page's checks look for it) */
  const spoken =
    picked === 0
      ? 'Nothing selected'
      : 'Selected: ' +
        value.join(', ') +
        (shows ? '. Matching ' + (match === 'all' ? 'all' : 'any') + ' of them' : '');

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      {/* the field is a box, not a button: the list's door lies under the chips, so the switch and a chip's ✕ are
       * buttons of their own and nothing interactive sits inside anything interactive */}
      <div
        ref={field}
        className={cn(
          'mdt-group mdt-relative',
          selectTriggerVariants({ size: 'sm' }),
          /* the 12 at the left is the chips' own now (4 + 8), so the switch can stand flush against the border */
          'mdt-pl-space-0',
          /* the field lights for its door alone: the switch and a chip's ✕ show their own focus */
          '[&:has([role=combobox]:focus-visible)]:mdt-border-primary [&:has([role=combobox]:focus-visible)]:mdt-shadow-[0_0_0_3px_hsl(var(--mdt-primary)/0.08)]',
          className
        )}
        data-filter-value=""
        data-state={open ? 'open' : 'closed'}
        data-match={shows ? match : undefined}
      >
        {/* THE DOCK: the switch's place at the front of the field, 0 wide until the switch shows. It is always here,
         * so its width has something to move from: the chips slide as it opens and closes, and a field that is first
         * painted with the switch in it (a saved filter) is simply painted so. Before the door, so Tab reaches the
         * switch first. */}
        <span
          ref={dock}
          className={cn(
            'mdt-relative mdt-z-[1] mdt-flex mdt-shrink-0 mdt-self-stretch mdt-overflow-hidden',
            'mdt-transition-[width,opacity] mdt-duration-200 mdt-ease-out motion-reduce:mdt-transition-none',
            shows ? 'mdt-w-[62px] mdt-opacity-100' : 'mdt-pointer-events-none mdt-w-0 mdt-opacity-0'
          )}
          data-match-dock=""
          data-state={shows ? 'open' : 'closed'}
        >
          {(shows || linger) && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className={SWITCH_DOCKED}
                    aria-label={NAMES[match]}
                    /* on its way out it is drawn and nothing more */
                    aria-hidden={shows ? undefined : true}
                    tabIndex={shows ? undefined : -1}
                    data-match-switch=""
                    data-match={match}
                    /* a press while the list is open leaves the focus in the list */
                    onMouseDown={(e) => {
                      if (open) e.preventDefault();
                    }}
                    onKeyDown={(e) => {
                      /* Enter turns the switch (the button's own press); the panel, which applies on Enter from
                       * anywhere inside it, must not hear it */
                      if (e.key === 'Enter') e.stopPropagation();
                    }}
                    onClick={() => {
                      if (shows) onMatch(match === 'any' ? 'all' : 'any');
                    }}
                  >
                    <span>{match === 'any' ? 'Any' : 'All'}</span>
                    <Icon name={SWITCH_GLYPH.name} size={SWITCH_GLYPH.size} aria-hidden />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">{HINTS[negated ? 'isnot' : 'is'][match]}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </span>
        <PopoverPrimitive.Trigger asChild>
          <button
            ref={trigger}
            type="button"
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-label={label + ' values'}
            aria-describedby={summaryId}
            className="mdt-absolute mdt-inset-0 mdt-cursor-pointer mdt-rounded-[inherit] mdt-border-0 mdt-bg-transparent mdt-p-space-0 focus-visible:mdt-outline-none"
            onKeyDown={(e) => {
              /* Enter opens the list (a button's own press does it); it must not reach the panel, which applies
               * on Enter from anywhere inside it */
              if (e.key === 'Enter') e.stopPropagation();
              if (e.key === 'ArrowDown' && !open) {
                e.preventDefault();
                setOpen(true);
              }
            }}
          />
        </PopoverPrimitive.Trigger>
        <span id={summaryId} className="mdt-sr-only">
          {spoken}
        </span>
        <div className="mdt-select-picks mdt-pointer-events-none mdt-relative mdt-flex mdt-min-w-0 mdt-flex-1 mdt-flex-nowrap mdt-items-center mdt-gap-space-100 mdt-overflow-hidden mdt-pl-space-200">
          {picked === 0 ? (
            <span className="mdt-truncate mdt-font-normal mdt-text-faint">Select value</span>
          ) : (
            <>
              {shown.map((v) => (
                <span key={v} className={PILL}>
                  <span className="mdt-truncate">{v}</span>
                  <button
                    type="button"
                    aria-label={'Remove ' + v}
                    className="mdt-pointer-events-auto mdt-ml-space-050 mdt-cursor-pointer mdt-rounded-sm mdt-border-0 mdt-bg-transparent mdt-p-space-0 mdt-text-inherit hover:mdt-text-neutral-130 focus-visible:mdt-outline focus-visible:mdt-outline-1 focus-visible:mdt-outline-primary"
                    /* a press while the list is open leaves the focus in the list */
                    onMouseDown={(e) => {
                      if (open) e.preventDefault();
                    }}
                    onKeyDown={(e) => {
                      /* Enter removes the chip (the button's own press); the panel, which applies on Enter from
                       * anywhere inside it, must not hear it */
                      if (e.key === 'Enter') e.stopPropagation();
                    }}
                    onClick={(e) => {
                      /* the ✕ goes with its chip: the focus it held goes to the field */
                      const held = document.activeElement === e.currentTarget;
                      onChange(value.filter((x) => x !== v));
                      if (held) trigger.current?.focus();
                    }}
                  >
                    <Icon name="x" size={12} aria-hidden />
                  </button>
                </span>
              ))}
              {/* the "+N" never shrinks: a chip gives way to it */}
              {hidden.length > 0 && (
                <span className={OVERFLOW} title={hidden.join(', ')}>
                  {'+' + String(hidden.length)}
                </span>
              )}
            </>
          )}
        </div>
        <Icon
          name="chevron-down"
          size={16}
          className="mdt-pointer-events-none mdt-relative mdt-shrink-0 mdt-opacity-50"
          aria-hidden
        />
      </div>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          ref={content}
          side="bottom"
          align="start"
          sideOffset={4}
          collisionPadding={16}
          aria-label={label + ' values'}
          className={cn(
            /* at least the field, never under 352 so the header keeps to one line, never past the window */
            'mdt-z-50 mdt-flex mdt-w-[max(var(--radix-popover-trigger-width),22rem)] mdt-max-w-[calc(100vw_-_32px)] mdt-flex-col',
            'mdt-rounded-md mdt-border mdt-bg-popover mdt-text-popover-foreground mdt-shadow-md',
            'data-[state=open]:mdt-animate-in data-[state=closed]:mdt-animate-out',
            'data-[state=closed]:mdt-fade-out-0 data-[state=open]:mdt-fade-in-0',
            'data-[state=closed]:mdt-zoom-out-95 data-[state=open]:mdt-zoom-in-95',
            'data-[side=bottom]:mdt-slide-in-from-top-2 data-[side=top]:mdt-slide-in-from-bottom-2'
          )}
          data-value-list=""
          onOpenAutoFocus={(e) => {
            /* the list opens on the first picked option, or the first one: Up from there reaches the header */
            e.preventDefault();
            const root = content.current;
            const start =
              root?.querySelector<HTMLElement>('[role="option"][aria-selected="true"]') ??
              root?.querySelector<HTMLElement>('[role="option"]') ??
              stops()[0];
            start?.focus();
          }}
          onInteractOutside={(e) => {
            /* the switch and a chip's ✕ stand in the field, outside the list: using them leaves the list open. The
             * field's door is not theirs - it closes the list itself. */
            const target = e.detail.originalEvent.target as Node | null;
            if (target && field.current?.contains(target) && !trigger.current?.contains(target))
              e.preventDefault();
          }}
          onKeyDown={walk}
        >
          <div
            className="mdt-flex mdt-items-center mdt-justify-between mdt-gap-x-space-300 mdt-border-b mdt-border-divider mdt-py-space-150 mdt-pl-space-300 mdt-pr-space-150"
            data-value-header=""
          >
            <span className={cn(QUIET, 'mdt-min-w-0 mdt-truncate')} data-value-count="">
              {countLine(picked, total)}
            </span>
            {/* both always here: all of them rests once everything is picked, none of them once nothing is */}
            <div className="mdt-flex mdt-shrink-0 mdt-items-center mdt-gap-space-100">
              <Button
                variant="ghost"
                size="sm"
                className={cn('mdt-px-space-200', FOCUS)}
                tabIndex={-1}
                data-stop=""
                data-value-action="all"
                disabled={picked === total}
                onClick={(e) => {
                  if (document.activeElement === e.currentTarget) handTo.current = 'clear';
                  onChange([...options]);
                }}
              >
                Select all
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={cn('mdt-px-space-200', FOCUS)}
                tabIndex={-1}
                data-stop=""
                data-value-action="clear"
                disabled={picked === 0}
                onClick={(e) => {
                  if (document.activeElement === e.currentTarget) handTo.current = 'all';
                  onChange([]);
                }}
              >
                Clear
              </Button>
            </div>
          </div>
          <ScrollAreaPrimitive.Root type="auto" className="mdt-relative mdt-overflow-hidden">
            <ScrollAreaPrimitive.Viewport
              ref={measure}
              className="mdt-w-full [&>div]:!mdt-block"
              style={{ maxHeight: LIST_MAX_HEIGHT }}
              data-value-scroll=""
            >
              <div
                id={listId}
                role="listbox"
                aria-multiselectable="true"
                aria-label={label + ' values'}
                className={cn('mdt-p-space-100', scrolls && 'mdt-pr-space-300')}
              >
                {options.map((option) => {
                  const on = value.includes(option);
                  return (
                    <div
                      key={option}
                      role="option"
                      aria-selected={on}
                      tabIndex={-1}
                      data-stop=""
                      className={cn(OPTION, on && PICKED_ROW_CLASSES)}
                      onClick={() => {
                        toggle(option);
                      }}
                      onKeyDown={(e) => {
                        if (e.key !== 'Enter' && e.key !== ' ') return;
                        e.preventDefault();
                        e.stopPropagation();
                        toggle(option);
                      }}
                    >
                      <span className="mdt-min-w-0 mdt-flex-1 mdt-truncate mdt-font-medium mdt-text-neutral-130">
                        {option}
                      </span>
                      <span className="mdt-flex mdt-h-4 mdt-w-4 mdt-shrink-0 mdt-items-center mdt-justify-center">
                        {on && <Icon name="check" size={16} aria-hidden />}
                      </span>
                    </div>
                  );
                })}
                {total === 0 && (
                  <div className="mdt-py-space-600 mdt-text-center mdt-text-size-body-large mdt-text-neutral-90">
                    No options
                  </div>
                )}
              </div>
            </ScrollAreaPrimitive.Viewport>
            {/* the library's bar, thinned: a 4 thumb in a 12 gutter, no track, neutral-40 and a little lighter at
             * rest. The part draws it, so Chrome, Safari and Firefox show the same one */}
            <ScrollBar
              orientation="vertical"
              className="mdt-w-3 mdt-border-l-0 mdt-p-space-100 [&>div]:mdt-bg-neutral-40/80 hover:[&>div]:mdt-bg-neutral-40"
            />
          </ScrollAreaPrimitive.Root>
          {/* the count, said when it changes */}
          <span className="mdt-sr-only" aria-live="polite" aria-atomic="true" data-value-said="">
            {picked === 0
              ? 'None selected'
              : picked === total
                ? 'All ' + String(total) + ' selected'
                : String(picked) + ' of ' + String(total) + ' selected'}
          </span>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
