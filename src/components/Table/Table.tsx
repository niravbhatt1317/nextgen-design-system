import { cva } from 'class-variance-authority';
import {
  createContext,
  forwardRef,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import type { MutableRefObject } from 'react';
import type {
  KeyboardEvent,
  MouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from 'react';
import { cn } from '@/utils';
import { Checkbox } from '../Checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../DropdownMenu';
import { Icon } from '../Icon';
import type {
  TableAlign,
  TableCellProps,
  TableColGroupProps,
  TableGroupRowProps,
  TableCheckCellProps,
  TableHeadProps,
  TableNumberCellProps,
  TableNumberHeadProps,
  TableProps,
  TableRowProps,
  TableSelectAllProps,
  TableSelectionCellProps,
  TableViewportProps,
} from './Table.types';
import './table.css';

/** The width of the row-number column and of the elastic tail. */
export const TABLE_GUTTER = 60;
/** Every content column starts here on the console; a person can drag it from 160 to 720. */
export const TABLE_COLUMN_WIDTH = 200;
/** THE FLOOR IS 160 FOR EVERY CONTENT COLUMN, IN EVERY MODULE (Pranjal, 2026-09-23: "keep 160 px as minimum width for
 * any module") - declared or dragged. At 160 the heading under the pointer still has room: 16 + 14 grip + 8 + the name +
 * 8 + 12 arrow + 20 clear + 20 ⋯ + 8 leaves 54 for the name, which truncates first. */
export const TABLE_COLUMN_MIN = 160;
export const TABLE_COLUMN_MAX = 720;

const ALIGN: Record<TableAlign, string> = {
  left: 'mdt-text-left',
  center: 'mdt-text-center',
  right: 'mdt-text-right mdt-tabular-nums',
};

/**
 * Table cell styles: 54px rows, a 16px inset, 12px type. Frozen cells stay put
 * while the table scrolls sideways.
 *
 * The 5 top and bottom is the console's ruled row-density contract (S-70): default
 * is a 54 floor with cell padding-block 5; compact is 36 with 4.
 */
export const tableCellVariants = cva(
  [
    'tbl-cell mdt-h-[54px] mdt-px-space-400 mdt-py-space-125 mdt-align-middle',
    'mdt-overflow-hidden mdt-text-ellipsis mdt-whitespace-nowrap',
    /* the card's ground, not the page's (2026-09-24): a table sits on the raised step - white in light, elevation.surface.raised in the colour map - and its frozen cells must match the card they cover */
    'mdt-bg-card mdt-text-neutral-130',
  ],
  {
    variants: {
      frozen: { true: 'mdt-sticky mdt-z-[2]', false: '' },
      align: ALIGN,
    },
    defaultVariants: { frozen: false, align: 'left' },
  }
);

/**
 * Heading styles: 40px tall, 11px slate type, sticky to the top of the region.
 * The grip, the sort arrow and the "⋯" menu are revealed by table.css.
 */
export const tableHeadVariants = cva(
  [
    'tbl-head mdt-relative mdt-h-10 mdt-px-space-400 mdt-py-space-025 mdt-align-middle',
    'mdt-text-size-caption mdt-font-normal mdt-text-neutral-90',
    'mdt-select-none mdt-whitespace-nowrap mdt-bg-card',
    'mdt-sticky mdt-top-0 mdt-z-[3]',
  ],
  {
    variants: {
      frozen: { true: 'mdt-z-[4]', false: '' },
      align: ALIGN,
    },
    defaultVariants: { frozen: false, align: 'left' },
  }
);

/** Row styles. Hover, selected and focus are drawn by table.css across the row's cells. */
export const tableRowVariants = cva(['tbl-row mdt-outline-none'], {
  variants: {
    inert: { true: 'mdt-cursor-default', false: 'mdt-cursor-pointer' },
  },
  defaultVariants: { inert: false },
});

/**
 * How far the card has become the page: 0 at rest, 1 docked. `driven` means a
 * page is scrolling this card to its dock line, so the card takes the page's
 * height and its rows are clipped, not scrolled, until the dock.
 */
export interface TableMorph {
  morph: number;
  driven: boolean;
}
const TableMorphContext = createContext<TableMorph>({ morph: 0, driven: false });
export const useTableMorph = (): TableMorph => useContext(TableMorphContext);

/** `docked` read: `true` is 1, a number is clamped to 0..1, `false` or unset is an ordinary card. */
export function tableMorphOf(docked: boolean | number | undefined): TableMorph {
  if (docked === true) return { morph: 1, driven: true };
  if (docked === false || docked === undefined) return { morph: 0, driven: false };
  return { morph: Math.min(1, Math.max(0, docked)), driven: true };
}

const pxOf = (value: string): number => {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : 0;
};

/**
 * Where the page pins this card.
 *
 * Prefer the page's own published offset; fall back to the band heights it is
 * derived from, so a change to a band height cannot leave the table docking in
 * the wrong place. A `calc()` value cannot be parsed, which is exactly when the
 * band heights are the better answer.
 */
function dockLineOf(card: HTMLElement): number {
  const cs = getComputedStyle(card);
  const published = cs.getPropertyValue('--mdt-thead-top').trim();
  if (published !== '' && !published.includes('calc')) return pxOf(published);
  const b1 = pxOf(cs.getPropertyValue('--mdt-band-b1-h'));
  const b2 = pxOf(cs.getPropertyValue('--mdt-band-b2t-h'));
  if (b1 > 0) return b1 + (b2 > 0 ? b2 - 2 : 0);
  return 0;
}

/** The most the card ever needs to travel to finish becoming the page; a card
 * that starts closer to the dock line morphs over the distance it has. */
const MORPH_RANGE = 140;
/** Below this there is not enough room to be worth filling. */
const MIN_FILL = 160;

/** At rest, filling nothing — what a table with nowhere to grow reports. */
const INERT: TableMorph = { morph: 0, driven: false };

/**
 * Drives the morph from the page scroll, and sizes the card while it is at it.
 *
 * The sizing is the part that matters: the card takes the whole height under
 * the dock line whatever it holds, which is what makes one row behave like a
 * thousand and what keeps the pager on screen.
 *
 * It reports `driven` only once it has actually taken a height, which matters
 * now that it runs by default: a table in a drawer, a modal or a card has no
 * page to fill, and a table that claims to be driven gives up its own max
 * height. No scrolling ancestor, or too little room to be worth filling, and
 * this stays inert and the table behaves exactly as it did before.
 */
function useSelfDrivenMorph(
  cardRef: MutableRefObject<HTMLDivElement | null>,
  enabled: boolean,
  dockOffset: number | undefined
): TableMorph {
  const [state, setState] = useState<TableMorph>(INERT);

  useEffect(() => {
    const card = cardRef.current;
    if (!enabled || card === null) return undefined;

    /* THE PAGE is the nearest scrolling ancestor — unless that ancestor is
     * taller than the window, in which case it is not a viewport at all but a
     * box that grows with whatever is inside it. Storybook wraps every story
     * on its docs page in exactly such a box: overflow auto, no height. Filling
     * THAT ratchets — the table stretches to the box, the box grows to the
     * table, the observer fires, again — and every table on the page ended up
     * 8,000px tall (Pranjal, 2026-09-11). A box that can show more than the
     * window can is skipped, and the walk carries on upward. */
    const isViewport = (el: HTMLElement): boolean =>
      /(auto|scroll)/.test(getComputedStyle(el).overflowY) && el.clientHeight <= window.innerHeight;
    let found: HTMLElement | null = card.parentElement;
    while (found !== null && !isViewport(found)) {
      found = found.parentElement;
    }
    if (found === null) return undefined;
    const page = found;
    const dock = dockOffset ?? dockLineOf(card);
    let filling = false;

    /* Learned, not assumed: a "page" that turns out to grow with its content
     * is not a page. Once that is seen, filling stops for good. */
    let contentSized = false;
    const tooTall = (): boolean => page.clientHeight > window.innerHeight;
    const fill = (): void => {
      if (contentSized) return;
      card.style.height = '';
      card.style.marginBottom = '';
      /* Checked EVERY time, not only at mount: on the gallery's docs page the
       * wrapper is small when the first table mounts and grows as the others
       * arrive, so a mount-time check waved it through and every table on the
       * page ended up 6,000px tall (Pranjal, 2026-09-11). */
      if (tooTall()) {
        contentSized = true;
        filling = false;
        return;
      }
      const room = page.clientHeight - dock;
      filling = room >= MIN_FILL;
      if (!filling) return;
      card.style.height = `${String(room)}px`;
      /* And once more after taking the height: if that made the page taller
       * than the window, the page was sized by its content — the table just
       * stretched its own container. Undo, and never try again. */
      if (tooTall()) {
        card.style.height = '';
        contentSized = true;
        filling = false;
        return;
      }
      /* Cancel the surface's trailing padding so the page's own scroll end IS
       * the dock line; without it the page runs past and the pinned header
       * ends up half-hidden under the band above. */
      const topInPage =
        card.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop;
      const over = page.scrollHeight - page.clientHeight - (topInPage - dock);
      if (over > 0 && over <= 96) card.style.marginBottom = `${String(-over)}px`;
    };

    let raf = 0;
    const read = (): void => {
      raf = 0;
      const top = card.getBoundingClientRect().top - page.getBoundingClientRect().top;
      /* THE MORPH RUNS OVER THE TRAVEL THE CARD ACTUALLY HAS, never a flat 140
       * (Pranjal, 2026-09-12, on the Service accounts page: "do you think its
       * working fine?"). A page with a KPI strip above the table gives the card
       * ~200px of travel, so it rested at 0 - a full 12px radius. A page without
       * one gives it 81px, and against a fixed 140 that card RESTED 42% morphed:
       * corners half flattened before anyone scrolled. Travel is measured from
       * the card's place in the CONTENT (`top + scrollTop`), which does not move
       * as the page scrolls, so every card rests at 0 and reaches 1 exactly at
       * the dock line. 140 stays as the ceiling for cards that start far down. */
      const travel = Math.max(1, Math.min(MORPH_RANGE, top + page.scrollTop - dock));
      const next = filling ? Math.min(1, Math.max(0, (dock + travel - top) / travel)) : 0;
      setState((prev) =>
        prev.driven === filling && Math.abs(prev.morph - next) < 0.001
          ? prev
          : { morph: next, driven: filling }
      );
    };
    const onScroll = (): void => {
      if (raf === 0) raf = requestAnimationFrame(read);
    };

    fill();
    read();
    page.addEventListener('scroll', onScroll, { passive: true });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        fill();
        read();
      });
      observer.observe(page);
    }

    return () => {
      page.removeEventListener('scroll', onScroll);
      if (observer !== null) observer.disconnect();
      if (raf !== 0) cancelAnimationFrame(raf);
      card.style.height = '';
      card.style.marginBottom = '';
      setState(INERT);
    };
  }, [cardRef, enabled, dockOffset]);

  return state;
}

