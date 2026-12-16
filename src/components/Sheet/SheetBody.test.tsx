import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Sheet, SheetBody, SheetContent, SheetTitle } from './Sheet';
import {
  SheetNavigation,
  SheetPage,
  useSheetNavigation,
  useSheetPageScroll,
} from './SheetNavigation';

const body = () => screen.getByTestId('body');
const lead = () => document.querySelector<HTMLElement>('[data-slot="sheet-body-lead"]');
const strip = () => document.querySelector<HTMLElement>('[data-slot="sheet-body-tabs"]');
const content = () => document.querySelector<HTMLElement>('[data-slot="sheet-body-content"]');

/* jsdom lays nothing out: every element reports the height the body needs to measure */
let heightSpy: ReturnType<typeof vi.spyOn> | undefined;
let clientSpy: ReturnType<typeof vi.spyOn> | undefined;
afterEach(() => {
  heightSpy?.mockRestore();
  clientSpy?.mockRestore();
  heightSpy = undefined;
  clientSpy = undefined;
});
const measure = (offsetHeight: number, clientHeight = 0) => {
  heightSpy = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(offsetHeight);
  clientSpy = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(clientHeight);
};

const Tabbed = ({ tab, withLead = true }: { tab: string; withLead?: boolean }) => (
  <SheetBody
    data-testid="body"
    {...(withLead ? { lead: <p>Identity</p> } : {})}
    tabs={<div role="tablist">Tabs</div>}
    tab={tab}
  >
    <p>Content of {tab}</p>
  </SheetBody>
);

