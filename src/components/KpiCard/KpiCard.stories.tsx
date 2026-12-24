import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { cn } from '@/utils';
import { Badge } from '../Badge';
import { KpiCard } from './KpiCard';
import type { KpiGaugeZone, KpiMetricProps } from './KpiCard.types';
import { KpiBars, KpiGauge } from '../EChart/KpiCharts';

// The card's props are a union (one metric, or `items`); the controls table follows the single-metric shape.
const meta: Meta<KpiMetricProps> = {
  title: 'New Components/KPI Card',
  component: KpiCard as React.ComponentType<KpiMetricProps>,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          '**Behaviour reference — Claude artifacts:** [KPI Card](https://claude.ai/code/artifact/c3071fdf-27df-4e5a-8a29-b8de2bea769d) and [KPI Group](https://claude.ai/code/artifact/e93baf81-b8e3-4264-b2a8-d7ec6f717c22), live pages showing how the card and the group behave. Open them to see the intended behaviour — they are what this component was designed and approved from.',
          '',
          'One metric on one card: a label, a big number, one quiet line of context. It can carry a trend chip, and it has an area kept for a chart. By default it is a plain fact. Clickable is a switch that can be turned on for any card, chip or chart included; then it says so on hover.',
          'Give it `items` instead of one metric and it becomes a group: two or more related metrics sharing one card, split by inset hairlines. Each segment is a whole card with its own switch.',
          'Widths: a plain card has a 174px floor and no ceiling; a chart card no floor and 270 natural; a group is the sum. In a KpiStrip the cards grow evenly until the row is full and the strip scrolls past the fit. Dark mode comes from the theme toggle.',
          'Two surfaces: `outlined` (the default) is the card on the page, the card ground inside a hairline; `filled` is the card inside a drawer, a grey ground with no edge. A segment whose value is a line of text rather than a number sizes to the line, with no floor in height or width.',
        ].join('\n\n'),
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

const Row = ({ children }: { children: React.ReactNode }) => (
  <div className="mdt-flex mdt-flex-wrap mdt-items-start mdt-gap-space-600">{children}</div>
);

/** A plain card at its 174 floor: label, value, supporting line. A number is rounded to one decimal with k or M. */
export const Default: Story = {
  args: { label: 'Total users', value: 8200, hint: 'across all organisations' },
};

/** Whole numbers, no supporting line, a wider card. On its own a card sits at the floor unless given a width. */
export const Variations: Story = {
  render: () => (
    <Row>
      <KpiCard label="Dormant users" value={256} hint="no sign-in in 90+ days" />
      <KpiCard label="Active users" value={7640} />
      <KpiCard
        label="Total users"
        value={8200}
        hint="across all organisations"
        style={{ width: 220 }}
      />
    </Row>
  ),
};

/** The verdict lives only in the chip: fill, no outline, an arrow up or down. Four tones by meaning. It renders only when the data carries a change. */
export const WithTrendChip: Story = {
  render: () => (
    <Row>
      <KpiCard
        label="Active users"
        value={7640}
        hint="93% of total"
        delta={{ label: '3.1%', direction: 'up', tone: 'good' }}
      />
      <KpiCard
        label="Failed sign-ins"
        value={142}
        hint="last 24 hours"
        delta={{ label: '12%', direction: 'up', tone: 'bad' }}
      />
      <KpiCard
        label="Privileged accounts"
        value={12}
        hint="admin / elevated"
        delta={{ label: '4.5%', direction: 'up', tone: 'caution' }}
      />
      <KpiCard
        label="Pending invites"
        value={11}
        hint="awaiting acceptance"
        delta={{ label: '2', direction: 'down', tone: 'flat' }}
      />
    </Row>
  ),
};

