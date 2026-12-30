import {
  BORDER_WIDTH_SCALE,
  BORDER_WIDTH_STEPS,
  OPACITY_SCALE,
  OPACITY_STEPS,
  RADIUS_SCALE,
  RADIUS_STEPS,
} from '@/styles/shape';

import { Callout, DocPage, Hero, Panel, Section, SpecTable, TokenChip } from '../stories/docKit';

import type { BorderWidthStep, OpacityStep, RadiusStep } from '@/styles/shape';
import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Shape
 *
 * Corners, edges, fades, the focus ring and elevation. Every value on these
 * pages was ruled by Nirav between 2026-12-28 and 2026-12-30 from a before
 * and after picture of each place it lands; DECISIONS.md carries his words.
 * The lists are read from src/styles/shape.ts, so a step added there appears
 * here.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Shape',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const ROOT_FONT_PX = 16;
const px = (value: string): string =>
  value.endsWith('rem') ? `${String(Number.parseFloat(value) * ROOT_FONT_PX)}px` : value;

const RADIUS_JOBS: Record<RadiusStep, string> = {
  'radius-0': 'Square edges.',
  'radius-100': 'Tab chips, tool chips, small marks.',
  'radius-150': 'Menu rows, option rows, toggle items.',
  'radius-200': 'Fields, buttons, the tooltip, boxes inside a card.',
  'radius-250': 'Anything that floats off a control: menus, popovers, lists.',
  'radius-300': 'Cards, the dialog, the bulk bar, stand-alone boxes.',
  'radius-full': 'Pills, circles, count chips, thin bars.',
};

const BORDER_JOBS: Record<BorderWidthStep, string> = {
  'border-width-none': 'A deliberate "no edge".',
  'border-width-hairline': 'Every ordinary edge: fields, cards, dividers.',
  'border-width-mark': 'The ring of a small round mark: a radio, a step disc, a status dot.',
  'border-width-strong': 'A chosen state, an accent bar.',
};

const OPACITY_JOBS: Record<OpacityStep, string> = {
  'opacity-disabled': 'Cannot be used.',
  'opacity-dimmed': 'Off or inactive, still readable.',
  'opacity-dragging': 'What is left behind while its ghost moves.',
  'opacity-busy': 'Content that is being refreshed.',
  'opacity-glyph': 'An icon, chevron or dot sitting quieter than its text.',
};

const Swatch = ({ children }: { children: ReactNode }): ReactNode => (
  <div className="mdt-flex mdt-flex-wrap mdt-items-end mdt-gap-space-600">{children}</div>
);

const Labelled = ({ label, children }: { label: string; children: ReactNode }): ReactNode => (
  <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
    {children}
    <span className="mdt-font-mono mdt-text-size-code mdt-text-muted-foreground">{label}</span>
  </div>
);

const RadiusPage = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Corner radius">
      {RADIUS_STEPS.length} steps, numbered as spacing is: the number is a ratio to the 4 pixel
      base, so step 200 is 8 pixels here exactly as it is in spacing.
    </Hero>
    <Section title="The steps" lead="Each box is drawn with the step named under it.">
      <Panel>
        <Swatch>
          {RADIUS_STEPS.map((step) => (
            <Labelled key={step} label={step.replace('radius-', '')}>
              <div
                className="mdt-h-16 mdt-w-24 mdt-border mdt-border-neutral-40 mdt-bg-neutral-10"
                style={{ borderRadius: `var(--mdt-${step})` }}
              />
            </Labelled>
          ))}
        </Swatch>
      </Panel>
      <SpecTable
        head={['Token', 'Value', 'Used for']}
        rows={RADIUS_STEPS.map((step) => [
          <TokenChip key={step}>{`--mdt-${step}`}</TokenChip>,
          px(RADIUS_SCALE[step]),
          RADIUS_JOBS[step],
        ])}
      />
    </Section>
    <Section
      title="An inner corner has no token"
      lead="A box inside another takes the outer radius less the gap between them."
    >
      <Panel>
        <div className="mdt-inline-block mdt-rounded-radius-250 mdt-border mdt-border-neutral-40 mdt-p-space-100">
          <div className="mdt-rounded-[calc(var(--mdt-radius-250)_-_var(--mdt-space-100))] mdt-bg-neutral-20 mdt-px-space-400 mdt-py-space-200 mdt-text-size-body">
            10 outside, 4 of padding, so 6 inside
          </div>
        </div>
      </Panel>
      <Callout title="Why it is written as a sum">
        The row in a menu is the menu&apos;s 10 less its 4 of padding. Written as that sum, the two
        cannot drift apart when one of them changes.
      </Callout>
    </Section>
  </DocPage>
);

