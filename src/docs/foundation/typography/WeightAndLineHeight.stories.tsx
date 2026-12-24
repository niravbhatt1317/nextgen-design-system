import { LEADING_SCALE } from '@/styles/leading';
import { TRACKING_SCALE } from '@/styles/tracking';
import { TYPE_ROOT_PX } from '@/styles/type';
import { WEIGHT_SCALE } from '@/styles/weight';

import {
  Callout,
  Columns,
  DocPage,
  Hero,
  Panel,
  Section,
  SpecTable,
  SubHead,
  TokenChip,
  Verdict,
} from '../stories/docKit';

import type { Meta, StoryObj } from '@storybook/react';
import type { CSSProperties, ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Typography / Weight and line height
 *
 * The three things that shape a size once it is chosen: how heavy, how tall the
 * line, how far apart the letters. Values come from the token lists.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Typography/Weight and line height',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const WEIGHTS = [
  {
    key: 'regular',
    cls: 'mdt-font-normal',
    job: 'Reading text and plain rows.',
  },
  {
    key: 'medium',
    cls: 'mdt-font-medium',
    job: 'Labels, buttons, menu items, names.',
  },
  {
    key: 'semibold',
    cls: 'mdt-font-semibold',
    job: 'Titles, section heads, the active tab.',
  },
  {
    key: 'bold',
    cls: 'mdt-font-bold',
    job: 'A strong word inside a sentence. Nothing else.',
  },
] as const;

const WeightCard = ({ weight }: { weight: (typeof WEIGHTS)[number] }): ReactNode => (
  <Panel>
    <div className={`mdt-text-size-display-xlarge ${weight.cls}`}>Aa</div>
    <div className="mdt-mt-space-200 mdt-flex mdt-items-baseline mdt-justify-between">
      <span className="mdt-text-size-heading-small mdt-font-semibold mdt-capitalize">
        {weight.key}
      </span>
      <span className="mdt-text-size-body mdt-tabular-nums mdt-text-muted-foreground">
        {WEIGHT_SCALE[weight.key]}
      </span>
    </div>
    <div className="mdt-mt-space-100 mdt-min-h-[40px] mdt-text-size-body mdt-text-muted-foreground">
      {weight.job}
    </div>
    <div className="mdt-mt-space-300">
      <TokenChip>{weight.cls}</TokenChip>
    </div>
  </Panel>
);

const leadingPx = (value: string): string =>
  value === '1' ? 'the glyph' : `${String(Number.parseFloat(value) * TYPE_ROOT_PX)}px`;

const LEADING_NOTES: Record<keyof typeof LEADING_SCALE, string> = {
  flat: 'Marks, digits in boxes, a KPI figure standing alone.',
  '350': 'An 11 pixel second line stacked under a label.',
  '400': 'Default under 11 and 12.',
  '450': 'The measured exception: tabs, KPI labels, code.',
  '500': 'Default under 13 and 14.',
  '600': 'Default under 16.',
  '700': 'Default under 20.',
  '800': 'Default under 24.',
  '900': 'Default under 30 and 32.',
};

const LEADING_KEYS = Object.keys(LEADING_SCALE) as (keyof typeof LEADING_SCALE)[];

const RULED = 'hsl(var(--mdt-border))';

/** Bands the height of one line, so the line box can be seen behind the text. */
const ruled = (line: string): CSSProperties => ({
  lineHeight: line,
  backgroundImage: `linear-gradient(to bottom, transparent calc(${line} - 1px), ${RULED} calc(${line} - 1px))`,
  backgroundSize: `100% ${line}`,
});

const PARA =
  'Discovery runs on the collectors you assign to this profile. A run that finds a device already in inventory updates it rather than adding a second copy.';

const LineBox = ({ title, cls, line }: { title: string; cls: string; line: string }): ReactNode => (
  <Panel>
    <div className="mdt-mb-space-300 mdt-text-size-body mdt-font-semibold">{title}</div>
    <div className={cls} style={ruled(line)}>
      {PARA}
    </div>
  </Panel>
);

const Weights = (): ReactNode => (
  <Section
    title="Weight"
    lead="Four weights. Three of them do the everyday work; the fourth has a single job."
  >
    <Columns count={4}>
      {WEIGHTS.map((weight) => (
        <WeightCard key={weight.key} weight={weight} />
      ))}
    </Columns>
    <Callout title="Why bold has one job">
      A heading is already larger than the text around it. Making it bold as well spends a second
      signal on the same message, and leaves nothing for the one word in a sentence that must not be
      missed. Headings are semibold; bold is kept for that word.
    </Callout>
    <Columns count={2}>
      <Verdict
        kind="do"
        caption="Semibold for the title. Bold only on the word that changes what the reader does."
      >
        <div>
          <div className="mdt-text-size-heading-small mdt-font-semibold">Delete this profile?</div>
          <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">
            This <strong className="mdt-font-bold mdt-text-foreground">cannot</strong> be undone.
          </div>
        </div>
      </Verdict>
      <Verdict
        kind="dont"
        caption="Bold on the title and on half the sentence. Nothing stands out because everything does."
      >
        <div>
          <div className="mdt-text-size-heading-small mdt-font-bold">Delete this profile?</div>
          <div className="mdt-mt-space-100 mdt-text-size-body mdt-font-bold">
            This cannot be undone.
          </div>
        </div>
      </Verdict>
    </Columns>
  </Section>
);

