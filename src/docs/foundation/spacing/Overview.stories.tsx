import { SPACE_STEPS } from '@/styles/spacing';

import { Columns, DocPage, EvidenceLink, Hero, PageLink, Panel, Section } from '../stories/docKit';
import { Gapped, Inset, SPACE_TINT, Slab, spacePx, spaceVar } from '../stories/spaceKit';

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Spacing / Overview
 *
 * The front door of the spacing guide: what the scale is, the ideas behind it,
 * and one drawn card with every space on it painted. The counts are read from
 * the token list.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Spacing/Overview',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const SPACING = 'Foundation/Spacing';
const STACK = 'space-300' as const;
const LARGEST = Math.max(...SPACE_STEPS.map(spacePx));

const Glance = ({
  figure,
  label,
  children,
}: {
  figure: string;
  label: string;
  children: ReactNode;
}): ReactNode => (
  <Panel>
    <div className="mdt-text-size-display-large mdt-font-semibold mdt-tracking-tight">{figure}</div>
    <div className="mdt-mt-space-100 mdt-text-size-body-large mdt-font-semibold">{label}</div>
    <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">{children}</div>
  </Panel>
);

const Principle = ({ title, children }: { title: string; children: ReactNode }): ReactNode => (
  <div className="mdt-border-t-2 mdt-border-foreground mdt-pt-space-400">
    <div className="mdt-text-size-heading-small mdt-font-semibold">{title}</div>
    <div className="mdt-mt-space-150 mdt-text-size-body-large mdt-text-muted-foreground">
      {children}
    </div>
  </div>
);

const Key = ({ name, children }: { name: string; children: ReactNode }): ReactNode => (
  <li className="mdt-flex mdt-gap-space-250">
    <span
      className={`mdt-mt-space-050 mdt-h-[16px] mdt-w-[16px] mdt-shrink-0 mdt-rounded-sm ${SPACE_TINT}`}
    />
    <div>
      <div className="mdt-text-size-body-large mdt-font-semibold">{name}</div>
      <div className="mdt-text-size-body mdt-text-muted-foreground">{children}</div>
    </div>
  </li>
);

/** One card with its three kinds of space painted: around, between rows, between items. */
const Anatomy = (): ReactNode => (
  <div className="mdt-grid mdt-grid-cols-1 mdt-items-start mdt-gap-space-600 lg:mdt-grid-cols-[1fr_300px]">
    <Panel>
      <Inset step="space-400">
        <Gapped
          step="space-300"
          direction="column"
          labels={['Card title', 'A line of description under it', 'Actions']}
        />
        <div className={SPACE_TINT} style={{ height: spaceVar(STACK) }} />
        <div className="mdt-flex mdt-justify-end">
          <Gapped step="space-200" direction="row" labels={['Cancel', 'Save']} />
        </div>
      </Inset>
    </Panel>
    <ul className="mdt-m-space-0 mdt-flex mdt-list-none mdt-flex-col mdt-gap-space-400 mdt-p-space-0">
      <Key name="Inset · 16">The padding between a surface&rsquo;s edge and its content.</Key>
      <Key name="Stack · 12">The gap between things placed one under another.</Key>
      <Key name="Inline · 8">The gap between things placed side by side.</Key>
    </ul>
  </div>
);

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation" title="Spacing">
      Space is what groups things and what separates them. The system has one scale for all of it:
      padding, margins and gaps take their values from the same short list, so distances repeat
      across a screen instead of nearly repeating.
    </Hero>

    <Section title="At a glance">
      <Columns count={4}>
        <Glance figure={String(SPACE_STEPS.length)} label="Steps">
          From 0 to {LARGEST} pixels.
        </Glance>
        <Glance figure="4" label="Pixel base">
          Step 100 is 4 pixels. Every name is a ratio to it.
        </Glance>
        <Glance figure="8" label="Most used">
          Step 200, 8 pixels, is the busiest value in the library.
        </Glance>
        <Glance figure="1" label="Hairline">
          One step stays a fixed pixel, to sit on a border.
        </Glance>
      </Columns>
    </Section>

    <Section title="The ideas behind it">
      <Columns count={2}>
        <Principle title="The number is a ratio">
          Step 100 is the base, 4 pixels. Step 200 is twice it, step 050 is half. The name tells you
          the size without a lookup, and a new step can slot between two others without renaming
          either.
        </Principle>
        <Principle title="Close means related">
          Things that belong together sit closer than things that do not. Small steps hold the parts
          of one control together; larger steps set sections apart.
        </Principle>
        <Principle title="Space grows with the text">
          The steps are in rem. A person who raises their browser&rsquo;s font size gets more room
          around the larger text, not the same room around it.
        </Principle>
        <Principle title="Off the scale is allowed, silently is not">
          An optical correction sometimes needs a value the scale does not have. It can stay, with a
          comment beside it saying why.
        </Principle>
      </Columns>
    </Section>

    <Section
      title="Space on a card"
      lead="Space does three jobs. The tint paints the space itself; the plain blocks are content."
    >
      <Anatomy />
    </Section>

    <Section title="Small, medium, large" lead="Where each part of the scale tends to be used.">
      <Columns count={3}>
        <Panel>
          <div className="mdt-text-size-heading-small mdt-font-semibold">0 to 8</div>
          <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">
            Inside a control: an icon and its label, a badge&rsquo;s padding, the rows of a compact
            list.
          </div>
          <div className="mdt-mt-space-400 mdt-flex">
            <Gapped step="space-150" direction="row" labels={['Icon', 'Label']} />
          </div>
        </Panel>
        <Panel>
          <div className="mdt-text-size-heading-small mdt-font-semibold">10 to 24</div>
          <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">
            Between controls and inside surfaces: a card&rsquo;s padding, the fields of a form, a
            row of buttons.
          </div>
          <div className="mdt-mt-space-400 mdt-flex">
            <Gapped step="space-400" direction="row" labels={['Field', 'Field']} />
          </div>
        </Panel>
        <Panel>
          <div className="mdt-text-size-heading-small mdt-font-semibold">28 to {LARGEST}</div>
          <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">
            Between sections and around a page: the gap that tells two regions apart.
          </div>
          <div className="mdt-mt-space-400 mdt-flex">
            <Gapped step="space-1000" direction="row" labels={['Region', 'Region']} />
          </div>
        </Panel>
      </Columns>
      <div className="mdt-mt-space-400">
        <Slab className="mdt-border-0 mdt-bg-transparent mdt-px-space-0">
          These bands are a guide to where the steps usually land, not a rule about which step a
          part must use.
        </Slab>
      </div>
    </Section>

    <Section title="Go deeper">
      <Columns count={2}>
        <PageLink to={`${SPACING}/Scale`} title="Scale">
          Every step, drawn at its true size, with its name and value.
        </PageLink>
        <PageLink to={`${SPACING}/Using spacing`} title="Using spacing">
          Padding, gaps, recipes, and what to do when the scale does not fit.
        </PageLink>
      </Columns>
    </Section>

    <Section
      title="The evidence"
      lead="What the scale was measured from. Opens as a Claude artifact."
    >
      <Columns count={2}>
        <EvidenceLink
          href="https://claude.ai/artifact/GCtN3q8NYPDCEBx3YWBFNR"
          title="Tokenisation Findings"
        >
          Four design systems read from their packages, our own tokens measured, and what the
          console really uses.
        </EvidenceLink>
      </Columns>
    </Section>
  </DocPage>
);

export const Overview: Story = { name: 'Overview', render: () => <Page /> };
