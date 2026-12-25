import type { Meta, StoryObj } from '@storybook/react';
import { EChart } from './EChart';
import type { EChartsOption } from 'echarts';

/* ────────────────────────────────────────────────────────────────
 * The first charts in this library drawn by an engine rather than by hand.
 *
 * The seven in `src/components/Chart/` are CSS and one hand-written SVG path,
 * each a port of one console screen. They do their jobs. What they cannot do is
 * a real axis, a time scale, several series at once, or a zoom — and that gap is
 * what this is for.
 *
 * It is also the first thing in the library that actually PAINTS with the eight
 * series colours. Until now they were a vocabulary with no speaker.
 * ──────────────────────────────────────────────────────────────── */

const meta = {
  title: 'New Components/Chart/EChart',
  component: EChart,
  parameters: {
    /* The preview is 'centered' globally, which shrink-wraps the story — and a chart takes its
       width from its parent, so centred it resolves 100% against a zero-width box and draws
       nothing at all. Charts are full-width things; they need a parent that has a width. */
    layout: 'padded',
    docs: {
      description: {
        component: [
          'An ECharts chart wearing the design system’s colours.',
          '',
          'Pass a plain ECharts option. The series colours, the recessive grid and axes, the',
          'tooltip surface and the mark specs all come from the tokens — so a chart repaints',
          'itself when the page switches between light and dark, or between chart themes,',
          'without the caller passing anything.',
          '',
          'Leave `color` out of your option. Anything you set there overrides the theme.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof EChart>;

export default meta;
type Story = StoryObj<typeof meta>;

/* Twelve hours of response time for four services, in milliseconds. Shaped like the console's
   own readings rather than a smooth demo curve, so the marks overlap the way real ones do. */
const HOURS = Array.from({ length: 13 }, (_, i) => `${String((8 + i) % 24).padStart(2, '0')}:00`);
const wobble = (base: number, seed: number): number[] =>
  HOURS.map((_, i) => Math.round(base + Math.sin(i * 0.9 + seed) * base * 0.22 + (i % 3) * 4));

const SERVICES = [
  { name: 'Ticketing', base: 180, seed: 0 },
  { name: 'Asset discovery', base: 320, seed: 1.4 },
  { name: 'Identity', base: 95, seed: 2.6 },
  { name: 'Reporting', base: 420, seed: 3.9 },
];

/** The small heading over each themed chart: body size, semibold, on the 18 line. */
const THEME_HEAD = {
  fontSize: 'var(--mdt-font-size-body)',
  fontWeight: 600,
  lineHeight: 'var(--mdt-leading-450)',
} as const;

const lineOption: EChartsOption = {
  grid: { left: 48, right: 16, top: 28, bottom: 48 },
  tooltip: { trigger: 'axis' },
  legend: { bottom: 0 },
  xAxis: { type: 'category', data: HOURS, boundaryGap: false },
  yAxis: { type: 'value', name: 'ms', nameTextStyle: { align: 'right' } },
  series: SERVICES.map((s) => ({
    name: s.name,
    type: 'line' as const,
    smooth: true,
    data: wobble(s.base, s.seed),
  })),
};

/**
 * Four services over twelve hours. The shape the hand-rolled charts could not do — a shared
 * axis, several series, and a hover that reads every one of them at the hovered time.
 */
export const Default: Story = {
  args: {
    spoken: 'Response time in milliseconds for four services over twelve hours',
    option: lineOption,
    height: 320,
  },
};

const EIGHT = [
  'Ticketing',
  'Asset discovery',
  'Identity',
  'Reporting',
  'Patching',
  'Backup',
  'Monitoring',
  'Automation',
];

/**
 * All eight series colours at once — the palette's whole vocabulary on one chart, which is the
 * only way to see whether the eight really do stay apart from each other.
 *
 * Eight is the ceiling, not a target. Most charts want three or four.
 */
export const AllEightColours: Story = {
  args: {
    spoken: 'Open tickets by service across three periods, for eight services',
    height: 340,
    option: {
      grid: { left: 56, right: 16, top: 16, bottom: 72 },
      tooltip: { trigger: 'item' },
      legend: { bottom: 0, type: 'scroll' },
      xAxis: { type: 'category', data: ['Last week', 'This week', 'Forecast'] },
      yAxis: { type: 'value' },
      series: EIGHT.map((name, i) => ({
        name,
        type: 'bar' as const,
        data: [40 + i * 11, 52 + i * 9, 48 + i * 10],
      })),
    },
  },
};

/**
 * The same chart twice: once as the page gives it, once inside a `data-chart-theme="calm"`
 * wrapper. Nothing about the chart changes — the attribute above it re-points the tokens, and
 * the chart re-reads them.
 */
export const ThemeSwitch: Story = {
  args: { spoken: 'placeholder', option: lineOption },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <div>
        <h3 style={{ ...THEME_HEAD, margin: '0 0 6px' }}>Default theme</h3>
        <EChart spoken="Response time, default theme" option={lineOption} height={260} />
      </div>
      <div data-chart-theme="calm">
        <h3 style={{ ...THEME_HEAD, margin: '0 0 6px' }}>
          Calm theme — one attribute on the wrapper
        </h3>
        <EChart spoken="Response time, calm theme" option={lineOption} height={260} />
      </div>
    </div>
  ),
};

/**
 * A magnitude scale rather than series colours: one measure, shaded light to dark. The colours
 * come from `chart-seq-a-1…5`, which is what a heat map is supposed to reach for.
 */
export const MagnitudeScale: Story = {
  args: {
    spoken: 'Tickets raised by hour and weekday',
    height: 300,
    option: {
      grid: { left: 64, right: 16, top: 16, bottom: 86 },
      tooltip: { position: 'top' },
      xAxis: { type: 'category', data: HOURS.slice(0, 8), splitArea: { show: true } },
      yAxis: {
        type: 'category',
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        splitArea: { show: true },
      },
      visualMap: {
        min: 0,
        max: 40,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: 0,
      },
      series: [
        {
          type: 'heatmap',
          data: Array.from({ length: 5 }, (_, y) =>
            HOURS.slice(0, 8).map((_, x) => [x, y, Math.round(2 + ((x * 7 + y * 11) % 38))])
          ).flat(),
          label: { show: false },
        },
      ],
    },
  },
};
