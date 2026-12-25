import { SPACE_SCALE, SPACE_STEPS } from '@/styles/spacing';

import {
  Callout,
  Columns,
  DocPage,
  Hero,
  PageLink,
  Panel,
  Section,
  SpecTable,
  TokenChip,
} from '../stories/docKit';
import { SpaceBar, spacePx } from '../stories/spaceKit';

import type { SpaceStep } from '../stories/spaceKit';
import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Spacing / Scale
 *
 * Every step drawn at its true size. The list, the pixel figures and the rem
 * values are read from `SPACE_SCALE`, so a step added there appears here.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Spacing/Scale',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

/** Steps that name a value Tailwind's own ladder does not have. */
const OURS = new Set<SpaceStep>(['space-075', 'space-125', 'space-450', 'space-550']);

const NOTES: Partial<Record<SpaceStep, string>> = {
  'space-0': 'No space. Used to cancel a default.',
  'space-025': 'The hairline. A fixed pixel, to sit on a border.',
  'space-050': 'Half the base. A nudge between a mark and its text.',
  'space-100': 'The base.',
  'space-200': 'The busiest step in the library.',
  'space-400': 'A common padding inside a surface.',
};

const SMALL_MAX = 8;
const MEDIUM_MAX = 24;

const BANDS: { title: string; lead: string; steps: SpaceStep[] }[] = [
  {
    title: 'Small',
    lead: 'Inside a control.',
    steps: SPACE_STEPS.filter((step) => spacePx(step) <= SMALL_MAX),
  },
  {
    title: 'Medium',
    lead: 'Between controls, and inside surfaces.',
    steps: SPACE_STEPS.filter((step) => spacePx(step) > SMALL_MAX && spacePx(step) <= MEDIUM_MAX),
  },
  {
    title: 'Large',
    lead: 'Between sections, and around a page.',
    steps: SPACE_STEPS.filter((step) => spacePx(step) > MEDIUM_MAX),
  },
];

const StepRow = ({ step }: { step: SpaceStep }): ReactNode => (
  <div className="mdt-grid mdt-grid-cols-[110px_64px_1fr] mdt-items-center mdt-gap-space-400 mdt-border-t mdt-border-border mdt-py-space-300 md:mdt-grid-cols-[110px_64px_110px_1fr_auto]">
    <div className="mdt-font-mono mdt-text-size-code mdt-font-semibold">{step}</div>
    <div className="mdt-text-size-body-large mdt-tabular-nums">{spacePx(step)}px</div>
    <div className="mdt-hidden mdt-text-size-body mdt-tabular-nums mdt-text-muted-foreground md:mdt-block">
      {SPACE_SCALE[step]}
    </div>
    <div className="mdt-flex mdt-min-w-0 mdt-items-center mdt-gap-space-300">
      <SpaceBar step={step} />
      <span className="mdt-text-size-body mdt-text-muted-foreground">
        {NOTES[step] ?? ''}
        {OURS.has(step) ? ' No Tailwind twin.' : ''}
      </span>
    </div>
    <div className="mdt-hidden md:mdt-block">
      <TokenChip>{`var(--mdt-${step})`}</TokenChip>
    </div>
  </div>
);

/** Every step as a column on one line, so the widening jumps can be seen. */
const Staircase = (): ReactNode => (
  <Panel>
    <div className="mdt-flex mdt-items-end mdt-gap-space-150 mdt-overflow-x-auto">
      {SPACE_STEPS.filter((step) => step !== 'space-0').map((step) => (
        <div key={step} className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-100">
          <div
            className="mdt-w-[18px] mdt-rounded-sm mdt-bg-blue-20"
            style={{ height: `var(--mdt-${step})`, minHeight: 1 }}
          />
          <div className="mdt-text-size-caption mdt-tabular-nums mdt-text-muted-foreground">
            {spacePx(step)}
          </div>
        </div>
      ))}
    </div>
  </Panel>
);

