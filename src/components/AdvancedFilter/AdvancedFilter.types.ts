/**
 * The advanced filter's vocabulary.
 *
 * A page describes its keys once; the filter builds rows of key · operator ·
 * value from them and hands back a FilterValue the page applies with
 * applyAdvanced().
 */

/** What a key holds: typed text, a list of options, or a date. */
export type FilterKeyType = 'text' | 'pick' | 'date';

/** One thing a list can be filtered on. */
export interface FilterKey<Row = unknown> {
  /** The field's name in the row, unless `get` says otherwise. */
  id: string;
  /** The word in the key list. */
  label: string;
  /** Text, a list of options, or a date. */
  type: FilterKeyType;
  /** For a `pick` key: the options, or a function that gives them. */
  options?: string[] | (() => string[]) | undefined;
  /** How to read the value off a row when it is not `row[id]` (a date to parse, a code to name). */
  get?: ((row: Row) => unknown) | undefined;
  /**
   * For a `pick` key: a row holds SEVERAL of its values at once (tags, teams), so the row's value - or what `get`
   * returns - is the list. Such a key can ask for *all* of the picked values, so it is the key whose operator turns
   * plural at the second value (is any of · is all of · is none of · is not all of); a key whose rows hold one value
   * cannot, and keeps is / is not.
   */
  many?: boolean | undefined;
}

/**
 * How several picked values are read: the row must answer **all** of them, or **any** one. The panel shows the choice
 * in the operator of a `many` key, once two or more values are picked: *is* with `'any'` reads *is any of*, with
 * `'all'` *is all of*; *is not* reads *is none of* and *is not all of*.
 */
export type FilterMatch = 'all' | 'any';

/** How the rows of one list combine. */
export type FilterJoin = 'and' | 'or';

/** One condition: a key, an operator, a value. Any of them may still be empty while the row is being built. */
export interface FilterRow {
  key: string | null;
  op: string | null;
  /** A string for text and dates, a string[] for a pick key, a number of days as a string for "within the last". */
  value: unknown;
  /**
   * All or any of the picked values, on a `many` key. Unset means Any (`defaultMatch`). A row the panel hands over
   * carries none with fewer than two values (the open panel remembers the choice for when a second value returns),
   * and it is not read on a key whose rows hold one value.
   */
  match?: FilterMatch | undefined;
}

/** A group: rows of its own, combined by its own join, sitting in the outer list like a row. One level deep. */
export interface FilterGroup {
  group: true;
  join: FilterJoin;
  rows: FilterRow[];
}

export type FilterItem = FilterRow | FilterGroup;

/** What the filter applies: the outer join and its rows and groups. */
export interface FilterValue {
  join: FilterJoin;
  rows: FilterItem[];
}

export interface AdvancedFilterProps<Row = unknown> {
  /** Whether the panel shows. The page owns this, so the door can toggle it. */
  open: boolean;
  /** Asked for on Apply, Escape and a press outside. */
  onClose?: (() => void) | undefined;
  /** The keys this list can be filtered on. Whatever the page already offers as a quick filter is never one of them. */
  keys: FilterKey<Row>[];
  /** What is applied now. Every open starts from it. */
  value?: FilterValue | undefined;
  /** Apply, Enter, and Clear all (with an empty filter). */
  onApply: (next: FilterValue) => void;
  /**
   * The panel's width. 748: the Figma frame's 656 and 92 more for the value, which holds two chips and a "+N"
   * (2026-12-11). The rows' columns are fixed, so a narrower panel clips the row's action.
   */
  width?: number | undefined;
  /** The heading. "Filters" unless the page says otherwise. */
  title?: string | undefined;
  /** Extra classes on the panel. */
  className?: string | undefined;
}
