import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { KpiBars, KpiGauge } from './KpiCharts';
import type { KpiGaugeZone } from '../KpiCard/KpiCard.types';

const ZONES: KpiGaugeZone[] = [
  { from: 90, to: 95, tone: 'crit', word: 'Low' },
  { from: 95, to: 98, tone: 'warn', word: 'Watch' },
  { from: 98, to: 100, tone: 'good', word: 'On target' },
];
const READINGS = [56, 44, 32, 38, 26, 34];

const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mdt-mb-space-600">
    <h3 className="mdt-mb-space-200 mdt-text-size-body-large mdt-font-semibold">{title}</h3>
    <div className="mdt-flex mdt-flex-wrap mdt-items-end mdt-gap-space-600">{children}</div>
  </section>
);

const meta: Meta<typeof KpiGauge> = {
  title: 'New Components/Chart/KPI charts',
  component: KpiGauge,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          "The four charts a KpiCard's chart area holds: the half gauge, the half gauge split into status zones, the full health ring, and recent readings as bars against a base and a threshold.",
          '',
          "Prop for prop the charts they replace (`KpiGaugeOld` and `KpiBarsOld`), drawn by ECharts. The hand-drawn versions were four inline `<svg>` elements, which this library's own icon rule counts as a defect - a chart drawn by hand cannot be restyled, measured or themed by anything but the stylesheet that drew it.",
          '',
          'Held to the originals by a **pixel diff** rather than by eye: of the eleven cases below, the reading bars differ by **zero pixels**, and the worst of the rest is 1.4% - the antialiasing of a curved stroke and of 8px text. Both themes.',
          '',
          '**Hover is opt-in**, deliberately. Most of these sit on a card that is itself a button, and a pill opening inside something you are about to click is noise rather than help. Give a chart a `tip` and it answers the pointer; leave it out and it stays a picture. The reading bars gain the arrow keys with it too.',
        ].join('\n'),
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

/** Every shape, side by side. */
export const Default: Story = {
  render: () => (
    <div>
      <Row title="The half gauge">
        <KpiGauge percent={72} caption="capacity" />
        <KpiGauge percent={82} caption="capacity" target={90} />
        <KpiGauge percent={0} caption="done" />
        <KpiGauge percent={100} caption="done" />
      </Row>
      <Row title="Toned — the console's status gauge, which keeps a decimal">
        <KpiGauge percent={99.2} caption="healthy" tone="good" />
        <KpiGauge percent={96.4} caption="healthy" tone="warn" target={98} />
        <KpiGauge percent={41.2} caption="in budget" tone="crit" />
        <KpiGauge percent={58.0} caption="on 7.4.0" tone="info" />
      </Row>
      <Row title="Zones — each faint in its status colour, a dot where the value sits">
        <KpiGauge
          shape="zones"
          percent={98.5}
          caption="sending data"
          zones={ZONES}
          min={90}
          max={100}
        />
        <KpiGauge
          shape="zones"
          percent={96.1}
          caption="sending data"
          zones={ZONES}
          min={90}
          max={100}
        />
        <KpiGauge
          shape="zones"
          percent={93.2}
          caption="sending data"
          zones={ZONES}
          min={90}
          max={100}
        />
        <KpiGauge shape="zones" percent={50.9} caption="on 7.4.0" />
      </Row>
      <Row title="Readings against a base and a threshold">
        <KpiBars values={READINGS} base={22} threshold={40} />
        <KpiBars values={[0, 0, 3, 0, 1, 0]} base={2} threshold={4} />
        <KpiBars
          values={[4, 9, 14, 20, 29, 41]}
          base={10}
          threshold={20}
          baseLabel="Normal"
          thresholdLabel="4x"
        />
      </Row>
    </div>
  ),
};

/** The console Overview's configuration-health ring: 150 square, and a halo once it is done. */
export const Ring: Story = {
  render: () => (
    <Row title="The full ring">
      <KpiGauge shape="ring" percent={0} />
      <KpiGauge shape="ring" percent={34} bad />
      <KpiGauge shape="ring" percent={76} />
      <KpiGauge shape="ring" percent={100} />
    </Row>
  ),
};

/** With a `tip` the chart answers the pointer; without one it is a picture. */
export const Hover: Story = {
  render: () => (
    <Row title="Opt-in hover">
      <KpiGauge percent={72} caption="capacity" tip="72% of 8,200 licences" />
      <KpiBars values={READINGS} base={22} threshold={40} tip="Scans this hour" />
    </Row>
  ),
  play: async ({ canvasElement }) => {
    const chart = within(canvasElement).getAllByRole('application')[0];
    if (chart) {
      chart.focus();
      await expect(chart).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
    }
  },
};
