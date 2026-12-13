import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { HeatTable } from './HeatTable';
import type { HeatCell } from './Chart.types';

const bubble = () => document.querySelector<HTMLElement>('.tt');
const cell = (n: number, of: number, fleetRate: number, onPick = vi.fn()): HeatCell => ({
  n,
  of,
  fleetRate,
  tip: `cell ${String(n)}`,
  onPick,
});

describe('HeatTable', () => {
  it('heads the groups, the count and every problem; each row its group, its count and its cells', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <HeatTable
        ref={ref}
        className="mine"
        head="Zone"
        countLabel="Agents"
        cols={['Silent', 'Over budget']}
        rows={[
          {
            label: 'Retail stores',
            n: 1075,
            cells: [cell(16, 1075, 0.015), cell(15, 1075, 0.011)],
          },
          {
            label: '7.4.0',
            note: 'current',
            n: 1086,
            cells: [cell(0, 1086, 0.015), cell(9, 1086, 0.011)],
          },
        ]}
      />
    );
    expect(ref.current).toHaveClass('mdt-chart-heat-wrap', 'mine');
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual([
      'Zone',
      'Agents',
      'Silent',
      'Over budget',
    ]);
    const rows = screen.getAllByRole('row').slice(1);
    expect(within(rows[0] as HTMLElement).getAllByRole('cell')[1]).toHaveTextContent('1,075');
    expect(within(rows[1] as HTMLElement).getAllByRole('cell')[0]).toHaveTextContent(
      '7.4.0 current'
    );
    expect(screen.getByRole('button', { name: '161.5%' })).toBeEnabled();
    expect(screen.getByRole('button', { name: '00%' })).toBeDisabled();
  });

  it('shades each cell against the whole: none, then five steps from far better to far worse', () => {
    const rates = [0, 0.4, 0.8, 1, 1.5, 2];
    const { container } = render(
      <HeatTable
        head="Zone"
        countLabel="Collectors"
        cols={rates.map((r) => `x${String(r)}`)}
        rows={[{ label: 'A', n: 100, cells: rates.map((r) => cell(r * 10, 100, 0.1)) }]}
      />
    );
    expect(
      [...container.querySelectorAll('.mdt-chart-heat__c')].map((c) => c.getAttribute('data-level'))
    ).toEqual(['0', '1', '2', '3', '4', '5']);
  });

  it('a zero rate on the whole still shades, and an empty row does not divide by zero', () => {
    const { container } = render(
      <HeatTable
        head="Zone"
        countLabel="Agents"
        cols={['a', 'b']}
        rows={[{ label: 'A', n: 0, cells: [cell(1, 0, 0), cell(0, 0, 0)] }]}
      />
    );
    const cells = container.querySelectorAll('.mdt-chart-heat__c');
    expect(cells[0]).toHaveAttribute('data-level', '5');
    expect(cells[1]).toHaveAttribute('data-level', '0');
  });

  it('names its ramp, lighter better, darker worse', () => {
    const { container } = render(<HeatTable head="Zone" countLabel="Agents" cols={[]} rows={[]} />);
    const ramp = container.querySelector('.mdt-chart-ramp');
    expect(ramp).toHaveTextContent('Better than the fleet Worse than the fleet');
    expect(ramp).toHaveAttribute('aria-hidden', 'true');
    expect(
      [...(ramp?.querySelectorAll('i') ?? [])].map((i) => i.getAttribute('data-level'))
    ).toEqual(['1', '2', '3', '4', '5']);
  });

  it('a cell opens its members on a click, and its hover is the one line', async () => {
    const onPick = vi.fn();
    render(
      <HeatTable
        head="Zone"
        countLabel="Agents"
        cols={['Silent']}
        rows={[
          {
            label: 'Retail stores',
            n: 1075,
            cells: [
              { ...cell(16, 1075, 0.015, onPick), tip: 'Retail stores · Silent · 16 agents' },
            ],
          },
        ]}
      />
    );
    const button = screen.getByRole('button', { name: '161.5%' });
    await userEvent.hover(button);
    await waitFor(() => {
      expect(bubble()).toHaveTextContent('Retail stores · Silent · 16 agents');
    });
    await userEvent.click(button);
    expect(onPick).toHaveBeenCalledTimes(1);
  });
});

