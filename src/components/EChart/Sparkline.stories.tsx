import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { Sparkline } from './Sparkline';
import { KpiCard } from '../KpiCard';

/** A day of half-hourly readings that wander, deterministic so every render is the same picture. */
const wander = (n: number, base: number, swing: number, seed: number): number[] =>
  Array.from({ length: n }, (_, i) =>
    Number(
      (base + swing * Math.sin((i + seed) / 4) + (swing / 2) * Math.sin((i * seed) / 7)).toFixed(1)
    )
  );
const CPU = wander(48, 31, 9, 3);
const QUEUE = wander(48, 640, 180, 5);
const RISING = Array.from({ length: 48 }, (_, i) =>
  Number((40 + i * 1.1 + 4 * Math.sin(i / 3)).toFixed(1))
);
const FLAT = Array.from({ length: 48 }, () => 12);

const Row = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mdt-mb-space-600">
    <h3 className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-semibold mdt-text-foreground">
      {title}
    </h3>
    <div className="mdt-flex mdt-flex-wrap mdt-items-end mdt-gap-space-600">{children}</div>
  </section>
);
const Cell = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="mdt-flex mdt-w-40 mdt-flex-col mdt-gap-space-100">
    <span className="mdt-text-size-body-small mdt-text-muted-foreground">{name}</span>
    {children}
  </div>
);

const meta: Meta<typeof Sparkline> = {
  title: 'New Components/Chart/Sparkline',
  component: Sparkline,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'A small line of recent readings: a pale wash under it, an optional dashed threshold across it and an optional dot on the latest reading. No axis and no labels: it is read for its shape, beside a number that already says the level.',
          '',
          "One component for the console's three hand-drawn lines - the Capacity table's cell line, the Collector Health card's `ThresholdTrend` and the drawer's `Trend` against a budget - each now a `size`.",
          '',
          '- **`scale="fit"`** (the default without a threshold) draws the line against its own range, so a 20-point rise is a rise and not a flat line on a 0-100 scale.',
          '- **`scale="zero"`** (the default with one) starts at zero, so the gap between the line and the threshold is true.',
        ].join('\n'),
      },
    },
  },
  args: { label: 'CPU', unit: '%', points: CPU },
  argTypes: {
    size: { control: 'inline-radio', options: ['cell', 'kpi', 'panel'] },
    tone: { control: 'inline-radio', options: ['info', 'good', 'warn', 'crit'] },
    thresholdTone: { control: 'inline-radio', options: ['warn', 'crit'] },
    scale: { control: 'inline-radio', options: ['fit', 'zero'] },
    hover: { control: 'boolean' },
  },
  render: (args) => (
    <div className={args.size === 'kpi' ? undefined : 'mdt-w-72'}>
      <Sparkline {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof Sparkline>;

/** The table cell's line: 28 tall, the width of its column, scaled to its own range. */
export const Default: Story = {};

/** The three sizes, one per place the console draws a line. */
export const Sizes: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      <Row title="cell — a table column's width, 28 tall">
        <div className="mdt-w-40">
          <Sparkline label="CPU" unit="%" points={CPU} />
        </div>
      </Row>
      <Row title="kpi — a KpiCard's chart area, 104 × 62">
        <Sparkline label="Queue" unit="items" size="kpi" points={QUEUE} threshold={800} dot />
      </Row>
      <Row title="panel — a drawer section's width, 56 tall">
        <div className="mdt-w-80">
          <Sparkline
            label="Memory"
            unit="MB"
            size="panel"
            points={QUEUE}
            threshold={900}
            thresholdTone="crit"
          />
        </div>
      </Row>
    </div>
  ),
};

/** The four tones: the chart blue, and the three verdicts. */
export const Tones: Story = {
  render: () => (
    <Row title="tone">
      {(['info', 'good', 'warn', 'crit'] as const).map((tone) => (
        <Cell key={tone} name={tone}>
          <Sparkline label={`CPU, ${tone}`} unit="%" tone={tone} points={CPU} />
        </Cell>
      ))}
    </Row>
  ),
};

