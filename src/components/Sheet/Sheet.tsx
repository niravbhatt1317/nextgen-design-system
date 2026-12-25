'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  createContext,
  forwardRef,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ForwardedRef,
  type ReactNode,
  type UIEvent,
} from 'react';
import { cn } from '@/utils';
import { Icon } from '@/components/Icon';
import { useSheetPageScroll } from './SheetNavigation';
import type {
  SheetBandProps,
  SheetBodyProps,
  SheetContentProps,
  SheetDescriptionProps,
  SheetFooterProps,
  SheetHeaderProps,
  SheetInset,
  SheetLayout,
  SheetOverlayProps,
  SheetSize,
  SheetTitleProps,
} from './Sheet.types';

/**
 * Sheet - a task that attends to something on screen, from the edge.
 *
 * A drawer, in most people's vocabulary. The word is here so that searching for
 * it finds this.
 *
 * ## Sheet or Dialog
 *
 * They are built from the same primitive and share an overlay, a focus trap,
 * escape handling and an animation. The mechanics will not tell you which to
 * reach for. One question does:
 *
 * > **Does the task need the thing behind it?**
 *
 * **Yes — a Sheet.** You came from a list, a record, a canvas, and you are
 * going back to it; it stays legible behind you. **No — a `Dialog`.** It
 * interrupts, and the background is dimmed because it has stopped mattering.
 *
 * | | |
 * | --- | --- |
 * | Inspect a record you clicked in a list | **Sheet** |
 * | Filters | **Sheet** |
 * | A long form of stacked fields | **Sheet** |
 * | Anything you open dozens of times a session | **Sheet** - it is the gentler interruption |
 * | Destructive confirm | `Dialog`, always |
 * | Blocking - session expired, forced upgrade | `Dialog` |
 * | Compare options side by side | `Dialog` |
 * | Settings, or picking from a grid | `Dialog` at full size |
 * | Wizard or onboarding sequence | `Dialog` |
 *
 * **Shape follows content**, and it decides more cases than any principle. A
 * Sheet is tall and narrow, so it suits a vertical stack - fields, a record's
 * properties, an activity feed. Three pricing tiers physically do not fit in
 * one; that belongs in a `Dialog`.
 *
 * **Creating something new depends on where you came from.** From a list, a
 * Sheet keeps the list visible while the new row appears in it. From a global
 * "New" button there is no context to preserve, so a `Dialog` is right. Attio's
 * new record is a drawer; Linear's new issue is a modal. Both are correct.
 *
 * ### Never
 *
 * - A destructive confirm in a Sheet. You must not be able to work around the
 *   decision by carrying on beside it.
 * - A wizard in a Sheet: step chrome and back/next read wrong on a narrow
 *   vertical surface.
 * - Sheet stacked on Sheet. A **`Dialog` over a Sheet** is the one legitimate
 *   stack - a confirmation interrupting a panel.
 *
 * @example
 * ```tsx
 * <Sheet>
 *   <SheetTrigger asChild><Button>Filters</Button></SheetTrigger>
 *   <SheetContent side="right">
 *     <SheetHeader>
 *       <SheetTitle>Filters</SheetTitle>
 *     </SheetHeader>
 *   </SheetContent>
 * </Sheet>
 * ```
 */
const Sheet = DialogPrimitive.Root;

/**
 * SheetTrigger - element that opens the sheet.
 */
const SheetTrigger = DialogPrimitive.Trigger;

/**
 * SheetPortal - renders sheet content in a portal.
 */
const SheetPortal = DialogPrimitive.Portal;

/**
 * SheetClose - element that closes the sheet.
 */
const SheetClose = DialogPrimitive.Close;

/**
 * SheetOverlay - semi-transparent backdrop behind the sheet.
 */
const SheetOverlay = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  SheetOverlayProps
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'mdt-fixed mdt-inset-0 mdt-z-50 mdt-bg-black/80',
      'data-[state=closed]:mdt-animate-fade-out data-[state=open]:mdt-animate-fade-in',
      className
    )}
    {...props}
  />
));
SheetOverlay.displayName = 'SheetOverlay';

/**
 * Sheet content variants for different slide-in positions
 */