/*
 * The one bubble, and the thing it is for.
 *
 * This table used to give every cell its own Radix tooltip, which is the only part of it that did
 * not scale: measured, a 200-row table spent four fifths of its render on a `Root` per cell that
 * existed so one of them might open. One bubble whose ANCHOR moves costs the same at any size.
 */
describe('HeatTable — the one bubble', () => {
  const table = () => (
    <HeatTable
      head="Zone"
      countLabel="Agents"
      cols={['Silent', 'Over budget']}
      rows={[
        { label: 'Retail stores', n: 1075, cells: [cell(16, 1075, 0.015), cell(15, 1075, 0.011)] },
        { label: 'Retail core', n: 1059, cells: [cell(16, 1059, 0.015), cell(0, 1059, 0.011)] },
      ]}
    />
  );

  it('keeps one bubble for the whole table, however many cells there are', () => {
    const { container } = render(table());
    expect(container.querySelectorAll('[data-tip]')).toHaveLength(4);
    /* one anchor and one bubble, not one of each per cell */
    expect(container.querySelectorAll('.mdt-chart-heat-anchor')).toHaveLength(1);
  });

  it('opens it on the cell the pointer is over, with that cell’s words', async () => {
    const { container } = render(table());
    const cells = container.querySelectorAll<HTMLElement>('[data-tip]');
    await userEvent.hover(cells[2] as HTMLElement);
    await waitFor(() => {
      expect(bubble()).toHaveTextContent('cell 16');
    });
    expect(document.querySelectorAll('[role="tooltip"]')).toHaveLength(1);
  });

  it('moves it to the next cell rather than opening a second', async () => {
    const { container } = render(table());
    const cells = container.querySelectorAll<HTMLElement>('[data-tip]');
    await userEvent.hover(cells[0] as HTMLElement);
    await waitFor(() => {
      expect(bubble()).toHaveTextContent('cell 16');
    });
    await userEvent.hover(cells[1] as HTMLElement);
    await waitFor(() => {
      expect(bubble()).toHaveTextContent('cell 15');
    });
    expect(document.querySelectorAll('[role="tooltip"]')).toHaveLength(1);
  });

  it('opens it on keyboard focus too', async () => {
    render(table());
    screen.getAllByRole('button')[0]?.focus();
    await waitFor(() => {
      expect(bubble()).toHaveTextContent('cell 16');
    });
  });

  /* Radix used to describe the cell WHILE THE BUBBLE WAS OPEN, because the cell was the trigger.
     The bubble is anchored to a span now, so the cell has to say it itself — and only while it is
     the one being pointed at. */
  it('has the live cell name the bubble as its description, and no other cell', async () => {
    render(table());
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).not.toHaveAttribute('aria-describedby');
    buttons[0]?.focus();
    await waitFor(() => {
      expect(buttons[0]).toHaveAttribute('aria-describedby');
    });
    expect(buttons[1]).not.toHaveAttribute('aria-describedby');
    const id = buttons[0]?.getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(id)).toHaveTextContent('cell 16');
  });

  it('closes it when the pointer leaves the table', async () => {
    const { container } = render(table());
    const cells = container.querySelectorAll<HTMLElement>('[data-tip]');
    await userEvent.hover(cells[0] as HTMLElement);
    await waitFor(() => {
      expect(bubble()).toBeInTheDocument();
    });
    await userEvent.unhover(cells[0] as HTMLElement);
    await waitFor(() => {
      expect(bubble()).not.toBeInTheDocument();
    });
  });

  /* The pointer reaches the gaps between cells and the headings too; nothing there has words. */
  it('says nothing where there is nothing to say', async () => {
    const { container } = render(table());
    const head = container.querySelector<HTMLElement>('th');
    await userEvent.hover(head as HTMLElement);
    expect(bubble()).not.toBeInTheDocument();
  });
});