/** The right side of the card is kept for a chart and nothing else. KpiGauge and KpiBars are the first two; any chart drawn to fit 104 × 62 can go there. A chart card has no floor; the chart keeps its size and the text side gives way first. */
export const WithChart: Story = {
  render: () => (
    <Row>
      <KpiCard
        label="Licensed users limit"
        value={8200}
        hint="10k allowed"
        chart={<KpiGauge percent={82} caption="capacity" />}
      />
      <KpiCard
        label="Anomalous growth"
        value={47}
        hint="users in last 24h"
        chart={<KpiBars values={[56, 44, 32, 38, 26, 34]} base={22} threshold={40} />}
      />
    </Row>
  ),
};

/**
 * `shape="ring"`: the full health ring, ported from the console's Overview tab (Pranjal, 2026-10-13). 150 × 150 on its own,
 * not in a card's chart area: a pale track, the fill in the success green from twelve o'clock with a rounded cap, the
 * number with a smaller "%". At 100% the fill closes into one circle and a thin ring sits just outside it. `bad` turns
 * the fill to the danger colour. The ring draws no caption; the caption and `label` are spoken only.
 */
export const GaugeRing: Story = {
  render: () => (
    <Row>
      <KpiGauge shape="ring" percent={0} label="Configuration health 0%" />
      <KpiGauge shape="ring" percent={50} label="Configuration health 50%" />
      <KpiGauge shape="ring" percent={75} label="Configuration health 75%" />
      <KpiGauge shape="ring" percent={100} label="Configuration health 100%" />
      <KpiGauge shape="ring" percent={25} bad label="Configuration health 25%, failing" />
    </Row>
  ),
};

/* the zones of the console Health's three headline figures (Agent Fleet, 2026-10-26): the two health figures zoomed to
 * 90-100 so 96 and 98.5 read apart; the version figure on the whole scale */
const ZONES_SENDING: KpiGaugeZone[] = [
  { from: 90, to: 96, tone: 'crit', word: 'Low' },
  { from: 96, to: 98, tone: 'warn', word: 'Below target' },
  { from: 98, to: 100, tone: 'good', word: 'On target' },
];
const ZONES_NORMAL: KpiGaugeZone[] = [
  { from: 90, to: 95, tone: 'crit', word: 'Low' },
  { from: 95, to: 98, tone: 'warn', word: 'Below target' },
  { from: 98, to: 100, tone: 'good', word: 'On target' },
];
const ZONES_VERSION: KpiGaugeZone[] = [
  { from: 0, to: 80, tone: 'info', word: 'Rolling out' },
  { from: 80, to: 100, tone: 'good', word: 'On target' },
];
/* three cards a row, each as wide as its share: the console's KpiRow columns={3} */
const Three = ({ children }: { children: React.ReactNode }) => (
  <div className="mdt-grid mdt-max-w-[884px] mdt-grid-cols-3 mdt-gap-space-300">{children}</div>
);

/**
 * `shape="zones"`: the console Health's headline gauge (Pranjal, 2026-10-26: "the chart makes less sense so improve the
 * chart"), in a card's chart area. The half ring is split into its `zones`, each faint in its status colour; a dot in
 * the full colour sits where the value is; the value and its zone's word are in the middle; the ends say where the
 * scale starts and stops (`min`, `max`). The target is the green zone, so the card needs no "good at" line. These are
 * Agent Fleet's three figures, as the Health Overview shows them.
 */
export const GaugeZones: Story = {
  render: () => (
    <Three>
      <KpiCard
        label="Agents sending data"
        value="2,102"
        hint="of 2,134"
        style={{ width: '100%' }}
        chart={
          <KpiGauge
            shape="zones"
            percent={98.5}
            min={90}
            zones={ZONES_SENDING}
            caption="sending data"
          />
        }
      />
      <KpiCard
        label="Working normally"
        value="2,052"
        hint="of 2,134"
        style={{ width: '100%' }}
        chart={
          <KpiGauge
            shape="zones"
            percent={96.2}
            min={90}
            zones={ZONES_NORMAL}
            caption="working normally"
          />
        }
      />
      <KpiCard
        label="On the current version"
        value="1,086"
        hint="of 2,134"
        style={{ width: '100%' }}
        chart={<KpiGauge shape="zones" percent={50.9} zones={ZONES_VERSION} caption="on 7.4.0" />}
      />
    </Three>
  ),
};