const LineHeights = (): ReactNode => (
  <Section
    title="Line height"
    lead="Every size already carries its line height, so most text never sets one. The ladder below is for the few places that must depart from the default."
  >
    <SpecTable
      head={['Step', 'Height', 'Where it is used', 'Class']}
      rows={LEADING_KEYS.map((key) => [
        <span key="k" className="mdt-font-semibold">
          {key}
        </span>,
        <span key="h" className="mdt-tabular-nums">
          {leadingPx(LEADING_SCALE[key])}
        </span>,
        LEADING_NOTES[key],
        <TokenChip key="c">{`mdt-leading-${key}`}</TokenChip>,
      ])}
    />
    <SubHead>See the line</SubHead>
    <Columns count={2}>
      <LineBox
        title="Body · 13 on 20, the default"
        cls="mdt-text-size-body"
        line="var(--mdt-leading-500)"
      />
      <LineBox
        title="Body small · 12 on 16, the default"
        cls="mdt-text-size-body-small"
        line="var(--mdt-leading-400)"
      />
    </Columns>
    <SubHead>Departing from the default</SubHead>
    <Columns count={2}>
      <Verdict
        kind="do"
        caption="A figure standing alone takes the flat step, so the box is the height of the digits and it centres cleanly."
      >
        <div className="mdt-flex mdt-h-[56px] mdt-w-[56px] mdt-items-center mdt-justify-center mdt-rounded-full mdt-bg-muted mdt-text-size-heading mdt-font-semibold mdt-leading-flat">
          37
        </div>
      </Verdict>
      <Verdict
        kind="dont"
        caption="A typed-in line height, such as 1.45 or 19px. It lands between two steps and no other text will line up with it."
      >
        <div
          className="mdt-max-w-[280px] mdt-text-size-body"
          // The wrong way, drawn on purpose: an off-scale value typed in.
          style={{ lineHeight: 1.45 }}
        >
          Discovery runs on the collectors you assign to this profile.
        </div>
      </Verdict>
    </Columns>
  </Section>
);

const Tracking = (): ReactNode => (
  <Section
    title="Letter spacing"
    lead="Two values, each for one case. All other text is set at the face's own spacing."
  >
    <Columns count={2}>
      <Panel>
        <div className="mdt-text-size-display-xlarge mdt-font-semibold mdt-tracking-tight">
          1,284 devices
        </div>
        <div className="mdt-mt-space-300 mdt-text-size-body-large mdt-font-semibold">
          Tight · {TRACKING_SCALE.tight}
        </div>
        <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">
          Large figures and titles, where the default spacing starts to look loose.
        </div>
        <div className="mdt-mt-space-300">
          <TokenChip>mdt-tracking-tight</TokenChip>
        </div>
      </Panel>
      <Panel>
        <div className="mdt-flex mdt-min-h-[36px] mdt-items-center mdt-text-size-caption mdt-font-semibold mdt-uppercase mdt-tracking-caps mdt-text-muted-foreground">
          Last seen · Status · Owner
        </div>
        <div className="mdt-mt-space-300 mdt-text-size-body-large mdt-font-semibold">
          Caps · {TRACKING_SCALE.caps}
        </div>
        <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">
          Uppercase labels and keyboard hints. Capitals set at normal spacing crowd each other.
        </div>
        <div className="mdt-mt-space-300">
          <TokenChip>mdt-tracking-caps</TokenChip>
        </div>
      </Panel>
    </Columns>
    <div className="mdt-mt-space-400">
      <Columns count={2}>
        <Verdict kind="do" caption="Capitals with the caps spacing.">
          <div className="mdt-text-size-caption mdt-font-semibold mdt-uppercase mdt-tracking-caps">
            Discovery profile
          </div>
        </Verdict>
        <Verdict
          kind="dont"
          caption="Wide spacing on small mixed-case text. It slows reading and gains nothing."
        >
          <div className="mdt-text-size-body-small mdt-tracking-caps">Discovery profile</div>
        </Verdict>
      </Columns>
    </div>
  </Section>
);

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation · Typography" title="Weight and line height">
      Once a size is chosen, three things shape it: how heavy the letters are, how tall the line is,
      and how far apart the letters sit. Each has a short list of values and a rule for when to use
      them.
    </Hero>
    <Weights />
    <LineHeights />
    <Tracking />
  </DocPage>
);

export const WeightAndLineHeight: Story = {
  name: 'Weight and line height',
  render: () => <Page />,
};
