import {
  Callout,
  Code,
  Columns,
  DocPage,
  Hero,
  PageLink,
  Panel,
  Section,
  SpecTable,
  SubHead,
  TokenChip,
  Verdict,
} from '../stories/docKit';
import { Gapped, Inset, Slab } from '../stories/spaceKit';

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Spacing / Using spacing
 *
 * How the scale is written: as classes, in CSS, the three patterns space
 * falls into, and what to do when a value is not on the scale. Every drawn
 * specimen paints the space and leaves the content plain.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Spacing/Using spacing',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const CLASS_CODE = `<div className="mdt-flex mdt-flex-col mdt-gap-space-300 mdt-p-space-400">
  <Title />
  <Description />
</div>`;

const CSS_CODE = `.card {
  padding: var(--mdt-space-400);
  display: flex;
  flex-direction: column;
  gap: var(--mdt-space-300);
}`;

const EXCEPTION_CODE = `{/* 18px: the chevron is optically lighter than the label beside it,
    so it sits 2px further in than the 16 the rest of the row uses. */}
<span className="mdt-pl-[18px]" />`;

const Pattern = ({
  title,
  body,
  cls,
  children,
}: {
  title: string;
  body: string;
  cls: string;
  children: ReactNode;
}): ReactNode => (
  <Panel>
    <div className="mdt-flex mdt-min-h-[120px] mdt-items-center mdt-justify-center">{children}</div>
    <div className="mdt-mt-space-400 mdt-text-size-heading-small mdt-font-semibold">{title}</div>
    <div className="mdt-mt-space-100 mdt-min-h-[40px] mdt-text-size-body mdt-text-muted-foreground">
      {body}
    </div>
    <div className="mdt-mt-space-300">
      <TokenChip>{cls}</TokenChip>
    </div>
  </Panel>
);

const Patterns = (): ReactNode => (
  <Section
    title="Three patterns"
    lead="Nearly every use of space is one of these. Name which one you need and the property follows."
  >
    <Columns count={3}>
      <Pattern
        title="Inset"
        body="Space between a surface's edge and what is inside it. Padding."
        cls="mdt-p-space-400"
      >
        <Inset step="space-400">
          <Slab>Content</Slab>
        </Inset>
      </Pattern>
      <Pattern
        title="Stack"
        body="Space between things placed one under another. A column gap."
        cls="mdt-gap-space-300"
      >
        <Gapped step="space-300" direction="column" labels={['Title', 'Description', 'Field']} />
      </Pattern>
      <Pattern
        title="Inline"
        body="Space between things placed side by side. A row gap."
        cls="mdt-gap-space-200"
      >
        <Gapped step="space-200" direction="row" labels={['Cancel', 'Save']} />
      </Pattern>
    </Columns>
  </Section>
);

const Writing = (): ReactNode => (
  <Section
    title="Writing it"
    lead="The same steps are available as utility classes and as custom properties."
  >
    <Columns count={2}>
      <div>
        <SubHead>As classes</SubHead>
        <Code>{CLASS_CODE}</Code>
      </div>
      <div>
        <SubHead>In CSS</SubHead>
        <Code>{CSS_CODE}</Code>
      </div>
    </Columns>
    <div className="mdt-mt-space-600">
      <SpecTable
        head={['To set', 'Class', 'Example']}
        rows={[
          ['Padding, all sides', 'mdt-p-space-*', <TokenChip key="a">mdt-p-space-400</TokenChip>],
          [
            'Padding, one axis',
            'mdt-px-space-* / mdt-py-space-*',
            <TokenChip key="b">mdt-px-space-300</TokenChip>,
          ],
          [
            'Gap in a flex or grid',
            'mdt-gap-space-*',
            <TokenChip key="c">mdt-gap-space-200</TokenChip>,
          ],
          [
            'Margin, one side',
            'mdt-mt-space-* and its siblings',
            <TokenChip key="d">mdt-mt-space-600</TokenChip>,
          ],
          [
            'Anything in CSS',
            'var(--mdt-space-*)',
            <TokenChip key="e">var(--mdt-space-400)</TokenChip>,
          ],
        ]}
      />
    </div>
  </Section>
);

const Rules = (): ReactNode => (
  <Section title="Do and don't">
    <Columns count={2}>
      <Verdict
        kind="do"
        caption="Let the parent set the distance between its children with a gap. One value, in one place."
      >
        <Gapped step="space-300" direction="column" labels={['Name', 'Email', 'Role']} />
      </Verdict>
      <Verdict
        kind="dont"
        caption="Give each child its own margin. The last one carries a margin nobody wanted, and the values drift apart."
      >
        <div className="mdt-flex mdt-flex-col">
          <Slab className="mdt-mb-space-300">Name</Slab>
          <Slab className="mdt-mb-space-200">Email</Slab>
          <Slab className="mdt-mb-space-400">Role</Slab>
        </div>
      </Verdict>
      <Verdict
        kind="do"
        caption="Keep related things closer than unrelated ones: 8 inside the pair, 24 between the pairs."
      >
        <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
          <div className="mdt-flex mdt-flex-col mdt-gap-space-200">
            <Slab>Label</Slab>
            <Slab>Field</Slab>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-gap-space-200">
            <Slab>Label</Slab>
            <Slab>Field</Slab>
          </div>
        </div>
      </Verdict>
      <Verdict
        kind="dont"
        caption="Space everything evenly. With one distance throughout, nothing says which label belongs to which field."
      >
        <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
          <Slab>Label</Slab>
          <Slab>Field</Slab>
          <Slab>Label</Slab>
          <Slab>Field</Slab>
        </div>
      </Verdict>
      <Verdict
        kind="do"
        caption="Use the step nearest to what you need. 12 or 16, not 14 because it looked right once."
      >
        <Inset step="space-400">
          <Slab>16 all round</Slab>
        </Inset>
      </Verdict>
      <Verdict
        kind="dont"
        caption="Use the hairline step for rhythm. It is a fixed pixel for lining up with a border and does not grow with the text."
      >
        <Gapped step="space-025" direction="row" labels={['Tag', 'Tag', 'Tag']} />
      </Verdict>
    </Columns>
  </Section>
);

const OffScale = (): ReactNode => (
  <Section
    title="When the scale does not fit"
    lead="Sometimes a value between two steps is the right one: an icon that is optically lighter than its neighbour, a thumb that must not touch its track."
  >
    <Columns count={2}>
      <div>
        <Callout title="The value may stay. Silence about it may not.">
          Keep the off-scale value, and put a comment beside it that names the number and gives the
          reason. The build fails on a bare one, and every recorded exception is listed with its
          reason in the token report.
        </Callout>
        <SpecTable
          head={['If the odd value is', 'Then']}
          rows={[
            [
              'In one or two places in one component',
              'It is an optical correction. Keep it, with its comment.',
            ],
            [
              'The same in three or more components',
              'It is a missing step or a missing name. Raise it, so the scale is fixed once.',
            ],
          ]}
        />
      </div>
      <div>
        <SubHead>A recorded exception</SubHead>
        <Code>{EXCEPTION_CODE}</Code>
      </div>
    </Columns>
  </Section>
);

const Access = (): ReactNode => (
  <Section title="Accessibility">
    <Columns count={2}>
      <Panel>
        <div className="mdt-text-size-body-large mdt-font-semibold">
          Space scales with the reader
        </div>
        <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">
          Every step but the hairline is in rem. When a person raises their browser&rsquo;s font
          size, padding and gaps grow with the text, so larger type does not end up cramped.
        </div>
      </Panel>
      <Panel>
        <div className="mdt-text-size-body-large mdt-font-semibold">Grouping is meaning</div>
        <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">
          Sighted readers learn what belongs together from distance alone. Make sure the markup says
          the same thing, with a real label on a field and a real heading on a section.
        </div>
      </Panel>
    </Columns>
  </Section>
);

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Spacing" title="Using spacing">
      Pick the pattern, then pick the step. This page shows the three patterns space falls into, how
      each is written, and what to do on the rare day the scale does not have the value you need.
    </Hero>
    <Patterns />
    <Writing />
    <Rules />
    <OffScale />
    <Access />
    <Section title="Related">
      <Columns count={2}>
        <PageLink to="Foundation/Spacing/Scale" title="Scale">
          Every step, drawn at its true size.
        </PageLink>
        <PageLink to="Foundation/Spacing/Overview" title="Overview">
          The ideas behind the scale.
        </PageLink>
      </Columns>
    </Section>
  </DocPage>
);

export const UsingSpacing: Story = { name: 'Using spacing', render: () => <Page /> };