/** Every zone tone, and a value in each zone: red, amber, green, and the neutral blue of a figure still rolling out. */
export const GaugeZonesTones: Story = {
  render: () => (
    <Row>
      <KpiGauge shape="zones" percent={92.9} min={90} zones={ZONES_SENDING} caption="reporting" />
      <KpiGauge shape="zones" percent={97} min={90} zones={ZONES_SENDING} caption="reporting" />
      <KpiGauge shape="zones" percent={100} min={90} zones={ZONES_SENDING} caption="reporting" />
      <KpiGauge shape="zones" percent={12} zones={ZONES_VERSION} caption="on 7.4.0" />
    </Row>
  ),
};

/**
 * `tone` and `target` on the half gauge: the console Health's status gauge. The fill wears a status colour from the
 * chart palette (`good`, `warn`, `crit`, `info`) instead of the neutral ladder, the number keeps one decimal, and the
 * target is a tick across the ring in the ink colour, spoken as "good at 98% or more".
 */
export const GaugeStatus: Story = {
  render: () => (
    <Row>
      <KpiGauge percent={98.5} caption="sending data" tone="good" target={98} />
      <KpiGauge percent={96.2} caption="normal" tone="warn" target={98} />
      <KpiGauge percent={88.4} caption="reporting" tone="crit" target={95} />
      <KpiGauge percent={50.9} caption="on 7.4.0" tone="info" target={80} />
    </Row>
  ),
};

/** Off by default. With a click the card is a real button, whatever it holds: on hover or keyboard focus the label takes the reading ink and a dotted underline, a gear appears beside it, a soft fill sits 6px inside the edges, and the card presses to 97%. */
export const Clickable: Story = {
  render: function ClickableStory() {
    const [note, setNote] = useState('Click a card.');
    return (
      <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
        <Row>
          <KpiCard
            label="Pending invites"
            value={11}
            hint="awaiting acceptance"
            onClick={() => {
              setNote('Pending invites: the Invitations drawer opens on its Pending tab.');
            }}
          />
          <KpiCard
            label="Privileged accounts"
            value={12}
            hint="admin / elevated"
            delta={{ label: '4.5%', direction: 'up', tone: 'caution' }}
            onClick={() => {
              setNote('Privileged accounts: the list, filtered to privileged roles.');
            }}
          />
          <KpiCard
            label="Licensed users limit"
            value={8200}
            hint="10k allowed"
            chart={<KpiGauge percent={82} caption="capacity" />}
            onClick={() => {
              setNote('Licensed users limit: the licence page.');
            }}
          />
        </Row>
        <p
          className="mdt-m-space-0 mdt-text-size-body-small mdt-text-muted-foreground"
          aria-live="polite"
        >
          {note}
        </p>
      </div>
    );
  },
};

/** The label truncates with an ellipsis at the card's width and never wraps; the supporting line does the same. The number never shrinks. */
export const LongLabel: Story = {
  render: () => (
    <Row>
      <KpiCard
        label="Accounts without multi-factor authentication"
        value={1204}
        hint="across every organisation in the tenant"
      />
      <KpiCard
        label="Accounts without multi-factor authentication"
        value={1204}
        hint="across every organisation in the tenant"
        style={{ width: 270 }}
      />
    </Row>
  ),
};

/** Two related metrics sharing one card: the Users invitations pair. One hairline, 12px clear of the edges. */
export const Group: Story = {
  render: () => (
    <KpiCard
      label="Invitations"
      items={[
        { label: 'Pending invites', value: 11, hint: 'awaiting acceptance' },
        { label: 'Active invitation links', value: 4, hint: '37 issued' },
      ]}
    />
  ),
};

