import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Heading } from './Heading';

const TITLE = 'Credential profiles';

describe('Heading', () => {
  describe('level', () => {
    it.each([1, 2, 3, 4, 5, 6] as const)('level %i draws that heading tag', (level) => {
      render(<Heading level={level}>{TITLE}</Heading>);
      expect(screen.getByRole('heading', { level, name: TITLE }).tagName).toBe(`H${String(level)}`);
    });

    it.each([
      [1, 'mdt-text-size-heading'],
      [2, 'mdt-text-size-heading-small'],
      [3, 'mdt-text-size-body-large'],
      [6, 'mdt-text-size-body-large'],
    ] as const)('level %i takes its own size when none is given', (level, cls) => {
      render(<Heading level={level}>{TITLE}</Heading>);
      expect(screen.getByRole('heading')).toHaveClass(cls);
    });

    it('is always semibold with no margin', () => {
      render(<Heading level={2}>{TITLE}</Heading>);
      expect(screen.getByRole('heading')).toHaveClass('mdt-font-semibold', 'mdt-m-space-0');
    });
  });

  describe('size', () => {
    it.each([
      ['body', 'mdt-text-size-body'],
      ['body-large', 'mdt-text-size-body-large'],
      ['heading-small', 'mdt-text-size-heading-small'],
      ['heading', 'mdt-text-size-heading'],
      ['display', 'mdt-text-size-display'],
      ['display-large', 'mdt-text-size-display-large'],
      ['display-xlarge', 'mdt-text-size-display-xlarge'],
    ] as const)('%s is independent of the level', (size, cls) => {
      render(
        <Heading level={3} size={size}>
          {TITLE}
        </Heading>
      );
      const el = screen.getByRole('heading', { level: 3 });
      expect(el).toHaveClass(cls);
    });
  });

  describe('letter spacing', () => {
    it('is tight from the display sizes up', () => {
      render(
        <Heading level={1} size="display">
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).toHaveClass('mdt-tracking-tight');
    });

    it('is not tight below them, unless asked', () => {
      const { rerender } = render(<Heading level={2}>{TITLE}</Heading>);
      expect(screen.getByRole('heading')).not.toHaveClass('mdt-tracking-tight');
      rerender(
        <Heading level={2} tight>
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).toHaveClass('mdt-tracking-tight');
    });

    it('can be turned off on a display size', () => {
      render(
        <Heading level={1} size="display" tight={false}>
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).not.toHaveClass('mdt-tracking-tight');
    });
  });

  describe('tone, leading and truncate', () => {
    it('writes no colour by default', () => {
      render(<Heading level={2}>{TITLE}</Heading>);
      expect(screen.getByRole('heading').className).not.toMatch(
        /mdt-text-(neutral|muted|faint|foreground)/
      );
    });

    it('takes an ink', () => {
      render(
        <Heading level={2} tone="primary">
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).toHaveClass('mdt-text-neutral-150');
    });

    it('takes a leading step in place of its own', () => {
      render(
        <Heading level={2} leading="500">
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).toHaveClass('mdt-leading-500');
    });

    it('truncates to one line', () => {
      render(
        <Heading level={2} truncate>
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).toHaveClass('mdt-truncate');
    });

    it('makes a span a block when truncating, so the ellipsis can show', () => {
      render(
        <Heading level={2} as="span" truncate>
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).toHaveClass('mdt-truncate', 'mdt-block');
    });

    it('passes className through', () => {
      render(
        <Heading level={2} className="custom">
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).toHaveClass('custom');
    });
  });

  describe('as', () => {
    it.each(['span', 'div'] as const)(
      'draws a %s that still announces as a heading of its level',
      (tag) => {
        render(
          <Heading level={2} as={tag}>
            {TITLE}
          </Heading>
        );
        const el = screen.getByRole('heading', { level: 2, name: TITLE });
        expect(el.tagName).toBe(tag.toUpperCase());
      }
    );
  });

  describe('semantic', () => {
    it('drops the heading role when turned off, for a title inside a button', () => {
      render(
        <Heading level={3} as="span" semantic={false}>
          {TITLE}
        </Heading>
      );
      expect(screen.queryByRole('heading')).not.toBeInTheDocument();
      expect(screen.getByText(TITLE)).not.toHaveAttribute('aria-level');
    });

    it('changes nothing on a real heading tag', () => {
      render(
        <Heading level={3} semantic={false}>
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
    });
  });

  describe('margin', () => {
    it('leaves the margin alone when asked', () => {
      render(
        <Heading level={2} keepMargin>
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).not.toHaveClass('mdt-m-space-0');
    });
  });

  describe('a prop against className', () => {
    it('keeps the ink asked for when a wrapper hands down another', () => {
      render(
        <Heading level={2} tone="primary" className="mdt-text-muted-foreground">
          {TITLE}
        </Heading>
      );
      const el = screen.getByRole('heading');
      expect(el).toHaveClass('mdt-text-neutral-150');
      expect(el).not.toHaveClass('mdt-text-muted-foreground');
    });

    it('lets a class replace the size the level implied', () => {
      render(
        <Heading level={2} className="mdt-text-size-heading">
          {TITLE}
        </Heading>
      );
      const el = screen.getByRole('heading');
      expect(el).toHaveClass('mdt-text-size-heading');
      expect(el).not.toHaveClass('mdt-text-size-heading-small');
    });

    it('keeps a size that was asked for', () => {
      render(
        <Heading level={2} size="display" className="mdt-text-size-heading">
          {TITLE}
        </Heading>
      );
      expect(screen.getByRole('heading')).toHaveClass('mdt-text-size-display');
    });
  });

  it('forwards its ref', () => {
    const ref = createRef<HTMLElement>();
    render(
      <Heading level={1} ref={ref}>
        {TITLE}
      </Heading>
    );
    expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
  });
});
