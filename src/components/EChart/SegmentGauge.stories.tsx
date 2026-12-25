import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { SegmentGauge } from './SegmentGauge';
import type { SegmentGaugePart } from './SegmentGauge.types';

const Row = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mdt-mb-space-600">
    <h3 className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-semibold mdt-text-foreground">
      {title}
    </h3>
    <div className="mdt-flex mdt-flex-wrap mdt-items-start mdt-gap-space-800">{children}</div>
  </section>
);

/** A collector zone's load now, and its work dropped in on top — the room check's three answers. */
const space = (now: number, its: number, tone: 'good' | 'warn' | 'crit'): SegmentGaugePart[] => [
  { value: now, label: 'In use now', tone: 'quiet' },
  { value: its, label: 'Its work', tone, stand: true },
];
const BUDGET: SegmentGaugePart[] = [
  { value: 230, label: 'Log slice' },
  { value: 102, label: 'Flare' },
];

const meta: Meta<typeof SegmentGauge> = {
  title: 'New Components/Chart/Segment gauge',
  component: SegmentGauge,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'A half ring of stacked parts: what each one takes of a whole, end to end from the left. A limit draws a round-ended tick across the ring, so whether the parts reach it is the first thing read; the ring past it stays the plain grey track.',
          '',
          "One component for the console's two hand-drawn segmented rings - the collector room check's `SpaceGauge` and both fleet drawers' troubleshooting `BudgetRing` - each now a `size`.",
          '',
          'A part with a `tone` wears it; parts without one take the shades of one blue in order, darkest first. `stand` draws one part wider than the ring, for the gauge that is about that part.',
        ].join('\n'),
      },
    },
  },
  args: {
    label: 'Space in Zone A for its work',
    parts: space(52, 14, 'good'),
    limit: 85,
    figure: 'Fits',
    figureTone: 'good',
    ends: ['Empty', 'Full'],
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['kpi', 'panel'] },
    hover: { control: 'boolean' },
  },
};
export default meta;
type Story = StoryObj<typeof SegmentGauge>;

/** The room check: what the zone carries now, its work on top, the 85% line. */
export const Default: Story = {};

/** The room check's three answers, with the key under each. */
export const SpaceAnswers: Story = {
  render: () => (
    <Row title="kpi — room for its work: fits, just fits, no room">
      <SegmentGauge
        label="Space in Zone A"
        parts={space(52, 14, 'good')}
        limit={85}
        figure="Fits"
        figureTone="good"
        ends={['Empty', 'Full']}
        legend
      />
      <SegmentGauge
        label="Space in Zone B"
        parts={space(66, 15, 'warn')}
        limit={85}
        figure="Just fits"
        figureTone="warn"
        ends={['Empty', 'Full']}
        legend
      />
      <SegmentGauge
        label="Space in Zone C"
        parts={space(78, 19, 'crit')}
        limit={85}
        figure="No room"
        figureTone="crit"
        ends={['Empty', 'Full']}
        legend
      />
    </Row>
  ),
};

/** The troubleshooting budget: what each tool has spent of the month's allowance. */
export const Budget: Story = {
  render: () => (
    <Row title="panel — a budget split by who spent it">
      <SegmentGauge
        size="panel"
        label="Troubleshooting budget"
        max={2048}
        parts={BUDGET}
        figure="332"
        caption="of 2,048 MB"
        legend
      />
      <SegmentGauge
        size="panel"
        label="Troubleshooting budget"
        max={2048}
        parts={[...BUDGET, { value: 610, label: 'Packet capture' }]}
        figure="942"
        caption="of 2,048 MB"
        legend
      />
      <SegmentGauge
        size="panel"
        label="Troubleshooting budget"
        max={2048}
        parts={[
          { value: 1420, label: 'Log slice' },
          { value: 780, label: 'Flare' },
        ]}
        figure="2,200"
        caption="of 2,048 MB"
        captionTone="warn"
        legend
      />
    </Row>
  ),
};

/** Hover a part for its name, its value and its share. Off by default; `hover` turns it on. */
export const WithHover: Story = {
  render: () => (
    <Row title="hover - off by default, on here">
      <SegmentGauge
        label="Space in Zone A for its work"
        parts={space(52, 14, 'good')}
        limit={85}
        figure="Fits"
        figureTone="good"
        ends={['Empty', 'Full']}
        hover
      />
      <SegmentGauge
        size="panel"
        label="Troubleshooting budget"
        max={2048}
        parts={[...BUDGET, { value: 610, label: 'Packet capture' }]}
        figure="942"
        caption="of 2,048 MB"
        hover
      />
    </Row>
  ),
};

/** Untoned parts take the shades of one blue in order; toned parts keep their verdict. */
export const Shades: Story = {
  render: () => (
    <Row title="untoned parts, and every tone">
      <SegmentGauge
        size="panel"
        label="Five untoned parts"
        parts={[20, 16, 12, 10, 8].map((value, i) => ({ value, label: `Part ${String(i + 1)}` }))}
        figure="66"
        caption="of 100"
        legend
      />
      <SegmentGauge
        size="panel"
        label="Every tone"
        parts={(['good', 'warn', 'crit', 'info', 'quiet'] as const).map((tone) => ({
          value: 14,
          label: tone,
          tone,
        }))}
        figure="70"
        caption="of 100"
        legend
      />
    </Row>
  ),
};

/** The edges: nothing yet, a tiny part (still a sliver you can see), and past the whole. */
export const Edges: Story = {
  render: () => (
    <Row title="edges">
      <SegmentGauge
        label="Nothing spent"
        parts={[]}
        limit={85}
        figure="0%"
        ends={['Empty', 'Full']}
      />
      <SegmentGauge
        label="A tiny part"
        parts={space(40, 0.4, 'good')}
        limit={85}
        figure="Fits"
        figureTone="good"
        ends={['Empty', 'Full']}
      />
      <SegmentGauge
        label="Past the whole"
        parts={space(80, 40, 'crit')}
        limit={85}
        figure="No room"
        figureTone="crit"
        ends={['Empty', 'Full']}
      />
      <SegmentGauge
        size="panel"
        label="No limit, one part"
        parts={[{ value: 64, label: 'Used' }]}
        figure="64"
        caption="of 100 GB"
      />
    </Row>
  ),
};
