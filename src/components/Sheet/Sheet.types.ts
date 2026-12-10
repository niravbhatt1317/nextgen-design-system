import type * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

/**
 * Available positions for the sheet to slide in from
 */
export type SheetSide = 'top' | 'right' | 'bottom' | 'left';

/**
 * The drawer width scale - the ONLY widths a side sheet takes. Ported from the console's
 * `DRAWER_WIDTHS` (Pranjal, 2026-10-13): sm 480 (a simple form) · md 560 (the default form) ·
 * lg 720 (tabs, a diff, an object drawer) · xl 780 (deep inspection).
 */
export type SheetSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * How the content arranges what is inside it.
 * - `stack` (default) - the original sheet: padded on every side, children stacked with a gap,
 *   the close pinned to the corner.
 * - `drawer` - the console's drawer frame: no padding and no edge, a header row (title, actions,
 *   the close) over a band, a scrolling body and a pinned footer. The close moves into the
 *   header row, so the corner close is off unless `showCloseButton` asks for it.
 */
export type SheetLayout = 'stack' | 'drawer';

/** The drawer frame's side inset in px: 24 (default), 20 (the Users and Organizations drawers), 16. */
export type SheetInset = 16 | 20 | 24;

/**
 * Props for the Sheet root component
 */
export type SheetProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Root>;

/**
 * Props for the SheetTrigger component
 */
export type SheetTriggerProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>;

/**
 * Props for the SheetPortal component
 */
export type SheetPortalProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Portal>;

/**
 * Props for the SheetOverlay component
 */
export type SheetOverlayProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>;

/**
 * Props for the SheetContent component
 */
export interface SheetContentProps extends ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
> {
  /**
   * The side of the screen the sheet slides in from
   * @default 'right'
   */
  side?: SheetSide;

  /**
   * Whether to show the close button pinned to the corner
   * @default true (false when `layout="drawer"`, whose header row carries the close)
   */
  showCloseButton?: boolean;

  /**
   * The width from the drawer scale (left and right sheets only): sm 480 · md 560 · lg 720 ·
   * xl 780. Unset keeps the original width (75% on mobile, capped at 24rem). A width class in
   * `className` still wins.
   */
  size?: SheetSize;

  /**
   * A free width for a left or right sheet, instead of the `size` scale: a number is pixels
   * (`600`), a string is any CSS length (`'40%'`, `'600px'`, `'50vw'`). Wins over `size`, and
   * never grows past the screen.
   */
  width?: number | string;

  /**
   * `drawer` turns the content into the console's drawer frame - compose it from `SheetHeader`,
   * `SheetBand`, `SheetBody` and `SheetFooter`.
   * @default 'stack'
   */
  layout?: SheetLayout;

  /**
   * The side inset of the drawer frame's header, band, body and footer, in px.
   * @default 24
   */
  inset?: SheetInset;

  /**
   * Whether a press outside the panel - on the scrim, or on the page when there is no scrim -
   * closes it. Turn it off for a form whose draft a stray click would lose.
   * @default true
   */
  closeOnOutsideClick?: boolean;

  /**
   * Whether Escape closes it. A control marked `data-escape-stays` keeps the key either way.
   * @default true
   */
  closeOnEscape?: boolean;

  /**
   * Whether the scrim dims the page behind. Without it the page still cannot be used while the
   * panel is open; pass `modal={false}` on `Sheet` as well to keep the page live beside it.
   * @default true
   */
  overlay?: boolean;

  /**
   * Where the panel is portalled. Left out, the document body. Give a transformed element and the
   * panel - fixed to its containing block - sits inside it: a product shell with its own root, or
   * a gallery showing a drawer inside a mock page.
   */
  container?: HTMLElement | null | undefined;
}

/**
 * Props for the SheetHeader component
 */
export interface SheetHeaderProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;

  /**
   * Controls at the right end of the header row, before the close - a ⋮ menu, say.
   * Drawer layout only.
   */
  actions?: ReactNode;

  /**
   * Whether the header row carries the close (✕), centred on the title. Drawer layout only.
   * @default true
   */
  showClose?: boolean;
}

/**
 * Props for the SheetBand component - the full-bleed strip under the drawer header that holds
 * tabs or a stepper (never both)
 */
export interface SheetBandProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;

  /**
   * The hairline under the band. `true` lets the band decide: the line is drawn, except when the
   * band holds the underline stepper or a tab strip with its own hairline. `false` switches it off
   * for any other band that wants no line.
   * @default true
   */
  hairline?: boolean;
}

/**
 * Props for the SheetBody component - the drawer frame's scrolling content area
 */
export interface SheetBodyProps extends ComponentPropsWithoutRef<'div'> {
  children?: ReactNode;

  /**
   * What leads the body and scrolls away with it, edge to edge: the drawer's banners (a
   * `BannerStack`) and its header section (a `SheetBand` holding the `SheetIdentity` and its
   * `SheetFigures`). Nothing here is padded - the band brings the inset, the stack bleeds. A
   * `BannerStack` placed here takes the frame's inset as its gutter.
   */
  lead?: ReactNode;

