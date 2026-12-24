'use client';
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions -- the panel takes Enter from anywhere inside it */

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '@/utils';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/DropdownMenu';
import { SWITCH_BOXED, SWITCH_GLYPH } from './switchLook';
import { ValueField } from './ValueField';
import type {
  AdvancedFilterProps,
  FilterGroup,
  FilterItem,
  FilterJoin,
  FilterKey,
  FilterKeyType,
  FilterMatch,
  FilterRow,
  FilterValue,
} from './AdvancedFilter.types';

/**
 * AdvancedFilter - the "More filters" panel: rows of key · operator · value
 * that stack, and groups of them.
 *
 * Ruled by Pranjal on mocks/users/advanced-filter.html (2026-09-17 → 20) and
 * built into the Users list first; this is the same panel as a library part.
 *
 * ## What it does
 *
 * - The first row says **Where**; the second holds the one **And / Or** switch
 *   and every row after it follows. A page's quick filters are never keys in
 *   here.
 * - A key with a list of options always takes **many values**. Its value is
 *   the ValueField: at most two chips and a "+N" closed; open, one header line
 *   (a count, Select all and Clear) over the options.
 * - **Any or all is a switch docked in the front of the value field**
 *   (Nikhil, 2026-12-11: "It moves inside the value field, at the front, the
 *   way a phone number field holds its country code, and it becomes a
 *   one-click switch in place of a dropdown"). It shows when three things are
 *   true: the key is marked `many` (its entries hold several values at once:
 *   tags, teams), the operator is *is* or *is not*, and two or more values
 *   are picked. It is the And / Or switch of the second row without a box of
 *   its own (`switchLook`), it starts on **Any**, and one press turns it.
 *   Otherwise the value field is the plain field. Nothing is added to the row:
 *   it is Where · key · operator · values · the three-dot action. (This
 *   replaces the All / Any field of 2026-12-09, which arrived beside the value
 *   once two were picked, made the panel a column wider, showed on every key
 *   with options and started on All for *is* on a `many` key.) The choice is
 *   the row's `match`, as it was: it is dropped when fewer than two values are
 *   left, when the operator stops taking values and when the key changes.
 * - **is empty / is not empty** take no value: the value control is not drawn.
 * - A key is used **once**: a key another row holds is left out of a new row's
 *   key list. Add filter goes quiet when every key is in use, and until the row
 *   above it is complete.
 * - A row in the outer list ends in the **three-dot action**: Create group ·
 *   Remove (the only row clears instead). A **group** is the rules panel from
 *   the Figma - neutral-10, corners 8, 12 in, no edge line - indented to the
 *   controls column, with the And / Or that joins it sitting *outside* in the
 *   prefix column, level with its header. Inside: its own Where and And / Or,
 *   its rows (each ending in the ✕, because removing is all a row can do in
 *   there) and its own Add filter; its action offers Ungroup and Remove group.
 *   One level deep.
 * - **Apply**, or Enter, hands the page a FilterValue; **Clear all** hands it
 *   the empty one. Escape, the ✕ in the header, Apply, Clear all and the door close the panel; a press
 *   outside does NOT (Pranjal, 2026-09-26) - the panel is a place of work, so the press is swallowed and
 *   the panel wears a soft halo for a second to say "finish or close me" (2026-09-27: a 4px wash of
 *   `--mdt-nudge` at 12%, the edge unchanged; the first press starts the second, a press during it is
 *   swallowed but does not restart it).
 * - **Inside the panel** (Pranjal's "H", 2026-09-27): a value in a field wears the reading ink; the
 *   labels - Where, the group's GROUP - stay at neutral-90 (2026-10-10). Add filter is a plain text action with a plus
 *   (the Button's ghost look); Clear all stays outline, Apply stays primary.
 *
 * ## Where it sits
 *
 * The panel is positioned absolutely under its door: wrap the door and the
 * panel in one `relative inline-flex` element and it hangs 40 below the
 * door's top, on the door's left edge. It lays itself one layer under the
 * dropdowns, so every field inside it opens above it.
 *
 * ## Applying it
 *
 * `applyAdvanced(rows, value, keys)` filters a list; `countConditions(value)`
 * is the number for the door.
 */

export const OPERATORS: Record<FilterKeyType, readonly (readonly [string, string])[]> = {
  text: [
    ['is', 'is'],
    ['isnot', 'is not'],
    ['contains', 'contains'],
    ['starts', 'starts with'],
    ['empty', 'is empty'],
    ['notempty', 'is not empty'],
  ],
  pick: [
    ['is', 'is'],
    ['isnot', 'is not'],
    ['empty', 'is empty'],
    ['notempty', 'is not empty'],
  ],
  date: [
    ['on', 'is on'],
    ['before', 'is before'],
    ['after', 'is after'],
    ['within', 'within the last'],
    ['empty', 'is empty'],
  ],
};

const NO_VALUE = new Set(['empty', 'notempty']);