/**
 * Table - the card that holds a list: rows, a bulk bar and a pager.
 *
 * @example
 * ```tsx
 * <Table label="Users">
 *   <TableViewport tableWidth={1637} maxHeight={600}>
 *     <TableColGroup widths={[60, 200, 100, 217, 200]} />
 *     <TableHeader>…</TableHeader>
 *     <TableBody>…</TableBody>
 *   </TableViewport>
 *   <TablePager … />
 * </Table>
 * ```
 */
const Table = forwardRef<HTMLDivElement, TableProps>(function Table(
  { className, label, divider = 'default', docked, expand, dockOffset, style, children, ...props },
  ref
) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  /* Expanding is the default (Pranjal, 2026-09-10). A page that drives the
   * morph itself with `docked` keeps that job; `expand={false}` opts out. */
  const self = expand ?? docked === undefined;
  /* Inert until it has actually found a page to fill, so a table with nowhere
   * to grow stays an ordinary card and keeps its own max height. */
  const auto = useSelfDrivenMorph(cardRef, self, dockOffset);
  const state = self ? auto : tableMorphOf(docked);
  const { morph } = state;
  const setCard = useCallback(
    (node: HTMLDivElement | null) => {
      cardRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref !== null) ref.current = node;
    },
    [ref]
  );
  return (
    <TableMorphContext.Provider value={state}>
      <div
        ref={setCard}
        role="region"
        aria-label={label}
        data-divider={divider}
        data-docked={morph >= 1}
        className={cn(
          'tbl mdt-relative mdt-flex mdt-flex-col mdt-border mdt-border-solid mdt-border-divider mdt-bg-card',
          'mdt-font-sans mdt-text-neutral-130',
          className
        )}
        style={{ ...style, '--tbl-morph': morph } as React.CSSProperties}
        {...props}
      >
        {children}
      </div>
    </TableMorphContext.Provider>
  );
});
Table.displayName = 'Table';