  /**
   * The tab strip. It sticks to the top of the scroller once the lead has scrolled past it, on
   * the page's paper with the frame's inset; a strip that carries its own hairline draws the only
   * line. The content under it is always tall enough for the strip to pin, so the scroll
   * position means the same on every tab, and the scrollbar is hidden.
   */
  tabs?: ReactNode;

  /**
   * The value of the tab showing. When it changes, a body scrolled past the strip comes back to
   * it, so the new tab starts right under the pinned strip (the fleet rule); a body above the
   * strip stays where it is. Nothing else moves.
   */
  tab?: string | undefined;

  /**
   * Whether the `SheetSection`s in the body are split by a hairline (`--mdt-divider`, 22 above
   * and below). On by default - the profile drawer, whose content reads as separate blocks.
   * `false` for an object drawer, whose content is presented without them: the sections stand
   * 32 apart with nothing drawn (Nirav, 2026-12-10).
   * @default true
   */
  dividers?: boolean | undefined;
}

/**
 * One figure on the identity's ground: a label over a value.
 */
export interface SheetFigure {
  /** The figure's name: "Modules", "Points a minute". One line, cut with an ellipsis. */
  label: string;
  /** The figure itself: "4", "86", "91 %". One line in the reading ink, or in the ink of what it means. */
  value: ReactNode;
  /** A figure that needs looking at keeps its tone on the number - the fleet drawers' card (`warning` the amber badge ink, `danger` the red). @default 'neutral' */
  tone?: 'neutral' | 'warning' | 'danger' | undefined;
  /** Given, the figure is the KPI card's clickable segment - its own hover cue - opening where the number comes from. */
  onOpen?: (() => void) | undefined;
}

/**
 * Props for SheetFigures - a record's standing numbers on the identity's own ground.
 */
export interface SheetFiguresProps extends ComponentPropsWithoutRef<'div'> {
  /** Two to four figures. Four go two by two in the 480 drawer. */
  figures: readonly SheetFigure[];
  /** The group's accessible name. @default 'Key figures' */
  label?: string | undefined;
}

/**
 * One choice in a SheetTitleMenu.
 */
export interface SheetTitleMenuOption {
  /** The value handed back by `onValueChange`. Unique in the menu. */
  value: string;
  /** The words in the title and in the menu. */
  label: string;
  /** A glyph before the label in the menu, 16. */
  icon?: ReactNode | undefined;
  /** Options with the same `group`, in the order given, sit together between hairlines. */
  group?: string | undefined;
}

/**
 * Props for SheetTitleMenu - a drawer title that is a choice («Text ▾»).
 */
export interface SheetTitleMenuProps {
  /** The current option's value. */
  value: string;
  /** Called with the option picked - from the menu, or by ↑ ↓ on the closed title. */
  onValueChange: (value: string) => void;
  /** The choices, in order. */
  options: readonly SheetTitleMenuOption[];
  /** What is being chosen: "Field type". Names the title for a screen reader and heads the menu. */
  label: string;
  /** A search box at the top of the menu. @default true when there are more than seven options */
  searchable?: boolean | undefined;
  /** @default 'Search' */
  searchPlaceholder?: string | undefined;
  /** What the menu says when the search matches nothing. @default 'Nothing matches' */
  emptyMessage?: string | undefined;
  /** Draws each group's name over it. Left out, groups are split by hairlines only. @default false */
  headings?: boolean | undefined;
  /**
   * The choice can no longer change - an attribute's type once it is created. The title reads
   * as plain text, as any other drawer title.
   */
  locked?: boolean | undefined;
  className?: string | undefined;
}

/**
 * One of the siblings a SheetSwitcher steps through.
 */
export interface SheetSwitcherItem {
  /** The value handed back by `onValueChange`. Unique in the set. */
  value: string;
  /** The words in the title and in the list. */
  label: string;
}

/**
 * Props for SheetSwitcher - the ⇅ title of a page with siblings.
 */
export interface SheetSwitcherProps {
  /** The siblings, in order. */
  items: readonly SheetSwitcherItem[];
  /** The current one's value. */
  value: string;
  /** Called with the sibling picked - from the list, or by ↑ ↓ on the closed title. */
  onValueChange: (value: string) => void;
  /** What the siblings are: "Module", "Host". Names the control and heads the list. */
  label: string;
  /**
   * The small «2/4» after the name. Default true; `false` drops it - the list's heading and the
   * accessible name still say where.
   */
  count?: boolean | undefined;
  className?: string | undefined;
}

/**
 * Props for the SheetFooter component
 */
export interface SheetFooterProps extends ComponentPropsWithoutRef<'div'> {
  /** The end group (right): the supporting action, then the primary verb. */
  children?: ReactNode;

  /**
   * The start group (left): the escape (Cancel / Close) or a destructive action. When set, the
   * footer is one row - start, a spacer, then the children - in any layout.
   */
  start?: ReactNode;
}

/**
 * Props for the SheetTitle component
 */
export type SheetTitleProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Title>;

