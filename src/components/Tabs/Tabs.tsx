'use client';

import * as TabsPrimitive from '@radix-ui/react-tabs';
import { createContext, forwardRef, useContext, useMemo } from 'react';
import type { ElementRef, KeyboardEvent, MouseEvent } from 'react';
import { cn } from '@/utils';
import { Icon } from '../Icon';
import type {
  TabsAddProps,
  TabsContentProps,
  TabsListProps,
  TabsProps,
  TabsTriggerProps,
  TabsType,
} from './Tabs.types';

/*
 * THE TABS (Pranjal 2026-09-17, mocks/foundation/tabs.html; DESIGN-LANGUAGE.md
 * K-Tabs-01 to K-Tabs-26). Into the library 2026-09-22; the component as it was
 * before is TabsOld2, under Deprecated 2.
 *
 * UNDERLINE - the default, every drawer band and page band: the label 13/500 in
 * the faint ink (#8FA0BD), the active one 600 in the primary colour; the tabs
 * flush, so labels read 24 apart; 9 above the label, 11 below. OPTION B
 * (Pranjal, 2026-10-14: "b is the only valid solution"; built in Agent Fleet
 * first, into the library 2026-10-21): every label sits ON the content edge -
 * the first tab steps 12 into the margin, only its click area goes there, while
 * the strip and its hairline stay put - and the 2px primary line ON the
 * strip's hairline is the LABEL's width (12 in from each side of the tab, round
 * ends), not the tab's. The drawer band's hairline is neutral-30 (every console
 * drawer closes with that line, B-06); the page band has none (B-23,
 * `hairline={false}`) and its tabs stretch to the band (Pranjal, 2026-10-10:
 * keep the version-8 tabs).
 *
 * FILLED - a switch inside a body: a 40 track, corners 8, neutral-20, 4 in at
 * the sides; the chip 32 high (the regular button's height), corners 5, 10 at
 * the sides, 2 between, centred in the track so 4 sit above and below it
 * (Pranjal, 2026-10-23, option C: "in secondary tabs ... it looks cramped" -
 * K-Tabs-09; it was a 32 track with a 25 chip at 3.5 in); the active chip the page's paper (background - white in light, the
 * dark paper in dark, never a typed white) with the label at 500 in the primary
 * colour and a hairline shadow; hover tints the chip primary at 4%; the active
 * chip ignores a click.
 *
 * Both: hover darkens the label to neutral-90; disabled reads neutral-40 with a
 * not-allowed cursor; an icon is 14 with 6 before the label; a count is an
 * 18-high pill at 11/600, muted, inverted on the active tab.
 *
 * Three calls the rulebook still lists as open are built at the console's
 * value: the active underline label at 600 (K-Tabs-07), the icon at 14 with 6
 * (K-Tabs-13). The chip's height is settled: 32 in the 40 track (K-Tabs-09,
 * 2026-10-23; K-Tabs-10's 26 in 32 is superseded).
 */

interface TabsListContextValue {
  type: TabsType;
  hairline: boolean;
}

/** The type and the hairline, set once on the TabsList, read by every trigger inside it. */
const TabsListContext = createContext<TabsListContextValue>({ type: 'underline', hairline: true });

/* THE FIRST LABEL ON THE CONTENT EDGE (option B, 2026-10-14). The first tab
 * steps 12 into the margin - its own 12 of padding - so its label, and so every
 * label after it, starts on the edge the text under the strip starts on. Only
 * the tab's click area goes into the margin; the strip and its hairline stay
 * where they are. A closable tab sits in a wrapper beside its close control, so
 * when it comes first the wrapper is what steps out. Inline-start, so a
 * right-to-left strip steps out on its own first side. */
const FIRST_TAB_ON_EDGE = cn(
  '[&>[role=tab]:first-child]:-mdt-ms-space-300',
  '[&>:first-child:has(>[role=tab])]:-mdt-ms-space-300'
);

/* THE STRIP. Underline with a hairline: the drawer band's own line (neutral-30),
 * full width (K-Tabs-06); the tabs end-aligned so a taller band (the drawer's
 * 48) still lands the line on the divider. Without: the page band - no line,
 * the tabs stretched to the band so the 2px line is its last 2px. Both put the
 * first label on the content edge. Filled: the 40 track, 4 in at the sides so
 * the 32 chip sits centred with 4 above and below (K-Tabs-09, option C,
 * 2026-10-23), 2 between chips. */
