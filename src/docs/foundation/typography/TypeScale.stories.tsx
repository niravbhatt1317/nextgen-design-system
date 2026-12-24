import { LEADING_SCALE } from '@/styles/leading';
import { TYPE_LEADING_DEFAULT, TYPE_ROOT_PX, TYPE_SCALE } from '@/styles/type';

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

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Typography / Type scale
 *
 * Every size drawn AT its size. The pixel figures and line heights are worked
 * out from the token lists rather than typed, so a step that changes there
 * changes here. The class on each specimen is written out in full, because
 * Tailwind only emits a class it can read as a whole word.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Typography/Type scale',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

type Step = keyof typeof TYPE_SCALE;

const px = (rem: string): number => Number.parseFloat(rem) * TYPE_ROOT_PX;
const sizePx = (step: Step): number => px(TYPE_SCALE[step]);
const leadPx = (step: Step): number => px(LEADING_SCALE[TYPE_LEADING_DEFAULT[step]]);

interface Spec {
  step: Step;
  name: string;
  cls: string;
  sample: string;
  use: string;
}

/* Largest first: a reader meets the scale the way a page presents it. */
const SPECS: Spec[] = [
  {
    step: 'size-display-xlarge',
    name: 'Display xlarge',
    cls: 'mdt-text-size-display-xlarge',
    sample: '99.98% uptime',
    use: 'The largest size. One hero figure on a page, never more.',
  },
  {
    step: 'size-display-large',
    name: 'Display large',
    cls: 'mdt-text-size-display-large',
    sample: '1,284 devices',
    use: 'Hero titles, and the figure inside a progress ring.',
  },
  {
    step: 'size-display',
    name: 'Display',
    cls: 'mdt-text-size-display',
    sample: '212 open alerts',
    use: 'KPI values and import counts.',
  },
  {
    step: 'size-heading',
    name: 'Heading',
    cls: 'mdt-text-size-heading',
    sample: 'Discovery profiles',
    use: 'Page titles.',
  },
  {
    step: 'size-heading-small',
    name: 'Heading small',
    cls: 'mdt-text-size-heading-small',
    sample: 'Credentials and access',
    use: 'Section headers, card and dialog titles.',
  },
  {
    step: 'size-body-large',
    name: 'Body large',
    cls: 'mdt-text-size-body-large',
    sample: 'Discovery runs on the collectors you assign to this profile.',
    use: 'Sidebar rows, and reading text that needs to be easier.',
  },
  {
    step: 'size-body',
    name: 'Body',
    cls: 'mdt-text-size-body',
    sample: 'Discovery runs on the collectors you assign to this profile.',
    use: 'The default. Buttons, inputs, toolbar controls, anything with no reason to differ.',
  },
  {
    step: 'size-body-small',
    name: 'Body small',
    cls: 'mdt-text-size-body-small',
    sample: 'Discovery runs on the collectors you assign to this profile.',
    use: 'Table cells, tabs, badges, card labels, breadcrumbs.',
  },
  {
    step: 'size-caption',
    name: 'Caption',
    cls: 'mdt-text-size-caption',
    sample: 'Updated 4 minutes ago',
    use: 'The floor. Table headers, initials in a mark, micro-labels.',
  },
];

const HEADINGS = new Set<Step>([
  'size-display-xlarge',
  'size-display-large',
  'size-display',
  'size-heading',
  'size-heading-small',
]);

const Specimen = ({ spec }: { spec: Spec }): ReactNode => (
  <div className="mdt-grid mdt-grid-cols-1 mdt-items-baseline mdt-gap-space-300 mdt-border-t mdt-border-border mdt-py-space-500 md:mdt-grid-cols-[180px_1fr]">
    <div>
      <div className="mdt-text-size-body-large mdt-font-semibold">{spec.name}</div>
      <div className="mdt-mt-space-050 mdt-text-size-body mdt-tabular-nums mdt-text-muted-foreground">
        {sizePx(spec.step)} / {leadPx(spec.step)}
      </div>
    </div>
    <div className="mdt-min-w-0">
      <div className={`${spec.cls} ${HEADINGS.has(spec.step) ? 'mdt-font-semibold' : ''}`}>
        {spec.sample}
      </div>
      <div className="mdt-mt-space-200 mdt-text-size-body mdt-text-muted-foreground">
        {spec.use}
      </div>
      <div className="mdt-mt-space-250 mdt-flex mdt-flex-wrap mdt-gap-space-150">
        <TokenChip>{spec.cls}</TokenChip>
        <TokenChip>{`var(--mdt-font-${spec.step})`}</TokenChip>
      </div>
    </div>
  </div>
);