/** The scrolling region and the `<table>` inside it. Headings stick to its top. */
const TableViewport = forwardRef<HTMLDivElement, TableViewportProps>(function TableViewport(
  {
    className,
    maxHeight = 600,
    tableWidth,
    rowCount,
    refreshing = false,
    hasSelection = false,
    label,
    children,
    ...props
  },
  ref
) {
  const [scrolledX, setScrolledX] = useState(false);
  const { morph, driven } = useTableMorph();
  const onScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrolledX(e.currentTarget.scrollLeft > 0);
  }, []);
  return (
    <div
      ref={ref}
      data-scrolled-x={scrolledX}
      data-clip={driven && morph < 1}
      onScroll={onScroll}
      className={cn('tbl-viewport mdt-relative mdt-overflow-auto', className)}
      style={driven ? undefined : { maxHeight }}
      {...props}
    >
      <table
        className="tbl-table mdt-table-fixed mdt-border-separate mdt-border-spacing-0 mdt-text-size-body-small mdt-leading-450"
        style={{ width: tableWidth }}
        aria-label={label}
        aria-rowcount={rowCount}
        data-has-selection={hasSelection}
        data-refreshing={refreshing}
      >
        {children}
      </table>
    </div>
  );
});
TableViewport.displayName = 'TableViewport';