/** As many segments as belong together; chips ride inside segments like anywhere else. */
export const GroupOfFour: Story = {
  render: () => (
    <KpiCard
      label="Members"
      items={[
        { label: 'Total', value: 68, hint: 'members' },
        {
          label: 'Active',
          value: 48,
          hint: 'signed in this month',
          delta: { label: '6%', direction: 'up', tone: 'good' },
        },
        { label: 'Inactive', value: 10, hint: 'no sign-in in 90+ days' },
        {
          label: 'Pending invites',
          value: 10,
          hint: 'awaiting acceptance',
          delta: { label: '2', direction: 'down', tone: 'flat' },
        },
      ]}
    />
  ),
};

/** A segment may carry a chart in its chart area, exactly as a single card does. */
export const GroupWithCharts: Story = {
  render: () => (
    <KpiCard
      label="Capacity"
      items={[
        { label: 'Active users', value: 7640, hint: '8.2k total' },
        {
          label: 'Licensed users limit',
          value: 8200,
          hint: '10k allowed',
          chart: <KpiGauge percent={82} caption="capacity" />,
        },
        {
          label: 'Anomalous growth',
          value: 47,
          hint: 'users in last 24h',
          chart: <KpiBars values={[56, 44, 32, 38, 26, 34]} base={22} threshold={40} />,
        },
      ]}
    />
  ),
};

/**
 * `size="sm"`: the quieter figure, 16/24 at 600 instead of 24 at 500, for a card that sits beside a section's
 * content - the two-column settings pages (Pranjal, 2026-10-15: "use smaller text so that it doesnt get that much
 * attention just enough to show its there"). Only the number changes. The last card holds a chart, so it keeps the
 * 24 figure whatever it is given: the gauge beside it is drawn to that size.
 */
export const Small: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      <Row>
        <KpiCard label="Total users" value={8200} hint="across all organisations" />
        <KpiCard size="sm" label="Total users" value={8200} hint="across all organisations" />
      </Row>
      <Row>
        <KpiCard
          label="Structure"
          items={[
            { label: 'Sites', value: 12, hint: 'across three regions' },
            { label: 'Departments', value: 48, hint: '6 without a head' },
          ]}
        />
        <KpiCard
          size="sm"
          label="Structure"
          items={[
            { label: 'Sites', value: 12, hint: 'across three regions' },
            {
              label: 'Departments',
              value: 48,
              hint: '6 without a head',
              delta: { label: '2', direction: 'up', tone: 'flat' },
            },
          ]}
        />
      </Row>
      <Row>
        <KpiCard
          size="sm"
          label="Licensed users limit"
          value={8200}
          hint="10k allowed"
          chart={<KpiGauge percent={82} caption="capacity" />}
        />
      </Row>
    </div>
  ),
};

/** Each segment has its own switch. A clickable segment shows the cue on its own; its neighbours do not react and the outer card never lifts. */
export const GroupClickable: Story = {
  render: function GroupClickableStory() {
    const [note, setNote] = useState('Click a segment.');
    return (
      <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
        <KpiCard
          label="Invitations"
          items={[
            {
              label: 'Pending invites',
              value: 11,
              hint: 'awaiting acceptance',
              onClick: () => {
                setNote('Pending invites: the drawer opens on its Pending tab.');
              },
            },
            {
              label: 'Active invitation links',
              value: 4,
              hint: '37 issued',
              onClick: () => {
                setNote('Active invitation links: the drawer opens on its Links tab.');
              },
            },
            { label: 'Expired links', value: 2, hint: 'this month' },
          ]}
        />
        <p
          className="mdt-m-space-0 mdt-text-size-body-small mdt-text-muted-foreground"
          aria-live="polite"
        >
          {note}
        </p>
      </div>
    );
  },
};

