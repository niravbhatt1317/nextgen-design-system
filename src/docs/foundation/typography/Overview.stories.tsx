import { LEADING_STEPS } from '@/styles/leading';
import { TRACKING_STEPS } from '@/styles/tracking';
import { TYPE_STEPS } from '@/styles/type';
import { WEIGHT_STEPS } from '@/styles/weight';

import { Columns, DocPage, Hero, PageLink, Panel, Section } from '../stories/docKit';

import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Typography / Overview
 *
 * The front door of the type guide: what the system is made of, the four ideas
 * behind it, and one drawn screen that shows every part at work. The counts are
 * read from the token lists, so this page cannot claim nine sizes on the day
 * there are ten.
 * ──────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Typography/Overview',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

const TYPO = 'Foundation/Typography';
const SIZE_COUNT = TYPE_STEPS.filter((step) => step !== 'size-code').length;

const Glance = ({
  figure,
  label,
  children,
}: {
  figure: string;
  label: string;
  children: ReactNode;
}): ReactNode => (
  <Panel>
    <div className="mdt-text-size-display-large mdt-font-semibold mdt-tracking-tight">{figure}</div>
    <div className="mdt-mt-space-100 mdt-text-size-body-large mdt-font-semibold">{label}</div>
    <div className="mdt-mt-space-100 mdt-text-size-body mdt-text-muted-foreground">{children}</div>
  </Panel>
);

const Principle = ({ title, children }: { title: string; children: ReactNode }): ReactNode => (
  <div className="mdt-border-t-2 mdt-border-foreground mdt-pt-space-400">
    <div className="mdt-text-size-heading-small mdt-font-semibold">{title}</div>
    <div className="mdt-mt-space-150 mdt-text-size-body-large mdt-text-muted-foreground">
      {children}
    </div>
  </div>
);

/** A numbered pin on the drawn screen, matched by the legend beside it. */
const Pin = ({ n }: { n: number }): ReactNode => (
  <span className="mdt-inline-flex mdt-h-[18px] mdt-w-[18px] mdt-shrink-0 mdt-items-center mdt-justify-center mdt-rounded-full mdt-bg-foreground mdt-text-size-caption mdt-font-semibold mdt-leading-flat mdt-text-background">
    {n}
  </span>
);

const KPIS = [
  { label: 'Devices', value: '1,284' },
  { label: 'Unreachable', value: '37' },
  { label: 'Open alerts', value: '212' },
];

const ROWS = [
  { name: 'core-sw-01', type: 'Switch', seen: '2 min ago' },
  { name: 'edge-fw-02', type: 'Firewall', seen: '4 min ago' },
  { name: 'db-prod-11', type: 'Linux server', seen: '9 min ago' },
];

const Screen = (): ReactNode => (
  <Panel className="mdt-p-space-500">
    <div className="mdt-flex mdt-items-center mdt-justify-between mdt-gap-space-300">
      <div className="mdt-flex mdt-items-center mdt-gap-space-200">
        <Pin n={1} />
        <div className="mdt-text-size-heading mdt-font-semibold mdt-tracking-tight">Inventory</div>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-200">
        <Pin n={2} />
        <div className="mdt-rounded-md mdt-bg-primary mdt-px-space-300 mdt-py-space-150 mdt-text-size-body mdt-font-medium mdt-text-primary-foreground">
          Run discovery
        </div>
      </div>
    </div>
    <div className="mdt-mt-space-400 mdt-grid mdt-grid-cols-3 mdt-gap-space-300">
      {KPIS.map((kpi, index) => (
        <div
          key={kpi.label}
          className="mdt-rounded-md mdt-border mdt-border-border mdt-p-space-300"
        >
          <div className="mdt-flex mdt-items-center mdt-gap-space-150 mdt-text-size-body-small mdt-font-medium mdt-text-muted-foreground">
            {index === 0 ? <Pin n={3} /> : null}
            {kpi.label}
          </div>
          <div className="mdt-mt-space-100 mdt-flex mdt-items-center mdt-gap-space-150 mdt-text-size-display mdt-font-semibold mdt-tracking-tight">
            {index === 0 ? <Pin n={4} /> : null}
            {kpi.value}
          </div>
        </div>
      ))}
    </div>
    <div className="mdt-mt-space-400 mdt-rounded-md mdt-border mdt-border-border">
      <div className="mdt-flex mdt-items-center mdt-gap-space-150 mdt-bg-muted mdt-px-space-300 mdt-py-space-200 mdt-text-size-caption mdt-font-semibold mdt-uppercase mdt-tracking-caps mdt-text-muted-foreground">
        <Pin n={5} />
        <span className="mdt-flex-1">Name</span>
        <span className="mdt-w-[120px]">Type</span>
        <span className="mdt-w-[90px]">Last seen</span>
      </div>
      {ROWS.map((row, index) => (
        <div
          key={row.name}
          className="mdt-flex mdt-items-center mdt-gap-space-150 mdt-border-t mdt-border-border mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-small"
        >
          {index === 0 ? <Pin n={6} /> : null}
          <span className="mdt-flex-1 mdt-font-mono mdt-text-size-code">{row.name}</span>
          <span className="mdt-w-[120px]">{row.type}</span>
          <span className="mdt-w-[90px] mdt-text-muted-foreground">{row.seen}</span>
        </div>
      ))}
    </div>
  </Panel>
);

