import { OPACITY_SCALE, OPACITY_STEPS } from '@/styles/shape';

import {
  Callout,
  Columns,
  DocPage,
  Hero,
  Panel,
  Section,
  SpecTable,
  TokenChip,
} from '../stories/docKit';
import { BlockText, BlockTitle, Glance, Stack } from '../stories/shapeKit';

import type { OpacityStep } from '@/styles/shape';
import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Shape / Opacity
 *
 * Five jobs a fade does, and the three things that do not fade. The list is
 * read from OPACITY_SCALE.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Shape/Opacity',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const JOBS: Record<OpacityStep, string> = {
  'opacity-disabled':
    'A part that cannot be used: a button, a row, a step, a label beside a disabled field.',
  'opacity-dimmed':
    'Off or inactive, still meant to be read: a row that is switched off, a "soon" item.',
  'opacity-dragging': 'What is left behind in the list while its ghost moves under the pointer.',
  'opacity-busy': 'Content that is being refreshed and will be replaced.',
  'opacity-glyph': 'An icon, a chevron or a dot sitting quieter than the text beside it.',
};

const short = (step: OpacityStep): string => step.replace('opacity-', '');

const NO_FADE: [string, string][] = [
  [
    'Hover',
    'A part under the pointer changes colour or lifts. It does not fade, so there is no token for it.',
  ],
  [
    'A disabled field',
    'It sits on the grey ground and keeps its full ink. Fading a field loses its border and its value together.',
  ],
  [
    'Text on a light surface',
    'Quieter text takes a quieter ink from the palette. A fade over text changes with whatever is behind it.',
  ],
];

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Opacity">
      One step for each job a fade does. The same job was once written at six different values; now
      a disabled part is 0.5 wherever it is.
    </Hero>

    <Section title="At a glance">
      <Stack>
        <Columns count={4}>
          <Glance figure={String(OPACITY_STEPS.length)} label="Jobs">
            Disabled, dimmed, dragging, busy, glyph.
          </Glance>
          <Glance figure="0.5" label="Disabled">
            Everywhere, for every kind of part.
          </Glance>
          <Glance figure="0.65" label="Dimmed">
            Quieter, but still to be read.
          </Glance>
          <Glance figure="0" label="For hover">
            A part under the pointer does not fade.
          </Glance>
        </Columns>
      </Stack>
    </Section>

    <Section title="The steps" lead="The same row at each step.">
      <Stack>
        <Panel>
          <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
            {OPACITY_STEPS.map((step) => (
              <div key={step} className="mdt-flex mdt-items-center mdt-gap-space-400">
                <span className="mdt-w-28 mdt-font-mono mdt-text-size-code mdt-text-muted-foreground">
                  {short(step)}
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
            JOBS[step],
          ])}
        />
      </Stack>
    </Section>

    <Section title="What does not fade" lead="Three cases that look like a fade and are not.">
      <Stack>
        <Columns count={3}>
          {NO_FADE.map(([title, text]) => (
            <Panel key={title}>
              <BlockTitle>{title}</BlockTitle>
              <BlockText>{text}</BlockText>
            </Panel>
          ))}
        </Columns>
        <Panel>
          <div className="mdt-flex mdt-flex-wrap mdt-items-center mdt-gap-space-600">
            <input
              aria-label="An enabled field"
              defaultValue="Enabled"
              className="mdt-h-8 mdt-rounded-radius-200 mdt-border mdt-border-neutral-30 mdt-bg-background mdt-px-space-300 mdt-text-size-body mdt-outline-none"
            />
            <input
              aria-label="A disabled field"
              defaultValue="Disabled"
              disabled
              className="mdt-h-8 mdt-rounded-radius-200 mdt-border mdt-border-neutral-30 mdt-bg-neutral-10 mdt-px-space-300 mdt-text-size-body mdt-text-faint mdt-outline-none"
            />
          </div>
        </Panel>
        <Callout title="Drawings keep their own values">
          The track of a spinner, the zones of a gauge, the fill under a line. Opacity inside a
          drawing is part of the drawing and stays written where it is.
        </Callout>
      </Stack>
    </Section>
  </DocPage>
);

export const Opacity: Story = { render: () => <Page /> };
