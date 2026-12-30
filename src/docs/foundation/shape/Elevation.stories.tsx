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

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Shape / Elevation
 *
 * The six shadow steps, the job each used one has, and the rule for a part
 * under the pointer. The hover specimens are live.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Shape/Elevation',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const STEPS = ['none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;

const JOBS: Record<(typeof STEPS)[number], string> = {
  none: 'Flat. Cards, rows, bands, banners and tooltips, at rest.',
  xs: 'No job. At black 4% over one pixel it is too faint to see.',
  sm: 'A raised control: a switch thumb, the chosen item in a toggle or a filled tab, a knob. Also a row or a small control under the pointer.',
  md: 'A content card under the pointer, when it has room.',
  lg: 'A floating panel: menus, popovers, lists, the date panel, toasts, dialogs, drawers.',
  xl: 'The bulk bar, alone.',
};

const SURFACE = 'mdt-rounded-radius-250 mdt-border mdt-border-neutral-20 mdt-bg-card';
const HOVER_CARD = `${SURFACE} mdt-cursor-pointer mdt-p-space-400 mdt-text-size-body mdt-transition-shadow`;

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Elevation">
      Six shadow steps, and a job for each one that is used. Shadows are rare here on purpose: a
      card at rest is flat, so the few things that do lift are easy to read as above the page.
    </Hero>

    <Section title="At a glance">
      <Stack>
        <Columns count={4}>
          <Glance figure="none" label="At rest">
            Cards, rows and bands are flat.
          </Glance>
          <Glance figure="sm" label="Raised control">
            A small thing just above its ground.
          </Glance>
          <Glance figure="lg" label="Floating panel">
            Anything that floats over the page.
          </Glance>
          <Glance figure="md" label="On hover">
            A content card under the pointer.
          </Glance>
        </Columns>
      </Stack>
    </Section>

    <Section title="The steps" lead="Each surface casts the step named under it.">
      <Stack>
        <Specimens>
          {STEPS.map((step) => (
            <Labelled key={step} label={step}>
              <div
                className={`mdt-h-16 mdt-w-24 ${SURFACE}`}
                style={{ boxShadow: `var(--mdt-shadow-${step})` }}
              />
            </Labelled>
          ))}
        </Specimens>
        <SpecTable
          head={['Token', 'Job']}
          rows={STEPS.map((step) => [
            <TokenChip key={step}>{`--mdt-shadow-${step}`}</TokenChip>,
            JOBS[step],
          ])}
        />
        <Callout title="In the dark theme">
          Black at 10% cannot be seen on a dark surface. Every step there carries a much stronger
          drop and a one pixel light edge, built into the token, so no part has to remember a dark
          border.
        </Callout>
      </Stack>
    </Section>

    <Section
      title="Lifting on hover"
      lead="A card you can press lifts under the pointer and is flat again at rest. How far depends on the room around it. Rest the pointer on each."
    >
      <Stack>
        <Columns count={2}>
          <Panel>
            <BlockTitle>A content card with room: md</BlockTitle>
            <BlockText>
              At least 12 pixels clear on every side, so the shadow has somewhere to fall.
            </BlockText>
            <div className="mdt-mt-space-400 mdt-grid mdt-grid-cols-2 mdt-gap-space-400">
              <div className={`${HOVER_CARD} hover:mdt-shadow-md`}>Primary contact</div>
              <div className={`${HOVER_CARD} hover:mdt-shadow-md`}>Billing contact</div>
            </div>
          </Panel>
          <Panel>
            <BlockTitle>Rows and tight stacks: sm</BlockTitle>
            <BlockText>
              A row, a card with little in it, or cards closer than 12 pixels. A deeper shadow would
              land on the next one.
            </BlockText>
            <div className="mdt-mt-space-400 mdt-flex mdt-flex-col mdt-gap-space-050">
              <div className={`${HOVER_CARD} hover:mdt-shadow-sm`}>Engineering</div>
              <div className={`${HOVER_CARD} hover:mdt-shadow-sm`}>Finance</div>
            </div>
          </Panel>
        </Columns>
        <Callout title="Never xs on hover">
          It cannot be seen, so as feedback it does nothing.
        </Callout>
      </Stack>
    </Section>

    <Section title="What is not elevation">
      <Stack>
        <Columns count={2}>
          <Panel>
            <BlockTitle>An edge or a line drawn with a shadow</BlockTitle>
            <BlockText>
              The line under a pinned table heading, the edge of a chosen card. They use the shadow
              property and are edges; border width covers them.
            </BlockText>
          </Panel>
          <Panel>
            <BlockTitle>Which floating thing is on top</BlockTitle>
            <BlockText>
              That is layering, and the ground a raised surface takes in dark is colour. Neither is
              part of this page.
            </BlockText>
          </Panel>
        </Columns>
      </Stack>
    </Section>
  </DocPage>
);

export const Elevation: Story = { render: () => <Page /> };
