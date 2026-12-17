import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  AdvancedFilter,
  OPERATORS,
  PLURAL_OPERATORS,
  applyAdvanced,
  defaultMatch,
  matchRow,
  shownOperator,
  showsMatch,
} from './AdvancedFilter';
import type { FilterKey, FilterMatch, FilterRow, FilterValue } from './AdvancedFilter.types';

/* Any / All is the operator's own word (Nikhil's brief of 2026-12-15: "there is no separate control. The operator
 * dropdown carries the choice"). On a key whose rows hold several values the operator turns plural at the second value
 * - is any of, is all of, is none of, is not all of - and a light wash says it turned. The filter underneath is what
 * it was: the operator and the row's `match`. Before this the choice was a switch docked in the value field (2.6.0),
 * and before that a field beside the value (2.5.0); what the choice means and where it sits in the filter have not
 * changed since these tests were first written. */

interface Org {
  name: string;
  status: string;
  tags: string[];
}

const KEYS: FilterKey<Org>[] = [
  { id: 'name', label: 'Name', type: 'text' },
  { id: 'status', label: 'Status', type: 'pick', options: ['Active', 'Suspended', 'Trial'] },
  { id: 'tags', label: 'Tags', type: 'pick', options: ['APAC', 'EMEA', 'FinServ'], many: true },
];

const ORGS: Org[] = [
  { name: 'Harbor', status: 'Active', tags: ['APAC', 'EMEA', 'FinServ'] },
  { name: 'Northwind', status: 'Trial', tags: ['EMEA', 'FinServ'] },
  { name: 'Polaris', status: 'Active', tags: ['APAC'] },
  { name: 'Orchard', status: 'Suspended', tags: [] },
];

const row = (key: string, op: string, value: unknown, match?: FilterMatch): FilterRow =>
  match ? { key, op, value, match } : { key, op, value };
const names = (r: FilterRow): string[] =>
  applyAdvanced(ORGS, { join: 'and', rows: [r] }, KEYS).map((o) => o.name);

describe('the match a row starts on', () => {
  it('is Any, for every key and every operator', () => {
    const tags = KEYS[2];
    const status = KEYS[1];
    expect(defaultMatch(tags, 'is')).toBe('any');
    expect(defaultMatch(tags, 'isnot')).toBe('any');
    expect(defaultMatch(status, 'is')).toBe('any');
    expect(defaultMatch(undefined, 'is')).toBe('any');
  });
});

describe('showsMatch', () => {
  it('wants a key whose rows hold several values, is or is not, and two or more picked', () => {
    expect(showsMatch(row('tags', 'is', ['APAC', 'EMEA']), KEYS)).toBe(true);
    expect(showsMatch(row('tags', 'isnot', ['APAC', 'EMEA']), KEYS)).toBe(true);
  });

  it('stays away from a key whose rows hold one value, however many are picked', () => {
    expect(showsMatch(row('status', 'is', ['Active', 'Trial']), KEYS)).toBe(false);
    expect(showsMatch(row('status', 'isnot', ['Active', 'Trial', 'Suspended']), KEYS)).toBe(false);
  });

  it('stays away with one value, no value, another operator or a text key', () => {
    expect(showsMatch(row('tags', 'is', ['APAC']), KEYS)).toBe(false);
    expect(showsMatch(row('tags', 'is', []), KEYS)).toBe(false);
    expect(showsMatch(row('tags', 'empty', null), KEYS)).toBe(false);
    expect(showsMatch(row('name', 'is', 'Harbor'), KEYS)).toBe(false);
    expect(showsMatch({ key: null, op: null, value: null }, KEYS)).toBe(false);
  });
});