const TAILWIND: [string, string, string][] = [
  ['mdt-p-0.5', 'mdt-p-space-050', '2'],
  ['mdt-p-1', 'mdt-p-space-100', '4'],
  ['mdt-gap-2', 'mdt-gap-space-200', '8'],
  ['mdt-px-3', 'mdt-px-space-300', '12'],
  ['mdt-p-4', 'mdt-p-space-400', '16'],
  ['mdt-mt-6', 'mdt-mt-space-600', '24'],
  ['mdt-p-7', 'mdt-p-space-700', '28'],
  ['mdt-gap-16', 'mdt-gap-space-1600', '64'],
];

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Spacing" title="Scale">
      {SPACE_STEPS.length} steps on a 4 pixel base. The number in each name is its ratio to that
      base: step 100 is 4 pixels, step 200 is 8, step 050 is 2.
    </Hero>

    <Section
      title="The steps"
      lead="Each bar is the step at its true size. Click a token name to copy it."
    >
      {BANDS.map((band) => (
        <div key={band.title} className="mdt-mb-space-800">
          <div className="mdt-mb-space-200 mdt-flex mdt-items-baseline mdt-gap-space-300">
            <span className="mdt-text-size-heading-small mdt-font-semibold">{band.title}</span>
            <span className="mdt-text-size-body mdt-text-muted-foreground">{band.lead}</span>
          </div>
          <div className="mdt-border-b mdt-border-border">
            {band.steps.map((step) => (
              <StepRow key={step} step={step} />
            ))}
          </div>
        </div>
      ))}
    </Section>

    <Section
      title="How the steps widen"
      lead="The jump between neighbours grows as the values do: a pixel or two at the small end, sixteen at the top. Fine control where things are close, fewer choices where they are far apart."
    >
      <Staircase />
    </Section>

    <Section title="Three things worth knowing">
      <Columns count={3}>
        <Panel>
          <div className="mdt-text-size-heading-small mdt-font-semibold">
            The hairline is a pixel
          </div>
          <div className="mdt-mt-space-150 mdt-text-size-body mdt-text-muted-foreground">
            Step 025 is 1px, not rem. It lines something up with a border, and a border does not
            grow when the text does.
          </div>
        </Panel>
        <Panel>
          <div className="mdt-text-size-heading-small mdt-font-semibold">
            3 and 5 are real steps
          </div>
          <div className="mdt-mt-space-150 mdt-text-size-body mdt-text-muted-foreground">
            Steps 075 and 125 space a mark from its label. Tailwind has neither; the product used
            both often enough to name them.
          </div>
        </Panel>
        <Panel>
          <div className="mdt-text-size-heading-small mdt-font-semibold">
            18, 22 and 36 came from the product
          </div>
          <div className="mdt-mt-space-150 mdt-text-size-body mdt-text-muted-foreground">
            Steps 450, 550 and 900 were added after measuring the console, where each was already in
            use and had no name.
          </div>
        </Panel>
      </Columns>
    </Section>

    <Section
      title="Coming from Tailwind's steps"
      lead="Both scales count in 4 pixels, so the number is the Tailwind number times a hundred. The pixels do not change."
    >
      <SpecTable
        head={['Old class', 'Write this', 'Pixels']}
        rows={TAILWIND.map(([from, to, pixels]) => [
          <span key="f" className="mdt-font-mono mdt-text-size-code">
            {from}
          </span>,
          <TokenChip key="t">{to}</TokenChip>,
          <span key="p" className="mdt-tabular-nums">
            {pixels}
          </span>,
        ])}
      />
      <Callout title="Why the name carries the word space">
        A bare number would read as 400 pixels to someone who knows Tailwind and as 4 to someone who
        knows this scale. With the word in the name there is only one way to read it.
      </Callout>
    </Section>

    <Section title="Related">
      <Columns count={2}>
        <PageLink to="Foundation/Spacing/Using spacing" title="Using spacing">
          Padding, gaps, recipes, and what to do when the scale does not fit.
        </PageLink>
        <PageLink to="Foundation/Spacing/Overview" title="Overview">
          The ideas behind the scale.
        </PageLink>
      </Columns>
    </Section>
  </DocPage>
);

export const Scale: Story = { name: 'Scale', render: () => <Page /> };