const listClass = (type: TabsType, hairline: boolean): string => {
  if (type === 'filled') {
    return 'mdt-inline-flex mdt-h-10 mdt-items-center mdt-gap-space-050 mdt-rounded-[8px] mdt-bg-neutral-20 mdt-px-space-100 mdt-py-space-0';
  }
  return cn(
    hairline
      ? 'mdt-flex mdt-w-full mdt-items-end mdt-gap-space-0 mdt-border-b mdt-border-neutral-30'
      : 'mdt-flex mdt-w-full mdt-items-stretch mdt-gap-space-0',
    FIRST_TAB_ON_EDGE
  );
};

/* THE LABEL, both types (K-Tabs-02 to K-Tabs-05): 13/500 on an 18 line in
 * the faint ink (#8FA0BD, K-Tabs-03) - the body step with its default 20 line
 * overridden to the 18 step, size first and leading second (2026-12-22); hover neutral-90; the active one in the primary colour, and it
 * stays primary under the pointer; disabled neutral-40 with a not-allowed cursor
 * (not pointer-events-none, or the cursor never shows). 6 between the icon, the
 * label and the count (K-Tabs-13). Colour moves in 120ms (K-Tabs-23). */
const TRIGGER_BASE = cn(
  'mdt-inline-flex mdt-items-center mdt-justify-center mdt-gap-space-150 mdt-whitespace-nowrap',
  'mdt-text-size-body mdt-font-medium mdt-leading-450 mdt-text-faint',
  'mdt-transition-colors mdt-duration-[120ms] mdt-ease-[ease]',
  'hover:mdt-text-neutral-90',
  'data-[state=active]:mdt-text-primary data-[state=active]:hover:mdt-text-primary',
  'disabled:mdt-cursor-not-allowed disabled:mdt-text-neutral-40',
  'focus-visible:mdt-outline-none focus-visible:mdt-ring-1 focus-visible:mdt-ring-inset focus-visible:mdt-ring-blue-40'
);

/* THE ACTIVE LINE IS THE LABEL'S WIDTH (option B, Pranjal 2026-10-14). Drawn
 * by the tab's `::after` over the clear 2px border, so it lands in exactly the
 * place the border did - ON the hairline - but 12 in from each side, under the
 * label (and its icon and count) rather than under the whole tab. Round ends
 * (a full radius on a 2px line is 1). Primary on the active tab, nothing on
 * the rest; it never takes a click. The colour moves in 120ms, as the border's
 * did (K-Tabs-23). A closable tab ends it 36 in instead, where its label ends
 * (see TabsTrigger). */
const ACTIVE_LINE = cn(
  "after:mdt-pointer-events-none after:mdt-absolute after:mdt-content-['']",
  'after:-mdt-bottom-0.5 after:mdt-left-3 after:mdt-right-3 after:mdt-h-0.5 after:mdt-rounded-full',
  'after:mdt-transition-colors after:mdt-duration-[120ms] after:mdt-ease-[ease]',
  'data-[state=active]:after:mdt-bg-primary'
);

const triggerClass = (type: TabsType, hairline: boolean): string => {
  if (type === 'filled') {
    /* The chip: 32 high - the regular button's height - corners 5, 10 at the
     * sides (K-Tabs-09, option C, 2026-10-23; the corners did not change with
     * the height). Active: the page's paper (the
     * background token - white in light), the label at 500 - not bold, the
     * paper chip and the colour carry it - under the hairline shadow
     * (K-Tabs-11). Hover: primary at 4% (K-Tabs-04); the active chip stays
     * the paper. */
    return cn(
      'mdt-h-8 mdt-rounded-[5px] mdt-bg-transparent mdt-px-space-250',
      'hover:mdt-bg-primary/[0.04]',
      'data-[state=active]:mdt-bg-background data-[state=active]:mdt-font-medium data-[state=active]:hover:mdt-bg-background',
      'data-[state=active]:mdt-shadow-[0_1px_2px_rgba(29,43,62,0.10),0_0_0_1px_rgba(29,43,62,0.04)]',
      'disabled:mdt-bg-transparent'
    );
  }
  /* 12 at both sides; 9 above the label, 11 below. The tab keeps a clear 2px
   * bottom border so its box is the same height as before; on a strip with a
   * hairline it is pulled 1 down (-mb-px) so that border sits ON the hairline
   * rather than above it (K-Tabs-06); on the page band there is no hairline and
   * nothing to pull onto. The active label is 600 (K-Tabs-07, the console's
   * value). */
  return cn(
    hairline ? '-mdt-mb-space-025' : 'mdt-mb-space-0',
    'mdt-relative mdt-px-space-300 mdt-pb-[11px] mdt-pt-[9px]',
    'mdt-border-b-2 mdt-border-transparent mdt-bg-transparent',
    'data-[state=active]:mdt-font-semibold',
    ACTIVE_LINE
  );
};

