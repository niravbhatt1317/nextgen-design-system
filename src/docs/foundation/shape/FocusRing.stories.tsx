import {
  Callout,
  Code,
  Columns,
  DocPage,
  Hero,
  Panel,
  Section,
  SpecTable,
  TokenChip,
} from '../stories/docKit';
import { BlockText, BlockTitle, Glance, Labelled, Stack } from '../stories/shapeKit';

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Shape / Focus ring
 *
 * How keyboard focus is drawn: three recipes, two classes, and the rule for
 * which a part takes. The three specimens are live; Tab reaches each.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Shape/Focus ring',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const TOKENS: [string, string, string][] = [
  [
    '--mdt-focus-color',
    'the interactive blue',
    'The ring colour, in both themes. The only blue focus mark.',
  ],
  ['--mdt-focus-width', '2px', 'How thick the ring is.'],
  ['--mdt-focus-gap', '2px', 'The space between a part and its ring.'],
  ['--mdt-focus-halo', '3px, primary at 8%', 'The halo round a field.'],
  ['--mdt-focus-halo-danger', '3px, danger at 14%', 'The same halo on a field in error.'],
];

const OUTSIDE = [
  'Buttons, checkboxes, switches, radios',
  'Links, chips, icon buttons, the close box',
  'A card standing with space around it',
  'A button joined to the side of a field',
];

const INSIDE = [
  'A row, a full-width block, a card in a stack',
  'A tab, a calendar day, a segment in a strip',
  'A small button inside a field',
  'A picker in a breadcrumb or a heading row',
  'Anything an outer ring would be cut on',
];

const FIELDS = [
  'Input, Textarea, Select, Combobox',
  'Phone, date, duration and one-time code fields',
  'A search box in a toolbar or a rail',
];

const CONTROL =
  'mdt-h-8 mdt-rounded-radius-200 mdt-border mdt-border-neutral-30 mdt-bg-background mdt-px-space-300 mdt-text-size-body';

const CSS_CODE = `/* outside: the default */
.mdt-focus-ring:focus-visible {
  outline: var(--mdt-focus-width) solid hsl(var(--mdt-focus-color));
  outline-offset: var(--mdt-focus-gap);
}

/* inside: the same ring, the gap turned negative */
.mdt-focus-ring-inset:focus-visible {
  outline: var(--mdt-focus-width) solid hsl(var(--mdt-focus-color));
  outline-offset: calc(var(--mdt-focus-gap) * -1);
}`;

const List = ({ items }: { items: string[] }): ReactNode => (
  <ul className="mdt-mb-space-0 mdt-mt-space-300 mdt-flex mdt-list-disc mdt-flex-col mdt-gap-space-100 mdt-pl-space-500 mdt-text-size-body mdt-text-muted-foreground">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Focus ring">
      Keyboard focus is drawn one way: a 2 pixel ring in the focus colour. A part that is pressed
      takes it outside or inside its edge; a field takes its own border and a halo. Press Tab on
      this page to see all three.
    </Hero>

    <Section title="At a glance">
      <Stack>
        <Columns count={4}>
          <Glance figure="2" label="Pixels wide">
            The ring, wherever it is drawn.
          </Glance>
          <Glance figure="2" label="Pixel gap">
            Outside a part. The same number, negative, inside.
          </Glance>
          <Glance figure="3" label="Recipes">
            Ring, inside ring, field.
          </Glance>
          <Glance figure="2" label="Classes">
            One for outside, one for inside.
          </Glance>
        </Columns>
      </Stack>
    </Section>

    <Section
      title="The three recipes"
      lead="Each specimen is real. Tab to it and it shows its focus."
    >
      <Stack>
        <Panel>
          <div className="mdt-flex mdt-flex-wrap mdt-items-center mdt-gap-space-800 mdt-py-space-300">
            <Labelled label="mdt-focus-ring">
              <button type="button" className={`mdt-focus-ring ${CONTROL}`}>
                Outside
              </button>
            </Labelled>
            <Labelled label="mdt-focus-ring-inset">
              <button
                type="button"
                className="mdt-focus-ring-inset mdt-h-8 mdt-w-44 mdt-border-0 mdt-bg-neutral-10 mdt-px-space-300 mdt-text-left mdt-text-size-body"
              >
                Inside, for a row
              </button>
            </Labelled>
            <Labelled label="field">
              <input
                aria-label="A field"
                placeholder="A field"
                className={`${CONTROL} mdt-outline-none focus:mdt-border-primary focus:mdt-shadow-focus-halo`}
              />
            </Labelled>
          </div>
        </Panel>
        <Columns count={3}>
          <Panel>
            <BlockTitle>The ring</BlockTitle>
            <BlockText>Everything you press that is not a field. The default.</BlockText>
            <List items={OUTSIDE} />
          </Panel>
          <Panel>
            <BlockTitle>The inside ring</BlockTitle>
            <BlockText>Where a ring drawn outside would land on a neighbour or be cut.</BlockText>
            <List items={INSIDE} />
          </Panel>
          <Panel>
            <BlockTitle>The field</BlockTitle>
            <BlockText>The primary border and a soft halo. Never blue, never the ring.</BlockText>
            <List items={FIELDS} />
          </Panel>
        </Columns>
      </Stack>
    </Section>

    <Section title="The tokens">
      <Stack>
        <SpecTable
          head={['Token', 'Value', 'What it is']}
          rows={TOKENS.map(([token, value, job]) => [
            <TokenChip key={token}>{token}</TokenChip>,
            value,
            job,
          ])}
        />
        <Callout title="There is no token for the inside ring">
          It is the same gap, negative. A second number that must always equal the first is a number
          waiting to disagree.
        </Callout>
      </Stack>
    </Section>

    <Section
      title="The two classes"
      lead="A part asks for one of these and nothing else. Both show for the keyboard only, so a drawer's close box does not light up just because the drawer opened."
    >
      <Stack>
        <Code>{CSS_CODE}</Code>
        <Columns count={2}>
          <Panel>
            <BlockTitle>Which one is a decision</BlockTitle>
            <BlockText>
              The browser cannot tell that a ring will be cut, so nothing picks for you. A library
              component already carries the right one. For your own markup, use the lists above.
            </BlockText>
          </Panel>
          <Panel>
            <BlockTitle>A ring is not square by accident</BlockTitle>
            <BlockText>
              The ring follows the corner of its part. Text and table cells have no corner, so give
              them radius 100 for the ring; a round glyph alone takes the full round. An underline
              tab stays square.
            </BlockText>
          </Panel>
        </Columns>
      </Stack>
    </Section>

    <Section title="Things that are not the ring">
      <Stack>
        <Columns count={2}>
          <Panel>
            <BlockTitle>A row in a menu or a list</BlockTitle>
            <BlockText>
              It shows where you are by its ground, and the arrow keys move that ground. It takes no
              ring.
            </BlockText>
          </Panel>
          <Panel>
            <BlockTitle>A toolbar control</BlockTitle>
            <BlockText>
              It keeps its hover look on focus and takes the ring as well, so the pointer on one
              control and the keyboard on another can be told apart.
            </BlockText>
          </Panel>
        </Columns>
      </Stack>
    </Section>
  </DocPage>
);

export const FocusRing: Story = { name: 'Focus ring', render: () => <Page /> };
