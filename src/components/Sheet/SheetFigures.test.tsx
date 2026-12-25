import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Sheet, SheetContent, SheetTitle } from './Sheet';
import { SheetFigures } from './SheetFigures';
import type { SheetFigure, SheetSize } from './Sheet.types';

const FOUR: SheetFigure[] = [
  { label: 'Modules', value: 4 },
  { label: 'Degraded', value: 1, tone: 'warning' },
  { label: 'Points a minute', value: 86 },
  { label: 'Buffered', value: 0 },
];

const strip = () => document.querySelector('[data-slot="sheet-figures"]') as HTMLElement;
const card = () => screen.getByRole('group', { name: 'Key figures' });
const figures = () => Array.from(document.querySelectorAll<HTMLElement>('.kpi-seg'));
const values = () =>
  Array.from(document.querySelectorAll<HTMLElement>('[data-slot="sheet-figure-value"]'));

/** The figures in a drawer of the given width (none: a drawer without a size). */
const inDrawer = (size: SheetSize | undefined, figs: readonly SheetFigure[]) =>
  render(
    <Sheet open>
      <SheetContent layout="drawer" {...(size ? { size } : {})} aria-describedby={undefined}>
        <SheetTitle>Figures</SheetTitle>
        <SheetFigures figures={figs} />
      </SheetContent>
    </Sheet>
  );

describe('SheetFigures', () => {
  describe('rendering', () => {
    it('is the library KPI card on the quiet fill, named Key figures, one segment per entry, label over value', () => {
      render(<SheetFigures figures={FOUR} />);
      expect(strip().firstElementChild).toBe(card());
      expect(card()).toHaveAttribute('data-kpi', 'group');
      expect(card()).toHaveAttribute('data-variant', 'filled');
      expect(card()).toHaveAttribute('data-size', 'sm');
      expect(card()).toHaveClass('[&_.kpi-seg]:mdt-min-h-0');
      expect(card()).toHaveStyle({ width: '100%' });
      expect(figures()).toHaveLength(4);
      expect(screen.getByText('Modules')).toHaveClass('kpi-label');
      expect(screen.getByText('4')).toHaveAttribute('data-slot', 'sheet-figure-value');
      expect(screen.getByText('86')).toHaveClass('mdt-text-size-body', 'mdt-font-medium');
      expect(figures()[0]).toHaveTextContent('Modules4');
    });

    it('takes its own name', () => {
      render(<SheetFigures figures={FOUR} label="Collector figures" />);
      expect(screen.getByRole('group', { name: 'Collector figures' })).toBeInTheDocument();
    });

    it('keeps the tone on the number of a warning or danger figure, the reading ink otherwise', () => {
      render(
        <SheetFigures
          figures={[...FOUR.slice(0, 3), { label: 'Failed', value: 2, tone: 'danger' }]}
        />
      );
      const [modules, degraded, , failed] = values();
      expect(degraded).toHaveAttribute('data-tone', 'warning');
      expect(degraded).toHaveClass('mdt-text-[var(--mdt-badge-warning-ink)]');
      expect(degraded?.querySelector('svg')).toBeNull();
      expect(failed).toHaveAttribute('data-tone', 'danger');
      expect(failed).toHaveClass('mdt-text-[var(--mdt-badge-danger-ink)]');
      expect(modules).toHaveAttribute('data-tone', 'neutral');
      expect(modules).toHaveClass('mdt-text-neutral-130');
    });

    it('passes className, other attributes and the ref through', () => {
      const ref = createRef<HTMLDivElement>();
      render(<SheetFigures ref={ref} figures={FOUR} className="extra" data-testid="figures" />);
      expect(screen.getByTestId('figures')).toHaveClass('extra', 'sheet-figures');
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
      expect(ref.current).toBe(screen.getByTestId('figures'));
    });
  });

  describe('doors', () => {
    it("a figure given onOpen is the card's clickable segment, and opens on click", async () => {
      const onOpen = vi.fn();
      render(
        <SheetFigures
          figures={[
            { label: 'Modules', value: 4 },
            { label: 'Degraded', value: 1, tone: 'warning', onOpen },
          ]}
        />
      );
      const door = screen.getByRole('button', { name: /Degraded/ });
      expect(door).toHaveClass('kpi-seg', 'kpi-btn');
      expect(door.querySelector('.kpi-gear')).not.toBeNull();
      await userEvent.click(door);
      expect(onOpen).toHaveBeenCalledTimes(1);
    });

    it('a figure without onOpen is a plain segment', () => {
      render(<SheetFigures figures={FOUR} />);
      expect(screen.queryByRole('button')).toBeNull();
      figures().forEach((figure) => {
        expect(figure.tagName).toBe('DIV');
        expect(figure).not.toHaveClass('kpi-btn');
      });
    });
  });

  describe('layout', () => {
    it('goes two by two in the 480 drawer with four figures', () => {
      inDrawer('sm', FOUR);
      expect(strip()).toHaveAttribute('data-layout', 'two-by-two');
      expect(figures()).toHaveLength(4);
    });

    it('stays one row in the 480 drawer with two figures', () => {
      inDrawer('sm', FOUR.slice(0, 2));
      expect(strip()).toHaveAttribute('data-layout', 'row');
    });

    it('is one row of four in the 560 drawer', () => {
      inDrawer('md', FOUR);
      expect(strip()).toHaveAttribute('data-layout', 'row');
      expect(figures()).toHaveLength(4);
    });

    it('is one row in a drawer without a size, and outside any drawer', () => {
      const { unmount } = inDrawer(undefined, FOUR);
      expect(strip()).toHaveAttribute('data-layout', 'row');
      unmount();
      render(<SheetFigures figures={FOUR} />);
      expect(strip()).toHaveAttribute('data-layout', 'row');
    });

    it('cuts more than four down to four', () => {
      render(<SheetFigures figures={[...FOUR, { label: 'Fifth', value: 5 }]} />);
      expect(figures()).toHaveLength(4);
      expect(screen.queryByText('Fifth')).toBeNull();
    });

    it('draws the card with nothing in it for no figures', () => {
      render(<SheetFigures figures={[]} />);
      expect(card()).toBeInTheDocument();
      expect(figures()).toHaveLength(0);
    });
  });
});
