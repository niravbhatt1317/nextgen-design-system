import { RADIUS_SCALE, RADIUS_STEPS } from '@/styles/shape';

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
import {
  BlockText,
  BlockTitle,
  Glance,
  Labelled,
  Specimens,
  Stack,
  toPx,
} from '../stories/shapeKit';

import type { RadiusStep } from '@/styles/shape';
import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Shape / Corner radius
 *
 * The seven steps drawn at their true size, who takes each, and the rule for
 * a corner inside a corner. The list is read from RADIUS_SCALE.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Shape/Corner radius',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const JOBS: Record<RadiusStep, string> = {
  'radius-0': 'Square edges: a band across the page, a cell in a table.',
  'radius-100': 'Tab chips, tool chips, small marks, the ring of a part with no corner of its own.',
  'radius-150': 'Menu rows, option rows, an item in a toggle group.',
  'radius-200': 'Fields, buttons, the tooltip, a box inside a card.',
  'radius-250': 'Anything that floats off a control: menus, popovers, lists, the date panel.',
  'radius-300': 'Cards, the dialog, the bulk bar, a box standing by itself.',
  'radius-full': 'Pills, circles, count chips, thin bars.',
};

const BOX = 'mdt-border mdt-border-neutral-40 mdt-bg-neutral-10';

const short = (step: RadiusStep): string => step.replace('radius-', '');

const INNER: { title: string; text: string; outer: string; pad: string; inner: string }[] = [
  {
    title: 'An option in a list',
    text: 'The list is 10 with 4 of padding, so a row is 6.',
    outer: 'mdt-rounded-radius-250',
    pad: 'mdt-p-space-100',
    inner: 'mdt-rounded-[calc(var(--mdt-radius-250)_-_var(--mdt-space-100))]',
  },
  {
    title: 'A chip in a filled tab strip',
    text: 'The strip is 8 with 4 at the sides, so the chip is 4.',
    outer: 'mdt-rounded-radius-200',
    pad: 'mdt-p-space-100',
    inner: 'mdt-rounded-[calc(var(--mdt-radius-200)_-_var(--mdt-space-100))]',
  },
];

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Corner radius">
      {RADIUS_STEPS.length} steps. The number in each name is its ratio to the 4 pixel base, the
      same way spacing is numbered: step 100 is 4 pixels, step 200 is 8, step 250 is 10.
    </Hero>

    <Section title="At a glance">
      <Stack>
        <Columns count={4}>
          <Glance figure="8" label="Controls">
            Step 200. Every field and every button.
          </Glance>
          <Glance figure="10" label="Floating panels">
            Step 250, and nothing else takes it.
          </Glance>
          <Glance figure="12" label="Surfaces">
            Step 300. Cards and the dialog.
          </Glance>
          <Glance figure="0" label="Inner corners named">
            They are worked out from the outer one.
          </Glance>
        </Columns>
      </Stack>
    </Section>

    <Section title="The steps" lead="Each box is drawn with the step named under it.">
      <Stack>
        <Specimens>
          {RADIUS_STEPS.map((step) => (
            <Labelled key={step} label={short(step)}>
              <div
                className={`mdt-h-16 mdt-w-24 ${BOX}`}
                style={{ borderRadius: `var(--mdt-${step})` }}
              />
            </Labelled>
          ))}
        </Specimens>
        <SpecTable
          head={['Token', 'Value', 'Used for']}
          rows={RADIUS_STEPS.map((step) => [
            <TokenChip key={step}>{`--mdt-${step}`}</TokenChip>,
            toPx(RADIUS_SCALE[step]),
            JOBS[step],
          ])}
        />
      </Stack>
    </Section>

    <Section
      title="A corner inside a corner"
      lead="A box sitting inside another takes the outer radius less the gap between them. It has no token: it is written as that sum, so the two cannot drift."
    >
      <Stack>
        <Columns count={2}>
          {INNER.map((row) => (
            <Panel key={row.title}>
              <BlockTitle>{row.title}</BlockTitle>
              <BlockText>{row.text}</BlockText>
              <div className={`mdt-mt-space-400 mdt-inline-block ${BOX} ${row.outer} ${row.pad}`}>
                <div
                  className={`mdt-bg-neutral-30 mdt-px-space-400 mdt-py-space-200 mdt-text-size-body ${row.inner}`}
                >
                  Inner
                </div>
              </div>
            </Panel>
          ))}
        </Columns>
        <Callout title="A corner can be set by eye">
          An item in a toggle group is 6, where the sum would give 4. A corner can be set by eye
          when the sum reads wrong; it then carries a comment saying so.
        </Callout>
      </Stack>
    </Section>

    <Section title="The names" lead="Why this family is numbered and the others are not.">
      <Stack>
        <Columns count={2}>
          <Panel>
            <BlockTitle>Numbered, like spacing</BlockTitle>
            <BlockText>
              A radius is a length on the same base as a gap. Step 200 is 8 pixels in both families,
              so one number serves for both, and a step can be added between two others without
              renaming either.
            </BlockText>
          </Panel>
          <Panel>
            <BlockTitle>The first name still works</BlockTitle>
            <BlockText>
              The radius token this library shipped first stays, as another name for step 200. The
              classes written with sm, md and lg still resolve to 4, 6 and 8.
            </BlockText>
          </Panel>
        </Columns>
      </Stack>
    </Section>
  </DocPage>
);

export const CornerRadius: Story = { name: 'Corner radius', render: () => <Page /> };