/** One `<col>` per visible column, plus the elastic tail when a table still draws one (`tail` 0 draws none -
 * the DataTable hides it since 2026-09-23; the primitive keeps the 60 default for hand-built tables and tests). */
function TableColGroup({ widths, tail = TABLE_GUTTER }: TableColGroupProps) {
  return (
    <colgroup>
      {widths.map((w, i) => (
        // eslint-disable-next-line react/no-array-index-key -- a col has no identity but its position
        <col key={i} style={{ width: w }} />
      ))}
      {tail > 0 && <col style={{ width: tail }} />}
    </colgroup>
  );
}

const TableHeader = forwardRef<HTMLTableSectionElement, React.ComponentPropsWithoutRef<'thead'>>(
  function TableHeader({ className, ...props }, ref) {
    return <thead ref={ref} className={cn('tbl-header', className)} {...props} />;
  }
);
TableHeader.displayName = 'TableHeader';

const TableBody = forwardRef<HTMLTableSectionElement, React.ComponentPropsWithoutRef<'tbody'>>(
  function TableBody({ className, ...props }, ref) {
    return <tbody ref={ref} className={cn('tbl-body', className)} {...props} />;
  }
);
TableBody.displayName = 'TableBody';

const INTERACTIVE =
  'button, a, input, select, textarea, [role="menu"], [role="dialog"], [data-no-open]';

/**
 * Whether a click that reached the row belongs to something else: a control inside the row, or a layer the row
 * opened. ONLY WHAT IS INSIDE THE ROW COUNTS (2026-10-28; the console found it 2026-10-26): the test used to walk
 * past the row, so a table that itself sits in a side panel or a dialog - both `role="dialog"` - matched on its
 * own container, and a click on any of its rows opened nothing while Enter still did. A menu or a confirm opened
 * from a row is drawn elsewhere in the page (a portal) yet its clicks still bubble here through React; it is not
 * inside the row's markup, so it is left alone too.
 */
function clickBelongsElsewhere(row: HTMLElement, target: HTMLElement): boolean {
  if (!row.contains(target)) return true;
  const control = target.closest(INTERACTIVE);
  return control !== null && row.contains(control);
}

/**
 * A row. Focusable: Space picks it, Enter opens it, the arrow keys move to the
 * next row. A click on the row body opens it; clicks on controls inside do not.
 */
const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  {
    className,
    selected = false,
    inert = false,
    onOpen,
    onToggle,
    onArrow,
    onClick,
    onKeyDown,
    children,
    ...props
  },
  ref
) {
  const handleClick = (e: MouseEvent<HTMLTableRowElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (clickBelongsElsewhere(e.currentTarget, e.target as HTMLElement)) return;
    if (!inert) onOpen?.();
  };
  const handleKey = (e: KeyboardEvent<HTMLTableRowElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.target !== e.currentTarget) return;
    if (e.key === ' ') {
      e.preventDefault();
      if (!inert) onToggle?.(e.shiftKey);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (!inert) onOpen?.();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      onArrow?.(e.key === 'ArrowDown' ? 1 : -1);
    }
  };
  return (
    <tr
      ref={ref}
      tabIndex={0}
      data-state={selected ? 'selected' : undefined}
      data-inert={inert ? '' : undefined}
      aria-selected={inert ? undefined : selected}
      className={cn(tableRowVariants({ inert }), className)}
      onClick={handleClick}
      onKeyDown={handleKey}
      {...props}
    >
      {children}
    </tr>
  );
});
TableRow.displayName = 'TableRow';