const sheetVariants = cva(
  [
    'mdt-fixed mdt-z-50 mdt-gap-space-400 mdt-bg-background mdt-p-space-600 mdt-shadow-lg',
    'mdt-transition mdt-ease-in-out',
    'data-[state=closed]:mdt-duration-300 data-[state=open]:mdt-duration-500',
  ],
  {
    variants: {
      side: {
        top: [
          'mdt-inset-x-0 mdt-top-0 mdt-border-b mdt-border-border',
          'data-[state=closed]:mdt-animate-slide-out-to-top',
          'data-[state=open]:mdt-animate-slide-in-from-top',
        ],
        bottom: [
          'mdt-inset-x-0 mdt-bottom-0 mdt-border-t mdt-border-border',
          'data-[state=closed]:mdt-animate-slide-out-to-bottom',
          'data-[state=open]:mdt-animate-slide-in-from-bottom',
        ],
        left: [
          'mdt-inset-y-0 mdt-left-0 mdt-h-full mdt-border-r mdt-border-border',
          'data-[state=closed]:mdt-animate-slide-out-to-left',
          'data-[state=open]:mdt-animate-slide-in-from-left',
        ],
        right: [
          'mdt-inset-y-0 mdt-right-0 mdt-h-full mdt-border-l mdt-border-border',
          'data-[state=closed]:mdt-animate-slide-out-to-right',
          'data-[state=open]:mdt-animate-slide-in-from-right',
        ],
      },
    },
    defaultVariants: {
      side: 'right',
    },
  }
);

export type SheetVariants = VariantProps<typeof sheetVariants>;

/* ── THE DRAWER FRAME ─────────────────────────────────────────────────────────────────────────
 * Ported from the console (Pranjal, 2026-10-13): the console wrapped this Sheet in its own
 * `Drawer` (src/compat/om/atoms.jsx, with its styles in global.css) to add a width scale, a band
 * under the header, a three-part footer and the ✕ in the header row. Those additions live here
 * now, so a product drawer is this Sheet as it ships. Every value below is the console's. */

/**
 * The drawer width scale in px - the ONLY widths a side sheet takes (the console's
 * `DRAWER_WIDTHS`, PAGE-STRUCTURE-RULES O1): sm 480 a simple form · md 560 the default form ·
 * lg 720 tabs, a diff or an object drawer · xl 780 deep inspection.
 */
const SHEET_SIZES = { sm: 480, md: 560, lg: 720, xl: 780 } as const satisfies Record<
  SheetSize,
  number
>;

/* the scale as classes (the class scanner needs them written out); the panel never outgrows the
 * viewport, the console's maxWidth 100vw */
const SIZE_CLASS: Record<SheetSize, string> = {
  sm: 'mdt-w-[480px] mdt-max-w-[100vw]',
  md: 'mdt-w-[560px] mdt-max-w-[100vw]',
  lg: 'mdt-w-[720px] mdt-max-w-[100vw]',
  xl: 'mdt-w-[780px] mdt-max-w-[100vw]',
};

/** A width as CSS: a number, or a string of bare digits ("600"), is pixels; anything else passes through. */
const asLength = (width: number | string): string =>
  typeof width === 'number' || /^\d+(\.\d+)?$/.test(width) ? `${String(width)}px` : width;

/* THE DRAWERS' LINES (the console's Users, Teams, Roles, Access profiles, Service accounts, Organizations, attributes
 * and fleet drawers, measured 2026-11-10): every hairline a drawer draws - under the header, under the band, over the
 * footer, between two sections - is neutral-20, the console's `--mdt-border`. Written out rather than `border-border`:
 * the library's own border token is two steps darker, and the console repoints it. */
const HAIRLINE_B = 'mdt-border-b mdt-border-divider';

/* THE LINE UNDER A TAB STRIP RUNS EDGE TO EDGE (the agent and collector drawers, measured 2026-11-10): the band or
 * the pinned strip draws it in the tabs' own neutral-30 across the whole drawer, and the strip - whose underline
 * list carries the same line at the inset - is pulled 1 down so the two lines are one (the console's DrawerTabs
 * `marginBottom: -1`). A strip without a hairline keeps the band's neutral-20 line. */
const TABS_LINE = cn(
  'has-[[data-hairline="true"]]:mdt-border-neutral-30',
  'has-[[data-hairline="true"]]:[&>*]:-mdt-mb-space-025'
);

