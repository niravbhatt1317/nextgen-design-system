import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Card, CardBody, CardHeader } from '../Card';
import { Histogram } from './Histogram';

/** Readings laid out bar by bar, which is how the console's figures arrive. */
const fromBins = (counts: number[], w: number) =>
  counts.flatMap((c, i) => Array.from({ length: c }, () => (i + 0.5) * w));
/* Agent Fleet's Host cost, CPU against a 5% budget: the console's own 2,134 readings */
const CPU = fromBins(
  [43, 406, 392, 390, 405, 429, 45, 0, 0, 4, 1, 0, 1, 1, 1, 4, 0, 0, 2, 3, 2, 1, 0, 1, 1, 2],
  0.5
);
/* and memory against 350MB */
const MEMORY = fromBins([0, 0, 187, 502, 475, 500, 446, 0, 1, 1, 1, 2, 3, 1, 1, 1, 6, 1, 4, 2], 35);

const InCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Card className="mdt-flex mdt-w-[436px] mdt-flex-col mdt-rounded-xl">
    <CardHeader plain heading={title} />
    <CardBody className="mdt-flex mdt-flex-1 mdt-flex-col">{children}</CardBody>
  </Card>
);

const meta: Meta<typeof Histogram> = {
  title: 'New Components/Chart/Histogram',
  component: Histogram,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          "How a group spreads for one reading against its budget: bar height is how many, across is the reading, every bar past the budget's dashed line red. Each bar is a **tenth of the budget** wide, so the budget sits on a bar edge and no bar mixes members under and over it; the scale ends on a bar edge at least a quarter past the budget. A red bar keeps 4px, any other 3px, and a bar with no members draws nothing.",
          '',
          'Prop for prop the chart it replaces (`Histogram Old`, under Deprecated), with the **plot** drawn by ECharts. The axis words under it stay DOM, as they are in the original - they are siblings of the plot, not part of it.',
          '',
          'One behaviour deliberately changed: **an empty bar can be asked about.** The hover, the click and the keyboard belong to the whole bin rather than to its bar, so "nothing is over budget" is an answer you can get at. The hand-rolled chart disables exactly that bar, because a bar of height 0 has nothing to aim at.',
          '',
          'With `onPick` a bar hands back which readings fall in it and its range ("0.5–1 %") - from a click or from Enter, both.',
          '',
          '**Ported from the console (Pranjal, 2026-10-22, "Now use this third chart")**: Agent Fleet Health\'s Host cost (afm/screens/health/charts.tsx `Histogram`). Dark comes from the theme toggle.',
        ].join('\n'),
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

/** Host cost, CPU against a 5% budget. */
export const Default: Story = {
  render: () => (
    <InCard title="Host cost">
      <Histogram vals={CPU} budget={5} unit="%" />
    </InCard>
  ),
};

/** Memory against 350MB: the same chart on a bigger unit. */
export const Memory: Story = {
  render: () => (
    <InCard title="Host cost">
      <Histogram vals={MEMORY} budget={350} unit="MB" />
    </InCard>
  ),
};

/** Everything inside the budget: the scale still reaches a quarter past it, so the rule shows. */
export const AllWithin: Story = {
  render: () => (
    <InCard title="Host cost">
      <Histogram vals={fromBins([5, 20, 60, 90, 70, 40, 15, 4, 2, 1], 0.5)} budget={5} unit="%" />
    </InCard>
  ),
};

/** A different member: the hovers read "collector" rather than "host". */
export const Collectors: Story = {
  render: () => (
    <InCard title="Collector cost">
      <Histogram
        vals={fromBins([2, 4, 3, 1, 0, 0, 0, 0, 0, 0, 1], 0.5)}
        budget={5}
        unit="%"
        noun={{ one: 'collector', many: 'collectors' }}
      />
    </InCard>
  ),
};

/** Arrow keys walk the bars, empty ones included; Enter opens the one it is on. */
export const Keyboard: Story = {
  render: () => (
    <InCard title="Host cost">
      <Histogram vals={CPU} budget={5} unit="%" onPick={() => undefined} />
    </InCard>
  ),
  play: async ({ canvasElement }) => {
    const chart = within(canvasElement).getByRole('application');
    chart.focus();
    await expect(chart).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
  },
};
