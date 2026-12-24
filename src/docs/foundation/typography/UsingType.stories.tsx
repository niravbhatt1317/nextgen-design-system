import { Heading } from '@/components/Heading';
import { Text } from '@/components/Text';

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
  Verdict,
} from '../stories/docKit';

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Typography / Using type
 *
 * How the scale is written in practice: the two components, the class names
 * behind them, a handful of recipes, and the mistakes worth naming. Every
 * example is the real component, not a picture of one.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Typography/Using type',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const TEXT_CODE = `<Text>Discovery runs on the collectors you assign.</Text>
<Text size="body-small" tone="secondary">Updated 4 minutes ago</Text>
<Text size="code">10.20.4.17</Text>`;

const HEADING_CODE = `<Heading level={1}>Discovery profiles</Heading>
<Heading level={2}>Credentials and access</Heading>
<Heading level={2} size="display">1,284</Heading>`;

const CLASS_CODE = `<span className="mdt-text-size-body-small mdt-font-medium">Devices</span>`;

const CSS_CODE = `.card-label {
  font-size: var(--mdt-font-size-body-small);
  line-height: var(--mdt-leading-400);
  font-weight: var(--mdt-font-weight-medium);
}`;

const Example = ({ children, code }: { children: ReactNode; code: string }): ReactNode => (
  <div className="mdt-grid mdt-grid-cols-1 mdt-gap-space-400 lg:mdt-grid-cols-2">
    <Panel className="mdt-flex mdt-flex-col mdt-justify-center mdt-gap-space-200">{children}</Panel>
    <Code>{code}</Code>
  </div>
);

const Components = (): ReactNode => (
  <Section
    title="Text and Heading"
    lead="Two components put the scale on the page. Reach for them first; they set the size, its line height and the right tag together."
  >
    <SubHead>Text</SubHead>
    <Example code={TEXT_CODE}>
      <Text>Discovery runs on the collectors you assign.</Text>
      <Text size="body-small" tone="secondary">
        Updated 4 minutes ago
      </Text>
      <Text size="code">10.20.4.17</Text>
    </Example>
    <SubHead>Heading</SubHead>
    <Example code={HEADING_CODE}>
      <Heading level={1}>Discovery profiles</Heading>
      <Heading level={2}>Credentials and access</Heading>
      <Heading level={2} size="display">
        1,284
      </Heading>
    </Example>
    <Callout title="Level is meaning, size is look">
      A heading&rsquo;s level says where it sits in the outline of the page, which is what a screen
      reader announces. Its size is how large it is drawn. They are set separately on purpose: a KPI
      value can be a second-level heading drawn at display size.
    </Callout>
    <SpecTable
      head={['Prop', 'On', 'What it does']}
      rows={[
        ['size', 'Text, Heading', 'Picks the step. It brings its line height with it.'],
        ['weight', 'Text', 'Regular, medium, semibold or bold. Left out, the text inherits.'],
        ['tone', 'Text, Heading', 'The ink. Left out, the text takes the colour around it.'],
        ['level', 'Heading', 'The outline level, 1 to 6. Required.'],
        ['leading', 'Text, Heading', 'A line-height step, for the rare departure.'],
        ['truncate', 'Text, Heading', 'Cuts to one line, or two or three, with an ellipsis.'],
        ['tabular', 'Text', 'Even-width figures, for numbers in a column.'],
      ]}
    />
  </Section>
);

const WithoutComponents = (): ReactNode => (
  <Section
    title="Without the components"
    lead="Inside a component's own markup, or in a product stylesheet, write the same tokens directly."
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
    <Callout title="In CSS, the line height is yours to write">
      A size class sets the size and its line height together. A custom property holds one value, so
      in a stylesheet the size and the line height are two lines. Write both.
    </Callout>
  </Section>
);

const Recipes = (): ReactNode => (
  <Section title="Recipes" lead="The pairings the product uses most.">
    <Columns count={3}>
      <Panel>
        <Text as="div" size="body-small" weight="medium" tone="secondary">
          Devices
        </Text>
        <Heading level={3} size="display" className="mdt-mt-space-100">
          1,284
        </Heading>
        <Text as="div" size="caption" tone="secondary" className="mdt-mt-space-300">
          Card label, value: body small medium over display.
        </Text>
      </Panel>
      <Panel>
        <Heading level={3} size="heading-small">
          Credentials and access
        </Heading>
        <Text as="p" tone="secondary" className="mdt-mt-space-100">
          Choose which stored credentials this profile may try.
        </Text>
        <Text as="div" size="caption" tone="secondary" className="mdt-mt-space-300">
          Section title, description: heading small over body.
        </Text>
      </Panel>
      <Panel>
        <Text as="div" size="body" weight="medium">
          core-sw-01
        </Text>
        <Text as="div" size="body-small" tone="secondary" leading="350">
          Switch · last seen 2 min ago
        </Text>
        <Text as="div" size="caption" tone="secondary" className="mdt-mt-space-300">
          Row name, second line: body medium over body small.
        </Text>
      </Panel>
    </Columns>
  </Section>
);

const Rules = (): ReactNode => (
  <Section title="Do and don't">
    <Columns count={2}>
      <Verdict kind="do" caption="Pick the step whose job matches. A table cell is body small.">
        <Text size="body-small">Linux server</Text>
      </Verdict>
      <Verdict
        kind="dont"
        caption="Type in a size between two steps, such as 12.5 or 15. It will not match anything beside it."
      >
        <span
          // The wrong way, drawn on purpose: an off-scale value typed in.
          style={{ fontSize: 12.5 }}
        >
          Linux server
        </span>
      </Verdict>
      <Verdict kind="do" caption="Keep readable text at 11 or above.">
        <Text size="caption" tone="secondary">
          Updated 4 minutes ago
        </Text>
      </Verdict>
      <Verdict
        kind="dont"
        caption="Shrink text below 11 to make it fit. Shorten the words or give it more room instead."
      >
        <span
          className="mdt-text-muted-foreground"
          // The wrong way, drawn on purpose: an off-scale value typed in.
          style={{ fontSize: 9 }}
        >
          Updated 4 minutes ago
        </span>
      </Verdict>
      <Verdict
        kind="do"
        caption="Let the title lead by size and weight, and the description recede by tone."
      >
        <div>
          <Heading level={4} size="heading-small">
            Schedule
          </Heading>
          <Text as="div" tone="secondary">
            Runs every night at 02:00.
          </Text>
        </div>
      </Verdict>
      <Verdict
        kind="dont"
        caption="Stack signals: capitals, bold and colour on one title. One signal is enough."
      >
        <div>
          <div className="mdt-text-size-heading-small mdt-font-bold mdt-uppercase mdt-text-blue-60">
            Schedule
          </div>
          <Text as="div">Runs every night at 02:00.</Text>
        </div>
      </Verdict>
    </Columns>
  </Section>
);

const Access = (): ReactNode => (
  <Section
    title="Accessibility"
    lead="Type is where most accessibility problems start, and where most are cheap to avoid."
  >
    <Columns count={3}>
      <Panel>
        <Text as="div" size="body-large" weight="semibold">
          It scales with the reader
        </Text>
        <Text as="p" tone="secondary" className="mdt-mt-space-100">
          Sizes and line heights are in rem. A person who sets a larger browser font gets larger
          type everywhere, with its rhythm intact.
        </Text>
      </Panel>
      <Panel>
        <Text as="div" size="body-large" weight="semibold">
          Headings are an outline
        </Text>
        <Text as="p" tone="secondary" className="mdt-mt-space-100">
          Use Heading with a real level, in order, and never skip one for looks. Change the size
          prop if the look is wrong.
        </Text>
      </Panel>
      <Panel>
        <Text as="div" size="body-large" weight="semibold">
          Small text needs strong ink
        </Text>
        <Text as="p" tone="secondary" className="mdt-mt-space-100">
          Caption and body small are the sizes most often set in a pale grey. Keep them on the text
          inks, and check the contrast when the surface behind them is tinted.
        </Text>
      </Panel>
    </Columns>
  </Section>
);

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Typography" title="Using type">
      The scale reaches the screen through two components, Text and Heading, and through the same
      token names as classes or CSS. This page shows each way, the pairings worth copying, and the
      habits to avoid.
    </Hero>
    <Components />
    <WithoutComponents />
    <Recipes />
    <Rules />
    <Access />
    <Section title="Related">
      <Columns count={2}>
        <PageLink to="New Components/Text" title="Text">
          Every prop, with live controls.
        </PageLink>
        <PageLink to="New Components/Heading" title="Heading">
          Every prop, with live controls.
        </PageLink>
      </Columns>
    </Section>
  </DocPage>
);

export const UsingType: Story = { name: 'Using type', render: () => <Page /> };