/* THE DRAWER'S SCROLLBAR where nothing pins (the console's global rule, every admin drawer): a 10 bar, the thumb a
 * pill in neutral-20, no track. Where a tab strip pins, the bar is hidden instead, as the fleet drawers have it. */
const SCROLLBAR = [
  '[&::-webkit-scrollbar]:mdt-w-2.5 [&::-webkit-scrollbar]:mdt-h-2.5',
  '[&::-webkit-scrollbar-thumb]:mdt-rounded-full [&::-webkit-scrollbar-thumb]:mdt-bg-neutral-20',
  '[&::-webkit-scrollbar-track]:mdt-bg-transparent',
].join(' ');

/* the drawer's side inset - the console's `pad`: 24 by default, 20 for the Users and
 * Organizations drawers, 16 asked for once */
const INSET_CLASS: Record<SheetInset, string> = {
  16: 'mdt-px-space-400',
  20: 'mdt-px-space-500',
  24: 'mdt-px-space-600',
};

interface SheetFrame {
  layout: SheetLayout;
  inset: SheetInset;
  /** The width from the scale, when the content was given one - so a part can fold at 480. */
  size?: SheetSize | undefined;
}

/* the content tells its header, band, body and footer which frame they sit in */
const SheetFrameContext = createContext<SheetFrame>({ layout: 'stack', inset: 24 });

/* whether the body's sections are split by a hairline: on for a profile drawer, off for an object drawer (Nirav,
 * 2026-12-10) - the body says it once, every SheetSection in it follows */
const SheetDividersContext = createContext<boolean>(true);

/* a slot renders only when it was given something to hold (`{cond && <X />}` hands in false) */
const hasContent = (node: ReactNode): boolean =>
  node !== null && node !== undefined && node !== false;

/* THE CLOSE (Pranjal, 2026-09-17): a 28 box with corners 6; the glyph in neutral-90; neutral-20 under the
 * pointer with the glyph in the primary colour; a primary ring with the field's halo on keyboard focus
 * only - the content auto-focuses this button on open, and a plain :focus ring lit up every time. One
 * look for both places it sits: the corner (stack) and the header row (drawer, the console's .kit-close) */
const CLOSE_BOX = [
  'mdt-flex mdt-h-7 mdt-w-7 mdt-items-center mdt-justify-center',
  /* corners 6: the console's 28-high controls all sit at 6 (rounded-md is 8 here) */
  'mdt-rounded-[6px] mdt-border-0 mdt-bg-transparent mdt-text-neutral-90 mdt-transition-colors mdt-duration-[120ms]' /* 120ms: the console's .kit-close (ST-87, K-Sheet-15) */,
  'hover:mdt-bg-neutral-20 hover:mdt-text-primary',
  'focus-visible:mdt-shadow-[0_0_0_1px_hsl(var(--mdt-primary)),0_0_0_4px_hsl(var(--mdt-primary)/0.08)] focus-visible:mdt-outline-none',
  'disabled:mdt-pointer-events-none disabled:mdt-text-neutral-40',
].join(' ');

/**
 * SheetContent - the main content container for the sheet.
 *
 * `layout="drawer"` is the console's drawer frame, composed from `SheetHeader` (title, actions,
 * ✕ in one row), `SheetBand` (tabs or a stepper), `SheetBody` (scrolls) and `SheetFooter`
 * (start group left, end group right). `size` picks the width from the drawer scale.
 *
 * @example
 * ```tsx
 * <Sheet>
 *   <SheetTrigger asChild>
 *     <Button>Open Sheet</Button>
 *   </SheetTrigger>
 *   <SheetContent side="right">
 *     <SheetHeader>
 *       <SheetTitle>Sheet Title</SheetTitle>
 *       <SheetDescription>Sheet description</SheetDescription>
 *     </SheetHeader>
 *     <p>Sheet content goes here</p>
 *     <SheetFooter>
 *       <Button>Action</Button>
 *     </SheetFooter>
 *   </SheetContent>
 * </Sheet>
 * ```
 *
 * @example
 * ```tsx
 * <SheetContent size="lg" layout="drawer" inset={20}>
 *   <SheetHeader actions={<RowMenu />}>
 *     <SheetTitle>Asha Rao</SheetTitle>
 *   </SheetHeader>
 *   <SheetBand>
 *     <Tabs>…</Tabs>
 *   </SheetBand>
 *   <SheetBody>…</SheetBody>
 *   <SheetFooter start={<Button variant="destructiveGhost">Delete</Button>}>
 *     <SheetClose asChild><Button variant="ghost">Cancel</Button></SheetClose>
 *     <Button>Save</Button>
 *   </SheetFooter>
 * </SheetContent>
 * ```
 */
