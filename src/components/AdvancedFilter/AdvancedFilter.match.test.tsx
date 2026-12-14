import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  AdvancedFilter,
  applyAdvanced,
  defaultMatch,
  matchRow,
  showsMatch,
} from './AdvancedFilter';
import type { FilterKey, FilterMatch, FilterRow, FilterValue } from './AdvancedFilter.types';

/* Any / All is a switch docked in the front of the value field (Nikhil's second brief of 2026-12-11: "It moves inside
 * the value field, at the front, the way a phone number field holds its country code, and it becomes a one-click
 * switch in place of a dropdown"). It replaces the All / Any field of 2026-12-09 (Pranjal: "when user selects more than
 * 1 tag then another operator will be added in a new field beside the selected tags"), which these tests were first
 * written for: the choice, its place in the filter and what it means are kept; the field beside the value, its All
 * default and its showing on every key with options are not. */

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

describe('the panel — Any / All docked in the value field', () => {
  const panel = (value: FilterValue) => {
    const onApply = vi.fn();
    render(<AdvancedFilter<Org> open keys={KEYS} value={value} onApply={onApply} />);
    return { onApply, user: userEvent.setup() };
  };
  const field = (label: string) => screen.getByRole('combobox', { name: label + ' values' });
  const box = (label: string) => field(label).parentElement as HTMLElement;
  const theSwitch = () =>
    screen.queryByRole('button', { name: /^Match (any|all) of the selected values/ });
  const applied = (onApply: ReturnType<typeof vi.fn>) =>
    (onApply.mock.calls[0]?.[0] as FilterValue).rows[0] as FilterRow;
  const apply = (user: ReturnType<typeof userEvent.setup>) =>
    user.click(screen.getByRole('button', { name: /apply/i }));

  it('adds no field to the row when a second value is picked, and the panel keeps its width', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    /* key, operator, value - and no fourth field */
    expect(screen.getAllByRole('combobox')).toHaveLength(3);
    expect(screen.queryByRole('combobox', { name: /match all or any/i })).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: 'Filters' })).toHaveStyle({ width: '748px' });
  });

  it('is as wide with one value as with two', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    expect(screen.getByRole('dialog', { name: 'Filters' })).toHaveStyle({ width: '748px' });
  });

  /* THE THREE CONDITIONS */
  it('shows the switch inside the value field of a key whose rows hold several values, on Any', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    expect(theSwitch()).toHaveTextContent('Any');
    expect(box('Tags')).toContainElement(theSwitch());
    expect(
      screen.getByRole('dialog', { name: 'Filters' }).querySelector('[data-row]')
    ).toHaveAttribute('data-match', 'any');
  });

  it('shows it under "is not" too, and with every value picked', () => {
    panel({ join: 'and', rows: [row('tags', 'isnot', ['APAC', 'EMEA', 'FinServ'])] });
    expect(theSwitch()).toBeInTheDocument();
  });

  it('is a plain field with no value and with one', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC']), row('status', 'is', [])] });
    expect(theSwitch()).not.toBeInTheDocument();
    expect(within(box('Status')).getByText('Select value')).toBeInTheDocument();
  });

  it('never shows it on a key whose rows hold one value, whatever is picked or carried', () => {
    panel({ join: 'and', rows: [row('status', 'is', ['Active', 'Trial', 'Suspended'], 'all')] });
    expect(theSwitch()).not.toBeInTheDocument();
    expect(box('Status').querySelector('[data-match-switch]')).not.toBeInTheDocument();
  });

  it('shows the choice a saved filter carries', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'], 'all')] });
    expect(theSwitch()).toHaveTextContent('All');
    expect(theSwitch()).toHaveAccessibleName('Match all of the selected values. Switch to any.');
  });

  it('puts no word between the chips', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA', 'FinServ'], 'all')] });
    const picks = box('Tags').querySelector('.mdt-select-picks') as HTMLElement;
    expect(picks).toHaveTextContent('APACEMEA+1');
    expect(picks.querySelector('[data-joiner]')).not.toBeInTheDocument();
  });

  /* THE SWITCH */
  it('one press turns it to All, nothing opens, and the row is applied with it', async () => {
    const { onApply, user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    await user.click(theSwitch() as HTMLElement);
    expect(theSwitch()).toHaveTextContent('All');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await apply(user);
    expect(onApply).toHaveBeenCalledWith({
      join: 'and',
      rows: [{ key: 'tags', op: 'is', value: ['APAC', 'EMEA'], match: 'all' }],
    });
  });

  it('Enter on the switch turns it and does not apply the panel', async () => {
    const { onApply, user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    theSwitch()?.focus();
    await user.keyboard('{Enter}');
    expect(theSwitch()).toHaveTextContent('All');
    expect(onApply).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
    await user.keyboard(' ');
    expect(theSwitch()).toHaveTextContent('Any');
  });

  it('a press while the value list is open leaves the list open', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    await user.click(field('Tags'));
    await screen.findByRole('listbox', { name: 'Tags values' });
    await user.click(theSwitch() as HTMLElement);
    expect(theSwitch()).toHaveTextContent('All');
    expect(screen.getByRole('listbox', { name: 'Tags values' })).toBeInTheDocument();
  });

  it('stands between the operator and the value in the tab order', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    screen.getAllByRole('combobox')[1]?.focus();
    await user.tab();
    expect(theSwitch()).toHaveFocus();
    await user.tab();
    expect(field('Tags')).toHaveFocus();
  });

  /* WHAT THE FILTER SENDS: the shape the All / Any field of 2026-12-09 sent */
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
    const { onApply, user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    await apply(user);
    expect(applied(onApply)).toStrictEqual({ key: 'tags', op: 'is', value: ['APAC', 'EMEA'] });
  });

  it('applies the choice a saved filter carries, untouched', async () => {
    const { onApply, user } = panel({
      join: 'and',
      rows: [row('tags', 'isnot', ['APAC', 'EMEA'], 'all')],
    });
    await apply(user);
    expect(onApply).toHaveBeenCalledWith({
      join: 'and',
      rows: [{ key: 'tags', op: 'isnot', value: ['APAC', 'EMEA'], match: 'all' }],
    });
  });

  /* THE CHOICE AND THE SELECTION. The All / Any field dropped the choice when fewer than two values were left; the
   * brief asks for that behaviour to be kept where it differs from what it expected ("If the current dropdown
   * behaves differently, keep its behaviour and tell me"). */
  it('drops the choice when fewer than two values are left, so one value is sent without a match', async () => {
    const { onApply, user } = panel({
      join: 'and',
      rows: [row('tags', 'is', ['APAC', 'EMEA'], 'all')],
    });
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    expect(theSwitch()).not.toBeInTheDocument();
    await apply(user);
    expect(applied(onApply).match).toBeUndefined();
    expect(applied(onApply)).toEqual({ key: 'tags', op: 'is', value: ['EMEA'] });
  });

  it('a second value picked again starts on Any', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'], 'all')] });
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    await user.click(field('Tags'));
    await user.click(await screen.findByRole('option', { name: 'FinServ' }));
    expect(theSwitch()).toHaveTextContent('Any');
  });

  it('keeps the choice while values are added and removed above one', async () => {
    const { user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'], 'all')] });
    await user.click(field('Tags'));
    await user.click(await screen.findByRole('option', { name: 'FinServ' }));
    expect(theSwitch()).toHaveTextContent('All');
    await user.click(screen.getByRole('option', { name: 'APAC' }));
    expect(theSwitch()).toHaveTextContent('All');
  });

  it('Clear all starts the panel again: no switch, and the empty filter is applied', async () => {
    const { onApply, user } = panel({
      join: 'and',
      rows: [row('tags', 'is', ['APAC', 'EMEA'], 'all')],
    });
    await user.click(screen.getByRole('button', { name: 'Clear all' }));
    expect(onApply).toHaveBeenCalledWith({ join: 'and', rows: [] });
    expect(theSwitch()).not.toBeInTheDocument();
  });

  it('draws no value control for "is empty" and "is not empty"', () => {
    panel({ join: 'and', rows: [row('tags', 'empty', null), row('status', 'notempty', null)] });
    /* key and operator for each row, and no value field */
    expect(screen.getAllByRole('combobox')).toHaveLength(4);
    expect(screen.queryByRole('combobox', { name: /values$/ })).not.toBeInTheDocument();
    expect(theSwitch()).not.toBeInTheDocument();
  });

  it('Enter on the value field opens its list, toggles an option there, and never applies the panel', async () => {
    const { onApply, user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    field('Tags').focus();
    await user.keyboard('{Enter}');
    expect(await screen.findByRole('listbox', { name: 'Tags values' })).toBeInTheDocument();
    expect(onApply).not.toHaveBeenCalled();
    await user.keyboard('{ArrowDown}{Enter}');
    expect(screen.getByRole('option', { name: 'EMEA' })).toHaveAttribute('aria-selected', 'true');
    expect(onApply).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
  });

  it("Enter on a chip's remove takes the chip off, hands the focus to the field, and never applies the panel", async () => {
    const { onApply, user } = panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    screen.getByRole('button', { name: 'Remove APAC' }).focus();
    await user.keyboard('{Enter}');
    expect(screen.queryByRole('button', { name: 'Remove APAC' })).not.toBeInTheDocument();
    expect(onApply).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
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
