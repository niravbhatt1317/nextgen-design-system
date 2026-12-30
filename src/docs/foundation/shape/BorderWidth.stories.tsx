import { BORDER_WIDTH_SCALE, BORDER_WIDTH_STEPS } from '@/styles/shape';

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
import { BlockText, BlockTitle, Glance, Labelled, Specimens, Stack } from '../stories/shapeKit';

import type { BorderWidthStep } from '@/styles/shape';
import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Shape / Border width
 *
 * Four widths, in pixels, and the one case that takes a width between two
 * others. The list is read from BORDER_WIDTH_SCALE.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Shape/Border width',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const JOBS: Record<BorderWidthStep, string> = {
  'border-width-none': 'A deliberate "no edge", where a part would otherwise inherit one.',
  'border-width-hairline': 'Every ordinary edge: a field, a card, a divider, a connector.',
  'border-width-mark': 'The ring of a small round mark: a radio, a step disc, a status dot.',
  'border-width-strong': 'A chosen state, an accent bar.',
};

const short = (step: BorderWidthStep): string => step.replace('border-width-', '');

const MARKS: BorderWidthStep[] = [
  'border-width-hairline',
  'border-width-mark',
  'border-width-strong',
];

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Border width">
      Four widths. They are quoted in pixels, not rem: a border is device pixels and does not grow
      when a reader raises their font size.
    </Hero>

    <Section title="At a glance">
      <Stack>
        <Columns count={4}>
          <Glance figure="1" label="Hairline">
            The edge almost everything takes.
          </Glance>
          <Glance figure="1.5" label="Mark">
            Only for the ring of a small round mark.
          </Glance>
          <Glance figure="2" label="Strong">
            A chosen state or an accent.
          </Glance>
          <Glance figure="0" label="None">
            Said on purpose, not left out.
          </Glance>
        </Columns>
      </Stack>
    </Section>

    <Section title="The steps" lead="Each box is edged at the width named under it.">
      <Stack>
        <Specimens>
          {BORDER_WIDTH_STEPS.map((step) => (
            <Labelled key={step} label={short(step)}>
              <div
                className="mdt-h-16 mdt-w-24 mdt-rounded-radius-200 mdt-border-solid mdt-border-foreground mdt-bg-background"
                style={{ borderWidth: `var(--mdt-${step})` }}
              />
            </Labelled>
          ))}
        </Specimens>
        <SpecTable
          head={['Token', 'Value', 'Used for']}
          rows={BORDER_WIDTH_STEPS.map((step) => [
            <TokenChip key={step}>{`--mdt-${step}`}</TokenChip>,
            BORDER_WIDTH_SCALE[step],
            JOBS[step],
          ])}
        />
      </Stack>
    </Section>

    <Section
      title="Why a round mark takes one and a half"
      lead="On a 16 pixel circle a 1 pixel ring reads thin and a 2 pixel ring reads heavy. The same three widths, on the same circle."
    >
      <Stack>
        <Specimens>
          {MARKS.map((step) => (
            <Labelled key={step} label={short(step)}>
              <div
                className="mdt-size-space-400 mdt-rounded-radius-full mdt-border-solid mdt-border-primary"
                style={{ borderWidth: `var(--mdt-${step})` }}
              />
            </Labelled>
          ))}
        </Specimens>
        <Columns count={2}>
          <Panel>
            <BlockTitle>Takes the mark width</BlockTitle>
            <BlockText>
              A radio, the disc of a step, a status dot, the dashed ring of an empty avatar.
            </BlockText>
          </Panel>
          <Panel>
            <BlockTitle>Does not</BlockTitle>
            <BlockText>
              A connector between steps, a chart key line, a box, a pill. They are hairline.
            </BlockText>
          </Panel>
        </Columns>
        <Callout title="A shape is not drawn with a border">
          A chosen radio is a filled mark with a dot in its middle, and a tooltip arrow is a clipped
          box. Neither is made by thickening a border until only the shape is left, which leaves the
          size to whatever the widths happen to subtract to.
        </Callout>
      </Stack>
    </Section>
  </DocPage>
);

export const BorderWidth: Story = { name: 'Border width', render: () => <Page /> };
