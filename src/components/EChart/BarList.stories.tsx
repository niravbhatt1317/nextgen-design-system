import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { BarList } from './BarList';
import type { BarListRow } from '../Chart/Chart.types';

const agents = (n: number) => `${n.toLocaleString('en-US')} ${n === 1 ? 'agent' : 'agents'}`;
/* Fleet state's versions: the current one in green */
const VERSIONS: BarListRow[] = [
  ['7.4.0', 1086],
  ['7.3.2', 702],
  ['7.2.9', 287],
  ['7.1.4', 58],
  ['6.9.0', 1],
].map(([label, n], i) => ({
  label: String(label),
  n: Number(n),
  current: i === 0,
  tip: `${String(label)} · ${agents(Number(n))}`,
  onPick: () => undefined,
}));
/* "Silent for how long", option B (Pranjal 2026-10-22): grey while it may come back, red past a day */
const SILENT: BarListRow[] = [
  ['Under 1h', 0],
  ['1–6h', 4],
  ['6–24h', 10],
  ['1–2 days', 18],
  ['Over 2 days', 0],
].map(([label, n], i) => ({
  label: String(label),
  n: Number(n),
  tone: i >= 3 ? 'crit' : 'quiet',
  tip: `${String(label)} silent · ${agents(Number(n))}`,
}));

const meta: Meta<typeof BarList> = {
  title: 'New Components/Chart/Bar list',
  component: BarList,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'One row per group: its name, its bar scaled to the biggest group, then the count and its share of the total. A chart, not a progress bar - no track - unless `track` lays a pale one under every bar. A row can be `current` (green, with a quiet "current") or carry a `tone` (red, grey). No rows reads "Nothing in this scope."',
          '',
          'Prop for prop the chart it replaces (`Bar list Old`, under Deprecated), drawn by ECharts. Two things changed underneath, both deliberate:',
          '',
          '- **Every bar is on one scale.** In the CSS version each row is its own grid whose value cell is `auto`, so a row with a shorter count got a wider track and drew a longer bar for the same reading - `702` of `1,086` measured 69.6% of the longest bar where it is 64.6% of it. Here they share a scale, which is what a bar chart means.',
          '- **The keyboard works.** The engine draws one `<svg>` where the original drew a button per row, so arrow keys walk the rows, Enter opens one and Escape lets go. Each step says the same words the hover does.',
          '',
          "The hover is unchanged: one pill, the caller's own `tip` string, and the whole row washed - label, bar, count and share - exactly as `.mdt-chart-bar:hover` does it.",
        ].join('\n'),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="mdt-w-[436px]">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof meta>;

/** The versions running, the current one in green. */
export const Default: Story = { args: { rows: VERSIONS } };

/** `track`: a pale rail under every bar, 12px bars with round ends; the tones grey and red. */
export const WithTrack: Story = { args: { rows: SILENT, track: true } };

/** No rows reads "Nothing in this scope." */
export const Empty: Story = { args: { rows: [] } };

/** Every column holds its own edge whatever the card is: a third of it goes to the labels. */
export const Narrow: Story = {
  args: { rows: VERSIONS },
  decorators: [
    (Story) => (
      <div className="mdt-w-[260px]">
        <Story />
      </div>
    ),
  ],
};

/** The hover: one line, the row and its count - "7.3.2 · 702 agents" - and the whole row washed. */
export const Hover: Story = {
  args: { rows: VERSIONS },
  play: async ({ canvasElement }) => {
    const chart = within(canvasElement).getByRole('application');
    await userEvent.hover(chart);
    await expect(chart).toHaveAttribute('aria-roledescription', 'chart');
  },
};

/** Arrow keys walk the rows; Enter opens one. What the engine would otherwise have cost. */
export const Keyboard: Story = {
  args: { rows: VERSIONS },
  play: async ({ canvasElement }) => {
    const chart = within(canvasElement).getByRole('application');
    chart.focus();
    await expect(chart).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
  },
};
