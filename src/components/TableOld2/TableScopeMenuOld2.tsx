import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils';
import { Popover, PopoverAnchor, PopoverContent } from '../Popover';
import type { TableScopeMenuOld2Props, TableSelectionScopeOld2 } from './TableOld2.types';

const fmt = (n: number) => n.toLocaleString('en-US');

/**
 * What a select-all should take: this page, every row that matches, or a
 * number you type. Opened from the header chevron and from the bulk bar's count.
 */
function TableScopeMenuOld2({
  open,
  onOpenChange,
  anchor,
  pageCount,
  allCount,
  noun,
  onApply,
}: TableScopeMenuOld2Props) {
  const [choice, setChoice] = useState<TableSelectionScopeOld2>('page');
  const [custom, setCustom] = useState('100');
  const anchorRef = useRef<HTMLElement | null>(anchor);
  anchorRef.current = anchor;
  useEffect(() => {
    if (open) setChoice('page');
  }, [open]);

  const options: { value: TableSelectionScopeOld2; label: string; count: number | null }[] = [
    { value: 'page', label: 'Select this page', count: pageCount },
    { value: 'all', label: `Select all ${noun}`, count: allCount },
    { value: 'custom', label: 'Custom', count: null },
  ];
  const apply = () => {
    const n =
      choice === 'page'
        ? pageCount
        : choice === 'all'
          ? allCount
          : Math.min(allCount, Math.max(0, parseInt(custom, 10) || 0));
    onApply(choice, n);
    onOpenChange(false);
  };

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverAnchor virtualRef={anchorRef} />
      <PopoverContent
        align="start"
        sideOffset={6}
        className="mdt-w-[252px] mdt-rounded-xl mdt-p-space-300"
        aria-label="Choose what to select"
      >
        <div role="radiogroup" className="mdt-flex mdt-flex-col">
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={choice === o.value}
              onClick={() => {
                setChoice(o.value);
              }}
              className="mdt-flex mdt-min-h-8 mdt-items-center mdt-gap-space-250 mdt-rounded-md mdt-border-0 mdt-bg-transparent mdt-px-space-100 mdt-text-left mdt-text-[13px] mdt-font-medium mdt-text-neutral-130 hover:mdt-bg-neutral-10 dark:mdt-text-neutral-10 dark:hover:mdt-bg-neutral-130"
            >
              <span
                className={cn(
                  'mdt-inline-flex mdt-h-4 mdt-w-4 mdt-shrink-0 mdt-items-center mdt-justify-center mdt-rounded-full mdt-border mdt-border-solid',
                  choice === o.value
                    ? 'mdt-border-neutral-150 after:mdt-block after:mdt-h-2 after:mdt-w-2 after:mdt-rounded-full after:mdt-bg-neutral-150 after:mdt-content-[""]'
                    : 'mdt-border-neutral-40 dark:mdt-border-neutral-90'
                )}
                aria-hidden="true"
              />
              <span>{o.label}</span>
              {o.count !== null ? (
                <span className="mdt-ml-auto mdt-rounded-full mdt-bg-neutral-10 mdt-px-space-200 mdt-py-space-050 mdt-text-xs mdt-tabular-nums mdt-text-neutral-90 dark:mdt-bg-neutral-130 dark:mdt-text-neutral-40">
                  {fmt(o.count)}
                </span>
              ) : (
                choice === 'custom' && (
                  <input
                    className="mdt-ml-auto mdt-h-7 mdt-w-16 mdt-rounded-md mdt-border mdt-border-solid mdt-border-neutral-30 mdt-bg-background mdt-px-space-200 mdt-text-[13px] mdt-text-neutral-130 mdt-outline-none focus:mdt-border-neutral-90 dark:mdt-border-neutral-110 dark:mdt-text-neutral-10"
                    value={custom}
                    inputMode="numeric"
                    aria-label="How many"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    onChange={(e) => {
                      setCustom(e.target.value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') apply();
                    }}
                  />
                )
              )}
            </button>
          ))}
        </div>
        <div className="mdt-mt-space-250 mdt-flex mdt-justify-end mdt-gap-space-200 mdt-border-t mdt-border-solid mdt-border-divider mdt-pt-space-250 dark:mdt-border-neutral-120">
          <button
            type="button"
            className="mdt-h-8 mdt-rounded-lg mdt-border-0 mdt-bg-transparent mdt-px-space-300 mdt-text-[13px] mdt-font-semibold mdt-text-neutral-90 hover:mdt-bg-neutral-10 dark:mdt-text-neutral-40 dark:hover:mdt-bg-neutral-130"
            onClick={() => {
              onOpenChange(false);
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            className="mdt-h-8 mdt-rounded-lg mdt-border-0 mdt-bg-neutral-150 mdt-px-space-300 mdt-text-[13px] mdt-font-semibold mdt-text-white dark:mdt-bg-neutral-10 dark:mdt-text-neutral-150"
            onClick={apply}
          >
            Apply
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { TableScopeMenuOld2 };