const LEGEND = [
  { what: 'Page title', spec: 'Heading · 20 / 28 · semibold' },
  { what: 'Button', spec: 'Body · 13 / 20 · medium' },
  { what: 'Card label', spec: 'Body small · 12 / 16 · medium' },
  { what: 'Card value', spec: 'Display · 24 / 32 · semibold, tight' },
  { what: 'Table header', spec: 'Caption · 11 / 16 · semibold, caps' },
  { what: 'Table cell', spec: 'Body small · 12 / 16, ids in Code' },
];

const Legend = (): ReactNode => (
  <ol className="mdt-m-space-0 mdt-flex mdt-list-none mdt-flex-col mdt-gap-space-300 mdt-p-space-0">
    {LEGEND.map((item, index) => (
      <li key={item.what} className="mdt-flex mdt-gap-space-250">
        <Pin n={index + 1} />
        <div>
          <div className="mdt-text-size-body-large mdt-font-semibold">{item.what}</div>
          <div className="mdt-text-size-body mdt-text-muted-foreground">{item.spec}</div>
        </div>
      </li>
    ))}
  </ol>
);

const Faces = (): ReactNode => (
  <Columns count={2}>
    <Panel>
      <div className="mdt-text-size-display-xlarge mdt-font-semibold mdt-tracking-tight">Inter</div>
      <div className="mdt-mt-space-200 mdt-text-size-heading-small">
        ABCDEFGHIJKLMNOPQRSTUVWXYZ
        <br />
        abcdefghijklmnopqrstuvwxyz
        <br />
        0123456789 &amp; % @ # → ·
      </div>
      <div className="mdt-mt-space-300 mdt-text-size-body mdt-text-muted-foreground">
        Everything a person reads: titles, labels, body, numbers. Its figures are even in width
        where a column needs them to be.
      </div>
    </Panel>
    <Panel>
      <div className="mdt-font-mono mdt-text-size-display-xlarge mdt-font-semibold mdt-tracking-tight">
        JetBrains Mono
      </div>
      <div className="mdt-mt-space-200 mdt-font-mono mdt-text-size-heading-small">
        ABCDEFGHIJKLMNOPQRSTUVWXYZ
        <br />
        abcdefghijklmnopqrstuvwxyz
        <br />
        0123456789 {'{ } [ ] < > / = _'}
      </div>
      <div className="mdt-mt-space-300 mdt-text-size-body mdt-text-muted-foreground">
        Anything a person copies or compares character by character: code, ids, hashes, addresses,
        token names.
      </div>
    </Panel>
  </Columns>
);

const Page = (): ReactNode => (
  <DocPage>
    <Hero eyebrow="Foundation" title="Typography">
      Type carries most of what a screen says. The system gives it two faces, a short scale of sizes
      named for the job each one does, four weights, and a line height that comes with every size,
      so text lands in the same place whoever sets it.
    </Hero>

    <Section title="At a glance">
      <Columns count={4}>
        <Glance figure={String(SIZE_COUNT)} label="Sizes">
          From 11 to 32 pixels, plus one name for code.
        </Glance>
        <Glance figure={String(WEIGHT_STEPS.length)} label="Weights">
          Regular, medium, semibold, and bold for one job.
        </Glance>
        <Glance figure={String(LEADING_STEPS.length)} label="Line heights">
          A ladder from 14 to 36, and one for bare figures.
        </Glance>
        <Glance figure={String(TRACKING_STEPS.length)} label="Letter spacings">
          Tight for large figures, wide for capitals.
        </Glance>
      </Columns>
    </Section>

    <Section title="The ideas behind it">
      <Columns count={2}>
        <Principle title="A size is named for its job">
          You ask for body or heading, not 13 or 20. The name says where the size belongs, and the
          number behind it can be tuned once for every screen.
        </Principle>
        <Principle title="A size brings its line height">
          Each size carries the line height it was measured with. Set the size and the rhythm
          follows; nobody multiplies by 1.5.
        </Principle>
        <Principle title="Hierarchy comes from size and weight">
          A title is larger and semibold. It is not bold, not a different colour, and not in
          capitals. Three signals at once is two too many.
        </Principle>
        <Principle title="Eleven is the floor">
          Nothing a person has to read is drawn smaller than 11 pixels. The few marks that are sit
          on a short, named list of exceptions.
        </Principle>
      </Columns>
    </Section>

    <Section
      title="Type on a screen"
      lead="One ordinary page uses six of the nine sizes. Each numbered pin is a different job."
    >
      <div className="mdt-grid mdt-grid-cols-1 mdt-items-start mdt-gap-space-600 lg:mdt-grid-cols-[1fr_280px]">
        <Screen />
        <Legend />
      </div>
    </Section>

    <Section
      title="Two faces"
      lead="One for reading and one for code. Both lead the font stack, with system fonts behind them as the fallback."
    >
      <Faces />
    </Section>

    <Section title="Go deeper">
      <Columns count={2}>
        <PageLink to={`${TYPO}/Type scale`} title="Type scale">
          Every size, drawn at its size, with what it is for.
        </PageLink>
        <PageLink to={`${TYPO}/Weight and line height`} title="Weight and line height">
          The four weights, the line-height ladder and letter spacing.
        </PageLink>
        <PageLink to={`${TYPO}/Using type`} title="Using type">
          The Text and Heading components, recipes, and what to avoid.
        </PageLink>
        <PageLink to={`${TYPO}/Rulings and exceptions`} title="Rulings and exceptions">
          Why each decision was made, and the list of text below 11.
        </PageLink>
      </Columns>
    </Section>
  </DocPage>
);

export const Overview: Story = { name: 'Overview', render: () => <Page /> };
