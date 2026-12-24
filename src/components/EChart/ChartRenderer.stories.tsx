import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { BarList } from './BarList';
import { ColumnChart } from './ColumnChart';
import { Histogram } from './Histogram';
import { KpiBars, KpiGauge } from './KpiCharts';
import { BarChart, LineChart } from './SeriesChart';
import { StackedBars } from './StackedBars';
import { SegmentGauge } from './SegmentGauge';
import { Sparkline } from './Sparkline';
import { StatusBlocks } from './StatusBlocks';
import { TrendLine } from './TrendLine';
import type { ChartRenderer } from './EChart.types';

/* ────────────────────────────────────────────────────────────────
 * Every chart in the library, drawn by whichever renderer the control names.
 *
 * `renderer` is fixed when ECharts starts a chart, so switching it here throws
 * each chart away and draws it again — which is also what a page sees.
 * ──────────────────────────────────────────────────────────────── */

interface Args {
  renderer: ChartRenderer;
}

const meta = {
  title: 'New Components/Chart/Renderer',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'Every chart takes `renderer: "svg" | "canvas"` and hands it to ECharts.',
          '',
          '- **`svg`** (the default) draws a node per mark: crisp at any zoom and in print, and',
          '  inspectable in the browser.',
          '- **`canvas`** draws one bitmap: much faster once a chart holds thousands of marks,',
          '  and what a PNG export wants. It goes soft if the page is scaled after it draws.',
          '',
          '`LineChart` and `BarChart` choose for themselves when left alone — SVG up to `LARGE`',
          'readings, canvas past it. Naming a renderer overrides that.',
        ].join('\n'),
      },
    },
  },
  args: { renderer: 'svg' },
  argTypes: {
    renderer: { control: 'inline-radio', options: ['svg', 'canvas'] },
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SERIES = [
  { name: 'Ticketing', points: DAYS.map((x, i) => ({ x, y: 120 + ((i * 37) % 90) })) },
  { name: 'Assets', points: DAYS.map((x, i) => ({ x, y: 80 + ((i * 53) % 70) })) },
];
const TREND = Array.from({ length: 12 }, (_, t) => ({ t, v: 96 + ((t * 7) % 4) }));

/** Two days of a reading, for the sparklines. */
const SPARK = Array.from({ length: 48 }, (_, i) => Math.round(30 + 9 * Math.sin(i / 4)));

const Panel = ({ name, children }: { name: string; children: ReactNode }) => (
  <section className="mdt-flex mdt-flex-col mdt-gap-space-200 mdt-rounded-md mdt-border mdt-border-border mdt-p-space-400">
    <h3 className="mdt-text-size-body-large mdt-font-medium mdt-text-foreground">{name}</h3>
    {children}
  </section>
);

/** All twelve charts, each drawn by the renderer the control names. */
export const EveryChart: Story = {
  render: ({ renderer }) => (
    <div className="mdt-grid mdt-grid-cols-2 mdt-gap-space-400">
      <Panel name="LineChart">
        <LineChart
          series={SERIES}
          spoken="Response time, two services"
          unit="ms"
          renderer={renderer}
        />
      </Panel>
      <Panel name="BarChart">
        <BarChart series={SERIES} spoken="Open tickets, two services" renderer={renderer} />
      </Panel>
      <Panel name="TrendLine">
        <TrendLine
          points={TREND}
          lo={90}
          hi={100}
          tip={(p) => `${String(p.t)}:00 · ${String(p.v)}%`}
          axis={['12h ago', '6h ago', 'Now']}
          renderer={renderer}
        />
      </Panel>
      <Panel name="ColumnChart">
        <ColumnChart
          cols={[
            { label: '<1h', n: 12, tip: '<1h · 12 agents' },
            { label: '1–6h', n: 4, tip: '1–6h · 4 agents' },
            { label: '6–24h', n: 2, tip: '6–24h · 2 agents', tone: 'crit' },
          ]}
          renderer={renderer}
        />
      </Panel>
      <Panel name="BarList">
        <BarList
          rows={[
            { label: 'Linux', n: 412, tip: 'Linux · 412 agents' },
            { label: 'Windows', n: 230, tip: 'Windows · 230 agents' },
            { label: 'macOS', n: 41, tip: 'macOS · 41 agents' },
          ]}
          renderer={renderer}
        />
      </Panel>
      <Panel name="StatusBlocks">
        <StatusBlocks
          blocks={Array.from({ length: 24 }, (_, i) => ({
            label: `${String(i)}:00`,
            value: 95 + (i % 5),
          }))}
          axis={['24h ago', '12h ago', 'Now']}
          label="Agents sending data, the last 24 hours"
          renderer={renderer}
        />
      </Panel>
      <Panel name="Histogram">
        <Histogram
          vals={[1, 2, 2, 3, 4, 4, 4, 5, 6, 8, 9, 11]}
          budget={10}
          unit="%"
          renderer={renderer}
        />
      </Panel>
      <Panel name="KpiGauge and KpiBars">
        <div className="mdt-flex mdt-items-center mdt-gap-space-600">
          <KpiGauge percent={72} caption="capacity" target={80} renderer={renderer} />
          <KpiGauge percent={96} shape="ring" renderer={renderer} />
          <KpiGauge
            percent={98.5}
            shape="zones"
            min={90}
            zones={[
              { from: 90, to: 96, tone: 'crit', word: 'Low' },
              { from: 96, to: 98, tone: 'warn', word: 'Below target' },
              { from: 98, to: 100, tone: 'good', word: 'On target' },
            ]}
            renderer={renderer}
          />
          <KpiBars values={[56, 44, 32, 38, 26, 34]} base={22} threshold={40} renderer={renderer} />
        </div>
      </Panel>
      <Panel name="Sparkline">
        <div className="mdt-flex mdt-items-end mdt-gap-space-600">
          <div className="mdt-w-32">
            <Sparkline label="CPU" unit="%" points={SPARK} tone="warn" renderer={renderer} />
          </div>
          <Sparkline
            size="kpi"
            label="Queue"
            points={SPARK}
            threshold={40}
            dot
            renderer={renderer}
          />
        </div>
      </Panel>
      <Panel name="SegmentGauge">
        <div className="mdt-flex mdt-items-end mdt-gap-space-600">
          <SegmentGauge
            label="Space"
            limit={85}
            ends={['Empty', 'Full']}
            figure="Fits"
            figureTone="good"
            parts={[
              { value: 52, label: 'In use now', tone: 'quiet' },
              { value: 14, label: 'Its work', tone: 'good', stand: true },
            ]}
            renderer={renderer}
          />
          <SegmentGauge
            label="Troubleshooting budget"
            size="panel"
            max={2048}
            figure="332"
            caption="of 2,048 MB"
            parts={[
              { value: 230, label: 'Log slice' },
              { value: 102, label: 'Flare' },
            ]}
            renderer={renderer}
          />
        </div>
      </Panel>
      <div className="mdt-col-span-2">
        <StackedBars
          title="Module health"
          series={[
            { key: 'ok', label: 'Running', tone: 'good' },
            { key: 'crash', label: 'Crashing', tone: 'crit' },
          ]}
          rows={[
            { id: 'metrics', name: 'Metrics', total: 2114, values: { ok: 2074, crash: 40 } },
            { id: 'logs', name: 'Logs', total: 1980, values: { ok: 1968, crash: 12 } },
          ]}
          unit={{ one: 'agent', many: 'agents' }}
          onPick={() => undefined}
          renderer={renderer}
        />
      </div>
    </div>
  ),
};
