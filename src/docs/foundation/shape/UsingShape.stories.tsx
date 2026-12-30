import {
  Code,
  Columns,
  DocPage,
  Hero,
  PageLink,
  Section,
  SpecTable,
  SubHead,
  TokenChip,
  Verdict,
} from '../stories/docKit';
import { SHAPE, Stack } from '../stories/shapeKit';

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Shape / Using shape
 *
 * How to write the shape tokens, as classes and in CSS, with the rights and
 * wrongs drawn, and the old names each new one replaces.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Shape/Using shape',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const CLASS_CODE = `<div className="mdt-rounded-radius-250 mdt-border-width-hairline mdt-shadow-lg">
  <button className="mdt-focus-ring mdt-rounded-radius-200 disabled:mdt-opacity-disabled">
    Save
  </button>
</div>`;

const CSS_CODE = `.panel {
  border-radius: var(--mdt-radius-250);
  border: var(--mdt-border-width-hairline) solid hsl(var(--mdt-border));
  box-shadow: var(--mdt-shadow-lg);
}
.panel__row:focus-visible {
  outline: var(--mdt-focus-width) solid hsl(var(--mdt-focus-color));
  outline-offset: calc(var(--mdt-focus-gap) * -1);
}`;

const INNER_CODE = `/* a row inside a 10 panel with 4 of padding */
border-radius: calc(var(--mdt-radius-250) - var(--mdt-space-100));`;

const NAMES: [string, string, string][] = [
  ['mdt-rounded-sm', 'mdt-rounded-radius-100', '4'],
  ['mdt-rounded-md', 'mdt-rounded-radius-150', '6'],
  ['mdt-rounded-lg', 'mdt-rounded-radius-200', '8'],
  ['mdt-rounded-xl', 'mdt-rounded-radius-300', '12'],
  ['mdt-rounded-full', 'mdt-rounded-radius-full', 'fully round'],
  ['mdt-border', 'mdt-border-width-hairline', '1'],
  ['mdt-border-2', 'mdt-border-width-strong', '2'],
  ['disabled:mdt-opacity-50', 'disabled:mdt-opacity-disabled', '0.5'],
];

const BOX = 'mdt-border mdt-border-neutral-40 mdt-bg-neutral-10';
const BUTTON =
  'mdt-h-8 mdt-rounded-radius-200 mdt-border mdt-border-neutral-30 mdt-bg-background mdt-px-space-300 mdt-text-size-body';
const RING = { outline: 'var(--mdt-focus-width) solid hsl(var(--mdt-focus-color))' };

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Shape" title="Using shape">
      How to write the tokens, what to reach for, and what to avoid. The other pages of this guide
      say what each value is for; this one is about putting them to work.
    </Hero>

    <Section
      title="Writing them"
      lead="As utility classes in a component, or as custom properties in a stylesheet."
    >
      <Stack>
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
      </Stack>
    </Section>

    <Section title="Corners">
      <Stack>
        <Columns count={2}>
          <Verdict
            kind="do"
            caption="Give an inner box the outer radius less the gap between them. The curves stay parallel."
          >
            <div className={`mdt-rounded-radius-250 mdt-p-space-100 ${BOX}`}>
              <div className="mdt-rounded-[calc(var(--mdt-radius-250)_-_var(--mdt-space-100))] mdt-bg-neutral-30 mdt-px-space-500 mdt-py-space-200 mdt-text-size-body">
                10 outside, 6 inside
              </div>
            </div>
          </Verdict>
          <Verdict
            kind="dont"
            caption="Give the inner box the same radius as the outer one. The gap between the two curves pinches at the corner."
          >
            <div className={`mdt-rounded-radius-250 mdt-p-space-100 ${BOX}`}>
              <div className="mdt-rounded-radius-250 mdt-bg-neutral-30 mdt-px-space-500 mdt-py-space-200 mdt-text-size-body">
                10 outside, 10 inside
              </div>
            </div>
          </Verdict>
        </Columns>
        <div>
          <SubHead>An inner corner, written as the sum it is</SubHead>
          <Code>{INNER_CODE}</Code>
        </div>
      </Stack>
    </Section>

    <Section title="Focus">
      <Stack>
        <Columns count={2}>
          <Verdict
            kind="do"
            caption="Draw the ring inside a row. Rows butt against each other, and an outer ring would cover the next one."
          >
            <div className="mdt-w-56">
              <div
                className="mdt-bg-neutral-10 mdt-px-space-300 mdt-py-space-200 mdt-text-size-body"
                style={{ ...RING, outlineOffset: 'calc(var(--mdt-focus-gap) * -1)' }}
              >
                Engineering
              </div>
              <div className="mdt-bg-neutral-10 mdt-px-space-300 mdt-py-space-200 mdt-text-size-body">
                Finance
              </div>
            </div>
          </Verdict>
          <Verdict
            kind="dont"
            caption="Draw a ring round a field. A field shows focus with its own border and a halo, and never in blue."
          >
            <input
              aria-label="A field drawn with a ring"
              readOnly
              value="A field"
              className={`${BUTTON} mdt-outline-none`}
              style={{ ...RING, outlineOffset: 'var(--mdt-focus-gap)' }}
            />
          </Verdict>
          <Verdict
            kind="do"
            caption="Use the class. It carries the width, the colour and the gap together, and shows for the keyboard only."
          >
            <button type="button" className={`mdt-focus-ring ${BUTTON}`}>
              Tab to me
            </button>
          </Verdict>
          <Verdict
            kind="dont"
            caption="Remove the outline and put nothing back. A keyboard user can no longer tell where they are."
          >
            <button type="button" className={`${BUTTON} mdt-outline-none`}>
              Tab to me
            </button>
          </Verdict>
        </Columns>
      </Stack>
    </Section>

    <Section title="Elevation and opacity">
      <Stack>
        <Columns count={2}>
          <Verdict
            kind="do"
            caption="Keep a card flat at rest. Its edge and its ground already set it apart."
          >
            <div className="mdt-rounded-radius-300 mdt-border mdt-border-neutral-20 mdt-bg-card mdt-px-space-500 mdt-py-space-400 mdt-text-size-body">
              A card at rest
            </div>
          </Verdict>
          <Verdict
            kind="dont"
            caption="Give every card a shadow. With everything lifted, a menu that really floats no longer reads as above the page."
          >
            <div className="mdt-rounded-radius-300 mdt-border mdt-border-neutral-20 mdt-bg-card mdt-px-space-500 mdt-py-space-400 mdt-text-size-body mdt-shadow-lg">
              A card at rest
            </div>
          </Verdict>
          <Verdict
            kind="do"
            caption="Fade a disabled button to the disabled step. One value, wherever a part cannot be used."
          >
            <button type="button" disabled className={`${BUTTON} mdt-opacity-disabled`}>
              Save
            </button>
          </Verdict>
          <Verdict
            kind="dont"
            caption="Fade text to make it quieter. Take a quieter ink; a fade changes with whatever is behind it."
          >
            <span className="mdt-text-size-body mdt-opacity-dimmed">Last synced two hours ago</span>
          </Verdict>
        </Columns>
      </Stack>
    </Section>

    <Section
      title="The names you may already be writing"
      lead="The old class names still work and still ship. They resolve to the same tokens, so nothing has to change at once."
    >
      <Stack>
        <SpecTable
          head={['Old class', 'Token-named class', 'Value']}
          rows={NAMES.map(([old, next, value]) => [
            <TokenChip key={old}>{old}</TokenChip>,
            <TokenChip key={next}>{next}</TokenChip>,
            value,
          ])}
        />
      </Stack>
    </Section>

    <Section title="The rest of the guide">
      <Stack>
        <Columns count={3}>
          <PageLink to={`${SHAPE}/Overview`} title="Overview">
            The five families and the ideas behind them.
          </PageLink>
          <PageLink to={`${SHAPE}/Focus ring`} title="Focus ring">
            Which ring a part takes.
          </PageLink>
          <PageLink to={`${SHAPE}/Elevation`} title="Elevation">
            The job each shadow step has.
          </PageLink>
        </Columns>
      </Stack>
    </Section>
  </DocPage>
);

export const UsingShape: Story = { name: 'Using shape', render: () => <Page /> };