/* unknown → text, without ever stringifying an object */
const isNil = (v: unknown): v is null | undefined => v === null || v === undefined;
const str = (v: unknown): string =>
  typeof v === 'string'
    ? v
    : typeof v === 'number' || typeof v === 'boolean'
      ? String(v)
      : v instanceof Date
        ? v.toISOString()
        : '';

export const EMPTY_FILTER: FilterValue = { join: 'and', rows: [] };

export const isGroup = (it: FilterItem | undefined): it is FilterGroup =>
  /* `in` rather than reading `.group`: a row has no such property at all, so a
   * bare read returns `undefined` and the signature promises a boolean. It is
   * also the check TypeScript narrows on, so no cast is needed. */
  !!it && 'group' in it;

const blank = (): FilterRow => ({ key: null, op: null, value: null });
const newGroup = (rows: FilterRow[]): FilterGroup => ({
  group: true,
  join: 'and',
  rows: rows.length ? rows : [blank()],
});
const cloneItem = (it: FilterItem): FilterItem =>
  isGroup(it) ? { group: true, join: it.join, rows: it.rows.map((r) => ({ ...r })) } : { ...it };

const hasValue = (v: unknown): boolean =>
  Array.isArray(v) ? v.length > 0 : !isNil(v) && str(v).trim() !== '';
const isRowComplete = (r: FilterRow | undefined): boolean =>
  !!r && !!r.key && !!r.op && (NO_VALUE.has(r.op) || hasValue(r.value));

/** A row is complete with a key, an operator and a value (or an operator that needs none); a group when every row in it is. */
export const isComplete = (it: FilterItem | undefined): boolean =>
  isGroup(it) ? it.rows.length > 0 && it.rows.every(isRowComplete) : isRowComplete(it);

/** What counts: complete rows, and groups with their complete rows. A group with none is nothing. */
export const liveItems = (filter: FilterValue | undefined): FilterItem[] =>
  (filter?.rows ?? [])
    .map((it) => (isGroup(it) ? { ...it, rows: it.rows.filter(isRowComplete) } : it))
    .filter((it) => (isGroup(it) ? it.rows.length > 0 : isRowComplete(it)));

/** The number the door shows: a group's rows count one each. */
export const countConditions = (filter: FilterValue | undefined): number =>
  liveItems(filter).reduce((n, it) => n + (isGroup(it) ? it.rows.length : 1), 0);

const asDate = (v: unknown): Date | null =>
  v instanceof Date ? v : typeof v === 'string' || typeof v === 'number' ? new Date(v) : null;
const dayStart = (d: Date): number =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
const text = (v: unknown): string => str(v).toLowerCase();

const listOf = (v: unknown): unknown[] =>
  Array.isArray(v) ? (v as unknown[]) : isNil(v) || v === '' ? [] : [v];

/**
 * The match a row has while nobody has chosen one: **Any**, for every key and every operator (Nikhil, 2026-12-11:
 * "Default is Any", and again in his second brief: "It resets to Any"). In 2.5.0 it was All for *is* on a `many`
 * key, so a row saved there without a `match` of its own was read as All and is read as Any now; a row that
 * carries its `match` keeps its meaning. The arguments stay so the name keeps its shape.
 */
export const defaultMatch = <Row,>(_def?: FilterKey<Row>, _op?: string | null): FilterMatch =>
  'any';

/** Can this row be asked for All: a key whose entries hold several values at once, under is / is not. */
const offersMatch = <Row,>(def: FilterKey<Row> | undefined, op: string | null): boolean =>
  def?.type === 'pick' && !!def.many && (op === 'is' || op === 'isnot');

/**
 * Does the row show the Any / All switch - the three conditions: the key offers it (`many`), the operator takes
 * values (is / is not), and two or more are picked. In 2.5.0 this was true of every key with a list of
 * options; a key whose entries hold one value has no match now.
 */
export const showsMatch = <Row,>(r: FilterRow, keys: FilterKey<Row>[]): boolean =>
  offersMatch(
    keys.find((k) => k.id === r.key),
    r.op
  ) && listOf(r.value).length > 1;

/* WHAT THE FILTER MEANS on a key whose entries hold SEVERAL values at once (Nikhil, 2026-12-11):
 *   is + Any      the entry has at least one of the selected values
 *   is + All      the entry has every one of the selected values
 *   is not + Any  the entry has none of the selected values
 *   is not + All  the entry does not have every one of the selected values */
const matchList = (raw: unknown, r: FilterRow, all: boolean): boolean => {
  const have = listOf(raw).map(text);
  if (r.op === 'empty') return have.length === 0;
  if (r.op === 'notempty') return have.length > 0;
  if (r.op !== 'is' && r.op !== 'isnot') return true;
  const picked = listOf(r.value).map(text);
  const hit =
    picked.length > 0 &&
    (all ? picked.every((p) => have.includes(p)) : picked.some((p) => have.includes(p)));
  return r.op === 'is' ? hit : !hit;
};

/* an entry that holds ONE value, against the picked ones: always any of them. It has no match - one value could be
 * all of two only if they were the same - so a `match` such a row carries is not read. */
const hitsOne = (low: string, v: unknown): boolean =>
  Array.isArray(v) ? (v as unknown[]).map(text).includes(low) : low === text(v);