/* THE LABEL HOLDS ITS 600 WIDTH (2026-10-06).
 *
 * K-Tabs-07 puts the active underline label at 600 while the rest stay at 500,
 * and 600 is WIDER. So selecting a tab widened its own label and shoved every
 * tab after it sideways - measured at 1.31px across the five-tab Underline
 * story, and worse than that sounds: the shift is sub-pixel and the browser
 * rounds it differently per tab, so the row reads as jitter rather than a
 * slide.
 *
 * The label is a one-column grid holding two things: the real text, and an
 * `::after` copy of it fixed at 600 with no height. The column is as wide as
 * the wider of the two, which is always the 600 copy - so the width is the
 * same whether or not the tab is active, and the real weights still render.
 * K-Tabs-07 is untouched; only the jitter goes.
 *
 * ONLY ON `underline`. The chip never changes weight (K-Tabs-11 holds it at
 * 500), so reserving a 600 width there would widen every filled tab for a
 * weight it never reaches. */
const LABEL_RESERVE = cn(
  'mdt-inline-grid',
  'after:mdt-col-start-1 after:mdt-row-start-2 after:mdt-h-0 after:mdt-overflow-hidden',
  'after:mdt-invisible after:mdt-select-none after:mdt-content-[attr(data-text)]',
  'after:mdt-font-semibold'
);

/* THE COUNT (K-Tabs-14): the console's CountBadge as it is - 18 high, 11/600 on
 * a line of 1, 5 at each side, a muted pill that inverts on the active tab (neutral-90 under
 * white) and fades with a disabled label. On the filled track it sits a step
 * darker (neutral-30) so it still reads against the neutral-20 ground. */
const COUNT_BASE = cn(
  'mdt-inline-flex mdt-h-[18px] mdt-min-w-[18px] mdt-shrink-0 mdt-items-center mdt-justify-center',
  'mdt-rounded-[9px] mdt-px-space-125 mdt-text-size-caption mdt-font-semibold mdt-leading-flat',
  'mdt-text-faint',
  '[[data-state=active]_&]:mdt-bg-neutral-90 [[data-state=active]_&]:mdt-text-primary-foreground',
  '[:disabled_&]:mdt-text-neutral-40'
);

const COUNT_TYPE: Record<TabsType, string> = {
  underline: 'mdt-bg-neutral-10',
  filled: 'mdt-bg-neutral-30',
};

/** Above the cap the pill reads `99+`, the way the console's CountBadge does. */
const capCount = (count: number | string, max: number): string => {
  const value = typeof count === 'number' ? count : Number(count);
  if (Number.isFinite(value) && value > max) return `${String(max)}+`;
  return String(count);
};

/**
 * K-Tabs-12: the active tab ignores a click. Radix selects on mousedown and on
 * Enter or Space, and skips its own handler once the event is defaultPrevented,
 * so a tab that is already selected neither re-fires `onValueChange` nor
 * changes state. Preventing mousedown also stops the button taking focus, so
 * focus is put back by hand and keyboard travel carries on from the same tab.
 */
const ignoreWhenActive = (
  event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>
): void => {
  if (event.currentTarget.dataset.state !== 'active') return;
  event.preventDefault();
  if (event.type === 'mousedown') event.currentTarget.focus();
};