const BorderWidthPage = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Border width">
      Four steps, in pixels. A border is device pixels and does not grow with the reader&apos;s font
      size.
    </Hero>
    <Section title="The steps" lead="Each line is drawn at the width named under it.">
      <Panel>
        <Swatch>
          {BORDER_WIDTH_STEPS.map((step) => (
            <Labelled key={step} label={step.replace('border-width-', '')}>
              <div
                className="mdt-h-16 mdt-w-24 mdt-rounded-radius-200 mdt-border-solid mdt-border-foreground mdt-bg-background"
                style={{ borderWidth: `var(--mdt-${step})` }}
              />
            </Labelled>
          ))}
        </Swatch>
      </Panel>
      <SpecTable
        head={['Token', 'Value', 'Used for']}
        rows={BORDER_WIDTH_STEPS.map((step) => [
          <TokenChip key={step}>{`--mdt-${step}`}</TokenChip>,
          BORDER_WIDTH_SCALE[step],
          BORDER_JOBS[step],
        ])}
      />
    </Section>
  </DocPage>
);

const OpacityPage = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Opacity">
      One step per job. A part under the pointer changes colour, it does not fade, so hover has
      none.
    </Hero>
    <Section title="The steps" lead="The same row at each step.">
      <Panel>
        <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
          {OPACITY_STEPS.map((step) => (
            <div key={step} className="mdt-flex mdt-items-center mdt-gap-space-400">
              <span className="mdt-w-28 mdt-font-mono mdt-text-size-code mdt-text-muted-foreground">
                {step.replace('opacity-', '')}
              </span>
              <div
                className="mdt-rounded-radius-200 mdt-border mdt-border-neutral-30 mdt-bg-background mdt-px-space-400 mdt-py-space-200 mdt-text-size-body"
                style={{ opacity: `var(--mdt-${step})` }}
              >
                Finserve Bank · 214 users
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <SpecTable
        head={['Token', 'Value', 'Used for']}
        rows={OPACITY_STEPS.map((step) => [
          <TokenChip key={step}>{`--mdt-${step}`}</TokenChip>,
          OPACITY_SCALE[step],
          OPACITY_JOBS[step],
        ])}
      />
      <Callout title="A disabled field does not fade">
        It sits on the grey ground and keeps its full ink. Fading a field loses its border and its
        value together.
      </Callout>
    </Section>
  </DocPage>
);

const FOCUS_TOKENS: [string, string, string][] = [
  ['--mdt-focus-color', 'the interactive blue, in both themes', 'The colour of the ring.'],
  ['--mdt-focus-width', '2px', 'How thick the ring is.'],
  ['--mdt-focus-gap', '2px', 'The space between a part and its ring.'],
  ['--mdt-focus-halo', '3px, primary at 8%', "A field's halo."],
  ['--mdt-focus-halo-danger', '3px, danger at 14%', 'The same halo on a field in error.'],
];

const FocusRingPage = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Focus ring">
      Keyboard focus is drawn one way. Press Tab on this page to see each of the three recipes.
    </Hero>
    <Section
      title="Three recipes"
      lead="A part you press takes the ring. A part an outer ring would be cut on takes it inside. A field takes its own border and a halo."
    >
      <Panel>
        <div className="mdt-flex mdt-flex-wrap mdt-items-center mdt-gap-space-800">
          <Labelled label="mdt-focus-ring">
            <button
              type="button"
              className="mdt-focus-ring mdt-h-8 mdt-rounded-radius-200 mdt-border mdt-border-neutral-30 mdt-bg-background mdt-px-space-300 mdt-text-size-body"
            >
              Outside
            </button>
          </Labelled>
          <Labelled label="mdt-focus-ring-inset">
            <button
              type="button"
              className="mdt-focus-ring-inset mdt-h-8 mdt-w-40 mdt-border-0 mdt-bg-neutral-10 mdt-px-space-300 mdt-text-left mdt-text-size-body"
            >
              Inside, for a row
            </button>
          </Labelled>
          <Labelled label="field">
            <input
              aria-label="A field"
              placeholder="A field"
              className="mdt-h-8 mdt-rounded-radius-200 mdt-border mdt-border-neutral-30 mdt-bg-background mdt-px-space-300 mdt-text-size-body mdt-outline-none focus:mdt-border-primary focus:mdt-shadow-focus-halo"
            />
          </Labelled>
        </div>
      </Panel>
      <SpecTable
        head={['Token', 'Value', 'What it is']}
        rows={FOCUS_TOKENS.map(([token, value, job]) => [
          <TokenChip key={token}>{token}</TokenChip>,
          value,
          job,
        ])}
      />
      <Callout title="Which ring a part takes is a decision">
        Outside by default. Inside for a row, a full-width block, a tab, a small button inside a
        field, a picker in a breadcrumb or heading row, and anything an outer ring would be cut on.
        The browser cannot work this out; the part says which.
      </Callout>
      <Callout title="There is no token for the inside ring">
        It is the same gap, negative. A second number that must always equal the first is a number
        waiting to disagree.
      </Callout>
    </Section>
  </DocPage>
);

const ELEVATION: [string, string, string][] = [
  ['Flat', 'none', 'Cards, rows, bands, banners, tooltips, at rest.'],
  ['Raised control', 'sm', 'A switch thumb, the chosen item in a toggle or filled tab, a knob.'],
  ['Floating panel', 'lg', 'Menus, popovers, lists, the date panel, toasts, dialogs, drawers.'],
  ['The bulk bar', 'xl', 'Alone on this step.'],
  [
    'Lifted on hover',
    'md or sm',
    'md for a content card with 12 pixels clear around it; sm for a row, a tight stack or a small control.',
  ],
];

const ElevationPage = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Elevation">
      Six shadow steps, and a job for each one that is used. Shadows are rare here on purpose: a
      card at rest is flat.
    </Hero>
    <Section title="The steps" lead="Each surface casts the step named under it.">
      <Panel>
        <Swatch>
          {(['none', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((step) => (
            <Labelled key={step} label={step}>
              <div
                className="mdt-h-16 mdt-w-24 mdt-rounded-radius-250 mdt-border mdt-border-neutral-20 mdt-bg-card"
                style={{ boxShadow: `var(--mdt-shadow-${step})` }}
              />
            </Labelled>
          ))}
        </Swatch>
      </Panel>
      <SpecTable
        head={['Job', 'Step', 'Who takes it']}
        rows={ELEVATION.map(([job, step, who]) => [job, step, who])}
      />
      <Callout title="xs has no job">
        At black 4% over one pixel it is too faint to see. It stays published, because a published
        name never leaves.
      </Callout>
    </Section>
  </DocPage>
);

export const Radius: Story = { name: 'Corner radius', render: () => <RadiusPage /> };
export const BorderWidth: Story = { name: 'Border width', render: () => <BorderWidthPage /> };
export const Opacity: Story = { render: () => <OpacityPage /> };
export const FocusRing: Story = { name: 'Focus ring', render: () => <FocusRingPage /> };
export const Elevation: Story = { render: () => <ElevationPage /> };
