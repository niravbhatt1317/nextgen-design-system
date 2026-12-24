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

/**
 * A hover in the caller's own words. `tip` writes it everywhere in a bar's band - on the bar and
 * beside it - so one chart reads one way (before 2.7.1 the space beside a bar kept the house line).
 */
export const OwnHover: Story = {
  args: { spoken: 'see render', series: [] },
  render: () => (
    <BarChart
      spoken="Open tickets by service, this week"
      height={300}
      series={[bars('This week', [52, 44, 25, 29])]}
      tip={(at) => `${String(at[0]?.x ?? '')}: ${String(at[0]?.y ?? 0)} open tickets this week`}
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

/* ── How much data is "any amount" ───────────────────────────────────────────
   The component decides how to draw what it is given. Under 2,000 readings it
   stays SVG and animates; over that it paints one canvas and stops animating;
   over 5,000 it draws in frames so the tab stays answerable while it fills.
   A line is also thinned with `lttb`, which keeps the peaks and troughs and
   drops only the points that would land on a pixel already drawn. */
/* Shaped like real monitoring data rather than pure noise: a slow daily swell, a few spikes, and
   a little jitter on top. Pure noise at this density draws as a solid block, which proves the
   chart can take the points but shows nothing about whether it kept the SHAPE — which is the
   whole question when a line is thinned. */
const noisy = (n: number, seed: number) => {
  const spikes = new Set(Array.from({ length: 6 }, (_, k) => Math.floor((n / 7) * (k + 1)) + seed));
  return Array.from({ length: n }, (_, i) => {
    const swell = 380 + Math.sin((i / n) * Math.PI * 4 + seed / 100) * 160;
    const drift = Math.sin(i / 900) * 40;
    const jitter = ((i * 7919) % 11) - 5;
    const spike = spikes.has(i) ? 420 : 0;
    return { x: i, y: Math.round(Math.max(20, swell + drift + jitter + spike)) };
  });
};

/** 2,000 readings — the last size that still draws as separate shapes. */
export const TwoThousand: Story = {
  args: {
    spoken: 'Two thousand readings',
    unit: 'ms',
    height: 300,
    series: [{ name: 'Ingest latency', points: noisy(2000, 0) }],
  },
};

/** 50,000 readings across five services — a quarter of a million points. */
export const Huge: Story = {
  args: {
    spoken: 'Fifty thousand readings each for five services',
    unit: 'ms',
    height: 340,
    zoom: true,
    series: Array.from({ length: 5 }, (_, i) => ({
      name: `Service ${String(i + 1)}`,
      points: noisy(50_000, i * 300),
    })),
  },
};

/** A quarter of a million readings on one line, with a brush to pull into any part of it. */
export const QuarterMillion: Story = {
  args: {
    spoken: 'Two hundred and fifty thousand readings',
    unit: 'ms',
    height: 340,
    zoom: true,
    series: [{ name: 'Ingest latency', points: noisy(250_000, 0) }],
  },
};

/* A day of events in half-hour bins, two outcomes stacked: the Events page's timeline. */
const BINS = Array.from(
  { length: 48 },
  (_, i) => `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 === 0 ? '00' : '30'}`
);
const EVENTS: ChartSeries[] = [
  {
    name: 'Created an alert',
    points: BINS.map((x, i) => ({ x, y: Math.round(18 + 14 * Math.sin(i / 5) + (i % 7)) })),
  },
  {
    name: 'Absorbed',
    points: BINS.map((x, i) => ({ x, y: Math.round(40 + 22 * Math.cos(i / 6) + (i % 5) * 2) })),
  },
];

/**
 * Drag across the bars to pick a stretch of them — the Events timeline, which narrows the table
 * under it to the range drawn. `range` keeps the pick on screen; Clear hands back `null`.
 */
export const PickARange: Story = {
  args: { spoken: 'Events over the last day, by outcome', series: EVENTS },
  render: function Render() {
    const [range, setRange] = useState<readonly [number, number] | null>([30, 37]);
    return (
      <div className="mdt-flex mdt-flex-col mdt-gap-space-200">
        <span className="mdt-text-size-body-large mdt-text-muted-foreground" aria-live="polite">
          {range === null
            ? 'No range picked: drag across the bars.'
            : `Picked ${BINS[range[0]] ?? ''} to ${BINS[range[1]] ?? ''}`}{' '}
          {range !== null && (
            <button
              type="button"
              className="mdt-text-primary mdt-underline"
              onClick={() => {
                setRange(null);
              }}
            >
              Clear
            </button>
          )}
        </span>
        <BarChart
          spoken="Events over the last day, by outcome"
          series={EVENTS}
          stacked
          height={200}
          range={range}
          onRange={(from, to) => {
            setRange([from, to]);
          }}
        />
      </div>
    );
  },
};