/** Does one row of a list pass one condition? */
export function matchRow<Row>(
  row: Row,
  r: FilterRow,
  keys: FilterKey<Row>[],
  now: Date = new Date()
): boolean {
  const def = keys.find((k) => k.id === r.key);
  if (!def || !r.op) return true;
  const raw: unknown = def.get ? def.get(row) : (row as unknown as Record<string, unknown>)[def.id];
  const v = r.value;
  if (def.type === 'pick' && def.many)
    return matchList(raw, r, (r.match ?? defaultMatch(def, r.op)) === 'all');
  const s = str(raw);
  const empty = isNil(raw) || s === '';
  if (r.op === 'empty') return empty;
  if (r.op === 'notempty') return !empty;
  if (def.type === 'date') {
    const d = asDate(raw);
    if (!d || Number.isNaN(d.getTime())) return false;
    if (r.op === 'within') {
      const days = Number(v ?? 0);
      return (
        now.getTime() - d.getTime() <= days * 86400000 && d.getTime() <= now.getTime() + 86400000
      );
    }
    const picked = asDate(v);
    if (!picked || Number.isNaN(picked.getTime())) return true;
    const a = dayStart(d);
    const b = dayStart(picked);
    if (r.op === 'on') return a === b;
    if (r.op === 'before') return a < b;
    if (r.op === 'after') return a > b;
    return true;
  }
  const low = s.toLowerCase();
  /* a key with a list of options holds MANY picked values: any of them */
  const many = Array.isArray(v) ? (v as unknown[]).map(text) : null;
  switch (r.op) {
    case 'is':
      return hitsOne(low, v);
    case 'isnot':
      return !hitsOne(low, v);
    case 'contains':
      return low.includes(text(v));
    case 'starts':
      return low.startsWith(text(v));
    case 'any':
      return (many ?? [text(v)]).includes(low);
    default:
      return true;
  }
}

/* a group answers by its own join */
const matchItem = <Row,>(row: Row, it: FilterItem, keys: FilterKey<Row>[]): boolean =>
  isGroup(it)
    ? it.join === 'or'
      ? it.rows.some((r) => matchRow(row, r, keys))
      : it.rows.every((r) => matchRow(row, r, keys))
    : matchRow(row, it, keys);

/** The list, filtered. An empty filter returns it whole. */
export function applyAdvanced<Row>(
  rows: Row[],
  filter: FilterValue | undefined,
  keys: FilterKey<Row>[]
): Row[] {
  const live = liveItems(filter);
  if (!filter || !live.length) return rows;
  return rows.filter((row) =>
    filter.join === 'or'
      ? live.some((it) => matchItem(row, it, keys))
      : live.every((it) => matchItem(row, it, keys))
  );
}

/* ── the panel ── */

/* the outer row: prefix 64 (the switch is 8 in, as the Figma's And Or btn) · key 160 · operator 140 · value 298 · the action 28.
 * THE VALUE IS 298, NOT THE FIGMA'S 206 (2026-12-11): the closed field holds the Any / All switch, two chips and a
 * "+N", which 206 cuts to one short chip. 298 is the room the value had while the All / Any field stood beside it
 * (206 + 8 + 84), so the panel is the 748 it grew to then - and stays there, whatever is picked. (The ValueField
 * counts its own room, so it also holds at 206: fewer chips, a larger "+N".) */
const OUTER =
  'mdt-grid mdt-grid-cols-[64px_160px_140px_298px_28px] mdt-items-center mdt-gap-space-200 [&>*]:mdt-min-w-0';
/* a row inside a group, 12 in from a panel that starts at the key column: the widest key and value still read whole */
const INNER =
  'mdt-grid mdt-grid-cols-[64px_146px_106px_248px_28px] mdt-items-center mdt-gap-space-200 [&>*]:mdt-min-w-0';
/* a group in the outer list: the join outside, the panel from the key column on */
const GWRAP = 'mdt-grid mdt-grid-cols-[64px_1fr] mdt-items-start mdt-gap-space-200';
/* THE PANEL NEVER RUNS OFF THE PAGE (Pranjal, 2026-09-27: "provide a scroll with max length, right now it was going
 * out of page"): its height is capped to the room under it - the viewport's bottom less PANEL_GAP - and never below
 * PANEL_MIN; the header and the footer stay where they are and the rows scroll inside ([data-scroll]). */
const PANEL_GAP = 16;
const PANEL_MIN = 240;
/* THE INK INSIDE THE PANEL (Pranjal's "H", 2026-09-27): a value in a field wears the reading ink. The labels - Where, the
 * group's GROUP - stay at neutral-90 (Pranjal, 2026-10-10: the darker label 2.0.0 shipped is kept; it was one step back,
 * neutral-70, before). */
const LABEL_INK = 'mdt-text-neutral-90';
const PRE = cn(
  'mdt-inline-flex mdt-h-8 mdt-items-center mdt-px-space-050 mdt-text-size-body mdt-font-medium',
  LABEL_INK
);
/* the And / Or switch: a 32 chip, 8 in, with the exchange glyph. Its look lives in `switchLook`, which the Any / All
 * switch docked in a value field shares - the same classes this constant always held, moved, not changed. */