/** Every size on one baseline, so the jumps between them can be seen. */
const Ladder = (): ReactNode => (
  <Panel>
    <div className="mdt-flex mdt-flex-wrap mdt-items-baseline mdt-gap-space-500">
      {[...SPECS].reverse().map((spec) => (
        <div key={spec.step} className="mdt-text-center">
          <div className={`${spec.cls} mdt-font-semibold`}>Ag</div>
          <div className="mdt-mt-space-100 mdt-text-size-caption mdt-tabular-nums mdt-text-muted-foreground">
            {sizePx(spec.step)}
          </div>
        </div>
      ))}
    </div>
  </Panel>
);

const OLD_STEPS: [string, string, string][] = [
  ['mdt-text-xs', 'mdt-text-size-body-small', '12 / 16'],
  ['mdt-text-sm', 'mdt-text-size-body-large', '14 / 20'],
  ['mdt-text-base', 'mdt-text-size-heading-small', '16 / 24'],
  ['mdt-text-xl', 'mdt-text-size-heading', '20 / 28'],
  ['mdt-text-2xl', 'mdt-text-size-display', '24 / 32'],
  ['mdt-text-3xl', 'mdt-text-size-display-large', '30 / 36'],
  ['mdt-text-[13px]', 'mdt-text-size-body', '13 / 20'],
  ['mdt-text-[11px]', 'mdt-text-size-caption', '11 / 16'],
];

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Typography" title="Type scale">
      Nine sizes, each with the line height it was measured with, and one more name for code. Every
      one is a size the product was already drawing; nothing sits between them.
    </Hero>

    <Section
      title="The scale"
      lead="Each row is drawn at its own size. The two figures are size and line height in pixels. Click a name to copy it."
    >
      <div className="mdt-border-b mdt-border-border">
        {SPECS.map((spec) => (
          <Specimen key={spec.step} spec={spec} />
        ))}
      </div>
    </Section>

    <Section
      title="Side by side"
      lead="The steps are close together at the small end, where most of the interface lives, and wider apart at the top."
    >
      <Ladder />
    </Section>

    <Section
      title="Code"
      lead="Code has one size, 12 on an 18 line, and it always wears the mono face. It is a tenth name, not a tenth size."
    >
      <Panel>
        <div className="mdt-font-mono mdt-text-size-code">
          snmpwalk -v2c -c public 10.20.4.17 1.3.6.1.2.1.1
          <br />
          sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
        </div>
        <div className="mdt-mt-space-300 mdt-flex mdt-flex-wrap mdt-gap-space-150">
          <TokenChip>mdt-font-mono mdt-text-size-code</TokenChip>
          <TokenChip>var(--mdt-font-size-code)</TokenChip>
        </div>
      </Panel>
    </Section>

    <Section
      title="Choosing a size"
      lead="Start from body. Move away from it only when the text has one of the jobs below."
    >
      <SpecTable
        head={['Size', 'Pixels', 'Line', 'Use it for']}
        rows={SPECS.map((spec) => [
          <span key="n" className="mdt-font-semibold">
            {spec.name}
          </span>,
          <span key="p" className="mdt-tabular-nums">
            {sizePx(spec.step)}
          </span>,
          <span key="l" className="mdt-tabular-nums">
            {leadPx(spec.step)}
          </span>,
          spec.use,
        ])}
      />
      <Callout title="Why rem and not pixels">
        The tokens are written in rem, so a person who raises their browser&rsquo;s font size moves
        the whole scale with it. The pixel figures on this page are what those values come to at the
        usual 16 pixel root.
      </Callout>
    </Section>

    <Section
      title="Coming from Tailwind's steps"
      lead="The old size classes still work, but new code writes the token names. Most pairs are the same pixels."
    >
      <SpecTable
        head={['Old class', 'Write this', 'Size / line']}
        rows={OLD_STEPS.map(([from, to, spec]) => [
          <span key="f" className="mdt-font-mono mdt-text-size-code">
            {from}
          </span>,
          <TokenChip key="t">{to}</TokenChip>,
          <span key="s" className="mdt-tabular-nums">
            {spec}
          </span>,
        ])}
      />
      <Callout title="18 and 36 are not on the scale">
        Tailwind also has an 18 pixel step and a 36 pixel step. This scale deliberately has neither.
        A small title is 16; the largest size is 32.
      </Callout>
    </Section>

    <Section title="Related">
      <Columns count={2}>
        <PageLink to="Foundation/Typography/Weight and line height" title="Weight and line height">
          What each size pairs with, and when to depart from it.
        </PageLink>
        <PageLink to="Foundation/Typography/Rulings and exceptions" title="Rulings and exceptions">
          The ten places that draw below 11, and why.
        </PageLink>
      </Columns>
    </Section>
  </DocPage>
);

export const TypeScale: Story = { name: 'Type scale', render: () => <Page /> };
