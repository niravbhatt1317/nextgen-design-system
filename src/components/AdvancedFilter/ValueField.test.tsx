import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { chipsFor, ValueField } from './ValueField';
import type { FilterMatch } from './AdvancedFilter.types';

/* The value of a filter row whose key has a list of options (Nikhil's second brief of 2026-12-11): the Any / All
 * switch docked in the front of the field once three things are true, the chips, and the list's one header line - a
 * count, Select all and Clear. */

const TAGS = ['Contractor', 'Finance', 'On-call', 'Remote'];

function Held({
  start = [],
  matchable = true,
  match: startMatch = 'any',
  negated = false,
  options = TAGS,
  onChange,
  onMatch,
}: {
  start?: string[];
  matchable?: boolean;
  match?: FilterMatch;
  negated?: boolean;
  options?: string[];
  onChange?: (next: string[]) => void;
  onMatch?: (next: FilterMatch) => void;
}) {
  const [value, setValue] = useState(start);
  const [match, setMatch] = useState<FilterMatch>(startMatch);
  return (
    <ValueField
      label="Tags"
      options={options}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
      matchable={matchable}
      match={match}
      onMatch={(next) => {
        setMatch(next);
        onMatch?.(next);
      }}
      negated={negated}
    />
  );
}

const setup = (props: Parameters<typeof Held>[0] = {}) => {
  render(<Held {...props} />);
  return userEvent.setup();
};
const field = () => screen.getByRole('combobox', { name: 'Tags values' });
const box = () => field().parentElement as HTMLElement;
const picks = () => box().querySelector('.mdt-select-picks');
const dock = () => box().querySelector('[data-match-dock]') as HTMLElement;
/* the switch, as a person meets it: a button named for the choice it holds */
const theSwitch = () =>
  screen.queryByRole('button', { name: /^Match (any|all) of the selected values/ });
const list = () => screen.getByRole('listbox', { name: 'Tags values' });
const header = () => document.querySelector('[data-value-header]') as HTMLElement;
const count = () => header().querySelector('[data-value-count]');
const selectAll = () => within(header()).getByRole('button', { name: 'Select all' });
const clear = () => within(header()).getByRole('button', { name: 'Clear' });
const open = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(field());
  return screen.findByRole('listbox', { name: 'Tags values' });
};
/* gone from the page, not only out of reach: it stays drawn for its 200ms on the way out */
const gone = () =>
  waitFor(() => {
    expect(box().querySelector('[data-match-switch]')).not.toBeInTheDocument();
  });

describe('when Any / All shows: the three conditions', () => {
  it('a key that offers it is a plain field with no value and with one', () => {
    const { unmount } = render(<Held />);
    expect(theSwitch()).not.toBeInTheDocument();
    expect(box().querySelector('[data-match-switch]')).not.toBeInTheDocument();
    expect(dock()).toHaveAttribute('data-state', 'closed');
    expect(box()).not.toHaveAttribute('data-match');
    unmount();
    render(<Held start={['Finance']} />);
    expect(theSwitch()).not.toBeInTheDocument();
    expect(dock()).toHaveAttribute('data-state', 'closed');
  });

  it.each([
    ['two', ['Contractor', 'Finance']],
    ['three', ['Contractor', 'Finance', 'On-call']],
    ['every one', TAGS],
  ])('shows with %s picked', (_, start) => {
    setup({ start });
    expect(theSwitch()).toBeInTheDocument();
    expect(dock()).toHaveAttribute('data-state', 'open');
    expect(box()).toHaveAttribute('data-match', 'any');
  });

  it.each([
    ['none', []],
    ['one', ['Finance']],
    ['two', ['Contractor', 'Finance']],
    ['every one', TAGS],
  ])('a key that does not offer it never shows it: %s picked', (_, start) => {
    setup({ start, matchable: false, match: 'all' });
    expect(theSwitch()).not.toBeInTheDocument();
    expect(box().querySelector('[data-match-switch]')).not.toBeInTheDocument();
    expect(box()).not.toHaveAttribute('data-match');
  });
});

