import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SheetTitleMenu } from './SheetTitleMenu';
import type { SheetTitleMenuOption, SheetTitleMenuProps } from './Sheet.types';

const TYPES: SheetTitleMenuOption[] = [
  { value: 'text', label: 'Text', group: 'Words', icon: <svg data-testid="icon-text" /> },
  { value: 'textarea', label: 'Paragraph', group: 'Words' },
  { value: 'number', label: 'Number', group: 'Numbers' },
  { value: 'date', label: 'Date', group: 'Time' },
];

const MANY: SheetTitleMenuOption[] = Array.from({ length: 9 }, (_, i) => ({
  value: `o${String(i)}`,
  label: `Option ${String(i)}`,
}));

const items = () => Array.from(document.querySelectorAll<HTMLElement>('[cmdk-item]'));
const headings = () => Array.from(document.querySelectorAll<HTMLElement>('[cmdk-group-heading]'));
const separators = () => document.querySelectorAll('[cmdk-separator]');
const menu = () => screen.queryByRole('dialog');

const Menu = ({
  onValueChange = vi.fn(),
  ...props
}: Partial<SheetTitleMenuProps> & { onValueChange?: (value: string) => void }) => (
  <SheetTitleMenu
    label="Field type"
    value="text"
    options={TYPES}
    onValueChange={onValueChange}
    {...props}
  />
);