/**
 * Props for the SheetDescription component
 */
export type SheetDescriptionProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Description>;

/**
 * Props for the SheetClose component
 */
export type SheetCloseProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Close>;

/**
 * Props for SheetIdentity - the identity block an object drawer opens with.
 */
export interface SheetIdentityProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** The mark on the left: an IconTile, an Avatar, a logo. */
  mark?: ReactNode;
  /** The object's name, 16/600, truncated on one line. */
  name: ReactNode;
  /** A Badge beside the name: Active, Tenant owner. */
  status?: ReactNode;
  /**
   * The lines under the name, in the quiet ink. A line given as an array is split by short
   * hairlines: `['IT Support, Security Team', 'Teams']`.
   */
  lines?: readonly (ReactNode | readonly ReactNode[])[];
  /** Controls at the top right: Edit, the ⋯ menu. */
  actions?: ReactNode;
  /** What sits under the identity row: a strip of key facts, say. */
  children?: ReactNode;
}

/**
 * Props for SheetSection - a titled section of a drawer's body.
 */
export interface SheetSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** The heading, 14/600. */
  title: ReactNode;
  /** One quiet line under the heading. */
  hint?: ReactNode;
  /** A control at the right end of the heading row: Add, Edit. */
  action?: ReactNode;
  children?: ReactNode;
}

/** How a fact row splits its width: two halves, or a narrow label beside a wide value. */
export type SheetFieldRatio = '1:1' | '3:7';

/**
 * Props for SheetField - one label · value row, half and half or 3 : 7.
 */
export interface SheetFieldProps extends ComponentPropsWithoutRef<'div'> {
  /** The label on the left, in the secondary ink. */
  label: ReactNode;
  /** Ties the label to a control on the right, so a press on the label focuses it. */
  htmlFor?: string;
  /**
   * An explanation behind an ⓘ beside the label (the library InfoTip), for a
   * value that needs one: "Taken from the agent's address."
   */
  info?: ReactNode;
  /** The ⓘ's name for a screen reader. @default `About <label>` when the label is a string */
  infoLabel?: string;
  /**
   * `1:1` - two halves, every profile's rows (rulebook S-98). `3:7` - a narrow
   * label beside a wide value, for rows whose value is a list of chips with a
   * control at its end (the agent's About).
   * @default '1:1'
   */
  ratio?: SheetFieldRatio;
  /**
   * `center` lines the label up with the middle of the value; `top` with its first
   * line, for a value that runs to several lines.
   * @default 'center'
   */
  align?: 'center' | 'top';
  /**
   * The value or the control on the right. Text, badges and controls sit on one
   * line 6 apart and wrap when they must. Left out, the row reads "-".
   */
  children?: ReactNode;
}

/**
 * Props for SheetFields - the stack a drawer's fact rows sit in.
 */
export interface SheetFieldsProps extends ComponentPropsWithoutRef<'div'> {
  /** SheetField rows. */
  children?: ReactNode;
}

/**
 * One page of a SheetNavigation.
 */
export interface SheetNavigationEntry {
  /** Which SheetPage shows while this page is current. */
  id: string;
  /** Its name in the header and in the trail: "User management", "Edit details". */
  title: ReactNode;
}

/**
 * Props for SheetNavigation - the page stack of one drawer.
 */
export interface SheetNavigationProps {
  /** The page the drawer opens on. */
  root: SheetNavigationEntry;
  /** Called with the new current page and the whole stack after every push, back and reset. */
  onPageChange?:
    | ((current: SheetNavigationEntry, stack: readonly SheetNavigationEntry[]) => void)
    | undefined;
  children?: ReactNode;
}

/**
 * What a page's useSheetLeaveGuard is asked before the page is left: `true` lets it go,
 * `false` keeps it. `leave` completes the leave that was asked for - one step back, or to
 * the trail step that was pressed - once the person agrees.
 */
export type SheetLeaveGuard = (leave: () => void) => boolean;

/**
 * What useSheetNavigation returns.
 */
export interface UseSheetNavigationReturn {
  /** Every page from the first to the current. */
  stack: readonly SheetNavigationEntry[];
  /** The page showing now. */
  current: SheetNavigationEntry;
  /** 0 on the first page, 1 after one push, and so on. */
  depth: number;
  /** Open a page on top: its content replaces the current one. */
  push: (entry: SheetNavigationEntry) => void;
  /** Back to the page before - unless the page's useSheetLeaveGuard says no; `force` skips the guard. */
  back: (options?: { force?: boolean }) => void;
  /**
   * Back to an earlier page by its depth (0 is the first) - what a step of the trail does.
   * Asks the current page's useSheetLeaveGuard first; `force` skips it. A depth that is not
   * behind the current page does nothing.
   */
  backTo: (depth: number, options?: { force?: boolean }) => void;
  /** Straight back to the first page. */
  reset: () => void;
}

/**
 * Props for SheetPage.
 */
export interface SheetPageProps {
  /** Matches a SheetNavigationEntry's id. */
  id: string;
  children?: ReactNode;
}