const SWITCH = SWITCH_BOXED;
/* the 28 box: the ✕ and the three-dot action share the close button's treatment */
const BOX = cn(
  'mdt-inline-flex mdt-h-7 mdt-w-7 mdt-shrink-0 mdt-cursor-pointer mdt-items-center mdt-justify-center mdt-rounded-[6px] mdt-border-0 mdt-bg-transparent mdt-p-space-0',
  'mdt-text-neutral-90 mdt-transition-colors hover:mdt-bg-neutral-20 hover:mdt-text-primary',
  'focus-visible:mdt-shadow-[0_0_0_1px_hsl(var(--mdt-primary)),0_0_0_4px_hsl(var(--mdt-primary)/0.08)] focus-visible:mdt-outline-none',
  'data-[state=open]:mdt-bg-neutral-20 data-[state=open]:mdt-text-primary'
);
/* a value the panel's fields hold reads in the reading ink (Pranjal's "H"): set here, on the panel's own field classes,
 * on purpose - the Select and the Input ship neutral-90 and whether that changes platform-wide is his call. The
 * placeholder stays faint (the field's own data-[placeholder] / placeholder: rule, a variant this does not touch). */
const VALUE_INK = 'mdt-text-neutral-130';
/* a long value or placeholder reads from the left on one line and ends in an ellipsis: the field's value sits in a flex
 * child that would not shrink, and a button centres its text by default */
const SELECT_FIX = cn(
  'mdt-text-left',
  VALUE_INK,
  '[&>span:first-child]:mdt-min-w-0 [&>span:first-child]:mdt-flex-1 [&>span:first-child]:mdt-truncate [&>span:first-child]:mdt-text-left',
  '[&>span:first-child_span]:mdt-block [&>span:first-child_span]:mdt-truncate'
);
/* the typed value: text, days, a date */
const INPUT_FIX = VALUE_INK;

/* Where on the first row, the one switch on the second, the word after */
function Prefix({
  index,
  join,
  onToggle,
}: {
  index: number;
  join: FilterJoin;
  onToggle: () => void;
}) {
  if (index === 0)
    return (
      <span className={PRE} data-prefix="">
        Where
      </span>
    );
  if (index === 1) {
    return (
      <button
        type="button"
        className={SWITCH}
        title="Switch between And and Or"
        data-join=""
        onClick={onToggle}
      >
        {join === 'and' ? 'And' : 'Or'}
        <Icon name={SWITCH_GLYPH.name} size={SWITCH_GLYPH.size} aria-hidden />
      </button>
    );
  }
  return (
    <span className={PRE} data-prefix="">
      {join === 'and' ? 'And' : 'Or'}
    </span>
  );
}

type Action = readonly [
  label: string,
  icon: 'box-select' | 'corner-up-left' | 'trash-2',
  run: () => void,
  danger?: boolean,
];

/* the three-dot action: the 28 box with the menu under it. Not modal: a press elsewhere in the panel closes the menu
 * and lands where it was aimed, and the panel's own outside-press guard does not fire on it. */