/** A threshold: amber for a line you are warned at, red for one you must not pass. */
export const Thresholds: Story = {
  render: () => (
    <Row title="threshold, at every size">
      <Cell name="warn, under it">
        <Sparkline label="Queue" unit="items" points={QUEUE} threshold={900} />
      </Cell>
      <Cell name="crit, crossing it">
        <Sparkline
          label="Queue"
          unit="items"
          tone="crit"
          points={QUEUE}
          threshold={700}
          thresholdTone="crit"
        />
      </Cell>
      <Sparkline
        label="Queue"
        unit="items"
        size="kpi"
        tone="warn"
        points={QUEUE}
        threshold={750}
        dot
      />
      <div className="mdt-w-64">
        <Sparkline
          label="Memory"
          unit="MB"
          size="panel"
          tone="crit"
          points={RISING}
          threshold={70}
          thresholdTone="crit"
        />
      </div>
    </Row>
  ),
};

/** The two scales on the same readings: `fit` shows the shape, `zero` shows the level. */
export const Scales: Story = {
  render: () => (
    <Row title="scale">
      <Cell name="fit — the shape">
        <Sparkline label="CPU" unit="%" points={CPU} scale="fit" />
      </Cell>
      <Cell name="zero — the level">
        <Sparkline label="CPU" unit="%" points={CPU} scale="zero" />
      </Cell>
      <Cell name="fit, with a threshold">
        <Sparkline label="CPU" unit="%" points={CPU} scale="fit" threshold={45} />
      </Cell>
    </Row>
  ),
};

/** A dot on the latest reading, and a flat line, which `fit` still draws mid-height. */
export const DotAndFlat: Story = {
  render: () => (
    <Row title="dot, and a flat series">
      <Cell name="dot">
        <Sparkline label="CPU" unit="%" points={CPU} dot />
      </Cell>
      <Cell name="flat">
        <Sparkline label="Agents" points={FLAT} dot />
      </Cell>
    </Row>
  ),
};

/** A hover, when the sparkline is not inside something you are about to click. */
export const WithHover: Story = {
  render: (args) => (
    <Row title="hover - off by default">
      <Cell name="hover: the reading and its unit">
        <Sparkline {...args} size="panel" hover />
      </Cell>
      <Cell name="tip: your own line, which turns hover on">
        <Sparkline
          {...args}
          size="panel"
          tip={(v: number, i: number) => `${String(47 - i)}h ago · ${String(v)}%`}
        />
      </Cell>
      <Cell name="neither: answers no pointer">
        <Sparkline {...args} size="panel" />
      </Cell>
    </Row>
  ),
};

/** Nothing to draw: `null`, or one reading, says so instead. */
export const Empty: Story = {
  render: () => (
    <Row title="empty">
      <Cell name="null">
        <Sparkline label="CPU" points={null} />
      </Cell>
      <Cell name="one reading, own words">
        <Sparkline label="CPU" points={[4]} empty="Not enough readings yet" />
      </Cell>
    </Row>
  ),
};

/** In a KpiCard, as the Collector Health tab draws its four measures. */
export const InAKpiCard: Story = {
  render: () => (
    <div className="mdt-grid mdt-max-w-xl mdt-grid-cols-2 mdt-gap-space-300">
      <KpiCard
        label="Queue"
        value="642"
        hint="Amber at 800"
        chart={
          <Sparkline label="Queue" unit="items" size="kpi" points={QUEUE} threshold={800} dot />
        }
      />
      <KpiCard
        label="Dropped"
        value="4.2%"
        hint="Amber at 2%"
        chart={
          <Sparkline
            label="Dropped"
            unit="%"
            size="kpi"
            tone="crit"
            points={RISING.map((v) => v / 20)}
            threshold={2}
            dot
          />
        }
      />
    </div>
  ),
};
