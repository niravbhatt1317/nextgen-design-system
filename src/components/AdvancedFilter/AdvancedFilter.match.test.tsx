import { render, screen } from '@testing-library/react';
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

/* All / Any (Pranjal, 2026-12-09): "whenever we are selecting tags it can be one or more but we dont know if its in
 * or/and. so when user selects more than 1 tag then another operator will be added in a new field beside the selected
 * tags and it will show two options like any/all by default select all" - and, on approving it: "any multiselection
 * field in more filters will have this operator. so tag is one of them." */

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
  const tags = KEYS[2];
  const status = KEYS[1];

  it('is All for "is" on a key whose rows hold several values', () => {
    expect(defaultMatch(tags, 'is')).toBe('all');
  });

  it('is Any for "is not" there: none of them, as it always meant', () => {
    expect(defaultMatch(tags, 'isnot')).toBe('any');
  });

  it('is Any on a key whose rows hold one value, which can never be all of two', () => {
    expect(defaultMatch(status, 'is')).toBe('any');
    expect(defaultMatch(status, 'isnot')).toBe('any');
    expect(defaultMatch(undefined, 'is')).toBe('any');
  });
});

describe('showsMatch', () => {
  it('wants a key with options, is or is not, and two or more picked', () => {
    expect(showsMatch(row('tags', 'is', ['APAC', 'EMEA']), KEYS)).toBe(true);
    expect(showsMatch(row('status', 'isnot', ['Active', 'Trial']), KEYS)).toBe(true);
  });

  it('stays away with one value, no value, another operator or a text key', () => {
    expect(showsMatch(row('tags', 'is', ['APAC']), KEYS)).toBe(false);
    expect(showsMatch(row('tags', 'is', []), KEYS)).toBe(false);
    expect(showsMatch(row('tags', 'empty', null), KEYS)).toBe(false);
    expect(showsMatch(row('name', 'is', 'Harbor'), KEYS)).toBe(false);
    expect(showsMatch({ key: null, op: null, value: null }, KEYS)).toBe(false);
  });
});

describe('matchRow — a key whose rows hold several values', () => {
  it('is + All (the default): the row has every picked value', () => {
    expect(names(row('tags', 'is', ['APAC', 'EMEA']))).toEqual(['Harbor']);
    expect(names(row('tags', 'is', ['APAC', 'EMEA'], 'all'))).toEqual(['Harbor']);
  });

  it('is + Any: the row has at least one', () => {
    expect(names(row('tags', 'is', ['APAC', 'EMEA'], 'any'))).toEqual([
      'Harbor',
      'Northwind',
      'Polaris',
    ]);
  });

  it('is not + Any (the default): the row has none of them', () => {
    expect(names(row('tags', 'isnot', ['APAC', 'EMEA']))).toEqual(['Orchard']);
  });

  it('is not + All: the row is missing at least one', () => {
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
    expect(matchRow({ labels: 'APAC,EMEA' }, row('tags', 'is', ['APAC', 'EMEA']), keys)).toBe(true);
    expect(matchRow({ labels: 'APAC' }, row('tags', 'is', ['APAC', 'EMEA']), keys)).toBe(false);
  });
});

describe('matchRow — a key whose rows hold one value', () => {
  it('several values still mean any of them', () => {
    expect(names(row('status', 'is', ['Active', 'Trial']))).toEqual([
      'Harbor',
      'Northwind',
      'Polaris',
    ]);
    expect(names(row('status', 'isnot', ['Active', 'Trial']))).toEqual(['Orchard']);
  });

  it('All can only be answered when the picked values are one and the same', () => {
    expect(names(row('status', 'is', ['Active', 'Trial'], 'all'))).toEqual([]);
    expect(names(row('status', 'isnot', ['Active', 'Trial'], 'all'))).toHaveLength(4);
  });
});

describe('the panel — the All / Any field', () => {
  const panel = (value: FilterValue) => {
    const onApply = vi.fn();
    render(<AdvancedFilter<Org> open keys={KEYS} value={value} onApply={onApply} />);
    return { onApply, user: userEvent.setup() };
  };
  const field = () => screen.queryByRole('combobox', { name: /match all or any/i });

  it('is not there with one value picked', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC'])] });
    expect(field()).not.toBeInTheDocument();
    expect(screen.getByRole('dialog')).toHaveStyle({ width: '656px' });
  });

  it('arrives beside the value with two picked, on All for tags, and the panel grows one column', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'])] });
    expect(field()).toHaveTextContent('All');
    expect(screen.getByRole('dialog')).toHaveStyle({ width: '748px' });
  });

  it('starts on Any for a key whose rows hold one value', () => {
    panel({ join: 'and', rows: [row('status', 'is', ['Active', 'Trial'])] });
    expect(field()).toHaveTextContent('Any');
  });

  it('shows the choice the filter already carries', () => {
    panel({ join: 'and', rows: [row('tags', 'is', ['APAC', 'EMEA'], 'any')] });
    expect(field()).toHaveTextContent('Any');
  });

  it('applies the choice with the row', async () => {
    const { onApply, user } = panel({
      join: 'and',
      rows: [row('tags', 'is', ['APAC', 'EMEA'], 'any')],
    });
    await user.click(screen.getByRole('button', { name: /apply/i }));
    expect(onApply).toHaveBeenCalledWith({
      join: 'and',
      rows: [{ key: 'tags', op: 'is', value: ['APAC', 'EMEA'], match: 'any' }],
    });
  });

  it('forgets the choice once fewer than two values are left', async () => {
    const { onApply, user } = panel({
      join: 'and',
      rows: [row('tags', 'is', ['APAC', 'EMEA'], 'any')],
    });
    await user.click(screen.getByRole('button', { name: 'Remove APAC' }));
    expect(field()).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /apply/i }));
    const applied = onApply.mock.calls[0]?.[0] as FilterValue;
    expect((applied.rows[0] as FilterRow).match).toBeUndefined();
  });
});

describe('the panel — it never leaves the window', () => {
  const at = (left: number, width: number, windowWidth: number) => {
    const rect = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({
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
    const slid = screen.getByRole('dialog').style.left;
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