const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  {
    className,
    frozen,
    frozenEdge = false,
    align = 'left',
    dragging = false,
    style,
    children,
    ...props
  },
  ref
) {
  return (
    <td
      ref={ref}
      data-dragging={dragging || undefined}
      className={cn(
        tableCellVariants({ frozen: frozen !== undefined, align }),
        frozenEdge && 'tbl-frozen-edge',
        className
      )}
      style={frozen !== undefined ? { ...style, left: frozen } : style}
      {...props}
    >
      {children}
    </td>
  );
});
TableCell.displayName = 'TableCell';

/**
 * A title row between a table's rows, naming the group under it: the name 12/600 in the label ink, then its details
 * in the faint ink (neutral-50, #8FA0BD - the console's, not the library's muted grey) after a " · ", on the sunken ground, 36 tall, one cell across every column. A plain row - it never
 * hovers, picks, opens or takes focus; the rows of its group keep their own numbers, counted through the groups.
 *
 * Ported from the console (Ronak, 2026-10-14): the discovery profile's Credentials step groups its credentials by type -
 * "you can add the separator one row with title between the rows. so user can understood this is for this types".
 *
 * @example
 * ```tsx
 * <TableGroupRow colSpan={3} title="SSH Credentials" meta={['SSH', 3]} />
 * ```
 */
const TableGroupRow = forwardRef<HTMLTableRowElement, TableGroupRowProps>(function TableGroupRow(
  { colSpan, title, meta, className, ...props },
  ref
) {
  const parts = meta === undefined || meta === null ? [] : Array.isArray(meta) ? meta : [meta];
  return (
    <tr ref={ref} data-slot="table-group-row" className={cn('tbl-group', className)} {...props}>
      <td
        colSpan={colSpan}
        className={cn(
          tableCellVariants({}),
          'mdt-h-9 mdt-bg-secondary mdt-py-space-0 mdt-text-size-body-small mdt-leading-450'
        )}
      >
        <span className="mdt-font-semibold mdt-text-neutral-90">{title}</span>
        {parts.length > 0 && (
          <span className="mdt-font-normal mdt-text-neutral-50">
            {parts.map((part, i) => (
              // eslint-disable-next-line react/no-array-index-key -- the details are a fixed sequence, read in order
              <Fragment key={i}> · {part}</Fragment>
            ))}
          </span>
        )}
      </td>
    </tr>
  );
});
TableGroupRow.displayName = 'TableGroupRow';

/**
 * A checkbox as a cell's value - one of a row's channels, a permission, a yes - centred in the cell inside a 28 square
 * that takes the whole click, named for the reader by row and column ("Run failure · Email"). Held (`disabled`) it
 * keeps its tick and refuses the pointer. Ported from the console's Notify matrix (the discovery profile's Schedule &
 * Notify step, NotifyGrid.jsx, 2026-10-15).
 *
 * @example
 * ```tsx
 * <TableCheckCell checked={on} label="Run failure · Email" onCheckedChange={setOn} />
 * ```
 */
const TableCheckCell = forwardRef<HTMLTableCellElement, TableCheckCellProps>(
  function TableCheckCell(
    { checked, label, onCheckedChange, disabled = false, className, ...props },
    ref
  ) {
    const id = useId();
    return (
      <td
        ref={ref}
        data-slot="table-check-cell"
        className={cn(tableCellVariants({ align: 'center' }), className)}
        {...props}
      >
        {/* the square: 28, so a press anywhere near the box lands on it; the label hands the click to the box */}
        <label
          htmlFor={id}
          className={cn(
            'mdt-inline-flex mdt-h-7 mdt-w-7 mdt-cursor-pointer mdt-items-center mdt-justify-center mdt-align-middle',
            disabled && 'mdt-cursor-not-allowed'
          )}
        >
          <Checkbox
            id={id}
            /* the light edge while empty, as the row-selection box wears it (TableSelectionCell) */
            className="data-[state=unchecked]:mdt-border-neutral-40"
            checked={checked}
            disabled={disabled}
            aria-label={label}
            onCheckedChange={(next) => {
              if (!disabled) onCheckedChange?.(next === true);
            }}
          />
        </label>
      </td>
    );
  }
);
TableCheckCell.displayName = 'TableCheckCell';

