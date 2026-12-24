import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SheetBody } from './Sheet';
import { SheetSection } from './SheetParts';

/* SheetSection's measures, ported from the console's drawer section 2026-10-28 (the fleets' SectionHead / Note /
 * Rows / SectionGap). The behaviour tests live in SheetParts.test.tsx. */
describe('SheetSection - the console drawer section', () => {
  const section = () => screen.getByRole('heading', { name: 'Health' }).closest('section');
  const head = () => section()?.querySelector('[data-slot="sheet-section-head"]');

  it('holds the heading row at 24 at least, the action 12 from the heading', () => {
    render(<SheetSection title="Health" action={<button type="button">Manage</button>} />);
    expect(head()).toHaveClass(
      'mdt-flex',
      'mdt-min-h-6',
      'mdt-items-center',
      'mdt-justify-between',
      'mdt-gap-space-300'
    );
    expect(head()).not.toHaveClass('mdt-min-h-8');
  });

  it('sets the heading 14/600 on a 20 line in the title ink', () => {
    render(<SheetSection title="Health" />);
    expect(screen.getByRole('heading', { name: 'Health' })).toHaveClass(
      // the body-large step is 14 on its own 20 line, so no leading class is written
      'mdt-text-size-body-large',
      'mdt-font-semibold',
      'mdt-text-neutral-150'
    );
  });

  it('sets the hint 12 on an 18 line in the quiet ink, 4 under the heading', () => {
    render(<SheetSection title="Health" hint="The last 24 hours." />);
    expect(screen.getByText('The last 24 hours.')).toHaveClass(
      'mdt-mt-space-100',
      'mdt-text-size-body-small',
      'mdt-leading-450',
      'mdt-text-neutral-70'
    );
  });

  it('puts the content 16 under the heading, its parts 12 apart', () => {
    render(
      <SheetSection title="Health">
        <p>One</p>
        <p>Two</p>
      </SheetSection>
    );
    expect(screen.getByText('One').parentElement).toHaveClass(
      'mdt-mt-space-400',
      'mdt-flex-col',
      'mdt-gap-space-300'
    );
  });

  it('splits a following section off by the divider hairline, 22 above and below it (the profile drawer, the default)', () => {
    render(<SheetSection title="Health" />);
    const el = section();
    expect(el?.className).toContain('[&+&]:mdt-mt-space-550');
    expect(el?.className).toContain('[&+&]:mdt-border-t');
    expect(el?.className).toContain('[&+&]:mdt-border-divider');
    expect(el?.className).toContain('[&+&]:mdt-pt-space-550');
    expect(el?.className).not.toContain('[&+&]:mdt-mt-space-800');
  });

  it('keeps the hairline in a body that leaves dividers on', () => {
    render(
      <SheetBody>
        <SheetSection title="Health" />
      </SheetBody>
    );
    expect(section()?.className).toContain('[&+&]:mdt-border-divider');
  });

  it('stands sections 32 apart with nothing drawn in a body with dividers off (the object drawer)', () => {
    render(
      <SheetBody dividers={false}>
        <SheetSection title="Health" />
      </SheetBody>
    );
    const el = section();
    expect(el?.className).toContain('[&+&]:mdt-mt-space-800');
    expect(el?.className).not.toContain('[&+&]:mdt-border-t');
    expect(el?.className).not.toContain('[&+&]:mdt-pt-space-550');
  });

  it('draws no hint and no content box when given none', () => {
    render(<SheetSection title="Health" />);
    expect(section()?.querySelectorAll('p')).toHaveLength(0);
    expect(section()?.children).toHaveLength(1);
  });
});