const SheetContent = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>(
  (
    {
      side = 'right',
      className,
      children,
      showCloseButton,
      size,
      layout = 'stack',
      inset = 24,
      closeOnOutsideClick = true,
      closeOnEscape = true,
      overlay = true,
      width,
      style,
      onEscapeKeyDown,
      onInteractOutside,
      container,
      ...props
    },
    ref
  ) => {
    const drawer = layout === 'drawer';
    const sideways = side === 'left' || side === 'right';
    // the drawer frame's ✕ lives in its header row, so the corner one is off unless asked for
    const cornerClose = showCloseButton ?? !drawer;
    // Check if className contains width classes to determine if we should use defaults
    const hasWidthClass = className && /mdt-w-|mdt-max-w-/.test(className);
    const defaultWidthClass = sideways ? 'mdt-w-3/4 sm:mdt-max-w-sm' : '';
    const widthClass = size && sideways ? SIZE_CLASS[size] : defaultWidthClass;
    // a free width wins over `size`: a number is pixels, a string is any CSS length ('40%', '600px')
    const ownWidth = width !== undefined && sideways;
    const widthStyle = ownWidth ? { width: asLength(width), maxWidth: '100vw' } : undefined;

    return (
      <SheetPortal container={container}>
        {overlay && <SheetOverlay />}
        <SheetFrameContext.Provider value={{ layout, inset, size }}>
          <DialogPrimitive.Content
            ref={ref}
            data-layout={layout}
            data-size={size && sideways && !ownWidth ? size : undefined}
            style={widthStyle ? { ...widthStyle, ...style } : style}
            onEscapeKeyDown={(event) => {
              /* ESCAPE INSIDE A CONTROL THAT HANDLES IT (the console's drawer, 2026-10-05): a control marked
               * `data-escape-stays` takes the key for itself and the drawer stays open - Radix listens on the
               * document in the capture phase, so the control cannot stop it on its own */
              const target = event.target;
              const stays =
                drawer && target instanceof Element && target.closest('[data-escape-stays]');
              if (!closeOnEscape || stays) event.preventDefault();
              onEscapeKeyDown?.(event);
            }}
            onInteractOutside={(event) => {
              // a press outside the panel (on the scrim, or the page when there is none) closes it unless held
              if (!closeOnOutsideClick) event.preventDefault();
              onInteractOutside?.(event);
            }}
            className={cn(
              sheetVariants({ side }),
              !hasWidthClass && !ownWidth && widthClass,
              /* the frame: header, band, body and footer each carry their own inset; and NO EDGE ON A
               * SIDE DRAWER (Pranjal 2026-09-10) - the panel already separates itself from the page by
               * sitting on top of the scrim, a hairline down its side read as a stray grey strip */
              drawer && 'mdt-flex mdt-flex-col mdt-gap-space-0 mdt-border-0 mdt-p-space-0',
              className
            )}
            {...props}
          >
            {children}
            {cornerClose && (
              <DialogPrimitive.Close
                className={cn('mdt-absolute mdt-right-2.5 mdt-top-2.5', CLOSE_BOX)}
              >
                <Icon name="x" size="sm" aria-hidden />
                <span className="mdt-sr-only">Close</span>
              </DialogPrimitive.Close>
            )}
          </DialogPrimitive.Content>
        </SheetFrameContext.Provider>
      </SheetPortal>
    );
  }
);
SheetContent.displayName = 'SheetContent';

/**
 * SheetHeader - container for title and description.
 *
 * In the drawer frame it is the console's header row: the title (or a crumb) left, then the
 * `actions`, then the ✕ - all centred on the row, 60 high at least so a wrapping title grows it
 * instead of clipping, a hairline under it.
 */
