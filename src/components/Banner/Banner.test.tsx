import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Banner } from './Banner';
import { Button } from '../Button';
import type { BannerTone } from './Banner.types';

const TITLE = 'Your trial ends in 3 days';

const slot = (name: string) => document.querySelector(`[data-slot="banner-${name}"]`);

const TONES: readonly BannerTone[] = ['info', 'warning', 'danger', 'success', 'ai', 'neutral'];

// The component has no testid of its own - the surface is found by its slot,
// the same way the styles reach it.
const surface = () => document.querySelector('[data-slot="banner"]') as HTMLElement;

describe('Banner', () => {
  describe('content', () => {
    it('shows the title', () => {
      render(<Banner title={TITLE} />);
      expect(screen.getByText(TITLE)).toBeInTheDocument();
    });

    it('shows the description under the title', () => {
      render(<Banner title={TITLE} description="Read-only after that." />);
      expect(screen.getByText('Read-only after that.')).toBeInTheDocument();
    });

    it('renders with a description and no title', () => {
      render(<Banner description="Read-only after that." />);
      expect(screen.getByText('Read-only after that.')).toBeInTheDocument();
      expect(slot('title')).toBeNull();
    });

    it('leaves the description out when it is an empty string', () => {
      render(<Banner title={TITLE} description="" />);
      expect(slot('description')).toBeNull();
    });
  });

  describe('naming', () => {
    it('is a landmark named by its title, so it is read in place', () => {
      render(<Banner title={TITLE} />);
      expect(screen.getByRole('region', { name: TITLE })).toBeInTheDocument();
    });

    it('is not a landmark at all when there is no title', () => {
      render(<Banner description="Read-only after that." />);
      expect(screen.queryByRole('region')).not.toBeInTheDocument();
    });

    it('is a region and never an alert - a banner waits, it does not interrupt', () => {
      render(<Banner tone="danger" title={TITLE} />);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  describe('tone', () => {
    it.each(TONES)('records %s on the element, for styling and for tests', (tone) => {
      render(<Banner tone={tone} title={TITLE} />);
      expect(surface()).toHaveAttribute('data-tone', tone);
    });

    it('defaults to neutral', () => {
      render(<Banner title={TITLE} />);
      expect(surface()).toHaveAttribute('data-tone', 'neutral');
    });

    it('carries a glyph by default', () => {
      render(<Banner tone="warning" title={TITLE} />);
      expect(slot('icon')).not.toBeNull();
    });

    it('drops the glyph when icon is null', () => {
      render(<Banner tone="neutral" icon={null} title={TITLE} />);
      expect(slot('icon')).toBeNull();
    });

    it('takes a glyph of your own', () => {
      render(<Banner title={TITLE} icon={<span data-testid="mine" />} />);
      expect(screen.getByTestId('mine')).toBeInTheDocument();
    });
  });

  describe('where the actions go', () => {
    const one = (
      <Button variant="ghost" size="sm">
        Choose a plan
      </Button>
    );
    const two = (
      <>
        <Button variant="ghost" size="sm">
          Notes
        </Button>
        <Button variant="ghost" size="sm">
          Update
        </Button>
      </>
    );

    it('keeps one action beside the words', () => {
      render(<Banner title={TITLE} actions={one} />);
      expect(slot('end')?.contains(slot('actions'))).toBe(true);
    });

    it('drops two actions onto their own line', () => {
      render(<Banner title={TITLE} actions={two} />);
      expect(slot('end')).toBeNull();
      expect(slot('actions')).not.toBeNull();
    });

    it('holds two beside when told to', () => {
      render(<Banner title={TITLE} actions={two} actionPlacement="inline" />);
      expect(slot('end')?.contains(slot('actions'))).toBe(true);
    });

    it('drops one below when told to', () => {
      render(<Banner title={TITLE} actions={one} actionPlacement="below" />);
      expect(slot('end')).toBeNull();
      expect(slot('actions')).not.toBeNull();
    });

    it('has no action slot at all when there is nothing to do', () => {
      render(<Banner title={TITLE} />);
      expect(slot('actions')).toBeNull();
      expect(slot('end')).toBeNull();
    });

    it('runs the action that was clicked', async () => {
      const user = userEvent.setup();
      const run = vi.fn();
      render(
        <Banner
          title={TITLE}
          actions={
            <Button variant="ghost" size="sm" onClick={run}>
              Choose a plan
            </Button>
          }
        />
      );

      await user.click(screen.getByRole('button', { name: 'Choose a plan' }));
      expect(run).toHaveBeenCalledOnce();
    });

    it.each(['primary', 'secondary', 'outline', 'destructive'] as const)(
      'warns about a %s button, because it has a ground of its own',
      (variant) => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        render(<Banner title={TITLE} actions={<Button variant={variant}>Do it</Button>} />);
        expect(warn).toHaveBeenCalledWith(expect.stringContaining(`variant="${variant}"`));
        warn.mockRestore();
      }
    );

    it('warns when no variant is given at all, since Button defaults to primary', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      render(<Banner title={TITLE} actions={<Button>Do it</Button>} />);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('variant="primary"'));
      warn.mockRestore();
    });

    it.each(['ghost', 'link'] as const)('says nothing about a %s button', (variant) => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      render(<Banner title={TITLE} actions={<Button variant={variant}>Do it</Button>} />);
      expect(warn).not.toHaveBeenCalled();
      warn.mockRestore();
    });
  });

  describe('dismissing', () => {
    it('has no cross unless one is asked for', () => {
      render(<Banner title={TITLE} />);
      expect(screen.queryByRole('button', { name: 'Dismiss' })).not.toBeInTheDocument();
    });

    it('calls onDismiss when the cross is clicked', async () => {
      const user = userEvent.setup();
      const close = vi.fn();
      render(<Banner title={TITLE} onDismiss={close} />);

      await user.click(screen.getByRole('button', { name: 'Dismiss' }));
      expect(close).toHaveBeenCalledOnce();
    });

    it('takes a label of its own', () => {
      render(<Banner title={TITLE} onDismiss={() => undefined} dismissLabel="Hide this notice" />);
      expect(screen.getByRole('button', { name: 'Hide this notice' })).toBeInTheDocument();
    });

    it('puts the cross after the actions, never among them', () => {
      render(
        <Banner
          title={TITLE}
          onDismiss={() => undefined}
          actions={
            <Button variant="ghost" size="sm">
              Choose a plan
            </Button>
          }
        />
      );

      const buttons = screen.getAllByRole('button');
      expect(buttons.at(-1)).toHaveAttribute('aria-label', 'Dismiss');
    });

    it('is reachable by keyboard', async () => {
      const user = userEvent.setup();
      const close = vi.fn();
      render(<Banner title={TITLE} onDismiss={close} />);

      await user.tab();
      expect(screen.getByRole('button', { name: 'Dismiss' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(close).toHaveBeenCalledOnce();
    });
  });

  describe('placement', () => {
    it('is rounded inline, with no edge', () => {
      render(<Banner title={TITLE} />);
      expect(surface().className).toContain('mdt-rounded-lg');
      expect(surface().className).not.toMatch(/mdt-border/);
    });

    it('loses its rounding across a page, still with no edge', () => {
      render(<Banner title={TITLE} placement="page" />);
      expect(surface().className).toContain('mdt-rounded-none');
      expect(surface().className).not.toMatch(/mdt-border/);
    });
  });

  describe('the page strip', () => {
    it('is square, edge to edge, at least 44 tall, on the header band insets (22 / 24)', () => {
      render(<Banner title={TITLE} placement="strip" />);
      const cls = surface().className;
      for (const c of [
        'mdt-rounded-none',
        'mdt-min-h-11',
        'mdt-pl-[22px]',
        'mdt-pr-space-600',
        'mdt-py-space-300',
        'mdt-border-b',
      ])
        expect(cls).toContain(c);
    });

    it.each(TONES)("draws its hairline in the %s tone's own border", (tone) => {
      render(<Banner title={TITLE} placement="strip" tone={tone} />);
      expect(surface().className).toContain(`mdt-border-feedback-${tone}-border`);
    });

    it('keeps two actions on its one row, with the cross after them', () => {
      render(
        <Banner
          title={TITLE}
          placement="strip"
          onDismiss={() => undefined}
          actions={
            <>
              <Button variant="ghost" size="sm">
                Suspend now
              </Button>
              <Button variant="ghost" size="sm">
                Cancel schedule
              </Button>
            </>
          }
        />
      );
      const end = slot('end');
      expect(end?.contains(slot('actions'))).toBe(true);
      expect(end?.lastElementChild).toBe(slot('dismiss'));
    });

    it('still drops them below when told to', () => {
      render(
        <Banner
          title={TITLE}
          placement="strip"
          actionPlacement="below"
          actions={
            <Button variant="ghost" size="sm">
              Review
            </Button>
          }
        />
      );
      expect(slot('end')).toBeNull();
      expect(slot('actions')).not.toBeNull();
    });

    it('changes nothing about the page placement: two actions there still drop below', () => {
      render(
        <Banner
          title={TITLE}
          placement="page"
          actions={
            <>
              <Button variant="ghost" size="sm">
                Notes
              </Button>
              <Button variant="ghost" size="sm">
                Update
              </Button>
            </>
          }
        />
      );
      expect(slot('end')).toBeNull();
    });
  });

  describe('alignment', () => {
    const one = (
      <Button variant="ghost" size="sm">
        Choose a plan
      </Button>
    );

    it('centres everything on one line', () => {
      render(<Banner title={TITLE} />);
      expect(surface().className).toContain('mdt-items-center');
    });

    it('puts the glyph on the first line once there is a second one', () => {
      render(<Banner title={TITLE} description="Read-only after that." />);
      expect(surface().className).toContain('mdt-items-start');
    });

    it('puts the glyph on the first line once the actions drop below', () => {
      render(<Banner title={TITLE} actionPlacement="below" actions={one} />);
      expect(surface().className).toContain('mdt-items-start');
    });

    it('keeps the action on the banner centre, even under a paragraph', () => {
      render(<Banner title={TITLE} description="Read-only after that." actions={one} />);
      expect(slot('end')?.className).toContain('mdt-self-center');
    });

    it('keeps the cross on the banner centre with no action beside it', () => {
      render(
        <Banner title={TITLE} description="Read-only after that." onDismiss={() => undefined} />
      );
      expect(slot('end')?.className).toContain('mdt-self-center');
    });

    it('sends the cross to the top corner once the actions have dropped below', () => {
      render(
        <Banner
          title={TITLE}
          description="Read-only after that."
          actionPlacement="below"
          actions={one}
          onDismiss={() => undefined}
        />
      );
      expect(slot('end')?.className).not.toContain('mdt-self-center');
      expect(slot('end')?.className).toContain('mdt-h-[1.5em]');
    });
  });

  describe('the actions are the library’s own buttons, untouched', () => {
    const look = (name: string) => screen.getByRole('button', { name }).className;

    it('leaves a ghost exactly as the library renders it', () => {
      const { unmount } = render(
        <Button variant="ghost" size="sm">
          Read the notes
        </Button>
      );
      const alone = look('Read the notes');
      unmount();

      render(
        <Banner
          tone="warning"
          title={TITLE}
          actions={
            <Button variant="ghost" size="sm">
              Read the notes
            </Button>
          }
        />
      );
      expect(look('Read the notes')).toBe(alone);
    });

    it('leaves a link exactly as the library renders it', () => {
      const { unmount } = render(
        <Button variant="link" size="sm">
          Review
        </Button>
      );
      const alone = look('Review');
      unmount();

      render(
        <Banner
          tone="danger"
          title={TITLE}
          actions={
            <Button variant="link" size="sm">
              Review
            </Button>
          }
        />
      );
      expect(look('Review')).toBe(alone);
    });

    it('adds no colour variable of its own to the banner', () => {
      render(<Banner tone="warning" title={TITLE} />);
      expect(surface().className).not.toContain('--bn-action');
    });

    it('keeps a className the caller passed', () => {
      render(
        <Banner
          title={TITLE}
          actions={
            <Button variant="ghost" size="sm" className="mine">
              Choose a plan
            </Button>
          }
        />
      );
      expect(look('Choose a plan')).toContain('mine');
    });
  });

  it('passes className and the rest through', () => {
    render(<Banner title={TITLE} className="mine" id="trial" />);
    expect(surface()).toHaveClass('mine');
    expect(surface()).toHaveAttribute('id', 'trial');
  });
});