/**
 * A heading. Sortable ones sort on click. Movable ones show a grip and a "⋯"
 * menu on hover; resizable ones carry a handle on their right boundary that
 * drags, or moves 16px per arrow key.
 */
const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  {
    className,
    columnKey,
    label,
    width,
    minWidth = TABLE_COLUMN_MIN,
    frozen,
    frozenEdge = false,
    align = 'left',
    sortable = false,
    sort = null,
    onSort,
    movable = false,
    onGripPointerDown,
    onGripMove,
    menu,
    glyph,
    filtered = false,
    dragging = false,
    resizable = false,
    onResize,
    onBoundaryHover,
    style,
    children,
    ...props
  },
  ref
) {
  const [menuOpen, setMenuOpen] = useState(false);
  const startX = useRef(0);
  const startW = useRef(width);
  const moved = useRef(false);

  const sortKey = (e: KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSort?.();
    }
  };
  const gripKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      onGripMove?.(e.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  const rzDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    startX.current = e.clientX;
    startW.current = width;
    moved.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const rzMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 1) moved.current = true;
    onResize?.(clampWidth(startW.current + dx, minWidth), false);
  };
  const rzUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId);
    if (moved.current) onResize?.(width, true);
  };
  const rzKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 16 : e.key === 'ArrowLeft' ? -16 : 0;
    if (step) onResize?.(clampWidth(width + step, minWidth), true);
    else if (e.key === 'Home') onResize?.(minWidth, true);
    else if (e.key === 'End') onResize?.(TABLE_COLUMN_MAX, true);
    else return;
    e.preventDefault();
  };

  return (
    <th
      ref={ref}
      scope="col"
      data-key={columnKey}
      data-movable={movable}
      data-sortable={sortable}
      data-filtered={filtered || undefined}
      data-dragging={dragging || undefined}
      data-open={menuOpen || undefined}
      aria-sort={sort ? (sort === 'asc' ? 'ascending' : 'descending') : undefined}
      className={cn(
        tableHeadVariants({ frozen: frozen !== undefined, align }),
        frozenEdge && 'tbl-frozen-edge',
        className
      )}
      style={{ ...style, width, left: frozen }}
      {...props}
    >
      {movable && (
        <button
          type="button"
          className="tbl-grip mdt-absolute mdt-left-4 mdt-top-3 mdt-h-4 mdt-w-3.5 mdt-cursor-grab mdt-items-center mdt-justify-center mdt-rounded-sm mdt-border-0 mdt-bg-transparent mdt-p-space-0 mdt-text-neutral-40 active:mdt-cursor-grabbing"
          aria-label={`Move column ${label}. Arrow keys move it one place`}
          onPointerDown={onGripPointerDown}
          onKeyDown={gripKey}
        >
          <Icon name="grip-vertical" size={14} />
        </button>
      )}
      <span
        className={cn(
          'tbl-hcell mdt-inline-flex mdt-max-w-full mdt-items-center',
          sortable && 'mdt-cursor-pointer'
        )}
        {...(sortable
          ? {
              role: 'button',
              tabIndex: 0,
              'aria-label': `Sort by ${label}`,
              onClick: onSort,
              onKeyDown: sortKey,
            }
          : {})}
      >
        {glyph && (
          <span className="tbl-glyph mdt-mr-space-200 mdt-inline-flex mdt-w-3.5 mdt-justify-center mdt-text-neutral-90 [&_svg]:mdt-size-3.5">
            {glyph}
          </span>
        )}
        {/* the name is the one thing that gives way under the pointer (table.css: the box ends 20 before the ⋯) */}
        <span className="tbl-label mdt-min-w-0 mdt-overflow-hidden mdt-text-ellipsis mdt-whitespace-nowrap">
          {children ?? label}
        </span>
        {sortable && (
          <span
            className="tbl-sortmark mdt-ml-space-200 mdt-text-azure-60 [&_svg]:mdt-size-3"
            aria-hidden="true"
          >
            <Icon name="arrow-up" size={12} />
          </span>
        )}
      </span>
      {movable && menu && (
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="tbl-more mdt-absolute mdt-right-2 mdt-top-2.5 mdt-h-5 mdt-w-5 mdt-items-center mdt-justify-center mdt-rounded-md mdt-border-0 mdt-bg-transparent mdt-p-space-0 mdt-text-neutral-90"
              aria-label={`Options for ${label}`}
            >
              <Icon name="more-horizontal" size={14} />
            </button>
          </DropdownMenuTrigger>
          {/* every ⋯ action menu is at least 224 wide (Pranjal, 2026-10-27: "increase the width by a little bit"), the
              heading's as the row's; the floor, not the width (2026-10-09): a long item widens the menu, as the row menu does */}
          <DropdownMenuContent align="end" className="mdt-min-w-56">
            {menu}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {resizable && (
        <div
          /* INSIDE its own heading (2026-09-13): every heading is sticky with a
           * z-index, so a handle that straddled the boundary had its far half
           * painted over by the next heading and only a sliver could be grabbed.
           * Twelve pixels ending at the boundary line, all of them the heading's. */
          className="tbl-rz mdt-absolute mdt-right-0 mdt-top-0 mdt-z-[5] mdt-h-10 mdt-w-3 mdt-cursor-col-resize"
          role="slider"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label={`Resize ${label}`}
          aria-valuenow={width}
          aria-valuemin={minWidth}
          aria-valuemax={TABLE_COLUMN_MAX}
          onPointerDown={rzDown}
          onPointerMove={rzMove}
          onPointerUp={rzUp}
          onKeyDown={rzKey}
          onPointerEnter={() => onBoundaryHover?.(true)}
          onPointerLeave={() => onBoundaryHover?.(false)}
        />
      )}
      <TableNick />
    </th>
  );
});
TableHead.displayName = 'TableHead';

