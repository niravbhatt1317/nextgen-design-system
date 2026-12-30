import { BORDER_WIDTH_STEPS, OPACITY_STEPS, RADIUS_STEPS } from '@/styles/shape';

import {
  Callout,
  Columns,
  DocPage,
  EvidenceLink,
  Hero,
  PageLink,
  Panel,
  Section,
} from '../stories/docKit';
import { BlockText, BlockTitle, Glance, Principle, SHAPE, Stack } from '../stories/shapeKit';

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Shape / Overview
 *
 * The way into the Shape guide: what the five families are, the ideas they
 * share, and one panel drawn with all five. Every value in the guide was ruled
 * by Nirav between 2026-12-28 and 2026-12-30; DECISIONS.md carries his words.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Shape/Overview',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const ROW =
  'mdt-rounded-radius-150 mdt-px-space-250 mdt-py-space-200 mdt-text-size-body mdt-font-medium';

const KEYS: [string, string][] = [
  ['Corner · 10 and 6', 'The panel floats, so it takes 10. A row inside it takes 6.'],
  ['Edge · hairline', 'One pixel, the width every ordinary edge takes.'],
  ['Elevation · lg', 'The step for anything that floats off a control.'],
  ['Focus · the inside ring', 'The second row has keyboard focus. A row takes its ring inside.'],
  ['Opacity · disabled', 'The third row cannot be used, so it sits at half strength.'],
];

/** One menu drawn with every family: its corner, its edge, its shadow, a focused row, a disabled row. */
const Anatomy = (): ReactNode => (
  <div className="mdt-grid mdt-grid-cols-1 mdt-items-start mdt-gap-space-600 lg:mdt-grid-cols-[1fr_320px]">
    <Panel>
      <div className="mdt-flex mdt-justify-center mdt-py-space-600">
        <div className="mdt-w-56 mdt-rounded-radius-250 mdt-border-width-hairline mdt-border-solid mdt-border-neutral-30 mdt-bg-popover mdt-p-space-150 mdt-shadow-lg">
          <div className={`${ROW} mdt-bg-neutral-10`}>Edit details</div>
          <div
            className={ROW}
            style={{
              outline: 'var(--mdt-focus-width) solid hsl(var(--mdt-focus-color))',
              outlineOffset: 'calc(var(--mdt-focus-gap) * -1)',
            }}
          >
            Disable user
          </div>
          <div className={`${ROW} mdt-opacity-disabled`}>Delete user</div>
        </div>
      </div>
    </Panel>
    <ul className="mdt-m-space-0 mdt-flex mdt-list-none mdt-flex-col mdt-gap-space-400 mdt-p-space-0">
      {KEYS.map(([title, text]) => (
        <li key={title}>
          <BlockTitle>{title}</BlockTitle>
          <BlockText>{text}</BlockText>
        </li>
      ))}
    </ul>
  </div>
);

const FAMILIES: [string, string][] = [
  ['Corner radius', 'Seven steps, and the rule for a corner inside a corner.'],
  ['Border width', 'Four widths, and when a round mark takes one and a half.'],
  ['Opacity', 'Five jobs, and what does not fade.'],
  ['Focus ring', 'Three recipes, two classes, and which a part takes.'],
  ['Elevation', 'Six shadow steps and the job each one has.'],
  ['Using shape', 'Rights and wrongs, the class names, and the old names they replace.'],
];

const EVIDENCE: [string, string, string][] = [
  ['Ff9NbRXRp53sZpq2RdM4va', 'Radius', 'What is drawn, what was ruled, and the names compared.'],
  ['2MXniPSb98LwHoYpsK5MYn', 'Border width', 'The four widths and every exception.'],
  ['PRa9ibTFVoCSbeiAhF6aYK', 'Opacity', 'The five jobs, with the fades that became inks.'],
  ['PoEjCnfrMRUrx6Y3fCaWoj', 'Focus ring', 'The recipes, the placements and the dark colour.'],
  ['Mr5QCP5d9PLidXvBLroYZK', 'Shadow', 'Who takes which step, at rest and on hover.'],
  ['2cWjpRyu2vV2pB71MLEsoH', 'Leftovers', 'Everything that was still a raw value.'],
];

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation" title="Shape">
      Shape is everything about a part that is not its colour, its type or its spacing: how round
      its corners are, how thick its edges, how far it lifts off the page, how it fades, and how it
      shows keyboard focus. Five small families, each with a short list of values and a job for each
      one.
    </Hero>

    <Section title="At a glance">
      <Stack>
        <Columns count={4}>
          <Glance figure={String(RADIUS_STEPS.length)} label="Corner radii">
            From square to fully round, numbered as spacing is.
          </Glance>
          <Glance figure={String(BORDER_WIDTH_STEPS.length)} label="Border widths">
            None, hairline, mark and strong.
          </Glance>
          <Glance figure={String(OPACITY_STEPS.length)} label="Opacities">
            One for each job a fade does.
          </Glance>
          <Glance figure="1" label="Focus ring">
            Drawn one way, outside a part or inside it.
          </Glance>
        </Columns>
      </Stack>
    </Section>

    <Section title="The ideas behind it">
      <Stack>
        <Columns count={2}>
          <Principle title="A value has a job">
            Every step is used for something that can be said in a sentence. A floating panel is 10.
            A disabled part is 0.5. If two parts do the same job, they take the same step.
          </Principle>
          <Principle title="What can be worked out is not named">
            The corner of a box inside another is the outer corner less the gap between them. The
            ring inside a part is the same gap as the ring outside, negative. Neither gets a token;
            both are written as the sum they are.
          </Principle>
          <Principle title="Shadows are rare">
            A card at rest is flat. Lift is kept for things that really float over the page, and for
            a card under the pointer. A screen where everything casts a shadow has no layers left to
            read.
          </Principle>
          <Principle title="Every value was looked at">
            Each one was decided from a picture of the real part before and after, in light and in
            dark, never from a count of how often a number appeared.
          </Principle>
        </Columns>
      </Stack>
    </Section>

    <Section
      title="Shape on a menu"
      lead="One small panel, drawn with all five families. Nothing in it is typed in by hand."
    >
      <Stack>
        <Anatomy />
      </Stack>
    </Section>

    <Section title="The pages">
      <Stack>
        <Columns count={3}>
          {FAMILIES.map(([title, text]) => (
            <PageLink key={title} to={`${SHAPE}/${title}`} title={title}>
              {text}
            </PageLink>
          ))}
        </Columns>
      </Stack>
    </Section>

    <Section
      title="Where the values came from"
      lead="Each family has a page of measurements and a page of before and after pictures."
    >
      <Stack>
        <Columns count={3}>
          {EVIDENCE.map(([id, title, text]) => (
            <EvidenceLink key={id} href={`https://claude.ai/artifact/${id}`} title={title}>
              {text}
            </EvidenceLink>
          ))}
        </Columns>
        <Callout title="Not part of this guide">
          Layering (which floating thing wins) and the colour of a raised surface. They sit beside
          elevation but are their own subjects.
        </Callout>
      </Stack>
    </Section>
  </DocPage>
);

export const Overview: Story = { render: () => <Page /> };