/* WHAT THE FILTER MEANS, walked on a key whose rows hold several values */
describe('matchRow — a key whose rows hold several values', () => {
  it('is + Any (the default): the entry has at least one of the selected values', () => {
    const some = ['Harbor', 'Northwind', 'Polaris'];
    expect(names(row('tags', 'is', ['APAC', 'EMEA']))).toEqual(some);
    expect(names(row('tags', 'is', ['APAC', 'EMEA'], 'any'))).toEqual(some);
  });

  it('is + All: the entry has every one of the selected values', () => {
    expect(names(row('tags', 'is', ['APAC', 'EMEA'], 'all'))).toEqual(['Harbor']);
  });

  it('is not + Any (the default): the entry has none of the selected values', () => {
    expect(names(row('tags', 'isnot', ['APAC', 'EMEA']))).toEqual(['Orchard']);
    expect(names(row('tags', 'isnot', ['APAC', 'EMEA'], 'any'))).toEqual(['Orchard']);
  });

  it('is not + All: the entry does not have every one of the selected values', () => {
    expect(names(row('tags', 'isnot', ['APAC', 'EMEA'], 'all'))).toEqual([
      'Northwind',
      'Polaris',
      'Orchard',
    ]);
  });

  it('one picked value reads the same either way', () => {
    expect(names(row('tags', 'is', ['EMEA'], 'all'))).toEqual(['Harbor', 'Northwind']);
    expect(names(row('tags', 'is', ['EMEA'], 'any'))).toEqual(['Harbor', 'Northwind']);
  });

  it('answers empty and is not empty by the list', () => {
    expect(names(row('tags', 'empty', null))).toEqual(['Orchard']);
    expect(names(row('tags', 'notempty', null))).toEqual(['Harbor', 'Northwind', 'Polaris']);
  });

  it('pays no regard to case, and reads a single value as a list of one', () => {
    expect(matchRow({ tags: 'APAC' }, row('tags', 'is', ['apac']), KEYS as never)).toBe(true);
  });

  it('reads the list through `get`', () => {
    const keys: FilterKey<{ labels: string }>[] = [
      {
        id: 'tags',
        label: 'Tags',
        type: 'pick',
        many: true,
        get: (r) => r.labels.split(','),
      },
    ];
    const both = row('tags', 'is', ['APAC', 'EMEA'], 'all');
    expect(matchRow({ labels: 'APAC,EMEA' }, both, keys)).toBe(true);
    expect(matchRow({ labels: 'APAC' }, both, keys)).toBe(false);
  });
});

describe('matchRow — a key whose rows hold one value', () => {
  it('several values mean any of them', () => {
    expect(names(row('status', 'is', ['Active', 'Trial']))).toEqual([
      'Harbor',
      'Northwind',
      'Polaris',
    ]);
    expect(names(row('status', 'isnot', ['Active', 'Trial']))).toEqual(['Orchard']);
  });

  it('has no match: an All such a row carries is not read, and it behaves as Any', () => {
    expect(names(row('status', 'is', ['Active', 'Trial'], 'all'))).toEqual([
      'Harbor',
      'Northwind',
      'Polaris',
    ]);
    expect(names(row('status', 'isnot', ['Active', 'Trial'], 'all'))).toEqual(['Orchard']);
  });
});

describe('the operator a row shows', () => {
  const shown = (r: FilterRow) => shownOperator(r, KEYS)?.label;

  it.each([
    ['is', undefined, 'is any of'],
    ['is', 'any', 'is any of'],
    ['is', 'all', 'is all of'],
    ['isnot', undefined, 'is none of'],
    ['isnot', 'any', 'is none of'],
    ['isnot', 'all', 'is not all of'],
  ] as const)('%s + %s reads "%s" once two values are picked', (op, match, label) => {
    expect(shown(row('tags', op, ['APAC', 'EMEA'], match))).toBe(label);
  });

  it("is the key's own operator with fewer than two values, whatever match the row carries", () => {
    expect(shown(row('tags', 'is', ['APAC'], 'all'))).toBe('is');
    expect(shown(row('tags', 'isnot', [], 'all'))).toBe('is not');
  });

  it("is the key's own operator on a key whose rows hold one value, however many are picked", () => {
    expect(shown(row('status', 'is', ['Active', 'Trial'], 'all'))).toBe('is');
    expect(shown(row('status', 'isnot', ['Active', 'Trial']))).toBe('is not');
  });

  it("is the key's own operator when it takes no value, and on a text key", () => {
    expect(shown(row('tags', 'empty', null))).toBe('is empty');
    expect(shown(row('name', 'contains', 'har'))).toBe('contains');
  });

  it('is nothing while the row has no key or no operator', () => {
    expect(shownOperator({ key: 'tags', op: null, value: ['APAC', 'EMEA'] }, KEYS)).toBeNull();
    expect(shownOperator({ key: null, op: null, value: null }, KEYS)).toBeNull();
  });

  it('the four plural operators are the four pairs, each over the line that says what it means', () => {
    expect(PLURAL_OPERATORS.map(([, label, line, op, match]) => [label, line, op, match])).toEqual([
      ['is any of', 'Has at least one of the selected', 'is', 'any'],
      ['is all of', 'Has every one of the selected', 'is', 'all'],
      ['is none of', 'Has none of the selected', 'isnot', 'any'],
      ['is not all of', 'Does not have every one of the selected', 'isnot', 'all'],
    ]);
  });

  it('a plural operator is never an operator of the filter: a row keeps is / is not', () => {
    const own = OPERATORS.pick.map(([id]) => id);
    PLURAL_OPERATORS.forEach(([id]) => {
      expect(own).not.toContain(id);
    });
    expect(own).toEqual(['is', 'isnot', 'empty', 'notempty']);
  });
});