describe('coming and going', () => {
  it('is there on the first paint of a saved filter', () => {
    setup({ start: ['Contractor', 'Finance'], match: 'all' });
    expect(theSwitch()).toHaveTextContent('All');
    expect(dock()).toHaveAttribute('data-state', 'open');
  });

  it('arrives with the second value ticked in the list, and the list stays open', async () => {
    const user = setup({ start: ['Finance'] });
    await open(user);
    expect(theSwitch()).not.toBeInTheDocument();
    await user.click(screen.getByRole('option', { name: 'Remote' }));
    expect(theSwitch()).toBeInTheDocument();
    expect(list()).toBeInTheDocument();
    /* the focus is where it was: on the option that was ticked */
    expect(screen.getByRole('option', { name: 'Remote' })).toHaveFocus();
  });

  it('arrives on Select all', async () => {
    const user = setup();
    await open(user);
    await user.click(selectAll());
    expect(theSwitch()).toBeInTheDocument();
    expect(list()).toBeInTheDocument();
  });

  it('leaves when a row is unticked down to one, and the list stays open', async () => {
    const user = setup({ start: ['Finance', 'Remote'] });
    await open(user);
    await user.click(screen.getByRole('option', { name: 'Remote' }));
    expect(theSwitch()).not.toBeInTheDocument();
    expect(dock()).toHaveAttribute('data-state', 'closed');
    expect(list()).toBeInTheDocument();
    await gone();
  });

  it('leaves on Clear', async () => {
    const user = setup({ start: ['Finance', 'Remote', 'On-call'] });
    await open(user);
    await user.click(clear());
    expect(theSwitch()).not.toBeInTheDocument();
    expect(list()).toBeInTheDocument();
    await gone();
  });

  it('leaves when a chip is removed', async () => {
    const user = setup({ start: ['Finance', 'Remote'] });
    await user.click(screen.getByRole('button', { name: 'Remove Finance' }));
    expect(theSwitch()).not.toBeInTheDocument();
    await gone();
  });

  it('a chip removed while the list is open leaves the list open', async () => {
    const user = setup({ start: ['Finance', 'Remote', 'On-call'] });
    await open(user);
    await user.click(screen.getByRole('button', { name: 'Remove Finance' }));
    expect(list()).toBeInTheDocument();
    expect(screen.getAllByRole('option', { selected: true })).toHaveLength(2);
  });

  it('hands the focus to the field if it leaves while it holds it', () => {
    const props = { label: 'Tags', options: TAGS, onChange: vi.fn(), onMatch: vi.fn() };
    const { rerender } = render(
      <ValueField {...props} value={['Finance', 'Remote']} matchable match="any" />
    );
    theSwitch()?.focus();
    expect(theSwitch()).toHaveFocus();
    rerender(<ValueField {...props} value={['Finance']} matchable match="any" />);
    expect(field()).toHaveFocus();
  });
});