/**
 * Tabs root component - controls the tab state and behavior.
 *
 * @example
 * ```tsx
 * <Tabs defaultValue="about">
 *   <TabsList>
 *     <TabsTrigger value="about">About</TabsTrigger>
 *     <TabsTrigger value="grants" count={3}>Grants</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value="about">…</TabsContent>
 *   <TabsContent value="grants">…</TabsContent>
 * </Tabs>
 *
 * <Tabs defaultValue="manual">
 *   <TabsList type="filled">
 *     <TabsTrigger value="manual">Manual</TabsTrigger>
 *     <TabsTrigger value="ldap">LDAP</TabsTrigger>
 *   </TabsList>
 * </Tabs>
 * ```
 */
const Tabs = forwardRef<ElementRef<typeof TabsPrimitive.Root>, TabsProps>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.Root ref={ref} className={cn('mdt-w-full', className)} {...props} />
  )
);
Tabs.displayName = 'Tabs';

/**
 * TabsList - the strip (underline) or the track (filled). Its `type` is handed
 * to every trigger inside, so it is written once.
 */
const TabsList = forwardRef<ElementRef<typeof TabsPrimitive.List>, TabsListProps>(
  ({ className, type: typeProp, variant, fullWidth = false, hairline = true, ...props }, ref) => {
    const type = typeProp ?? variant ?? 'underline';
    const context = useMemo(() => ({ type, hairline }), [type, hairline]);
    return (
      <TabsListContext.Provider value={context}>
        <TabsPrimitive.List
          ref={ref}
          data-type={type}
          data-hairline={type === 'underline' ? String(hairline) : undefined}
          className={cn(listClass(type, hairline), fullWidth && 'mdt-flex mdt-w-full', className)}
          {...props}
        />
      </TabsListContext.Provider>
    );
  }
);
TabsList.displayName = 'TabsList';

/**
 * TabsTrigger - one tab.
 *
 * Takes an `icon` before the label and a `count` (or any `badge`) after it, so
 * the 14 glyph, the 18 pill and the 6 between them are decided here, once.
 */