const SheetHeader = forwardRef<HTMLDivElement, SheetHeaderProps>(
  ({ className, children, actions, showClose = true, ...props }, ref) => {
    const { layout, inset } = useContext(SheetFrameContext);

    if (layout !== 'drawer') {
      return (
        <div
          ref={ref}
          className={cn(
            'mdt-flex mdt-flex-col mdt-space-y-space-200 mdt-text-center sm:mdt-text-left',
            className
          )}
          {...props}
        >
          {children}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        data-slot="sheet-header"
        className={cn(
          /* 60 header, the title tight in it (Pranjal 2026-08-24); one row, the title left and the ✕ right,
           * both centred on it (Pranjal 2026-09-17: "align this x in centre") */
          'mdt-flex mdt-min-h-[60px] mdt-shrink-0 mdt-flex-row mdt-items-center mdt-justify-between mdt-gap-space-300 mdt-py-space-150',
          INSET_CLASS[inset],
          HAIRLINE_B,
          className
        )}
        {...props}
      >
        {children}
        {hasContent(actions) && (
          <div
            data-slot="sheet-header-actions"
            className="mdt-flex mdt-shrink-0 mdt-items-center mdt-gap-space-200"
          >
            {actions}
          </div>
        )}
        {showClose && (
          <DialogPrimitive.Close className={cn('mdt-shrink-0', CLOSE_BOX)}>
            <Icon name="x" size="sm" aria-hidden />
            <span className="mdt-sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </div>
    );
  }
);
SheetHeader.displayName = 'SheetHeader';

/**
 * SheetBand - the full-bleed strip directly under the drawer header, for level-3 tabs OR a
 * stepper (never both). Pinned: it does not scroll with the body.
 *
 * THE HAIRLINE UNDER THE BAND IS THE BAND'S CALL (Pranjal, 2026-09-25): "when we are using
 * underline steppers variant we dont need a bottom border in sidedrawers only for non underline
 * stepper variants we will be using the bottom border." The line is drawn, and taken away when
 * the band holds the underline stepper - its own bars are the line - or a tab strip that carries
 * its own hairline (one line, never two), however deep the caller wrapped it. Tabs without their
 * hairline, an identity strip and the compact progress stepper keep it. `hairline={false}`
 * switches it off for any other reason.
 *
 * A stepper wraps itself in 12 of vertical padding (`mdt-py-space-300`) in the band, as the console's
 * StepsBand does.
 */
const SheetBand = forwardRef<HTMLDivElement, SheetBandProps>(
  ({ className, hairline = true, ...props }, ref) => {
    const { inset } = useContext(SheetFrameContext);
    return (
      <div
        ref={ref}
        data-slot="sheet-band"
        data-border={hairline ? 'on' : 'off'}
        className={cn(
          'mdt-shrink-0',
          INSET_CLASS[inset],
          hairline && [
            HAIRLINE_B,
            'has-[[data-slot="stepper"][data-layout="underline"]]:mdt-border-b-0',
            TABS_LINE,
          ],
          className
        )}
        {...props}
      />
    );
  }
);
SheetBand.displayName = 'SheetBand';

/* one element, two refs: the body's own, and whatever the caller passed */
const assignRef = <T,>(forwarded: ForwardedRef<T>, own: { current: T | null }, el: T | null) => {
  own.current = el;
  if (typeof forwarded === 'function') forwarded(el);
  else if (forwarded) forwarded.current = el;
};

/**
 * SheetBody - the drawer frame's content: everything between the header (and band) and the
 * footer, and the only part that scrolls. 20 above and below, the frame's inset at the sides.
 *
 * THE HEADER SECTION THAT SCROLLS AWAY (the fleet drawers, Nikhil's side drawer spec of
 * 2026-11-03): give it a `lead` - the banners and the identity band - and `tabs`, and the body
 * becomes the one scroller the console's record drawers have: the lead scrolls off, the tab strip
 * sticks to the top on the page's paper, the content is always tall enough for the strip to pin,
 * and a tab switch brings a body scrolled past the strip back to it (`tab`). Inside a
 * SheetNavigation the body also remembers where each page was scrolled to, so back returns there.
 * Without `lead` or `tabs` it is the body as it always was.
 *
 * THE HAIRLINE BETWEEN SECTIONS (Nirav, 2026-12-10): a profile drawer splits its `SheetSection`s
 * with a hairline, the default; an object drawer presents its content without one -
 * `dividers={false}`, and the sections stand 32 apart with nothing drawn.
 *
 * @example
 * <SheetBody
 *   lead={
 *     <>
 *       <BannerStack rotate={10000} items={notices} />
 *       <SheetBand hairline={false}><SheetIdentity … /></SheetBand>
 *     </>
 *   }
 *   tabs={<Tabs value={tab} onValueChange={setTab}>…</Tabs>}
 *   tab={tab}
 * >
 *   {content}
 * </SheetBody>
 */
const SheetBody = forwardRef<HTMLDivElement, SheetBodyProps>(
  ({ className, children, lead, tabs, tab, dividers = true, onScroll, ...props }, ref) => {
    const { inset } = useContext(SheetFrameContext);
    const memory = useSheetPageScroll();
    const own = useRef<HTMLDivElement | null>(null);
    const leadRef = useRef<HTMLDivElement | null>(null);
    const stripRef = useRef<HTMLDivElement | null>(null);
    const [floor, setFloor] = useState(0);
    const firstTab = useRef(true);
    const hasLead = hasContent(lead);
    const hasTabs = hasContent(tabs);

    /* a page comes back where it was left - once more after the floor is set, when the body is tall enough to get there */
    useLayoutEffect(() => {
      if (memory !== null && own.current !== null) own.current.scrollTop = memory.read();
    }, [memory, floor]);

    /* the fleet rule: a tabbed body can always scroll far enough for the strip to pin */
    useLayoutEffect(() => {
      const el = own.current;
      if (!hasTabs || el === null) return undefined;
      const fit = (): void => {
        setFloor(Math.max(0, el.clientHeight - (stripRef.current?.offsetHeight ?? 0)));
      };
      fit();
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
      ro?.observe(el);
      if (stripRef.current !== null) ro?.observe(stripRef.current);
      return () => {
        ro?.disconnect();
      };
    }, [hasTabs]);

    /* a tab switch keeps the strip where it is: scrolled past it, the body comes back to it */
    useLayoutEffect(() => {
      if (firstTab.current) {
        firstTab.current = false;
        return;
      }
      const el = own.current;
      if (el === null || !hasTabs) return;
      const stripTop = leadRef.current?.offsetHeight ?? 0;
      if (el.scrollTop > stripTop) el.scrollTop = stripTop;
    }, [tab]); // eslint-disable-line react-hooks/exhaustive-deps -- runs on a tab change only

    const scrolled = (event: UIEvent<HTMLDivElement>): void => {
      memory?.write(event.currentTarget.scrollTop);
      onScroll?.(event);
    };

    if (!hasLead && !hasTabs) {
      return (
        <div
          ref={(el) => {
            assignRef(ref, own, el);
          }}
          data-slot="sheet-body"
          className={cn(
            'mdt-min-h-0 mdt-flex-1 mdt-overflow-y-auto mdt-py-space-500',
            INSET_CLASS[inset],
            SCROLLBAR,
            className
          )}
          onScroll={scrolled}
          {...props}
        >
          <SheetDividersContext.Provider value={dividers}>{children}</SheetDividersContext.Provider>
        </div>
      );
    }

    /* a BannerStack in the lead takes the frame's inset as its gutter */
    const gutter = {
      '--mdt-bstack-gutter-start': `${String(inset)}px`,
      '--mdt-bstack-gutter-end': `${String(inset)}px`,
    } as CSSProperties;

    return (
      <div
        ref={(el) => {
          assignRef(ref, own, el);
        }}
        data-slot="sheet-body"
        data-lead={hasLead ? 'on' : 'off'}
        data-tabs={hasTabs ? 'on' : 'off'}
        className={cn(
          'mdt-min-h-0 mdt-flex-1 mdt-overflow-y-auto',
          /* where a strip pins the scrollbar is hidden, as the fleet drawers have it */
          hasTabs ? '[scrollbar-width:none] [&::-webkit-scrollbar]:mdt-hidden' : SCROLLBAR,
          className
        )}
        onScroll={scrolled}
        {...props}
      >
        {hasLead && (
          <div ref={leadRef} data-slot="sheet-body-lead" style={gutter}>
            {lead}
          </div>
        )}
        {hasTabs && (
          <div
            ref={stripRef}
            data-slot="sheet-body-tabs"
            className={cn(
              'mdt-sticky mdt-top-0 mdt-z-10 mdt-bg-background',
              INSET_CLASS[inset],
              /* the line edge to edge, the strip's own line sitting on it - one line, never two */
              HAIRLINE_B,
              TABS_LINE
            )}
          >
            {tabs}
          </div>
        )}
        <div
          data-slot="sheet-body-content"
          className={cn('mdt-py-space-500', INSET_CLASS[inset])}
          style={hasTabs ? { minHeight: floor } : undefined}
        >
          <SheetDividersContext.Provider value={dividers}>{children}</SheetDividersContext.Provider>
        </div>
      </div>
    );
  }
);
SheetBody.displayName = 'SheetBody';

/**
 * SheetFooter - container for action buttons.
 *
 * Three parts (the console's O9 footer): `start` pinned left - the escape, or a destructive
 * action - a spacer the footer owns, then the children as the end group - the supporting action
 * and the primary verb. Without `start` the children sit right-aligned as before. In the drawer
 * frame it is pinned under the body with a hairline over it.
 */
const SheetFooter = forwardRef<HTMLDivElement, SheetFooterProps>(
  ({ className, children, start, ...props }, ref) => {
    const { layout, inset } = useContext(SheetFrameContext);
    const drawer = layout === 'drawer';
    const hasStart = hasContent(start);

    return (
      <div
        ref={ref}
        data-slot="sheet-footer"
        className={cn(
          hasStart
            ? 'mdt-flex mdt-flex-row mdt-items-center mdt-gap-space-200'
            : 'mdt-flex mdt-flex-col-reverse sm:mdt-flex-row sm:mdt-justify-end sm:mdt-space-x-space-200',
          drawer && [
            'mdt-shrink-0 mdt-border-t mdt-border-divider mdt-py-space-400',
            INSET_CLASS[inset],
          ],
          className
        )}
        {...props}
      >
        {hasStart ? (
          <>
            <div
              data-slot="sheet-footer-start"
              className="mdt-flex mdt-items-center mdt-gap-space-200"
            >
              {start}
            </div>
            <span aria-hidden className="mdt-flex-1" />
            {hasContent(children) && (
              <div
                data-slot="sheet-footer-end"
                className="mdt-flex mdt-items-center mdt-gap-space-200"
              >
                {children}
              </div>
            )}
          </>
        ) : (
          children
        )}
      </div>
    );
  }
);
SheetFooter.displayName = 'SheetFooter';

/**
 * SheetTitle - the title of the sheet.
 *
 * In the drawer frame: 14/600 on a 20 line in the heading ink, taking the row's free width so
 * the actions and the ✕ stay at the right end. Every drawer heading is 14 - its breadcrumb
 * (the Breadcrumb's drawer form) and a heading that opens a menu too (Pranjal 2026-10-26: "all
 * sidebar header should have 13px heading size even the breadcrumb should be the same. Even for
 * the dropdown version of heading", then "actually make the sidedrawer heading to be 14px"; it
 * was 16, and 18 before that).
 *
 * In the modal frame: 16/600. It was 18 until 2026-12-22, when 18 left the ruled scale
 * (Nirav: "for the sheet title change it to 16"). That also closes a disagreement inside
 * one component - the drawer frame had been 14 since 2026-10-26 while the modal frame was
 * still carrying a size the scale no longer has.
 */
const SheetTitle = forwardRef<React.ElementRef<typeof DialogPrimitive.Title>, SheetTitleProps>(
  ({ className, ...props }, ref) => {
    const { layout } = useContext(SheetFrameContext);
    return (
      <DialogPrimitive.Title
        ref={ref}
        className={cn(
          layout === 'drawer'
            ? 'mdt-min-w-0 mdt-flex-1 mdt-text-size-body-large mdt-font-semibold mdt-leading-500 mdt-text-neutral-150'
            : 'mdt-text-size-heading-small mdt-font-semibold mdt-text-foreground',
          className
        )}
        {...props}
      />
    );
  }
);
SheetTitle.displayName = 'SheetTitle';

/**
 * SheetDescription - secondary text below the title.
 */
const SheetDescription = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  SheetDescriptionProps
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('mdt-text-size-body-large mdt-text-muted-foreground', className)}
    {...props}
  />
));
SheetDescription.displayName = 'SheetDescription';

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBand,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetFrameContext,
  SheetDividersContext,
  sheetVariants,
  SHEET_SIZES,
};
