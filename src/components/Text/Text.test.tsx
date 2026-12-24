import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Text } from './Text';
import { truncateClass } from './textStyles';

const COPY = 'Changes apply to the next run';

describe('Text', () => {
  describe('rendering', () => {
    it('draws a span at the body size, with no weight and no colour of its own', () => {
      render(<Text>{COPY}</Text>);
      const el = screen.getByText(COPY);
      expect(el.tagName).toBe('SPAN');
      expect(el).toHaveClass('mdt-text-size-body');
      expect(el.className).not.toMatch(/mdt-font-|mdt-text-(neutral|muted|faint|foreground)/);
    });

    it.each(['p', 'div', 'label', 'strong'] as const)('draws a %s when asked', (tag) => {
      render(<Text as={tag}>{COPY}</Text>);
      expect(screen.getByText(COPY).tagName).toBe(tag.toUpperCase());
    });

    it('resets margin on a paragraph, and on nothing else', () => {
      const { rerender } = render(<Text as="p">{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass('mdt-m-space-0');
      rerender(<Text as="div">{COPY}</Text>);
      expect(screen.getByText(COPY)).not.toHaveClass('mdt-m-space-0');
    });

    it('passes className and other attributes through', () => {
      render(
        <Text className="custom" data-testid="t" id="hint">
          {COPY}
        </Text>
      );
      expect(screen.getByTestId('t')).toHaveClass('custom');
      expect(screen.getByTestId('t')).toHaveAttribute('id', 'hint');
    });
  });

  describe('size', () => {
    it.each([
      ['caption', 'mdt-text-size-caption'],
      ['body-small', 'mdt-text-size-body-small'],
      ['body-large', 'mdt-text-size-body-large'],
      ['heading-small', 'mdt-text-size-heading-small'],
    ] as const)('%s takes its own step', (size, cls) => {
      render(<Text size={size}>{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass(cls);
    });

    it('code takes the mono face with its step', () => {
      render(<Text size="code">{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass('mdt-font-mono', 'mdt-text-size-code');
    });

    it('inherit sets no size at all', () => {
      render(<Text size="inherit">{COPY}</Text>);
      expect(screen.getByText(COPY).className).not.toContain('mdt-text-size');
    });
  });

  describe('weight', () => {
    it.each([
      ['regular', 'mdt-font-normal'],
      ['medium', 'mdt-font-medium'],
      ['semibold', 'mdt-font-semibold'],
      ['bold', 'mdt-font-bold'],
    ] as const)('%s', (weight, cls) => {
      render(<Text weight={weight}>{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass(cls);
    });
  });

  describe('tone', () => {
    it.each([
      ['primary', 'mdt-text-neutral-150'],
      ['secondary', 'mdt-text-neutral-90'],
      ['muted', 'mdt-text-muted-foreground'],
      ['faint', 'mdt-text-faint'],
      ['foreground', 'mdt-text-foreground'],
    ] as const)('%s', (tone, cls) => {
      render(<Text tone={tone}>{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass(cls);
    });
  });

  describe('leading', () => {
    it('replaces the line height the size brought', () => {
      render(
        <Text size="body-small" leading="450">
          {COPY}
        </Text>
      );
      expect(screen.getByText(COPY)).toHaveClass('mdt-text-size-body-small', 'mdt-leading-450');
    });

    it('can hand the line height back to the parent', () => {
      render(<Text leading="inherit">{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass('mdt-leading-[inherit]');
    });
  });

  describe('truncate and tabular', () => {
    it('keeps one line, and makes a span a block so the ellipsis can show', () => {
      render(<Text truncate>{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass('mdt-truncate', 'mdt-block');
    });

    it('does not force block on an element that already is one', () => {
      render(
        <Text as="div" truncate>
          {COPY}
        </Text>
      );
      expect(screen.getByText(COPY)).toHaveClass('mdt-truncate');
      expect(screen.getByText(COPY)).not.toHaveClass('mdt-block');
    });

    it.each([
      [2, 'mdt-line-clamp-2'],
      [3, 'mdt-line-clamp-3'],
    ] as const)('clamps to %i lines', (lines, cls) => {
      render(<Text truncate={lines}>{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass(cls);
    });

    it('writes nothing when truncate is off', () => {
      expect(truncateClass(false)).toBe('');
      expect(truncateClass(undefined)).toBe('');
    });

    it('sets fixed-width figures', () => {
      render(<Text tabular>1,204</Text>);
      expect(screen.getByText('1,204')).toHaveClass('mdt-tabular-nums');
    });
  });

  describe('letter spacing and margin', () => {
    it('takes the tight letter spacing when asked', () => {
      render(<Text tight>{COPY}</Text>);
      expect(screen.getByText(COPY)).toHaveClass('mdt-tracking-tight');
    });

    it("leaves a paragraph's margin alone when asked", () => {
      render(
        <Text as="p" keepMargin>
          {COPY}
        </Text>
      );
      expect(screen.getByText(COPY)).not.toHaveClass('mdt-m-space-0');
    });
  });

  describe('a prop against className', () => {
    it('keeps the ink asked for when a wrapper hands down another', () => {
      render(
        <Text tone="secondary" className="mdt-text-muted-foreground">
          {COPY}
        </Text>
      );
      const el = screen.getByText(COPY);
      expect(el).toHaveClass('mdt-text-neutral-90');
      expect(el).not.toHaveClass('mdt-text-muted-foreground');
    });

    it('lets a class replace the default size, which nobody asked for', () => {
      render(<Text className="mdt-text-size-caption">{COPY}</Text>);
      const el = screen.getByText(COPY);
      expect(el).toHaveClass('mdt-text-size-caption');
      expect(el).not.toHaveClass('mdt-text-size-body');
    });

    it('keeps a size that was asked for', () => {
      render(
        <Text size="body-large" className="mdt-text-size-caption">
          {COPY}
        </Text>
      );
      expect(screen.getByText(COPY)).toHaveClass('mdt-text-size-body-large');
    });
  });

  describe('accessibility', () => {
    it('labels a control through htmlFor', () => {
      render(
        <>
          <Text as="label" htmlFor="code">
            One-time code
          </Text>
          <input id="code" />
        </>
      );
      expect(screen.getByLabelText('One-time code')).toBeInTheDocument();
    });

    it('forwards its ref', () => {
      const ref = createRef<HTMLElement>();
      render(<Text ref={ref}>{COPY}</Text>);
      expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    });
  });
});