/* These tests drive the panel the way a person does - a row built here opens four dropdowns - and the whole suite
 * running beside them makes the slowest pass the default five seconds. One that runs out leaves its presses to land on
 * the next test's panel, so the block is given room (PhoneInput's tests do the same, one by one). */
describe('the panel — Any / All in the operator', { timeout: 20000 }, () => {
  type U = ReturnType<typeof userEvent.setup>;
  const panel = (value: FilterValue) => {
    const onApply = vi.fn();
    render(<AdvancedFilter<Org> open keys={KEYS} value={value} onApply={onApply} />);
    return { onApply, user: userEvent.setup() };
  };
  const dialog = () => screen.getByRole('dialog', { name: 'Filters' });
  const rowAt = (i = 0) => dialog().querySelectorAll<HTMLElement>('[data-row]')[i] as HTMLElement;
  /* a row's fields are comboboxes in order: key, operator, and the value's door */
  const operator = (i = 0) => within(rowAt(i)).getAllByRole('combobox')[1] as HTMLElement;
  const field = (label: string) => screen.getByRole('combobox', { name: label + ' values' });
  const box = (label: string) => field(label).parentElement as HTMLElement;
  const menu = async (user: U, i = 0) => {
    await user.click(operator(i));
    return screen.findByRole('listbox');
  };
  const choose = async (user: U, label: string, i = 0) => {
    await user.click(within(await menu(user, i)).getByText(label));
  };
  /* open the value list and press these options; the list is left open */
  const tick = async (user: U, label: string, ...names: string[]) => {
    if (!screen.queryByRole('listbox', { name: label + ' values' })) await user.click(field(label));
    for (const name of names) await user.click(await screen.findByRole('option', { name }));
  };
  /* a blank row made into Tags · is · these values, the way a person does it */
  const build = async (user: U, ...values: string[]) => {
    await user.click(within(rowAt()).getAllByRole('combobox')[0] as HTMLElement);
    await user.click(within(await screen.findByRole('listbox')).getByText('Tags'));
    await choose(user, 'is');
    await tick(user, 'Tags', ...values);
    await user.keyboard('{Escape}');
  };
  const flash = (i = 0) => rowAt(i).querySelector<HTMLElement>('[data-operator-flash]');
  const said = (i = 0) => within(rowAt(i)).getByRole('status');
  const applied = (onApply: ReturnType<typeof vi.fn>) =>
    (onApply.mock.calls[0]?.[0] as FilterValue).rows[0] as FilterRow;
  const apply = (user: U) => user.click(screen.getByRole('button', { name: /apply/i }));
  const two = (op = 'is', match?: FilterMatch): FilterValue => ({
    join: 'and',
    rows: [row('tags', op, ['APAC', 'EMEA'], match)],
  });

  /* NO SEPARATE CONTROL */
  it('has no Any / All control anywhere in the row, and the panel keeps its width', () => {
    panel(two('is', 'all'));
    /* key, operator, value - and nothing else */
    expect(screen.getAllByRole('combobox')).toHaveLength(3);
    expect(screen.queryByRole('button', { name: /^Match (any|all)/ })).not.toBeInTheDocument();
    expect(dialog().querySelector('[data-match-switch]')).not.toBeInTheDocument();
    expect(screen.queryByRole('combobox', { name: /match all or any/i })).not.toBeInTheDocument();
    expect(dialog()).toHaveStyle({ width: '748px' });
  });

  it('is as wide with one value as with two', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    expect(dialog()).toHaveStyle({ width: '748px' });
  });

  it('puts no word between the chips, and no part in front of them', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA', 'FinServ'], 'all')] });
    const picks = box('Tags').querySelector('.mdt-select-picks') as HTMLElement;
    expect(picks).toHaveTextContent('APACEMEA+1');
    expect(picks.querySelector('[data-joiner]')).not.toBeInTheDocument();
    expect(box('Tags').firstElementChild).toBe(field('Tags'));
  });

  /* 1 · TWO OPERATOR SETS */
  it.each([[[]], [['APAC']]])(
    "with no value and with one the operator is the key's own, and so is its menu: %j",
    async (values) => {
      const { user } = panel({ join: 'and', rows: [row('tags', 'is', values)] });
      expect(operator().textContent).toBe('is');
      const list = await menu(user);
      expect(
        within(list)
          .getAllByRole('option')
          .map((o) => o.textContent)
      ).toEqual(OPERATORS.pick.map(([, label]) => label));
      expect(list.querySelector('[data-operator-separator]')).not.toBeInTheDocument();
    }
  );

  it('with two or more it reads the plural form, and its menu is the plural set', async () => {
    const { user } = panel(two());
    expect(operator().textContent).toBe('is any of');
    const list = await menu(user);
    const options = within(list).getAllByRole('option');
    expect(options.map((o) => o.textContent)).toEqual([
      'is any ofHas at least one of the selected',
      'is all ofHas every one of the selected',
      'is none ofHas none of the selected',
      'is not all ofDoes not have every one of the selected',
      'is empty',
      'is not empty',
    ]);
    /* the line under a plural operator describes it, and is not part of what the closed field shows */
    expect(options[1]).toHaveAccessibleDescription('Has every one of the selected');
    expect(options[3]).toHaveAccessibleDescription('Does not have every one of the selected');
    /* the current one is ticked, and only it */
    expect(options[0]).toHaveAttribute('data-state', 'checked');
    expect(options.filter((o) => o.querySelector('svg'))).toEqual([options[0]]);
    /* a separator, then the operators that take no value */
    const separator = list.querySelector('[data-operator-separator]');
    expect(separator?.previousElementSibling).toBe(options[3]);
    expect(separator?.nextElementSibling).toBe(options[4]);
  });

  it('with every value picked it is plural too', () => {
    panel({ join: 'and', rows: [row('tags', 'isnot', ['APAC', 'EMEA', 'FinServ'])] });
    expect(operator().textContent).toBe('is none of');
  });

  /* 3 · THE MAPPING, BOTH WAYS */
  it.each([
    ['is', undefined, 'is any of', 'is'],
    ['is', 'all', 'is all of', 'is'],
    ['isnot', undefined, 'is none of', 'is not'],
    ['isnot', 'all', 'is not all of', 'is not'],
  ] as const)(
    'a saved %s + %s shows "%s", and "%s" when it drops to one value',
    async (op, match, plural, simple) => {
      const { user } = panel(two(op, match));
      expect(operator().textContent).toBe(plural);
      expect(rowAt()).toHaveAttribute('data-match', match ?? 'any');
      await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
      expect(operator().textContent).toBe(simple);
      expect(rowAt()).not.toHaveAttribute('data-match');
    }
  );

  it.each([
    ['is all of', { op: 'is', match: 'all' }],
    ['is none of', { op: 'isnot' }],
    ['is not all of', { op: 'isnot', match: 'all' }],
  ] as const)('choosing "%s" sets the pair it stands for', async (label, pair) => {
    const { onApply, user } = panel(two());
    await choose(user, label);
    expect(operator().textContent).toBe(label);
    await apply(user);
    /* the match is written only where it changes: a row nobody moved off Any still carries none */
    expect(applied(onApply)).toStrictEqual({ key: 'tags', value: ['APAC', 'EMEA'], ...pair });
  });

  it('choosing "is any of" on a row that held All writes Any', async () => {
    const { onApply, user } = panel(two('is', 'all'));
    await choose(user, 'is any of');
    await apply(user);
    expect(applied(onApply)).toStrictEqual({
      key: 'tags',
      op: 'is',
      value: ['APAC', 'EMEA'],
      match: 'any',
    });
  });

  /* 2 · WHICH FIELDS */
  it('a key whose rows hold one value keeps its own operators, whatever is picked or carried', async () => {
    const { user } = panel({
      join: 'and',
      rows: [row('status', 'is', ['Active', 'Trial', 'Suspended'], 'all')],
    });
    expect(operator().textContent).toBe('is');
    expect(rowAt().querySelector('[data-operator]')).not.toBeInTheDocument();
    const list = await menu(user);
    expect(
      within(list)
        .getAllByRole('option')
        .map((o) => o.textContent)
    ).toEqual(OPERATORS.pick.map(([, label]) => label));
  });

  it('and nothing is lit or said when its second value is picked', async () => {
    const { user } = panel({ join: 'and', rows: [row('status', 'is', ['Active'])] });
    await tick(user, 'Status', 'Trial');
    expect(operator().textContent).toBe('is');
    expect(flash()).not.toBeInTheDocument();
    expect(within(rowAt()).queryByRole('status')).not.toBeInTheDocument();
  });

  /* 3 · THE ROW KEEPS ITS CHOICE */
  it('is all of survives dropping to one value and growing back', async () => {
    const { onApply, user } = panel(two('is', 'all'));
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    expect(operator().textContent).toBe('is');
    await tick(user, 'Tags', 'FinServ');
    expect(operator().textContent).toBe('is all of');
    await user.keyboard('{Escape}');
    await apply(user);
    expect(applied(onApply)).toEqual({
      key: 'tags',
      op: 'is',
      value: ['EMEA', 'FinServ'],
      match: 'all',
    });
    expect(applied(onApply)).not.toHaveProperty('kept');
  });

  it('survives dropping to none, through Clear and Select all', async () => {
    const { user } = panel(two('isnot', 'all'));
    await user.click(field('Tags'));
    await user.click(await screen.findByRole('button', { name: 'Clear' }));
    expect(operator().textContent).toBe('is not');
    await user.click(screen.getByRole('button', { name: 'Select all' }));
    expect(operator().textContent).toBe('is not all of');
  });

  it('with one value the row is sent without a match, and what it keeps never leaves the panel', async () => {
    const { onApply, user } = panel(two('is', 'all'));
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    await apply(user);
    expect(applied(onApply).match).toBeUndefined();
    expect(applied(onApply)).toEqual({ key: 'tags', op: 'is', value: ['EMEA'] });
    expect(applied(onApply)).not.toHaveProperty('kept');
  });

  it('a simple operator picked by the person in between brings it back in its Any form', async () => {
    const { onApply, user } = panel(two('is', 'all'));
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    await choose(user, 'is not');
    await tick(user, 'Tags', 'FinServ');
    expect(operator().textContent).toBe('is none of');
    await user.keyboard('{Escape}');
    await apply(user);
    expect(applied(onApply).match).toBeUndefined();
    expect(applied(onApply)).not.toHaveProperty('kept');
  });

  it('the operator already shown, picked again, is a pick too: it comes back as Any', async () => {
    const { user } = panel(two('is', 'all'));
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    /* "is" is the one ticked; the person picks it all the same */
    await choose(user, 'is');
    expect(operator().textContent).toBe('is');
    await tick(user, 'Tags', 'FinServ');
    expect(operator().textContent).toBe('is any of');
  });

  it('and from the keyboard: Enter on the operator already shown', async () => {
    const { onApply, user } = panel(two('isnot', 'all'));
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    operator().focus();
    await user.keyboard('{ArrowDown}');
    await screen.findByRole('listbox');
    await user.keyboard('{Enter}');
    expect(operator().textContent).toBe('is not');
    expect(onApply).not.toHaveBeenCalled();
    await tick(user, 'Tags', 'FinServ');
    expect(operator().textContent).toBe('is none of');
  });

  it('a plural operator picked again changes nothing', async () => {
    const { onApply, user } = panel(two());
    await choose(user, 'is any of');
    await apply(user);
    expect(applied(onApply)).toStrictEqual({ key: 'tags', op: 'is', value: ['APAC', 'EMEA'] });
  });

  it('keeps the choice while values are added and removed above one', async () => {
    const { user } = panel(two('is', 'all'));
    await tick(user, 'Tags', 'FinServ');
    expect(operator().textContent).toBe('is all of');
    await tick(user, 'Tags', 'APAC');
    expect(operator().textContent).toBe('is all of');
  });

  it('a row in a group keeps its choice too, and is sent without what it keeps', async () => {
    const { onApply, user } = panel({
      join: 'and',
      rows: [{ group: true, join: 'and', rows: [row('tags', 'isnot', ['APAC', 'EMEA'], 'all')] }],
    });
    expect(operator().textContent).toBe('is not all of');
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    expect(operator().textContent).toBe('is not');
    await tick(user, 'Tags', 'APAC');
    expect(operator().textContent).toBe('is not all of');
    await user.keyboard('{Escape}');
    await apply(user);
    expect(onApply).toHaveBeenCalledWith({
      join: 'and',
      rows: [
        {
          group: true,
          join: 'and',
          rows: [{ key: 'tags', op: 'isnot', value: ['EMEA', 'APAC'], match: 'all' }],
        },
      ],
    });
  });

  it('goes back to Any when the key changes', async () => {
    const { user } = panel(two('is', 'all'));
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    await user.click(within(rowAt()).getAllByRole('combobox')[0] as HTMLElement);
    await user.click(within(await screen.findByRole('listbox')).getByText('Status'));
    await build(user, 'APAC', 'EMEA');
    expect(operator().textContent).toBe('is any of');
  });

  it('goes back to Any when the row is removed', async () => {
    const { user } = panel(two('is', 'all'));
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    await user.click(screen.getByRole('button', { name: 'Filter actions' }));
    await user.click(await screen.findByRole('menuitem', { name: 'Remove' }));
    await build(user, 'APAC', 'EMEA');
    expect(operator().textContent).toBe('is any of');
  });

  it('goes back to Any on Clear all, and the empty filter is applied', async () => {
    const { onApply, user } = panel(two('is', 'all'));
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    await user.click(screen.getByRole('button', { name: 'Clear all' }));
    expect(onApply).toHaveBeenCalledWith({ join: 'and', rows: [] });
    await build(user, 'APAC', 'EMEA');
    expect(operator().textContent).toBe('is any of');
  });

  /* 6 · AN OPERATOR THAT TAKES NO VALUE */
  it('is empty chosen over two values takes them, as it did; the way back is is, then the values', async () => {
    const { onApply, user } = panel(two('is', 'all'));
    await choose(user, 'is empty');
    expect(operator().textContent).toBe('is empty');
    expect(screen.queryByRole('combobox', { name: /values$/ })).not.toBeInTheDocument();
    /* no value is left, so the menu is the key's own again */
    const list = await menu(user);
    expect(
      within(list)
        .getAllByRole('option')
        .map((o) => o.textContent)
    ).toEqual(OPERATORS.pick.map(([, label]) => label));
    await user.click(within(list).getByText('is'));
    await tick(user, 'Tags', 'APAC', 'EMEA');
    expect(operator().textContent).toBe('is any of');
    await user.keyboard('{Escape}');
    await choose(user, 'is not all of');
    expect(operator().textContent).toBe('is not all of');
    await apply(user);
    expect(applied(onApply)).toEqual({
      key: 'tags',
      op: 'isnot',
      value: ['APAC', 'EMEA'],
      match: 'all',
    });
  });

  it('draws no value control for "is empty" and "is not empty"', () => {
    panel({ join: 'and', rows: [row('tags', 'empty', null), row('status', 'notempty', null)] });
    /* key and operator for each row, and no value field */
    expect(screen.getAllByRole('combobox')).toHaveLength(4);
    expect(screen.queryByRole('combobox', { name: /values$/ })).not.toBeInTheDocument();
    expect(operator(0).textContent).toBe('is empty');
  });

  /* 4 · THE HIGHLIGHT */
  it('is not there on the first paint of a saved filter, and nothing is said', () => {
    panel(two('is', 'all'));
    expect(flash()).not.toBeInTheDocument();
    expect(said()).toBeEmptyDOMElement();
  });

  it('plays when the second value is ticked, and says what the operator turned into', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    await tick(user, 'Tags', 'EMEA');
    expect(operator().textContent).toBe('is any of');
    expect(flash()).toBeInTheDocument();
    /* a layer of its own that animates and nothing else: the wash for a second, or simply there with less motion */
    expect(flash()).toHaveClass(
      'mdt-animate-operator-turned',
      'motion-reduce:mdt-animate-operator-turned-still',
      'mdt-pointer-events-none',
      'mdt-bg-blue-10'
    );
    expect(flash()).toHaveAttribute('aria-hidden', 'true');
    expect(said()).toHaveTextContent('Operator changed to is any of.');
    expect(said()).toHaveAttribute('aria-live', 'polite');
  });

  it('leaves the value list open and the focus where it was', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    await tick(user, 'Tags', 'EMEA');
    expect(flash()).toBeInTheDocument();
    expect(screen.getByRole('listbox', { name: 'Tags values' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'EMEA' })).toHaveFocus();
  });

  it('plays on the way down too: an untick, and a chip removed', async () => {
    const { user } = panel(two('isnot'));
    await tick(user, 'Tags', 'EMEA');
    expect(operator().textContent).toBe('is not');
    expect(flash()).toHaveAttribute('data-operator-flash', '1');
    expect(said()).toHaveTextContent('Operator changed to is not.');
    await tick(user, 'Tags', 'EMEA');
    expect(flash()).toHaveAttribute('data-operator-flash', '2');
    expect(said()).toHaveTextContent('Operator changed to is none of.');
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    expect(flash()).toHaveAttribute('data-operator-flash', '3');
    expect(said()).toHaveTextContent('Operator changed to is not.');
  });

  it('plays on Select all and on Clear', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'], 'all')] });
    await user.click(field('Tags'));
    await user.click(await screen.findByRole('button', { name: 'Select all' }));
    expect(flash()).toHaveAttribute('data-operator-flash', '1');
    expect(said()).toHaveTextContent('Operator changed to is all of.');
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(flash()).toHaveAttribute('data-operator-flash', '2');
    expect(said()).toHaveTextContent('Operator changed to is.');
  });

  it('carries on when a third value is ticked within its second: it does not start over', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    await tick(user, 'Tags', 'EMEA');
    const playing = flash();
    expect(playing).toHaveAttribute('data-operator-flash', '1');
    await tick(user, 'Tags', 'FinServ');
    /* the same layer, not a new one: an animation on it is where it was */
    expect(flash()).toBe(playing);
    expect(flash()).toHaveAttribute('data-operator-flash', '1');
  });

  it('is gone when its second has run', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    await tick(user, 'Tags', 'EMEA');
    fireEvent.animationEnd(flash() as HTMLElement);
    expect(flash()).not.toBeInTheDocument();
    /* and the words stay for whoever reads them late */
    expect(said()).toHaveTextContent('Operator changed to is any of.');
  });

  it('does not play when the person changes the operator', async () => {
    const { user } = panel(two());
    await choose(user, 'is all of');
    expect(flash()).not.toBeInTheDocument();
    expect(said()).toBeEmptyDOMElement();
    await choose(user, 'is empty');
    expect(flash()).not.toBeInTheDocument();
    expect(said()).toBeEmptyDOMElement();
  });

  it('does not play when the count changes without crossing two', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', [])] });
    await tick(user, 'Tags', 'APAC');
    expect(flash()).not.toBeInTheDocument();
    await tick(user, 'Tags', 'EMEA', 'FinServ');
    expect(flash()).toHaveAttribute('data-operator-flash', '1');
  });

  it('does not play when the key changes, and a highlight cut short does not come back', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    await tick(user, 'Tags', 'EMEA');
    expect(flash()).toBeInTheDocument();
    await user.keyboard('{Escape}');
    /* Clear all while it plays; then the same key again, in the row that took its place */
    await user.click(screen.getByRole('button', { name: 'Clear all' }));
    expect(flash()).not.toBeInTheDocument();
    await build(user, 'APAC');
    expect(flash()).not.toBeInTheDocument();
    expect(said()).toBeEmptyDOMElement();
  });

  /* 5 · THE OPERATOR FIELD AND THE VALUE FIELD */
  it('the operator of a key that offers Any / All is one part in both sets', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    const before = operator();
    await tick(user, 'Tags', 'EMEA');
    /* the same field, turned: it was not taken away and put back */
    expect(operator()).toBe(before);
    expect(rowAt().querySelector('[data-operator]')).toContainElement(before);
  });

  /* 7 · WHAT THE FILTER SENDS: the shape it has had since the All / Any field of 2026-12-09 */
  it('sends no match with one value, and none with several until one is chosen', async () => {
    const { onApply, user } = panel({
      join: 'and',
      rows: [row('tags', 'is', ['APAC']), row('status', 'is', ['Active', 'Trial'])],
    });
    await apply(user);
    expect((onApply.mock.calls[0]?.[0] as FilterValue).rows).toStrictEqual([
      { key: 'tags', op: 'is', value: ['APAC'] },
      { key: 'status', op: 'is', value: ['Active', 'Trial'] },
    ]);
  });

  it('sends several values on Any without a match: unset is Any', async () => {
    const { onApply, user } = panel(two());
    await apply(user);
    expect(applied(onApply)).toStrictEqual({ key: 'tags', op: 'is', value: ['APAC', 'EMEA'] });
  });

  it('applies the choice a saved filter carries, untouched', async () => {
    const { onApply, user } = panel(two('isnot', 'all'));
    await apply(user);
    expect(onApply).toHaveBeenCalledWith({
      join: 'and',
      rows: [{ key: 'tags', op: 'isnot', value: ['APAC', 'EMEA'], match: 'all' }],
    });
  });

  it('a row built in the panel is sent as the operator and its match', async () => {
    const { onApply, user } = panel({ join: 'and', rows: [] });
    await build(user, 'APAC', 'EMEA');
    await choose(user, 'is all of');
    await apply(user);
    expect(applied(onApply)).toEqual({
      key: 'tags',
      op: 'is',
      value: ['APAC', 'EMEA'],
      match: 'all',
    });
    expect(applied(onApply)).not.toHaveProperty('kept');
    /* and it means what it says */
    expect(names(applied(onApply))).toEqual(['Harbor']);
  });

  /* 9 · KEYBOARD ONLY */
  it('the operator menu works from the keyboard in both sets, and Enter in it never applies the panel', async () => {
    const { onApply, user } = panel(two());
    operator().focus();
    await user.keyboard('{ArrowDown}');
    await screen.findByRole('listbox');
    await user.keyboard('{ArrowDown}{Enter}');
    expect(operator().textContent).toBe('is all of');
    expect(onApply).not.toHaveBeenCalled();
    expect(dialog()).toBeInTheDocument();
    /* down to one value: the key's own set, from the keyboard too */
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    operator().focus();
    await user.keyboard('{ArrowDown}');
    await screen.findByRole('listbox');
    await user.keyboard('{ArrowDown}{Enter}');
    expect(operator().textContent).toBe('is not');
    expect(onApply).not.toHaveBeenCalled();
  });

  it('nothing stands between the operator and the value in the tab order', async () => {
    const { user } = panel(two());
    operator().focus();
    await user.tab();
    expect(field('Tags')).toHaveFocus();
  });

  it('Enter on the value field opens its list, toggles an option there, and never applies the panel', async () => {
    const { onApply, user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    field('Tags').focus();
    await user.keyboard('{Enter}');
    expect(await screen.findByRole('listbox', { name: 'Tags values' })).toBeInTheDocument();
    expect(onApply).not.toHaveBeenCalled();
    await user.keyboard('{ArrowDown}{Enter}');
    expect(screen.getByRole('option', { name: 'EMEA' })).toHaveAttribute('aria-selected', 'true');
    /* the operator turned under a keyboard that never left the list */
    expect(operator().textContent).toBe('is any of');
    expect(said()).toHaveTextContent('Operator changed to is any of.');
    expect(screen.getByRole('option', { name: 'EMEA' })).toHaveFocus();
    expect(onApply).not.toHaveBeenCalled();
    expect(dialog()).toBeInTheDocument();
  });

  it("Enter on a chip's remove takes the chip off, hands the focus to the field, and never applies the panel", async () => {
    const { onApply, user } = panel(two());
    screen.getByRole('button', { name: 'Remove APAC' }).focus();
    await user.keyboard('{Enter}');
    expect(screen.queryByRole('button', { name: 'Remove APAC' })).not.toBeInTheDocument();
    expect(onApply).not.toHaveBeenCalled();
    expect(dialog()).toBeInTheDocument();
    expect(field('Tags')).toHaveFocus();
  });

  it('Clear in the list empties this row alone, and the list stays open', async () => {
    const { onApply, user } = panel({
      join: 'and',
      rows: [row('tags', 'is', ['APAC', 'EMEA']), row('status', 'is', ['Active'])],
    });
    await user.click(field('Tags'));
    await user.click(await screen.findByRole('button', { name: 'Clear' }));
    /* the list is still open: Clear rests now, Select all is ready */
    expect(screen.getByRole('button', { name: 'Clear' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Select all' })).toBeEnabled();
    await user.keyboard('{Escape}');
    await apply(user);
    expect((onApply.mock.calls[0]?.[0] as FilterValue).rows).toEqual([
      { key: 'status', op: 'is', value: ['Active'] },
    ]);
  });
});

describe('the panel — it never leaves the window', () => {
  const at = (left: number, width: number, windowWidth: number) => {
    const rect = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      left,
      top: 0,
      right: left,
      bottom: 0,
      width: 0,
      height: 0,
      x: left,
      y: 0,
    } as DOMRect);
    const own = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(width);
    const win = vi
      .spyOn(document.documentElement, 'clientWidth', 'get')
      .mockReturnValue(windowWidth);
    render(
      <AdvancedFilter<Org>
        open
        keys={KEYS}
        value={{ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] }}
        onApply={vi.fn()}
      />
    );
    const slid = screen.getByRole('dialog', { name: 'Filters' }).style.left;
    rect.mockRestore();
    own.mockRestore();
    win.mockRestore();
    return slid;
  };

  it('hangs on its door while it fits', () => {
    expect(at(100, 748, 1440)).toBe('0px');
  });

  it('slides left by what would pass the right edge, keeping 16 clear', () => {
    /* 785 + 748 + 16 - 1440 = 109 */
    expect(at(785, 748, 1440)).toBe('-109px');
  });

  it('never slides past the left edge of the window', () => {
    /* a narrow window: it would need 364, the door is only 200 in - it stops 16 from the left */
    expect(at(200, 748, 600)).toBe('-184px');
  });
});