describe('the switch', () => {
  it('shows the word it holds, and its name says the choice and what a press does', () => {
    const { unmount } = render(<Held start={['Finance', 'Remote']} />);
    expect(theSwitch()).toHaveTextContent('Any');
    expect(theSwitch()).toHaveAccessibleName('Match any of the selected values. Switch to all.');
    unmount();
    render(<Held start={['Finance', 'Remote']} match="all" />);
    expect(theSwitch()).toHaveTextContent('All');
    expect(theSwitch()).toHaveAccessibleName('Match all of the selected values. Switch to any.');
  });

  it('one click turns it, and back; no list and no menu opens', async () => {
    const onMatch = vi.fn();
    const user = setup({ start: ['Finance', 'Remote'], onMatch });
    await user.click(theSwitch() as HTMLElement);
    expect(onMatch).toHaveBeenLastCalledWith('all');
    expect(theSwitch()).toHaveTextContent('All');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await user.click(theSwitch() as HTMLElement);
    expect(onMatch).toHaveBeenLastCalledWith('any');
  });

  it('Enter and Space turn it too', async () => {
    const onMatch = vi.fn();
    const user = setup({ start: ['Finance', 'Remote'], onMatch });
    theSwitch()?.focus();
    await user.keyboard('{Enter}');
    expect(onMatch).toHaveBeenLastCalledWith('all');
    await user.keyboard(' ');
    expect(onMatch).toHaveBeenLastCalledWith('any');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('Enter on it does not reach whatever the field sits in', async () => {
    const outer = vi.fn();
    render(
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- stands for the panel, which applies on Enter
      <div onKeyDown={(e) => e.key === 'Enter' && outer()}>
        <Held start={['Finance', 'Remote']} />
      </div>
    );
    const user = userEvent.setup();
    theSwitch()?.focus();
    await user.keyboard('{Enter}');
    expect(theSwitch()).toHaveTextContent('All');
    expect(outer).not.toHaveBeenCalled();
  });

  it('a press on it leaves an open list open', async () => {
    const onMatch = vi.fn();
    const user = setup({ start: ['Finance', 'Remote'], onMatch });
    await open(user);
    await user.click(theSwitch() as HTMLElement);
    expect(onMatch).toHaveBeenCalledWith('all');
    expect(list()).toBeInTheDocument();
  });

  it.each([
    ['is', 'any', 'Any: has at least one of the selected. Click to switch to All.'],
    ['is', 'all', 'All: has every one of the selected. Click to switch to Any.'],
    ['is not', 'any', 'Any: has none of the selected. Click to switch to All.'],
    ['is not', 'all', 'All: does not have every one of the selected. Click to switch to Any.'],
  ] as const)(
    'under "%s", on %s, the hint reads as the brief words it',
    async (op, match, hint) => {
      const user = setup({ start: ['Finance', 'Remote'], match, negated: op === 'is not' });
      await user.hover(theSwitch() as HTMLElement);
      expect((await screen.findAllByText(hint)).length).toBeGreaterThan(0);
    }
  );

  it('shows the hint on keyboard focus, and stands before the field in the tab order', async () => {
    const user = setup({ start: ['Finance', 'Remote'] });
    await user.tab();
    expect(theSwitch()).toHaveFocus();
    expect(
      (await screen.findAllByText('Any: has at least one of the selected. Click to switch to All.'))
        .length
    ).toBeGreaterThan(0);
    await user.tab();
    expect(field()).toHaveFocus();
  });

  it('without the switch, Tab reaches the field first', async () => {
    const user = setup({ start: ['Finance'] });
    await user.tab();
    expect(field()).toHaveFocus();
  });
});

describe('the closed field', () => {
  it('shows the placeholder with nothing picked', () => {
    setup();
    expect(picks()).toHaveTextContent('Select value');
  });

  it('shows one chip', () => {
    setup({ start: ['Finance'] });
    expect(picks()).toHaveTextContent('Finance');
    expect(picks()?.querySelectorAll('.mdt-select-pill')).toHaveLength(1);
  });

  it('shows two chips at most, then "+N", and no word between them', () => {
    setup({ start: ['Contractor', 'On-call', 'Remote', 'Finance'], match: 'all' });
    expect(picks()).toHaveTextContent('ContractorOn-call+2');
    expect(picks()?.querySelectorAll('.mdt-select-pill')).toHaveLength(2);
    expect(picks()?.querySelector('[data-joiner]')).not.toBeInTheDocument();
  });

  it('each chip takes itself off without opening the list', async () => {
    const onChange = vi.fn();
    const user = setup({ start: ['Contractor', 'On-call'], onChange });
    await user.click(screen.getByRole('button', { name: 'Remove Contractor' }));
    expect(onChange).toHaveBeenCalledWith(['On-call']);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('a chip removed from the keyboard hands the focus to the field: it is never lost', async () => {
    const user = setup({ start: ['Contractor'], matchable: false });
    screen.getByRole('button', { name: 'Remove Contractor' }).focus();
    await user.keyboard('{Enter}');
    expect(picks()).toHaveTextContent('Select value');
    expect(field()).toHaveFocus();
  });
});

/* the "+N" counts only the room that is left: 64 for a lone chip, 80 each for two, 4 between, 30 for the "+N" */
describe('chipsFor: how many chips the room holds', () => {
  it('one value always has the field to itself', () => {
    expect(chipsFor(20, 1)).toBe(1);
    expect(chipsFor(400, 0)).toBe(0);
  });

  it('two when both fit, with and without a "+N" after them', () => {
    expect(chipsFor(164, 2)).toBe(2);
    expect(chipsFor(198, 5)).toBe(2);
    expect(chipsFor(400, 5)).toBe(2);
  });

  it('one, and a larger "+N", when the room is short of two', () => {
    expect(chipsFor(163, 2)).toBe(1);
    expect(chipsFor(197, 5)).toBe(1);
    expect(chipsFor(98, 3)).toBe(1);
  });

  it('none, and the "+N" counts them all, when not even one fits beside it', () => {
    expect(chipsFor(97, 3)).toBe(0);
    expect(chipsFor(40, 2)).toBe(0);
  });
});

describe('the header: a count, Select all and Clear', () => {
  it('nothing picked: "4 values", Select all ready and Clear resting', async () => {
    const user = setup();
    await open(user);
    expect(count()).toHaveTextContent('4 values');
    expect(selectAll()).toBeEnabled();
    expect(clear()).toBeDisabled();
  });

  it('some picked: "3 selected", and both ready', async () => {
    const user = setup({ start: ['Finance', 'Remote', 'On-call'] });
    await open(user);
    expect(count()).toHaveTextContent('3 selected');
    expect(selectAll()).toBeEnabled();
    expect(clear()).toBeEnabled();
  });

  it('one picked: "1 selected"', async () => {
    const user = setup({ start: ['Finance'] });
    await open(user);
    expect(count()).toHaveTextContent('1 selected');
  });

  it('everything picked: "All 4 selected", Select all resting and Clear ready', async () => {
    const user = setup({ start: [...TAGS] });
    await open(user);
    expect(count()).toHaveTextContent('All 4 selected');
    expect(selectAll()).toBeDisabled();
    expect(clear()).toBeEnabled();
  });

  it('is the same line on a key that does not offer Any / All', async () => {
    const user = setup({ matchable: false, start: ['Finance', 'Remote'] });
    await open(user);
    expect(count()).toHaveTextContent('2 selected');
    expect(within(header()).getAllByRole('button')).toHaveLength(2);
  });

  it('Select all picks every option, leaves the list open and hands its focus to Clear', async () => {
    const onChange = vi.fn();
    const user = setup({ onChange });
    await open(user);
    await user.click(selectAll());
    expect(onChange).toHaveBeenCalledWith(TAGS);
    expect(list()).toBeInTheDocument();
    expect(screen.getAllByRole('option', { selected: true })).toHaveLength(4);
    expect(selectAll()).toBeDisabled();
    expect(clear()).toHaveFocus();
  });

  it('Clear takes them all off, leaves the list open and hands its focus to Select all', async () => {
    const onChange = vi.fn();
    const user = setup({ start: ['Finance', 'Remote'], onChange });
    await open(user);
    await user.click(clear());
    expect(onChange).toHaveBeenCalledWith([]);
    expect(list()).toBeInTheDocument();
    expect(screen.queryAllByRole('option', { selected: true })).toHaveLength(0);
    expect(clear()).toBeDisabled();
    expect(selectAll()).toHaveFocus();
  });

  it('says the count when it changes', async () => {
    const user = setup({ start: ['Finance'] });
    await open(user);
    const said = document.querySelector('[data-value-said]') as HTMLElement;
    expect(said).toHaveAttribute('aria-live', 'polite');
    expect(said).toHaveTextContent('1 of 4 selected');
    await user.click(screen.getByRole('option', { name: 'Remote' }));
    expect(said).toHaveTextContent('2 of 4 selected');
  });
});

describe('the list', () => {
  it('is a multi-select listbox with every option, the picked ones marked', async () => {
    const user = setup({ start: ['Finance'] });
    const options = await open(user);
    expect(options).toHaveAttribute('aria-multiselectable', 'true');
    expect(within(options).getAllByRole('option')).toHaveLength(4);
    expect(within(options).getByRole('option', { name: 'Finance' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
  });

  it('picking and unpicking keep it open', async () => {
    const onChange = vi.fn();
    const user = setup({ start: ['Finance'], onChange });
    await open(user);
    await user.click(screen.getByRole('option', { name: 'Remote' }));
    expect(onChange).toHaveBeenLastCalledWith(['Finance', 'Remote']);
    await user.click(screen.getByRole('option', { name: 'Finance' }));
    expect(onChange).toHaveBeenLastCalledWith(['Remote']);
    expect(list()).toBeInTheDocument();
  });
});

describe('with the keyboard alone', () => {
  it('Enter on the field opens the list, on the first picked option', async () => {
    const user = setup({ start: ['On-call'] });
    field().focus();
    await user.keyboard('{Enter}');
    await screen.findByRole('listbox', { name: 'Tags values' });
    expect(screen.getByRole('option', { name: 'On-call' })).toHaveFocus();
  });

  it('Space opens it too, on the first option when nothing is picked', async () => {
    const user = setup();
    field().focus();
    await user.keyboard(' ');
    await screen.findByRole('listbox', { name: 'Tags values' });
    expect(screen.getByRole('option', { name: 'Contractor' })).toHaveFocus();
  });

  it('Down walks the options and Up climbs into the header: Clear, then Select all', async () => {
    const user = setup({ start: ['Contractor', 'Finance'] });
    field().focus();
    await user.keyboard('{ArrowDown}');
    await screen.findByRole('listbox', { name: 'Tags values' });
    expect(screen.getByRole('option', { name: 'Contractor' })).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('option', { name: 'Finance' })).toHaveFocus();
    await user.keyboard('{ArrowUp}{ArrowUp}');
    expect(clear()).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(selectAll()).toHaveFocus();
  });

  it('a resting action is stepped over', async () => {
    const user = setup({ start: [...TAGS] });
    field().focus();
    await user.keyboard('{ArrowDown}');
    await screen.findByRole('listbox', { name: 'Tags values' });
    await user.keyboard('{ArrowUp}');
    expect(clear()).toHaveFocus();
    /* Select all rests: Up has nowhere further to go */
    await user.keyboard('{ArrowUp}');
    expect(clear()).toHaveFocus();
  });

  it('Clear from the keyboard leaves the focus on a control that can be used', async () => {
    const user = setup({ start: ['Contractor', 'Finance'] });
    field().focus();
    await user.keyboard('{ArrowDown}');
    await screen.findByRole('listbox', { name: 'Tags values' });
    await user.keyboard('{ArrowUp}');
    expect(clear()).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.queryAllByRole('option', { selected: true })).toHaveLength(0);
    expect(selectAll()).toHaveFocus();
    /* and the keys go on working from there */
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('option', { name: 'Contractor' })).toHaveFocus();
  });

  it('Enter toggles the option it is on and keeps the list open', async () => {
    const onChange = vi.fn();
    const user = setup({ onChange });
    field().focus();
    await user.keyboard('{Enter}');
    await screen.findByRole('listbox', { name: 'Tags values' });
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(['Finance']);
    await user.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith([]);
    expect(list()).toBeInTheDocument();
  });

  it('Enter in the list does not reach whatever the field sits in', async () => {
    const outer = vi.fn();
    render(
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- stands for the panel, which applies on Enter
      <div onKeyDown={(e) => e.key === 'Enter' && outer()}>
        <Held start={['Contractor']} />
      </div>
    );
    const user = userEvent.setup();
    await user.click(field());
    await screen.findByRole('listbox', { name: 'Tags values' });
    await user.keyboard('{Enter}');
    expect(outer).not.toHaveBeenCalled();
  });

  it('Escape closes the list and hands the focus back to the field', async () => {
    const user = setup({ start: ['Contractor'] });
    await open(user);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(field()).toHaveFocus();
  });
});
