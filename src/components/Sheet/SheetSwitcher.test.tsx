import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SheetSwitcher } from './SheetSwitcher';
import type { SheetSwitcherItem, SheetSwitcherProps } from './Sheet.types';

const MODULES: SheetSwitcherItem[] = [
  { value: 'health', label: 'Health' },
  { value: 'metrics', label: 'Metrics' },
  { value: 'logs', label: 'Logs' },
  { value: 'traces', label: 'Traces' },
];

const Switcher = ({
  onValueChange = vi.fn(),
  ...props
}: Partial<SheetSwitcherProps> & { onValueChange?: (value: string) => void }) => (
  <SheetSwitcher
    label="Module"
    items={MODULES}
    value="metrics"
    onValueChange={onValueChange}
    {...props}
  />
);

const trigger = () => screen.getByRole('button');
const count = () => document.querySelector('[data-slot="sheet-switcher-count"]');

describe('SheetSwitcher', () => {
  describe('the title', () => {
    it('reads the current label with its place in the set', () => {
      render(<Switcher />);
      expect(trigger()).toHaveAttribute('data-slot', 'sheet-switcher');
      expect(trigger()).toHaveTextContent('Metrics');
      expect(count()).toHaveTextContent('2/4');
      expect(count()).toHaveAttribute('aria-hidden', 'true');
      expect(trigger().querySelector('svg')).not.toBeNull();
    });

    it('is named for a screen reader by the label, the place and the keys', () => {
      render(<Switcher />);
      const name = trigger().getAttribute('aria-label') ?? '';
      expect(name).toContain('Metrics');
      expect(name).toContain('2 of 4');
      expect(name).toContain('Module');
      expect(name).toContain('press up or down to switch');
    });

    it('takes className, and falls back to the first item for a value it does not know', () => {
      render(<Switcher value="nope" className="extra" />);
      expect(trigger()).toHaveClass('extra');
      expect(trigger()).toHaveTextContent('Health');
      expect(count()).toHaveTextContent('1/4');
    });

    it('drops the place with count={false}, keeping it in the accessible name and the list', async () => {
      const user = userEvent.setup();
      render(<Switcher count={false} />);
      expect(count()).toBeNull();
      expect(trigger()).toHaveTextContent('Metrics');
      expect(trigger().getAttribute('aria-label') ?? '').toContain('2 of 4');
      await user.click(trigger());
      expect(screen.getByText('Module · 2 of 4')).toBeInTheDocument();
    });

    it('renders nothing without items', () => {
      const { container } = render(<Switcher items={[]} />);
      expect(container).toBeEmptyDOMElement();
    });
  });

  describe('the list', () => {
    it('opens on click, headed by the label and the place, a radio row per sibling with the current one checked', async () => {
      const user = userEvent.setup();
      render(<Switcher />);
      expect(screen.queryByRole('menu')).toBeNull();
      await user.click(trigger());
      expect(screen.getByRole('menu')).toBeInTheDocument();
      expect(screen.getByText('Module · 2 of 4')).toBeInTheDocument();
      const rows = screen.getAllByRole('menuitemradio');
      expect(rows.map((row) => row.textContent)).toEqual(['Health', 'Metrics', 'Logs', 'Traces']);
      const current = screen.getByRole('menuitemradio', { name: 'Metrics' });
      expect(current).toHaveAttribute('aria-checked', 'true');
      expect(current).toHaveAttribute('data-state', 'checked');
      expect(screen.getByRole('menuitemradio', { name: 'Logs' })).toHaveAttribute(
        'data-state',
        'unchecked'
      );
    });

    it('choosing another sibling hands back its value', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Switcher onValueChange={onValueChange} />);
      await user.click(trigger());
      await user.click(screen.getByRole('menuitemradio', { name: 'Logs' }));
      expect(onValueChange).toHaveBeenCalledWith('logs');
    });
  });

  describe('arrow keys on the closed title', () => {
    it('step to the next and the previous sibling, wrapping, without opening the list', () => {
      const onValueChange = vi.fn();
      const { rerender } = render(<Switcher onValueChange={onValueChange} />);
      fireEvent.keyDown(trigger(), { key: 'ArrowDown' });
      expect(onValueChange).toHaveBeenLastCalledWith('logs');
      fireEvent.keyDown(trigger(), { key: 'ArrowUp' });
      expect(onValueChange).toHaveBeenLastCalledWith('health');
      rerender(<Switcher onValueChange={onValueChange} value="traces" />);
      fireEvent.keyDown(trigger(), { key: 'ArrowDown' });
      expect(onValueChange).toHaveBeenLastCalledWith('health');
      rerender(<Switcher onValueChange={onValueChange} value="health" />);
      fireEvent.keyDown(trigger(), { key: 'ArrowUp' });
      expect(onValueChange).toHaveBeenLastCalledWith('traces');
      expect(onValueChange).toHaveBeenCalledTimes(4);
      expect(screen.queryByRole('menu')).toBeNull();
    });

    it('leave every other key alone', () => {
      const onValueChange = vi.fn();
      render(<Switcher onValueChange={onValueChange} />);
      fireEvent.keyDown(trigger(), { key: 'ArrowLeft' });
      fireEvent.keyDown(trigger(), { key: 'Tab' });
      expect(onValueChange).not.toHaveBeenCalled();
      expect(screen.queryByRole('menu')).toBeNull();
    });

    it('still work when focus is on the title', async () => {
      const onValueChange = vi.fn();
      render(<Switcher onValueChange={onValueChange} />);
      trigger().focus();
      await userEvent.keyboard('{ArrowDown}');
      expect(onValueChange).toHaveBeenCalledWith('logs');
      expect(screen.queryByRole('menu')).toBeNull();
    });
  });
});
