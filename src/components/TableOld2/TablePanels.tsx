import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/utils';
import { Checkbox } from '../Checkbox';
import { Icon } from '../Icon';
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from '../Popover';

export interface TableColumnsPanelColumnOld2 {
  key: string;
  label: string;
  hidden: boolean;
}

export interface TableColumnsPanelOld2Props {
  /** The control that opens the panel, usually a ToolbarButton. */
  trigger: ReactNode;
  /** Columns in display order, hidden ones included. */
  columns: TableColumnsPanelColumnOld2[];
  /** Labels of the columns nobody can hide: Name on Users. Shown first, ticked and dimmed. */
  locked?: string[];
  onToggle: (key: string) => void;
  onHideAll: () => void;
  onShowAll: () => void;
  onReset: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const PANEL = 'mdt-w-[264px] mdt-rounded-xl mdt-px-space-350 mdt-pb-space-250 mdt-pt-space-400';
const ROW =
  'mdt-flex mdt-min-h-[34px] mdt-w-full mdt-items-center mdt-gap-space-250 mdt-rounded-md mdt-border-0 mdt-bg-transparent mdt-px-space-100 mdt-text-left mdt-text-[13px] mdt-font-medium mdt-text-neutral-130 dark:mdt-text-neutral-10 hover:mdt-bg-neutral-10 dark:hover:mdt-bg-neutral-130';
const SECTION =
  'mdt-mb-space-050 mdt-mt-space-250 mdt-flex mdt-min-h-6 mdt-items-center mdt-justify-between mdt-text-xs mdt-font-medium mdt-text-neutral-90 dark:mdt-text-neutral-40';
const LINK =
  'mdt-rounded-md mdt-border-0 mdt-bg-transparent mdt-px-space-150 mdt-py-space-050 mdt-text-[13px] mdt-font-medium mdt-text-neutral-130 dark:mdt-text-neutral-10 hover:mdt-bg-neutral-10 dark:hover:mdt-bg-neutral-130 -mdt-mr-space-150';

function Search({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <label className="mdt-mb-space-300 mdt-flex mdt-h-8 mdt-items-center mdt-gap-space-200 mdt-rounded-lg mdt-border mdt-border-solid mdt-border-neutral-30 mdt-px-space-250 mdt-text-muted-foreground focus-within:mdt-border-neutral-90 dark:mdt-border-neutral-110">
      <Icon name="search" size={14} />
      <input
        className="mdt-min-w-0 mdt-flex-1 mdt-border-0 mdt-bg-transparent mdt-text-[13px] mdt-text-neutral-130 mdt-outline-none placeholder:mdt-text-muted-foreground dark:mdt-text-neutral-10"
        placeholder="Search"
        aria-label={label}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
      />
    </label>
  );
}

/**
 * The Columns panel behind the toolbar's Columns button: search, Shown and
 * Hidden groups, Hide all, Show all, Reset. Locked columns are ticked and dimmed.
 */
function TableColumnsPanelOld2({
  trigger,
  columns,
  locked = [],
  onToggle,
  onHideAll,
  onShowAll,
  onReset,
  open,
  onOpenChange,
}: TableColumnsPanelOld2Props) {
  const [q, setQ] = useState('');
  const match = (label: string) => label.toLowerCase().includes(q.trim().toLowerCase());
  const shown = columns.filter((c) => !c.hidden && match(c.label));
  const hidden = columns.filter((c) => c.hidden && match(c.label));
  return (
    <Popover {...(open !== undefined ? { open } : {})} {...(onOpenChange ? { onOpenChange } : {})}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent align="end" sideOffset={6} className={PANEL} aria-label="Columns">
        <div className="mdt-mb-space-250 mdt-flex mdt-items-center mdt-justify-between">
          <span className="mdt-text-base mdt-font-semibold mdt-text-neutral-130 dark:mdt-text-neutral-10">
            Columns
          </span>
          <button type="button" className={LINK} onClick={onReset}>
            Reset
          </button>
        </div>
        <Search value={q} onChange={setQ} label="Search columns" />
        <div className={SECTION}>
          <span>Shown in table</span>
          <button type="button" className={LINK} onClick={onHideAll}>
            Hide all
          </button>
        </div>
        {locked.filter(match).map((label) => (
          <div
            key={label}
            className={cn(ROW, 'mdt-cursor-default hover:mdt-bg-transparent')}
            aria-disabled="true"
          >
            <span className="mdt-flex-1">{label}</span>
            <Checkbox
              checked
              disabled
              aria-label={`${label} is always shown`}
              className="mdt-border-neutral-40 data-[state=checked]:mdt-border-neutral-40 data-[state=checked]:mdt-bg-neutral-50 dark:mdt-border-neutral-90"
            />
          </div>
        ))}
        {shown.map((c) => (
          <button
            key={c.key}
            type="button"
            className={ROW}
            onClick={() => {
              onToggle(c.key);
            }}
            aria-pressed="true"
          >
            <span className="mdt-flex-1">{c.label}</span>
            <Checkbox
              checked
              tabIndex={-1}
              aria-hidden="true"
              className="mdt-pointer-events-none mdt-border-neutral-40 dark:mdt-border-neutral-90"
            />
          </button>
        ))}
        {hidden.length > 0 && (
          <>
            <div className={cn(SECTION, 'mdt-mt-space-300')}>
              <span>Hidden in table</span>
              <button type="button" className={LINK} onClick={onShowAll}>
                Show all
              </button>
            </div>
            {hidden.map((c) => (
              <button
                key={c.key}
                type="button"
                className={ROW}
                onClick={() => {
                  onToggle(c.key);
                }}
                aria-pressed="false"
              >
                <span className="mdt-flex-1">{c.label}</span>
                <Checkbox
                  checked={false}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="mdt-pointer-events-none mdt-border-neutral-40 dark:mdt-border-neutral-90"
                />
              </button>
            ))}
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

export interface TableInsertPanelOld2Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The "+" button the panel hangs from. */
  anchor: HTMLElement | null;
  /** The heading the picked column will follow. */
  afterLabel: string;
  hidden: { key: string; label: string }[];
  onPick: (key: string) => void;
}

/** The insert-in-place panel: the same parts as the Columns panel, listing the hidden columns with a "+". */
function TableInsertPanelOld2({
  open,
  onOpenChange,
  anchor,
  afterLabel,
  hidden,
  onPick,
}: TableInsertPanelOld2Props) {
  const [q, setQ] = useState('');
  const anchorRef = useRef<HTMLElement | null>(anchor);
  anchorRef.current = anchor;
  const list = hidden.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverAnchor virtualRef={anchorRef} />
      <PopoverContent
        align="start"
        sideOffset={6}
        className={PANEL}
        aria-label={`Insert a column after ${afterLabel}`}
      >
        <div className="mdt-mb-space-250 mdt-text-base mdt-font-semibold mdt-text-neutral-130 dark:mdt-text-neutral-10">
          Insert a column
        </div>
        <Search value={q} onChange={setQ} label="Search hidden columns" />
        <div className={SECTION}>
          <span>Hidden in table · goes after {afterLabel}</span>
        </div>
        {list.map((c) => (
          <button
            key={c.key}
            type="button"
            className={ROW}
            onClick={() => {
              onPick(c.key);
            }}
          >
            <span className="mdt-flex-1">{c.label}</span>
            <Icon name="plus" size={14} className="mdt-text-neutral-90 dark:mdt-text-neutral-40" />
          </button>
        ))}
        {list.length === 0 && (
          <div className="mdt-px-space-100 mdt-py-space-200 mdt-text-xs mdt-text-muted-foreground">
            Nothing hidden matches.
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

export { TableColumnsPanelOld2, TableInsertPanelOld2 };