describe('SheetBody', () => {
  describe('as it always was', () => {
    it('is one element with the body padding when it has no lead and no tabs', () => {
      render(<SheetBody data-testid="body">Body</SheetBody>);
      expect(body()).toHaveClass('mdt-py-space-500', 'mdt-px-space-600', 'mdt-overflow-y-auto');
      expect(body()).not.toHaveAttribute('data-lead');
      expect(body()).not.toHaveAttribute('data-tabs');
      expect(body().children).toHaveLength(0);
      expect(content()).toBeNull();
    });

    it('treats a lead of false or null as none', () => {
      render(
        <SheetBody data-testid="body" lead={false} tabs={null}>
          Body
        </SheetBody>
      );
      expect(body()).toHaveClass('mdt-py-space-500');
      expect(lead()).toBeNull();
      expect(strip()).toBeNull();
    });

    it('still calls the onScroll it is given', () => {
      const onScroll = vi.fn();
      render(
        <SheetBody data-testid="body" onScroll={onScroll}>
          Body
        </SheetBody>
      );
      fireEvent.scroll(body());
      expect(onScroll).toHaveBeenCalledTimes(1);
    });

    it('hands the element to an object ref and to a callback ref', () => {
      const ref = createRef<HTMLDivElement>();
      const { unmount } = render(<SheetBody ref={ref}>Body</SheetBody>);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
      unmount();
      const callback = vi.fn();
      render(
        <SheetBody ref={callback} lead={<p>Lead</p>}>
          Body
        </SheetBody>
      );
      expect(callback).toHaveBeenCalledWith(expect.any(HTMLDivElement));
    });
  });

  describe('with a lead and tabs', () => {
    it('puts the lead first, unpadded, with the frame inset as a BannerStack gutter', () => {
      render(
        <SheetBody data-testid="body" lead={<p>Identity</p>}>
          Body
        </SheetBody>
      );
      expect(body()).toHaveAttribute('data-lead', 'on');
      expect(body()).toHaveAttribute('data-tabs', 'off');
      expect(body()).not.toHaveClass('mdt-py-space-500', 'mdt-px-space-600');
      expect(lead()).toHaveTextContent('Identity');
      expect(lead()?.style.getPropertyValue('--mdt-bstack-gutter-start')).toBe('24px');
      expect(lead()?.style.getPropertyValue('--mdt-bstack-gutter-end')).toBe('24px');
      expect(content()).toHaveTextContent('Body');
      expect(content()).toHaveClass('mdt-py-space-500', 'mdt-px-space-600');
      expect(content()?.style.minHeight).toBe('');
      expect(strip()).toBeNull();
    });

    it('takes the drawer’s inset for the gutter and the padding', () => {
      render(
        <Sheet open>
          <SheetContent layout="drawer" inset={20} aria-describedby={undefined}>
            <SheetTitle>Inset</SheetTitle>
            <SheetBody data-testid="body" lead={<p>Identity</p>} tabs={<div>Tabs</div>}>
              Body
            </SheetBody>
          </SheetContent>
        </Sheet>
      );
      expect(lead()?.style.getPropertyValue('--mdt-bstack-gutter-start')).toBe('20px');
      expect(strip()).toHaveClass('mdt-px-space-500');
      expect(content()).toHaveClass('mdt-px-space-500');
    });

    it('sticks the tab strip to the top on the paper, its line edge to edge under the tabs', () => {
      render(
        <SheetBody data-testid="body" tabs={<div role="tablist">Tabs</div>}>
          Body
        </SheetBody>
      );
      expect(body()).toHaveAttribute('data-lead', 'off');
      expect(body()).toHaveAttribute('data-tabs', 'on');
      expect(body()).toHaveClass('[scrollbar-width:none]');
      expect(lead()).toBeNull();
      expect(strip()).toHaveClass(
        'mdt-sticky',
        'mdt-top-0',
        'mdt-bg-background',
        'mdt-border-b',
        'mdt-border-divider',
        'has-[[data-hairline="true"]]:mdt-border-neutral-30',
        'has-[[data-hairline="true"]]:[&>*]:-mdt-mb-space-025'
      );
      expect(strip()).toContainElement(screen.getByRole('tablist'));
      expect(Array.from(body().children).map((el) => el.getAttribute('data-slot'))).toEqual([
        'sheet-body-tabs',
        'sheet-body-content',
      ]);
    });

    it('orders lead, strip, content', () => {
      render(<Tabbed tab="a" />);
      expect(Array.from(body().children).map((el) => el.getAttribute('data-slot'))).toEqual([
        'sheet-body-lead',
        'sheet-body-tabs',
        'sheet-body-content',
      ]);
    });

    it('keeps the content at least the scroller’s height less the strip, so the strip can pin', () => {
      measure(40, 600);
      render(<Tabbed tab="a" />);
      expect(content()).toHaveStyle({ minHeight: '560px' });
    });

    it('never asks for a negative floor', () => {
      measure(700, 600);
      render(<Tabbed tab="a" />);
      expect(content()?.style.minHeight).toMatch(/^0(px)?$/);
    });
  });

  describe('a tab change', () => {
    it('brings a body scrolled past the strip back to it, and leaves one above it alone', () => {
      measure(120);
      const { rerender } = render(<Tabbed tab="a" />);
      body().scrollTop = 500;
      rerender(<Tabbed tab="b" />);
      expect(body().scrollTop).toBe(120);
      body().scrollTop = 50;
      rerender(<Tabbed tab="a" />);
      expect(body().scrollTop).toBe(50);
    });

    it('does nothing when the tab stays the same', () => {
      measure(120);
      const { rerender } = render(<Tabbed tab="a" />);
      body().scrollTop = 500;
      rerender(<Tabbed tab="a" />);
      expect(body().scrollTop).toBe(500);
    });

    it('comes back to the very top when there is no lead', () => {
      measure(120);
      const { rerender } = render(<Tabbed tab="a" withLead={false} />);
      body().scrollTop = 300;
      rerender(<Tabbed tab="b" withLead={false} />);
      expect(body().scrollTop).toBe(0);
    });

    it('moves nothing in a body without tabs', () => {
      measure(120);
      const { rerender } = render(
        <SheetBody data-testid="body" tab="a">
          Body
        </SheetBody>
      );
      body().scrollTop = 500;
      rerender(
        <SheetBody data-testid="body" tab="b">
          Body
        </SheetBody>
      );
      expect(body().scrollTop).toBe(500);
    });
  });

  describe('scroll memory', () => {
    const Pager = () => {
      const { push, back, depth } = useSheetNavigation();
      return depth === 0 ? (
        <button
          type="button"
          onClick={() => {
            push({ id: 'edit', title: 'Edit' });
          }}
        >
          Edit
        </button>
      ) : (
        <button type="button" onClick={() => back()}>
          Back
        </button>
      );
    };

    it('brings a page back where it was left, inside a SheetNavigation', async () => {
      render(
        <SheetNavigation root={{ id: 'view', title: 'View' }}>
          <Pager />
          <SheetPage id="view">
            <SheetBody data-testid="view-body">View</SheetBody>
          </SheetPage>
          <SheetPage id="edit">
            <SheetBody data-testid="edit-body">Edit</SheetBody>
          </SheetPage>
        </SheetNavigation>
      );
      const view = screen.getByTestId('view-body');
      view.scrollTop = 200;
      fireEvent.scroll(view);
      await userEvent.click(screen.getByRole('button', { name: 'Edit' }));
      const edit = screen.getByTestId('edit-body');
      expect(edit.scrollTop).toBe(0);
      edit.scrollTop = 80;
      fireEvent.scroll(edit);
      await userEvent.click(screen.getByRole('button', { name: 'Back' }));
      expect(screen.getByTestId('view-body').scrollTop).toBe(200);
      await userEvent.click(screen.getByRole('button', { name: 'Edit' }));
      expect(screen.getByTestId('edit-body').scrollTop).toBe(80);
    });

    it('remembers nothing, and throws nothing, outside a SheetNavigation', () => {
      render(<SheetBody data-testid="body">Body</SheetBody>);
      body().scrollTop = 200;
      expect(() => {
        fireEvent.scroll(body());
      }).not.toThrow();
      expect(body().scrollTop).toBe(200);
    });

    it('useSheetPageScroll is null outside a SheetNavigation and live inside one', () => {
      const Probe = () => {
        const memory = useSheetPageScroll();
        return <p>{memory === null ? 'no memory' : `memory at ${String(memory.read())}`}</p>;
      };
      const { unmount } = render(<Probe />);
      expect(screen.getByText('no memory')).toBeInTheDocument();
      unmount();
      render(
        <SheetNavigation root={{ id: 'view', title: 'View' }}>
          <Probe />
        </SheetNavigation>
      );
      expect(screen.getByText('memory at 0')).toBeInTheDocument();
    });
  });
});

describe('SheetContent container', () => {
  it('portals the panel into the element it is given', () => {
    const host = document.createElement('div');
    host.setAttribute('data-testid', 'host');
    document.body.appendChild(host);
    try {
      render(
        <Sheet open>
          <SheetContent container={host} aria-describedby={undefined}>
            <SheetTitle>In the host</SheetTitle>
          </SheetContent>
        </Sheet>
      );
      expect(host.querySelector('[role="dialog"]')).not.toBeNull();
      expect(host).toContainElement(screen.getByRole('dialog'));
    } finally {
      host.remove();
    }
  });

  it('portals to the document body without one', () => {
    render(
      <Sheet open>
        <SheetContent aria-describedby={undefined}>
          <SheetTitle>In the body</SheetTitle>
        </SheetContent>
      </Sheet>
    );
    const dialog = screen.getByRole('dialog');
    expect(document.body.contains(dialog)).toBe(true);
    expect(dialog.closest('[data-testid="host"]')).toBeNull();
  });
});