function ActionMenu({ label, items }: { label: string; items: readonly Action[] }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button type="button" className={BOX} aria-label={label} title={label} data-action="">
          <Icon name="more-vertical" size={16} aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="mdt-w-[176px]">
        {items.map(([itemLabel, icon, run, danger]) => (
          <DropdownMenuItem
            key={itemLabel}
            className={danger ? 'mdt-text-red-60' : undefined}
            onSelect={run}
          >
            <Icon name={icon} size={14} aria-hidden />
            {itemLabel}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const pickedId = (v: unknown): string | null => {
  if (isNil(v) || v === '') return null;
  if (Array.isArray(v)) {
    const first: unknown = v[0];
    return isNil(first) ? null : str(first);
  }
  return str(v);
};

interface ControlsProps<Row> {
  r: FilterRow;
  keys: FilterKey<Row>[];
  keyOptions: { value: string; label: string }[];
  onPatch: (patch: Partial<FilterRow>) => void;
}

/* the three controls of a row: key, operator, value */
function Controls<Row>({ r, keys, keyOptions, onPatch }: ControlsProps<Row>) {
  const def = keys.find((k) => k.id === r.key);
  const ops = def ? OPERATORS[def.type] : [];
  const optionList =
    def?.type === 'pick'
      ? typeof def.options === 'function'
        ? def.options()
        : (def.options ?? [])
      : [];
  const many: string[] = Array.isArray(r.value)
    ? (r.value as unknown[]).map(str)
    : !isNil(r.value) && r.value !== ''
      ? [str(r.value)]
      : [];
  const textValue = typeof r.value === 'string' ? r.value : '';
  const disabledField = (placeholder: string) => (
    <Select
      mode="single"
      size="sm"
      className={SELECT_FIX}
      disabled
      placeholder={placeholder}
      options={[]}
    />
  );
  return (
    <>
      <Select
        mode="single"
        size="sm"
        className={SELECT_FIX}
        placeholder="Select key"
        options={keyOptions}
        value={r.key}
        onChange={(v) => {
          const id = pickedId(v);
          if (id !== r.key) onPatch({ key: id, op: null, value: null, match: undefined });
        }}
      />
      {def ? (
        <Select
          mode="single"
          size="sm"
          className={SELECT_FIX}
          placeholder="Select operator"
          options={ops.map(([id, label]) => ({ value: id, label }))}
          value={r.op}
          onChange={(v) => {
            const id = pickedId(v);
            let value: unknown = r.value;
            if (id && NO_VALUE.has(id)) value = null;
            else if (def.type === 'pick' && !Array.isArray(value)) value = value ? [value] : [];
            /* an operator that takes no value takes the match with the values, as the All / Any field did */
            onPatch(value === null ? { op: id, value, match: undefined } : { op: id, value });
          }}
        />
      ) : (
        disabledField('Select operator')
      )}
      {!def || !r.op ? (
        disabledField('Select value')
      ) : NO_VALUE.has(r.op) ? (
        /* is empty / is not empty take no value: nothing is drawn, and the cell keeps the row's columns in place */
        <span aria-hidden data-no-value="" />
      ) : def.type === 'text' ? (
        <Input
          size="sm"
          className={INPUT_FIX}
          placeholder="Type a value"
          value={textValue}
          onChange={(e) => {
            onPatch({ value: e.target.value });
          }}
        />
      ) : def.type === 'pick' ? (
        <ValueField
          className={VALUE_INK}
          label={def.label}
          options={optionList}
          value={many}
          /* fewer than two picked: the match is dropped with the switch, as it was with the All / Any field of
           * 2026-12-09, so the filter the page is handed carries none. A second value starts on Any again. */
          onChange={(next) => {
            onPatch(next.length < 2 ? { value: next, match: undefined } : { value: next });
          }}
          matchable={offersMatch(def, r.op)}
          match={r.match ?? defaultMatch(def, r.op)}
          onMatch={(next) => {
            onPatch({ match: next });
          }}
          negated={r.op === 'isnot'}
        />
      ) : r.op === 'within' ? (
        <Input
          size="sm"
          className={INPUT_FIX}
          type="number"
          min={1}
          placeholder="Days"
          value={textValue}
          onChange={(e) => {
            onPatch({ value: e.target.value });
          }}
        />
      ) : (
        <Input
          size="sm"
          className={INPUT_FIX}
          type="date"
          value={textValue}
          onChange={(e) => {
            onPatch({ value: e.target.value });
          }}
        />
      )}
    </>
  );
}

export function AdvancedFilter<Row = unknown>({
  open,
  onClose,
  keys,
  value = EMPTY_FILTER,
  onApply,
  width = 748,
  title = 'Filters',
  className,
}: AdvancedFilterProps<Row>) {
  const fromValue = (): FilterValue => ({
    join: value.join,
    rows: value.rows.length ? value.rows.map(cloneItem) : [blank()],
  });
  const [draft, setDraft] = useState<FilterValue>(fromValue);
  /* the one-second light after a press outside: `nudge` paints it, `lit` is the same fact without a render (the press
   * handler reads it), `nudgeTimer` drops it */
  const [nudge, setNudge] = useState(false);
  const lit = useRef(false);
  const nudgeTimer = useRef<number | undefined>(undefined);
  const unlight = () => {
    window.clearTimeout(nudgeTimer.current);
    lit.current = false;
    setNudge(false);
  };
  useEffect(
    () => () => {
      window.clearTimeout(nudgeTimer.current);
    },
    []
  );
  /* every open starts from what is applied; a close puts the light out, so a reopen inside the second is not lit */
  useEffect(() => {
    if (open) setDraft(fromValue());
    else unlight();
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const setItems = (fn: (rows: FilterItem[]) => FilterItem[]) => {
    setDraft((d) => ({ ...d, rows: fn(d.rows) }));
  };
  const patchOuter = (i: number, patch: Partial<FilterRow>) => {
    setItems((rows) => rows.map((it, k) => (k === i && !isGroup(it) ? { ...it, ...patch } : it)));
  };
  const patchInner = (i: number, j: number, patch: Partial<FilterRow>) => {
    setItems((rows) =>
      rows.map((it, k) =>
        k === i && isGroup(it)
          ? { ...it, rows: it.rows.map((r, m) => (m === j ? { ...r, ...patch } : r)) }
          : it
      )
    );
  };
  const removeOuter = (i: number) => {
    setItems((rows) => (rows.length === 1 ? [blank()] : rows.filter((_, k) => k !== i)));
  };
  const removeInner = (i: number, j: number) => {
    setItems((rows) =>
      rows.map((it, k) =>
        k === i && isGroup(it)
          ? { ...it, rows: it.rows.length === 1 ? [blank()] : it.rows.filter((_, m) => m !== j) }
          : it
      )
    );
  };
  const createGroup = (i: number) => {
    setItems((rows) => rows.map((it, k) => (k === i && !isGroup(it) ? newGroup([{ ...it }]) : it)));
  };
  const ungroup = (i: number) => {
    setItems((rows) =>
      rows.flatMap((it, k) => (k === i && isGroup(it) ? it.rows.map((r) => ({ ...r })) : [it]))
    );
  };
  const removeGroup = (i: number) => {
    setItems((rows) => {
      const next = rows.filter((_, k) => k !== i);
      return next.length ? next : [blank()];
    });
  };
  const addOuter = () => {
    setItems((rows) => [...rows, blank()]);
  };
  const addInner = (i: number) => {
    setItems((rows) =>
      rows.map((it, k) => (k === i && isGroup(it) ? { ...it, rows: [...it.rows, blank()] } : it))
    );
  };
  const flip = (j: FilterJoin): FilterJoin => (j === 'and' ? 'or' : 'and');
  const toggleJoin = () => {
    setDraft((d) => ({ ...d, join: flip(d.join) }));
  };
  const toggleGroupJoin = (i: number) => {
    setItems((rows) =>
      rows.map((it, k) => (k === i && isGroup(it) ? { ...it, join: flip(it.join) } : it))
    );
  };

  const lastComplete = isComplete(draft.rows[draft.rows.length - 1]);
  /* one row per key: the keys other rows hold, inside groups too */
  const allRows = draft.rows.flatMap((it) => (isGroup(it) ? it.rows : [it]));
  const usedKeys = allRows.map((r) => r.key).filter((k): k is string => !!k);
  const keysLeft = keys.length - usedKeys.length > 0;
  const keyOptions = useMemo(() => keys.map((k) => ({ value: k.id, label: k.label })), [keys]);
  const keyOptionsFor = (r: FilterRow) => {
    const others = new Set(usedKeys.filter((k) => k !== r.key));
    return keyOptions.filter((o) => o.value === r.key || !others.has(o.value));
  };
  const apply = () => {
    onApply({ join: draft.join, rows: liveItems(draft) });
    onClose?.();
  };
  const clearAll = () => {
    setDraft({ join: 'and', rows: [blank()] });
    onApply(EMPTY_FILTER);
  };

  /* A press outside the panel does NOT close it (Pranjal, 2026-09-26: "if clicked outside it should not get closed.
   * in fact it should highlight the popover for 1 second"). The panel is a place of work: the press is swallowed on
   * CAPTURE - pointerdown (a menu trigger opens on it) and the click that follows - so nothing else opens under it,
   * and the panel wears a soft light for a second (data-nudge: a 4px halo of --mdt-nudge at 12% - the interactive
   * blue in light, the primary in dark - laid over the panel's own shadow; the edge does not change. Pranjal's pick
   * on the 2026-09-27 mock; before it the border and a 1px outline went primary, near black in light). THE PRESS
   * RULE (same mock): the first press starts the second; a press during that second is swallowed all the same but
   * does NOT restart it; once the light drops, the next press lights it again. Not swallowed: a press inside the
   * panel or on its door (the host), inside a dropdown, a listbox, a dialog or a menu, or while one of the panel's own
   * dropdowns is open (that press closes the dropdown, as before). The ways out: the ✕ in the header, Apply, Clear
   * all, the door, and Escape when no dropdown is open (an open one takes the Escape itself, on capture, and prevents
   * the default). */
  const POPPER = '[data-radix-popper-content-wrapper]';
  const panel = useRef<HTMLDivElement>(null);
  /* the cap: measured when the panel opens, and again when the window resizes or anything scrolls (the page scrolls
   * under the panel; a scroll inside the panel measures the same number and changes nothing) */
  /* the panel never leaves the window (2026-12-09): hung on its door's left edge, it slides left by whatever would
   * pass the window's right edge - a door that sits far to the right - and never past the window's own left edge.
   * Read after every render (the scrollbar's gutter changes the width) and again when the window resizes. */
  const [shift, setShift] = useState(0);
  const placeX = useCallback(() => {
    const el = panel.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    const left = host.getBoundingClientRect().left;
    const over = left + el.offsetWidth + PANEL_GAP - document.documentElement.clientWidth;
    const room = Math.max(0, Math.floor(left - PANEL_GAP));
    setShift(over > 0 ? -Math.min(Math.ceil(over), room) || 0 : 0);
  }, []);
  const [maxHeight, setMaxHeight] = useState<number | undefined>(undefined);
  useEffect(() => {
    if (!open) return undefined;
    const measure = () => {
      const el = panel.current;
      if (!el) return;
      const room = window.innerHeight - el.getBoundingClientRect().top - PANEL_GAP;
      setMaxHeight(Math.max(PANEL_MIN, Math.floor(room)));
      placeX();
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [open, placeX]);
  /* the scrollbar's gutter: a classic scrollbar (Windows) takes its width from the rows and would squeeze the grid, so
   * while the body scrolls the panel widens by exactly that width; overlay scrollbars measure 0. Read after every
   * render: adding or removing a row changes whether the body scrolls. */
  const [gutter, setGutter] = useState(0);
  /* eslint-disable-next-line react-hooks/exhaustive-deps -- no dependency list, deliberately:
   * the gutter has to be re-read after EVERY render, because adding or removing a row is what
   * changes whether the body scrolls, and `gutter` itself is the thing being measured. With
   * `[gutter]` the effect would only run once the value it is meant to discover had already
   * changed. The `g !== gutter` guard below is what stops the loop the rule is warning about. */
  useLayoutEffect(() => {
    const body = panel.current?.querySelector<HTMLElement>('[data-scroll]');
    const g = body ? body.offsetWidth - body.clientWidth : 0;
    if (g !== gutter) setGutter(g);
    placeX();
  });
  useEffect(() => {
    if (!open) return undefined;
    const isOutside = (el: Element | null) => {
      const host = panel.current?.parentElement;
      if (host && el && host.contains(el)) return false;
      if (
        el?.closest(
          '[data-radix-popper-content-wrapper], [role="listbox"], [role="dialog"], [role="menu"]'
        )
      )
        return false;
      return true;
    };
    const outside = (e: PointerEvent) => {
      if (!isOutside(e.target as Element | null)) return;
      /* one of the panel's own dropdowns is open: the press closes it and goes no further, as before */
      if (document.querySelector(POPPER)) return;
      e.preventDefault();
      e.stopPropagation();
      /* already lit: swallowed, and the second runs on from the FIRST press */
      if (lit.current) return;
      lit.current = true;
      setNudge(true);
      nudgeTimer.current = window.setTimeout(() => {
        lit.current = false;
        setNudge(false);
      }, 1000);
    };
    /* the click that follows a swallowed press: swallowed too, so a plain button under it does not fire */
    const outsideClick = (e: MouseEvent) => {
      if (!isOutside(e.target as Element | null)) return;
      if (document.querySelector(POPPER)) return;
      e.preventDefault();
      e.stopPropagation();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector(POPPER)) {
        onClose?.();
      }
    };
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('click', outsideClick, true);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('click', outsideClick, true);
      document.removeEventListener('keydown', key);
    };
  }, [open, onClose]);

  if (!open) return null;

  /* `width` carries a default of 748, so it is always a number here - the undefined and
   * string branches this used to have could not be reached. */
  /* one width whatever is picked: the Any / All switch is inside the value field, not a column of its own */
  const panelWidth = width + gutter;

  const renderRow = (
    r: FilterRow,
    index: number,
    level: 'outer' | 'inner',
    join: FilterJoin,
    onToggle: () => void,
    onPatch: (patch: Partial<FilterRow>) => void,
    tail: ReactNode
  ) => (
    <div
      key={index}
      className={level === 'outer' ? OUTER : INNER}
      data-row=""
      data-level={level}
      data-match={
        showsMatch(r, keys)
          ? (r.match ??
            defaultMatch(
              keys.find((k) => k.id === r.key),
              r.op
            ))
          : undefined
      }
    >
      <Prefix index={index} join={join} onToggle={onToggle} />
      <Controls r={r} keys={keys} keyOptions={keyOptionsFor(r)} onPatch={onPatch} />
      {tail}
    </div>
  );

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label={title}
      className={cn(
        'mdt-absolute mdt-left-0 mdt-top-10 mdt-box-border mdt-flex mdt-flex-col mdt-rounded-[8px] mdt-border mdt-border-neutral-30 mdt-bg-popover mdt-p-space-300 mdt-text-left mdt-text-popover-foreground',
        'mdt-shadow-[0_12px_32px_-12px_rgba(29,43,62,0.22),0_2px_8px_rgba(29,43,62,0.06)]',
        /* the nudge (Pranjal, 2026-09-27): for one second after a press outside, a 4px halo of --mdt-nudge at 12% - the
         * edge stays as it is. The panel's own shadow is repeated after the halo, or it would drop while lit: keep the
         * two lists the same. */
        'mdt-transition-shadow mdt-duration-150',
        'data-[nudge]:mdt-shadow-[0_0_0_4px_hsl(var(--mdt-nudge)/0.12),0_12px_32px_-12px_rgba(29,43,62,0.22),0_2px_8px_rgba(29,43,62,0.06)]',
        className
      )}
      data-nudge={nudge ? '' : undefined}
      /* one layer under the dropdowns (L-13). The layer the library's menus, listboxes and popovers actually render
       * at is 50 (`mdt-z-50` on every popper content; Radix lifts it onto the wrapper) - not the 1020 of
       * `--mdt-z-dropdown`, which nothing draws at. At 1019 the panel painted OVER its own open menus wherever no
       * ancestor made a stacking context (the story did; the console's toolbar band happened to). Measured 2026-09-22. */
      style={{ width: panelWidth, left: shift, zIndex: 49, maxHeight }}
      onKeyDown={(e) => {
        const target = e.target as Element;
        if (e.key === 'Enter' && !target.closest('[role=listbox], [role=menu]')) {
          e.preventDefault();
          apply();
        }
      }}
    >
      <div className="mdt-mb-space-400 mdt-flex mdt-h-7 mdt-items-center mdt-justify-between">
        <h3 className="mdt-m-space-0 mdt-text-size-body-large mdt-font-medium mdt-text-neutral-90">
          {title}
        </h3>
        {/* the ✕ (Pranjal, 2026-09-26: "a cross ghost icon cta"): the same 28 box as the row's ✕ and the three-dot */}
        <button
          type="button"
          className={BOX}
          aria-label={`Close ${title.toLowerCase()}`}
          title="Close"
          data-close=""
          onClick={() => onClose?.()}
        >
          <Icon name="x" size={16} />
        </button>
      </div>
      {/* the scrolling body: 4px of give on every side so a field's focus halo is not clipped at the edge */}
      <div
        className="-mdt-m-space-100 mdt-min-h-0 mdt-flex-1 mdt-overflow-y-auto mdt-overscroll-contain mdt-p-space-100"
        data-scroll=""
      >
        <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
          {draft.rows.map((it, i) =>
            isGroup(it) ? (
              <div key={'g' + String(i)} className={GWRAP} data-group="">
                {/* the join that binds the group to the rows around it - outside the panel, level with its header */}
                <div className="mdt-mt-space-300">
                  <Prefix index={i} join={draft.join} onToggle={toggleJoin} />
                </div>
                <div
                  /* neutral-10 is the lift, in both themes: #F7FAFC on white and #0B1627 on
                   the #07101F card. The `dark:mdt-bg-neutral-150` twin this used to carry was
                   written when ramp steps did not flip, and under the generated map it painted
                   the near-white panel it was added to prevent. */
                  className="mdt-flex mdt-min-w-0 mdt-flex-col mdt-gap-space-300 mdt-rounded-[8px] mdt-bg-neutral-10 mdt-p-space-300"
                  data-panel=""
                >
                  <div
                    className="mdt-grid mdt-h-8 mdt-grid-cols-[1fr_28px] mdt-items-center mdt-gap-space-200"
                    data-group-head=""
                  >
                    <span
                      className={cn(
                        'mdt-text-size-body-small mdt-font-semibold mdt-uppercase mdt-tracking-caps',
                        LABEL_INK
                      )}
                      data-group-label=""
                    >
                      Group
                    </span>
                    <ActionMenu
                      label="Group actions"
                      items={[
                        [
                          'Ungroup',
                          'corner-up-left',
                          () => {
                            ungroup(i);
                          },
                        ],
                        [
                          'Remove group',
                          'trash-2',
                          () => {
                            removeGroup(i);
                          },
                          true,
                        ],
                      ]}
                    />
                  </div>
                  {it.rows.map((r, j) =>
                    renderRow(
                      r,
                      j,
                      'inner',
                      it.join,
                      () => {
                        toggleGroupJoin(i);
                      },
                      (patch) => {
                        patchInner(i, j, patch);
                      },
                      <button
                        type="button"
                        className={BOX}
                        aria-label={
                          it.rows.length === 1 ? 'Clear this filter' : 'Remove this filter'
                        }
                        data-remove=""
                        onClick={() => {
                          removeInner(i, j);
                        }}
                      >
                        <Icon name="x" size={16} aria-hidden />
                      </button>
                    )
                  )}
                  <div>
                    {/* Add filter is a plain text action with a plus (Pranjal, 2026-09-27): the Button's ghost look */}
                    <Button
                      variant="ghost"
                      className={VALUE_INK}
                      leftIcon={<Icon name="plus" size={14} />}
                      onClick={() => {
                        addInner(i);
                      }}
                      disabled={!isRowComplete(it.rows[it.rows.length - 1]) || !keysLeft}
                    >
                      Add filter
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              renderRow(
                it,
                i,
                'outer',
                draft.join,
                toggleJoin,
                (patch) => {
                  patchOuter(i, patch);
                },
                <ActionMenu
                  label="Filter actions"
                  items={[
                    [
                      'Create group',
                      'box-select',
                      () => {
                        createGroup(i);
                      },
                    ],
                    [
                      'Remove',
                      'trash-2',
                      () => {
                        removeOuter(i);
                      },
                      true,
                    ],
                  ]}
                />
              )
            )
          )}
        </div>
        <div className="mdt-mt-space-300">
          <Button
            variant="ghost"
            className={VALUE_INK}
            leftIcon={<Icon name="plus" size={14} />}
            onClick={addOuter}
            disabled={!lastComplete || !keysLeft}
          >
            Add filter
          </Button>
        </div>
      </div>
      <div className="mdt-mt-space-400 mdt-flex mdt-items-center mdt-justify-between mdt-border-t mdt-border-divider mdt-pt-space-300">
        <Button variant="outline" onClick={clearAll}>
          Clear all
        </Button>
        <Button variant="primary" onClick={apply}>
          Apply
          <span
            aria-hidden
            className="mdt-ml-space-100 mdt-inline-flex mdt-h-[18px] mdt-w-[18px] mdt-items-center mdt-justify-center mdt-rounded-[4px] mdt-border mdt-border-primary-foreground/[0.28]"
          >
            <Icon name="corner-down-left" size={10} />
          </span>
        </Button>
      </div>
    </div>
  );
}