describe('SheetTitleMenu', () => {
  describe('the title', () => {
    it('is a button named by the choice and reading the current label', () => {
      render(<Menu />);
      const trigger = screen.getByRole('button', { name: 'Field type: Text' });
      expect(trigger).toHaveAttribute('data-slot', 'sheet-title-menu');
      expect(trigger).toHaveTextContent('Text');
      expect(trigger.querySelector('svg')).not.toBeNull();
    });

    it('takes className, and falls back to the first option for a value it does not know', () => {
      render(<Menu value="nope" className="extra" />);
      expect(screen.getByRole('button', { name: 'Field type: Text' })).toHaveClass('extra');
    });

    it('renders nothing without options', () => {
      const { container } = render(<Menu options={[]} />);
      expect(container).toBeEmptyDOMElement();
    });

    it('locked, it is plain text and no button', () => {
      render(<Menu locked value="number" className="extra" />);
      const title = document.querySelector('[data-slot="sheet-title-menu"]');
      expect(title).toHaveAttribute('data-locked', 'true');
      expect(title?.tagName).toBe('SPAN');
      expect(title).toHaveTextContent('Number');
      expect(title).toHaveClass('extra');
      expect(screen.queryByRole('button')).toBeNull();
    });
  });

  describe('the menu', () => {
    it('opens on click with every option, a tick on the current one, split by hairlines', async () => {
      render(<Menu />);
      expect(menu()).toBeNull();
      await userEvent.click(screen.getByRole('button', { name: 'Field type: Text' }));
      expect(menu()).not.toBeNull();
      expect(items().map((item) => item.textContent)).toEqual([
        'Text',
        'Paragraph',
        'Number',
        'Date',
      ]);
      const current = document.querySelectorAll<HTMLElement>('[cmdk-item][data-current="true"]');
      expect(current).toHaveLength(1);
      expect(current[0]).toHaveTextContent('Text');
      expect(current[0]?.querySelector('svg:not([data-testid])')).not.toBeNull();
      expect(items()[2]?.querySelector('svg')).toBeNull();
      // three groups: Words · Numbers · Time
      expect(separators()).toHaveLength(2);
      expect(headings()).toHaveLength(0);
    });

    it('draws each group heading when asked', async () => {
      render(<Menu headings />);
      await userEvent.click(screen.getByRole('button'));
      expect(headings().map((h) => h.textContent)).toEqual(['Words', 'Numbers', 'Time']);
    });

    it('draws no heading for options without a group, even when asked', async () => {
      render(<Menu headings options={MANY} value="o0" />);
      await userEvent.click(screen.getByRole('button'));
      expect(items()).toHaveLength(9);
      expect(headings()).toHaveLength(0);
      expect(separators()).toHaveLength(0);
    });

    it('shows an option’s icon before its label', async () => {
      render(<Menu />);
      await userEvent.click(screen.getByRole('button'));
      const icon = screen.getByTestId('icon-text');
      expect(items()[0]?.contains(icon)).toBe(true);
    });

    it('picking an option hands back its value and closes the menu', async () => {
      const onValueChange = vi.fn();
      render(<Menu onValueChange={onValueChange} />);
      await userEvent.click(screen.getByRole('button'));
      await userEvent.click(screen.getByText('Number'));
      expect(onValueChange).toHaveBeenCalledWith('number');
      expect(onValueChange).toHaveBeenCalledTimes(1);
      await waitFor(() => {
        expect(menu()).toBeNull();
      });
    });
  });

  describe('search', () => {
    it('has no search box under eight options', async () => {
      render(<Menu />);
      await userEvent.click(screen.getByRole('button'));
      expect(screen.queryByLabelText('Search')).toBeNull();
    });

    it('gets a search box from eight options, with its own placeholder', async () => {
      render(<Menu options={MANY} value="o0" searchPlaceholder="Find a type" />);
      await userEvent.click(screen.getByRole('button'));
      const input = screen.getByLabelText('Find a type');
      expect(input).toHaveAttribute('placeholder', 'Find a type');
    });

    it('searchable forces the box on or off', async () => {
      const { unmount } = render(<Menu searchable />);
      await userEvent.click(screen.getByRole('button'));
      expect(screen.getByLabelText('Search')).toBeInTheDocument();
      unmount();
      render(<Menu options={MANY} value="o0" searchable={false} />);
      await userEvent.click(screen.getByRole('button'));
      expect(screen.queryByLabelText('Search')).toBeNull();
    });

    it('narrows the list as you type, and says so when nothing matches', async () => {
      render(<Menu options={MANY} value="o0" emptyMessage="No such type" />);
      await userEvent.click(screen.getByRole('button'));
      const input = screen.getByLabelText('Search');
      await userEvent.type(input, 'Option 3');
      await waitFor(() => {
        expect(items().map((item) => item.textContent)).toEqual(['Option 3']);
      });
      expect(screen.queryByText('No such type')).toBeNull();
      await userEvent.clear(input);
      await userEvent.type(input, 'zzz');
      await waitFor(() => {
        expect(screen.getByText('No such type')).toBeInTheDocument();
      });
      expect(items()).toHaveLength(0);
    });
  });

  describe('arrow keys on the closed title', () => {
    it('step to the next and the previous option, wrapping, without opening the menu', () => {
      const onValueChange = vi.fn();
      const { rerender } = render(<Menu onValueChange={onValueChange} />);
      const trigger = screen.getByRole('button');
      fireEvent.keyDown(trigger, { key: 'ArrowDown' });
      expect(onValueChange).toHaveBeenLastCalledWith('textarea');
      fireEvent.keyDown(trigger, { key: 'ArrowUp' });
      expect(onValueChange).toHaveBeenLastCalledWith('date');
      rerender(<Menu onValueChange={onValueChange} value="date" />);
      fireEvent.keyDown(trigger, { key: 'ArrowDown' });
      expect(onValueChange).toHaveBeenLastCalledWith('text');
      expect(onValueChange).toHaveBeenCalledTimes(3);
      expect(menu()).toBeNull();
      expect(items()).toHaveLength(0);
    });

    it('leave every other key alone', () => {
      const onValueChange = vi.fn();
      render(<Menu onValueChange={onValueChange} />);
      const trigger = screen.getByRole('button');
      fireEvent.keyDown(trigger, { key: 'ArrowRight' });
      fireEvent.keyDown(trigger, { key: 'a' });
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it('still work when focus is on the title', async () => {
      const onValueChange = vi.fn();
      render(<Menu onValueChange={onValueChange} />);
      screen.getByRole('button').focus();
      await userEvent.keyboard('{ArrowDown}');
      expect(onValueChange).toHaveBeenCalledWith('textarea');
      expect(menu()).toBeNull();
    });
  });
});