const TabsTrigger = forwardRef<ElementRef<typeof TabsPrimitive.Trigger>, TabsTriggerProps>(
  (
    {
      className,
      type: typeProp,
      variant,
      fullWidth = false,
      icon,
      count,
      countMax = 99,
      badge,
      closable = false,
      onClose,
      closeLabel,
      onMouseDown,
      onKeyDown,
      children,
      ...props
    },
    ref
  ) => {
    const inherited = useContext(TabsListContext);
    const type = typeProp ?? variant ?? inherited.type;

    const trigger = (
      <TabsPrimitive.Trigger
        ref={ref}
        data-type={type}
        className={cn(
          TRIGGER_BASE,
          triggerClass(type, inherited.hairline),
          fullWidth && 'mdt-flex-1',
          // Room for the close control, which sits over the tab's right edge
          // rather than inside it. After the type's own padding, so it wins:
          // 36 against a 20 cross at 4 from the edge leaves 12 between the
          // label and the cross, held whether or not the cross is showing so
          // the tab never changes width (K-Tabs-21). On underline the active
          // line ends there too, under the label and never under the cross.
          closable && 'mdt-pr-space-900',
          closable && type === 'underline' && 'after:mdt-right-9',
          className
        )}
        onMouseDown={(event) => {
          onMouseDown?.(event);
          ignoreWhenActive(event);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.key === 'Enter' || event.key === ' ') ignoreWhenActive(event);
        }}
        {...props}
      >
        {icon !== undefined ? (
          // 14, whatever was handed in (K-Tabs-13); `shrink-0` so a long label
          // never squeezes the glyph.
          <span
            className="mdt-inline-flex mdt-shrink-0 [&_svg]:mdt-size-3.5"
            aria-hidden="true"
            data-testid="tab-icon"
          >
            {icon}
          </span>
        ) : null}

        {/* A string label gets the width reservation above. Anything else is
         * passed straight through: `attr(data-text)` can only read a string,
         * and duplicating an arbitrary node to measure it would run whatever
         * is inside it twice. Those tabs keep today's behaviour. */}
        {type === 'underline' && typeof children === 'string' ? (
          <span className={LABEL_RESERVE} data-text={children}>
            {children}
          </span>
        ) : (
          children
        )}

        {/* The space before the count and the badge is for the screen reader
         * ("Grants 3", not "Grants3"); a flex container never draws a
         * whitespace-only text node, so nothing moves on screen. */}
        {count !== undefined ? (
          <>
            {' '}
            <span className={cn(COUNT_BASE, COUNT_TYPE[type])} data-testid="tab-count">
              {capCount(count, countMax)}
            </span>
          </>
        ) : null}

        {badge !== undefined ? (
          <>
            {' '}
            <span className="mdt-inline-flex mdt-shrink-0" data-testid="tab-badge">
              {badge}
            </span>
          </>
        ) : null}
      </TabsPrimitive.Trigger>
    );

    if (!closable) return trigger;

    // The close sits *beside* the tab in the markup and only looks like it is
    // inside it. A button nested in a button is invalid HTML and leaves the
    // close unreachable by keyboard, which is exactly the control someone
    // navigating by keyboard needs most (K-Tabs-21).
    return (
      <span className="mdt-group mdt-relative mdt-inline-flex mdt-items-center">
        {trigger}
        <button
          type="button"
          aria-label={
            closeLabel ?? (typeof children === 'string' ? `Close ${children}` : 'Close tab')
          }
          onClick={onClose}
          className={cn(
            'mdt-absolute mdt-right-1 mdt-top-1/2 -mdt-translate-y-1/2',
            'mdt-inline-flex mdt-size-5 mdt-items-center mdt-justify-center mdt-rounded-sm',
            'mdt-text-neutral-70 hover:mdt-bg-neutral-20 hover:mdt-text-primary',
            'mdt-transition-colors mdt-transition-opacity',
            // Hidden until the tab is the one you are on, or the one you are
            // pointing at. `pointer-events-none` matters as much as the
            // opacity: an invisible-but-clickable cross over the right edge of
            // every tab would close a tab you meant to open.
            'mdt-pointer-events-none mdt-opacity-0',
            'group-hover:mdt-pointer-events-auto group-hover:mdt-opacity-100',
            '[[data-state=active]+&]:mdt-pointer-events-auto [[data-state=active]+&]:mdt-opacity-100',
            // Keyboard users never hover, so tabbing to it has to reveal it too.
            'focus-visible:mdt-pointer-events-auto focus-visible:mdt-opacity-100',
            'focus-visible:mdt-outline-none focus-visible:mdt-ring-1 focus-visible:mdt-ring-blue-40'
          )}
          data-testid="tab-close"
        >
          <Icon name="x" size="xs" aria-hidden />
        </button>
      </span>
    );
  }
);
TabsTrigger.displayName = 'TabsTrigger';

/**
 * TabsAdd - the control that makes a new tab (K-Tabs-22): a 32 square with a
 * 16 plus at the end of the list. Not a tab itself, so it takes no part in
 * arrow-key travel between tabs.
 */
const TabsAdd = forwardRef<HTMLButtonElement, TabsAddProps>(
  ({ className, label = 'New tab', ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      className={cn(
        'mdt-inline-flex mdt-size-8 mdt-shrink-0 mdt-items-center mdt-justify-center mdt-rounded-sm',
        'mdt-text-neutral-70 hover:mdt-bg-neutral-20 hover:mdt-text-primary',
        'mdt-transition-colors',
        'focus-visible:mdt-outline-none focus-visible:mdt-ring-1 focus-visible:mdt-ring-inset focus-visible:mdt-ring-blue-40',
        className
      )}
      data-testid="tab-add"
      {...props}
    >
      <Icon name="plus" size="sm" aria-hidden />
    </button>
  )
);
TabsAdd.displayName = 'TabsAdd';

/**
 * TabsContent - the panel for one tab. No spacing of its own: the surface it
 * sits in decides - a drawer body puts 20 under the strip, a page surface 16
 * (S-16) - exactly as the console, which has no panel element at all.
 */
const TabsContent = forwardRef<ElementRef<typeof TabsPrimitive.Content>, TabsContentProps>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.Content
      ref={ref}
      className={cn(
        'focus-visible:mdt-outline-none focus-visible:mdt-ring-1 focus-visible:mdt-ring-blue-40',
        className
      )}
      {...props}
    />
  )
);
TabsContent.displayName = 'TabsContent';

export { Tabs, TabsList, TabsTrigger, TabsContent, TabsAdd };
