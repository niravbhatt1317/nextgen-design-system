import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useState } from 'react';
import { LineChart, BarChart } from './SeriesChart';
import type { ChartSeries } from './SeriesChart.types';

/* ────────────────────────────────────────────────────────────────
 * The charts a product drops in. Data goes in as plain arrays; nothing
 * about ECharts appears in the props, and new data updates the chart in
 * place rather than rebuilding it.
 * ──────────────────────────────────────────────────────────────── */

const meta = {
  title: 'New Components/Chart/Series charts',
  component: LineChart,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          '`LineChart` and `BarChart` take series of plain `{ x, y }` points and draw them in the',
          "design system's colours, light and dark, with a legend, a hover and the right spacing.",
          '',
          'They are what `EChart` is **not**: `EChart` takes a raw ECharts option and expects you to',
          'know ECharts. These take data.',
          '',
          '```tsx',
          '<LineChart',
          '  spoken="Response time for three services over twelve hours"',
          '  unit="ms"',
          '  series={rows.map((r) => ({ name: r.service, points: r.readings }))}',
          '/>',
          '```',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const HOURS = Array.from({ length: 13 }, (_, i) => `${String((8 + i) % 24).padStart(2, '0')}:00`);
const wobble = (base: number, seed: number) =>
  HOURS.map((h, i) => ({ x: h, y: Math.round(base + Math.sin(i * 0.9 + seed) * base * 0.22) }));

const SERVICES: ChartSeries[] = [
  { name: 'Ticketing', points: wobble(180, 0) },
  { name: 'Asset discovery', points: wobble(320, 1.4) },
  { name: 'Identity', points: wobble(95, 2.6) },
];

/** Three services over twelve hours. The shape nothing else in this library could draw. */
export const Default: Story = {
  args: {
    spoken: 'Response time in milliseconds for three services over twelve hours',
    unit: 'ms',
    series: SERVICES,
    height: 320,
  },
};

/** A wash under the line, and the corners rounded. */
export const Area: Story = {
  args: { ...Default.args, area: true, smooth: true },
};

/** A brush under the chart for pulling into a range. */
export const Zoomable: Story = {
  args: { ...Default.args, zoom: true, height: 360 },
};

/** One series needs no legend — the card's title already names it. */
export const Single: Story = {
  args: {
    spoken: 'Response time in milliseconds for ticketing',
    unit: 'ms',
    series: [SERVICES[0] ?? { name: '', points: [] }],
    area: true,
  },
};

/** A gap in the readings stays a gap: a quiet hour is not a zero. */
export const WithAGap: Story = {
  args: {
    spoken: 'Response time with an hour missing',
    unit: 'ms',
    series: [
      {
        name: 'Ticketing',
        points: wobble(180, 0).map((p, i) => (i === 6 ? { ...p, y: null } : p)),
      },
    ],
  },
};

/** Nothing to draw says so, rather than showing an empty pair of axes. */
export const Empty: Story = {
  args: { spoken: 'No services in this zone', series: [] },
};

const BY_SERVICE = ['Ticketing', 'Assets', 'Identity', 'Reporting'];
const bars = (name: string, ys: number[]): ChartSeries => ({
  name,
  points: BY_SERVICE.map((x, i) => ({ x, y: ys[i] ?? 0 })),
});

/** Counts per group, two periods side by side. */
export const Bars: Story = {
  args: { spoken: 'see render', series: [] },
  render: () => (
    <BarChart
      spoken="Open tickets by service, this week against last"
      height={300}
      series={[bars('Last week', [40, 52, 18, 31]), bars('This week', [52, 44, 25, 29])]}
    />
  ),
};

/** The same two, stacked. */
export const StackedBars: Story = {
  args: { spoken: 'see render', series: [] },
  render: () => (
    <BarChart
      spoken="Open tickets by service, last week and this stacked"
      height={300}
      stacked
      series={[bars('Last week', [40, 52, 18, 31]), bars('This week', [52, 44, 25, 29])]}
    />
  ),
};

/** Bars running left to right, names down the side. */
export const HorizontalBars: Story = {
  args: { spoken: 'see render', series: [] },
  render: () => (
    <BarChart
      spoken="Open tickets by service"
      height={260}
      horizontal
      series={[bars('Open', [40, 52, 18, 31])]}
    />
  ),
};

/** A series that carries a verdict wears a status colour; identity series never borrow one. */
export const WithAVerdict: Story = {
  args: { spoken: 'see render', series: [] },
  render: () => (
    <BarChart
      spoken="Runs by outcome"
      height={260}
      series={[
        bars('Succeeded', [40, 52, 18, 31]),
        { ...bars('Failed', [4, 2, 9, 1]), tone: 'crit' },
      ]}
    />
  ),
};

const LiveFeed = (): React.ReactNode => {
  const [points, setPoints] = useState(() => wobble(180, 0));
  useEffect(() => {
    const id = setInterval(() => {
      setPoints((prev) => {
        const next = prev.slice(1);
        const last = prev[prev.length - 1]?.y ?? 180;
        return [
          ...next,
          {
            x: `t${String(Date.now() % 1000)}`,
            y: Math.round(140 + Math.random() * 90 + (last - 180) * 0.3),
          },
        ];
      });
    }, 1200);
    return () => {
      clearInterval(id);
    };
  }, []);
  return (
    <LineChart
      spoken="Response time, updating as readings arrive"
      unit="ms"
      area
      height={280}
      series={[{ name: 'Ticketing', points }]}
    />
  );
};

/**
 * New readings every 1.2 seconds. The chart updates through `setOption` rather than being rebuilt,
 * so the line moves instead of the whole thing flashing.
 */
export const Live: Story = {
  args: { spoken: 'see render', series: [] },
  render: () => <LiveFeed />,
};