/**
 * `variant="filled"`: the card inside a drawer - the neutral-10 ground and no edge - beside the default `outlined`
 * card on the page, the card ground inside its hairline. Nothing else changes: the corners, the label, the figure,
 * the supporting line, the chip and the click are the same on both.
 */
export const Filled: Story = {
  render: () => (
    <Row>
      <KpiCard label="Total users" value={8200} hint="across all organisations" />
      <KpiCard variant="filled" label="Total users" value={8200} hint="across all organisations" />
      <KpiCard
        variant="filled"
        label="Active users"
        value={7640}
        hint="93% of total"
        delta={{ label: '3.1%', direction: 'up', tone: 'good' }}
      />
    </Row>
  ),
};

/** A line of text in a segment, as the drawers' facts cards carry it: 13/500 on 1.5, one line, in the figure's ink or a verdict's. */
const line = (text: string, ink?: 'success' | 'warning' | 'danger' | 'faint') => (
  <span
    className={cn(
      'mdt-block mdt-truncate mdt-text-size-body mdt-font-medium mdt-leading-500',
      ink === 'faint' && 'mdt-text-faint'
    )}
    style={ink && ink !== 'faint' ? { color: `var(--mdt-badge-${ink}-ink)` } : undefined}
  >
    {text}
  </span>
);

/** A pill on the same line box as the text lines, centred, so it sits level with its neighbours. */
const pill = (children: React.ReactNode) => (
  <span className="mdt-flex mdt-h-[1.5em] mdt-items-center mdt-text-size-body">{children}</span>
);

/**
 * A group on the filled ground: the facts card every drawer draws under its identity band. A segment whose value is
 * a line of text (a node, no hint) sizes to the line: no 98 floor and no 174 width floor, so four fit a 670 drawer
 * side by side. The first two cards are a run's yield and its misses, each count with a list behind it a click; the
 * third a profile's facts, with pills on the line. Shown with the discovery run and credential profile it was ported
 * from.
 */
export const FilledGroup: Story = {
  name: 'Filled Group',
  render: function FilledGroupStory() {
    const [note, setNote] = useState('Click a count.');
    const door = (what: string) => () => {
      setNote(`${what}: the drawer shows the targets behind it.`);
    };
    return (
      <div className="mdt-flex mdt-w-[670px] mdt-max-w-full mdt-flex-col mdt-gap-space-200">
        <KpiCard
          variant="filled"
          label="Yield"
          style={{ width: '100%' }}
          items={[
            { label: 'Targets', value: line('1,180'), onClick: door('Targets') },
            { label: 'Discovered', value: line('402', 'success'), onClick: door('Discovered') },
            { label: 'New', value: line('23'), onClick: door('New') },
            { label: 'Updated', value: line('379'), onClick: door('Updated') },
          ]}
        />
        <KpiCard
          variant="filled"
          label="Misses and coverage"
          style={{ width: '100%' }}
          items={[
            { label: 'Unreachable', value: line('27', 'warning'), onClick: door('Unreachable') },
            { label: 'Auth failed', value: line('14', 'danger'), onClick: door('Auth failed') },
            { label: 'Excluded', value: line('6', 'faint'), onClick: door('Excluded') },
            { label: 'Coverage', value: line('34%', 'danger') },
          ]}
        />
        <p
          className="mdt-m-space-0 mdt-text-size-body-small mdt-text-muted-foreground"
          aria-live="polite"
        >
          {note}
        </p>
        <KpiCard
          variant="filled"
          label="Profile facts"
          style={{ width: '100%', marginTop: 16 }}
          items={[
            { label: 'Type', value: line('SNMP v2c') },
            {
              label: 'Status',
              value: pill(
                <Badge size="sm" tone="success" dot>
                  Active
                </Badge>
              ),
            },
            {
              label: 'Test status',
              value: pill(
                <Badge size="sm" tone="success" dot>
                  Passed
                </Badge>
              ),
            },
            { label: 'Secret source', value: line('Local') },
          ]}
        />
      </div>
    );
  },
};