function clampWidth(w: number, min: number): number {
  return Math.max(min, Math.min(TABLE_COLUMN_MAX, Math.round(w)));
}

/** The first cell of a row: its number at rest, a checkbox on hover, focus, or once anything is picked. */
function TableSelectionCell({
  index,
  selected,
  inert = false,
  label,
  onToggle,
  frozen = 0,
}: TableSelectionCellProps) {
  return (
    <td
      className={cn(
        tableCellVariants({ frozen: true, align: 'center' }),
        'tbl-sel mdt-w-[60px] !mdt-px-space-0'
      )}
      style={{ left: frozen }}
    >
      <span className="tbl-rowsel mdt-inline-flex mdt-h-5 mdt-w-full mdt-items-center mdt-justify-center">
        {/* The cell's own ink, like every other column (Pranjal, 2026-10-15: "serial number ... should have a dark
            color atleast" and "all columns should have same color text"); it was the faint grey, 2.65:1 on white. */}
        <span className="tbl-num mdt-font-medium" aria-hidden={!inert}>
          {index}
        </span>
        {!inert && (
          <Checkbox
            className="tbl-cb data-[state=unchecked]:mdt-border-neutral-40"
            checked={selected}
            tabIndex={-1}
            aria-label={`Select ${label}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggle(e.shiftKey);
            }}
          />
        )}
      </span>
    </td>
  );
}

/** A plain row number, for a table without selection: it never becomes a checkbox. Hide it from the Columns panel. */
function TableNumberCell({ index, frozen = 0 }: TableNumberCellProps) {
  return (
    <td
      className={cn(
        tableCellVariants({ frozen: true, align: 'center' }),
        'tbl-sel mdt-w-[60px] !mdt-px-space-0'
      )}
      style={{ left: frozen }}
    >
      <span className="tbl-rownum mdt-inline-flex mdt-h-5 mdt-w-full mdt-items-center mdt-justify-center">
        {/* The cell's own ink at full strength - an inert row's too, whose other columns are not dimmed either. */}
        <span className="tbl-num mdt-font-medium">{index}</span>
      </span>
    </td>
  );
}

/**
 * The heading over the row numbers.
 *
 * It shows a hash. It used to show NOTHING, which read as a column somebody
 * forgot to label — and left the numbers underneath with no name, so nobody
 * could say which column they meant. (Pranjal, 2026-09-11.)
 */
/**
 * THE NICK: the 16px mark at a heading's right edge (Pranjal, 2026-09-11:
 * "we just need that nick"). It is drawn on EVERY heading, identically,
 * whether or not that boundary can be dragged — "it might work for some, might
 * not, but it will look the same." The resize handle is a separate, invisible
 * thing that sits over it only where resizing is allowed.
 */
function TableNick() {
  return (
    <span
      className="tbl-nick mdt-pointer-events-none mdt-absolute mdt-right-0 mdt-top-3 mdt-h-4 mdt-w-px mdt-bg-neutral-30"
      aria-hidden="true"
    />
  );
}

function TableNumberHead({ frozen = 0 }: TableNumberHeadProps) {
  return (
    <th
      scope="col"
      aria-label="Row number"
      className={cn(
        tableHeadVariants({ frozen: true, align: 'center' }),
        'mdt-w-[60px] !mdt-px-space-0'
      )}
      style={{ left: frozen, width: TABLE_GUTTER }}
    >
      <span aria-hidden="true">#</span>
      <TableNick />
    </th>
  );
}

/**
 * The header's checkbox: it selects this page, and only this page. The small
 * chevron that hung off its right edge and opened the "Choose what to select"
 * popover (this page / all matching / a number) went on 2026-09-26 (Pranjal),
 * here and in the bulk bar alike. The box keeps its slot and its geometry.
 */
function TableSelectAll({ state, onToggle, frozen = 0 }: TableSelectAllProps) {
  return (
    <th
      scope="col"
      className={cn(
        tableHeadVariants({ frozen: true, align: 'center' }),
        'mdt-w-[60px] !mdt-px-space-0'
      )}
      style={{ left: frozen, width: TABLE_GUTTER }}
    >
      <span className="tbl-selall mdt-inline-flex mdt-items-center mdt-justify-center">
        <Checkbox
          className="data-[state=unchecked]:mdt-border-neutral-40"
          checked={state === 'all' ? true : state === 'some' ? 'indeterminate' : false}
          onCheckedChange={onToggle}
          aria-label="Select all on this page"
        />
      </span>
      <TableNick />
    </th>
  );
}

/**
 * THE LEAD COLUMN — one 60px slot with two occupants (Pranjal, 2026-09-11).
 *
 * A table that can act on many rows at once puts a checkbox here. A table that
 * cannot puts the row number, under a hash. Same slot, same width, same
 * alignment, so a page that later grows bulk actions changes nothing about its
 * columns and a page that loses them leaves no hole.
 *
 * The PAGE does not choose which. It says whether it has bulk actions and this
 * draws the right one — which is the whole reason it is one component and not
 * two the caller has to pick between and keep in step.
 */
function TableLeadHead({
  selectable = false,
  state = 'none',
  onToggle,
  frozen = 0,
}: {
  /** Does this table act on many rows at once? */
  selectable?: boolean | undefined;
  state?: TableSelectAllProps['state'] | undefined;
  onToggle?: (() => void) | undefined;
  frozen?: number | undefined;
}) {
  if (!selectable || onToggle === undefined) {
    return <TableNumberHead frozen={frozen} />;
  }
  return <TableSelectAll state={state} onToggle={onToggle} frozen={frozen} />;
}

/** The lead cell: a checkbox where the table selects, the row number where it does not. */
function TableLeadCell({
  index,
  label,
  selectable = false,
  selected = false,
  onToggle,
  inert = false,
  frozen = 0,
}: {
  index: number;
  /** Who the checkbox is for: "Sarah Johnson" is spoken as "Select Sarah Johnson". Only read when selectable. */
  label?: string | undefined;
  selectable?: boolean | undefined;
  selected?: boolean | undefined;
  onToggle?: ((extend: boolean) => void) | undefined;
  inert?: boolean | undefined;
  frozen?: number | undefined;
}) {
  if (!selectable || onToggle === undefined) {
    return <TableNumberCell index={index} inert={inert} frozen={frozen} />;
  }
  return (
    <TableSelectionCell
      index={index}
      label={label ?? `row ${String(index)}`}
      selected={selected}
      onToggle={onToggle}
      inert={inert}
      frozen={frozen}
    />
  );
}

/** The blank 60px tail that soaks up leftover width. */
function TableTailCell({ head = false }: { head?: boolean }) {
  return head ? (
    <th
      scope="col"
      className={cn(tableHeadVariants({}), '!mdt-px-space-0')}
      style={{ width: TABLE_GUTTER }}
      aria-hidden="true"
    />
  ) : (
    <td className={cn(tableCellVariants({}), '!mdt-px-space-0')} aria-hidden="true" />
  );
}

export type { ReactNode };
export {
  Table,
  TableMorphContext,
  TableViewport,
  TableColGroup,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableGroupRow,
  TableCheckCell,
  TableHead,
  TableSelectionCell,
  TableLeadHead,
  TableLeadCell,
  TableSelectAll,
  TableNumberCell,
  TableNumberHead,
  TableTailCell,
};
