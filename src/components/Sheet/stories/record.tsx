/* The record the Side Drawer stories show, in placeholder words - Record 1, Tab 1, KPI card 1,
 * Dummy text - built from library parts: the identity row with its one action and ⋯, its standing
 * notices, its tab strip and the tabs' content. Story material, not library code. */
import { useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import { Badge } from '../../Badge';
import { Banner } from '../../Banner';
import type { BannerStackItem } from '../../BannerStack';
import { Button } from '../../Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../DropdownMenu';
import { Icon } from '../../Icon';
import type { IconName } from '../../Icon';
import { IconTile } from '../../IconTile';
import { Input } from '../../Input';
import { KpiCard } from '../../KpiCard';
import { MotadataSwitch } from '../../Switch';
import {
  Table,
  TableBody,
  TableCell,
  TableColGroup,
  TableHead,
  TableHeader,
  TableRow,
  TableViewport,
} from '../../Table';
import { Tabs, TabsList, TabsTrigger } from '../../Tabs';
import { SheetFrameContext } from '../Sheet';
import { SheetFigures } from '../SheetFigures';
import { RowList, Row as ListRow, RowTitle } from '../../RowList';
import { SheetField, SheetFields, SheetIdentity, SheetSection } from '../SheetParts';
import type { SheetFigure, SheetSwitcherItem, SheetTitleMenuOption } from '../Sheet.types';
import type { StageApi } from './stage';

/* ── the record ───────────────────────────────────────────────────────────────────────────── */

export const DUMMY = 'Dummy text';
/** The record's siblings - what the Dropdown header and the ⇅ step through. */
export const RECORDS = ['Record 1', 'Record 2', 'Record 3', 'Record 4'] as const;
/** The items of Tab 3, each with a page of its own. */
export const ITEMS = ['Item 1', 'Item 2', 'Item 3', 'Item 4'] as const;
export type Item = (typeof ITEMS)[number];

export const asItems = (names: readonly string[]): SheetSwitcherItem[] =>
  names.map((name) => ({ value: name, label: name }));

export const TABS = [
  { value: 'tab-1', label: 'Tab 1' },
  { value: 'tab-2', label: 'Tab 2', count: 1 },
  { value: 'tab-3', label: 'Tab 3', count: 4 },
  { value: 'tab-4', label: 'Tab 4', count: 42 },
] as const;

/** The twelve attribute types in the four groups the console's type menu draws - the attribute drawer's own words. */
export const FIELD_TYPES: SheetTitleMenuOption[] = (
  [
    ['Text', 'type', 'text'],
    ['Text Area', 'align-left', 'text'],
    ['Email', 'mail', 'text'],
    ['Phone', 'phone', 'text'],
    ['URL', 'link', 'text'],
    ['Number', 'hash', 'number'],
    ['Decimal', 'percent', 'number'],
    ['Date', 'calendar', 'date'],
    ['Date & time', 'clock', 'date'],
    ['Yes / No', 'toggle-left', 'choice'],
    ['Dropdown', 'list', 'choice'],
    ['Multi-select', 'list-checks', 'choice'],
  ] as const
).map(([label, icon, group]) => ({ value: label, label, icon: <Icon name={icon} />, group }));

export const FIELD_TYPE_NAMES = FIELD_TYPES.map((t) => t.value);

/** The record's four figures. Figure 2 carries a problem and is a door to the Item 1 page. */
export const recordFigures = (openItem: () => void): SheetFigure[] => [
  { label: 'Figure 1', value: 12 },
  { label: 'Figure 2', value: 1, tone: 'warning', onOpen: openItem },
  { label: 'Figure 3', value: 86 },
  { label: 'Figure 4', value: 0 },
];

/* ── the one action and ⋯ ─────────────────────────────────────────────────────────────────── */

export type MoreItem =
  | { id: string; sep: true }
  | {
      id: string;
      label: string;
      onSelect?: () => void;
      disabled?: boolean;
      danger?: boolean;
      why?: string;
      sep?: undefined;
    };

/** The ⋯: every verb that is not the one action - edits and lifecycle first, the destructive verb red and last. */
export const More = ({ name, items }: { name: string; items: readonly MoreItem[] }) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button
        variant="outline"
        iconOnly
        ariaLabel={`More actions for ${name}`}
        leftIcon={<Icon name="more-horizontal" />}
      />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="mdt-min-w-52">
      {items.map((item) =>
        item.sep ? (
          <DropdownMenuSeparator key={item.id} />
        ) : (
          <DropdownMenuItem
            key={item.id}
            variant={item.danger ? 'destructive' : 'default'}
            {...(item.disabled ? { disabled: true } : {})}
            {...(item.why === undefined ? {} : { title: item.why })}
            {...(item.onSelect === undefined ? {} : { onSelect: item.onSelect })}
          >
            {item.label}
          </DropdownMenuItem>
        )
      )}
    </DropdownMenuContent>
  </DropdownMenu>
);

export interface RecordIdentityProps {
  name: string;
  held: boolean;
  onHold: (held: boolean) => void;
  onDestroy: () => void;
  stage: StageApi;
  /** The figures on the identity's ground, when the record shows them. */
  figures?: readonly SheetFigure[] | undefined;
  /**
   * What follows the identity. The fleet drawers' identity sits on 16 above and 20 below; when the content follows
   * (no tab strip) the body's own 20 is that gap, so the identity ends flush and the figures stand 20 over the first
   * section head.
   */
  below?: 'tabs' | 'content';
}

/** The identity row: mark, name, a pill for state, the meta line; the one action; ⋯ for the rest. */
export const RecordIdentity = ({
  name,
  held,
  onHold,
  onDestroy,
  stage,
  figures,
  below = 'content',
}: RecordIdentityProps) => (
  <SheetIdentity
    className={
      below === 'tabs' ? 'mdt-pb-space-500 mdt-pt-space-400' : 'mdt-pb-space-0 mdt-pt-space-400'
    }
    mark={<IconTile icon={<Icon name="layers" />} tone="blue" size="2xl" />}
    name={name}
    status={
      <Badge size="sm" tone={held ? 'warning' : 'neutral'}>
        {held ? 'Held' : 'Status'}
      </Badge>
    }
    lines={[[DUMMY, DUMMY, DUMMY]]}
    actions={
      <>
        <Button
          variant="outline"
          leftIcon={<Icon name="refresh-cw" />}
          onClick={() => {
            stage.confirm({
              title: `Action on ${name}?`,
              text: DUMMY,
              confirmLabel: 'Action',
              onConfirm: () => {
                stage.toast(`Action on ${name}`);
              },
            });
          }}
        >
          Action
        </Button>
        <More
          name={name}
          items={[
            held
              ? {
                  id: 'resume',
                  label: 'Release',
                  onSelect: () => {
                    onHold(false);
                    stage.toast('Released');
                  },
                }
              : {
                  id: 'hold',
                  label: 'Hold',
                  onSelect: () => {
                    onHold(true);
                    stage.toast('Held');
                  },
                },
            { id: 'two', label: 'Action 2' },
            { id: 'three', label: 'Disabled action', disabled: true, why: DUMMY },
            { id: 'sep', sep: true },
            { id: 'destroy', label: 'Destructive action', danger: true, onSelect: onDestroy },
          ]}
        />
      </>
    }
  >
    {figures !== undefined && <SheetFigures figures={figures} />}
  </SheetIdentity>
);

/* ── the standing notices ─────────────────────────────────────────────────────────────────── */

export type NoticeCount = 0 | 1 | 3 | 5;

const ghost = (label: string, onClick: () => void) => (
  <Button variant="ghost" size="sm" onClick={onClick}>
    {label}
  </Button>
);

/** The record's standing facts: one line each, worst first, a quiet action where there is one. */
export const recordNotices = (
  count: NoticeCount,
  api: { openItem: () => void; toast: (text: string) => void }
): BannerStackItem[] => {
  const act = (label: string) =>
    ghost(label, () => {
      api.toast(`${label}: ${DUMMY}`);
    });
  const all: BannerStackItem[] = [
    {
      id: 'danger',
      tone: 'danger',
      title: 'Danger notice',
      description: DUMMY,
      actions: ghost('Open Item 1', api.openItem),
    },
    {
      id: 'warning-1',
      tone: 'warning',
      title: 'Warning notice 1',
      description: DUMMY,
      actions: act('Action'),
    },
    {
      id: 'warning-2',
      tone: 'warning',
      title: 'Warning notice 2',
      description: DUMMY,
      actions: act('Action'),
    },
    { id: 'info', tone: 'info', title: 'Info notice', description: DUMMY, actions: act('Action') },
    { id: 'neutral', tone: 'neutral', title: 'Neutral notice', description: DUMMY },
  ];
  if (count === 0) return [];
  if (count === 1) return all.slice(2, 3);
  return all.slice(0, count);
};

/* ── the tab strip ────────────────────────────────────────────────────────────────────────── */

/** The underline strip with its own hairline, as every drawer band has it. */
export const DrawerTabs = ({
  value,
  onValueChange,
  counts = false,
}: {
  value: string;
  onValueChange: (value: string) => void;
  counts?: boolean;
}) => (
  <Tabs value={value} onValueChange={onValueChange}>
    {/* 48 tall: the Users, agent, collector and zone drawers' strip */}
    <TabsList type="underline" hairline className="mdt-h-12">
      {TABS.map((t) => (
        <TabsTrigger
          key={t.value}
          value={t.value}
          {...(counts && 'count' in t ? { count: t.count } : {})}
        >
          {t.label}
        </TabsTrigger>
      ))}
    </TabsList>
  </Tabs>
);

/* ── pieces the tabs share ────────────────────────────────────────────────────────────────── */

/* the value one 13 line in the reading ink, nothing under it - the fleet drawers' card since step 498 (Nikhil,
 * 2026-10-30: "change its styling to what we have in collector details > capacity"), the console passing the value
 * in as a node at text size */
const kpi = (n: number) => ({
  label: `KPI card ${String(n)}`,
  value: (
    <span className="mdt-block mdt-min-w-0 mdt-truncate mdt-text-size-body mdt-font-medium mdt-leading-500 mdt-text-neutral-130">
      1,234
    </span>
  ),
  minWidth: 0,
});
const chunk = <T,>(list: readonly T[], size: number): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
};

/**
 * A tab's KPI cards: one library KpiCard group on the quiet fill (the fleet drawers' card), its segments split by
 * hairlines, the sm figure. In the 480 drawer the group breaks into rows of two.
 */
export const KpiRow = ({ n }: { n: number }) => {
  const { size } = useContext(SheetFrameContext);
  const cards = Array.from({ length: n }, (_, i) => kpi(i + 1));
  const rows = size === 'sm' && n > 2 ? chunk(cards, 2) : [cards];
  return (
    <div className="mdt-mb-space-500 mdt-flex mdt-flex-col mdt-gap-space-300" data-slot="kpi-row">
      {rows.map((row) => (
        <KpiCard
          key={row[0]?.label}
          size="sm"
          variant="filled"
          label="KPI cards"
          /* the segments as tall as their words - the fleet's text card (the collector drawer's Capacity, 69.5) */
          className="[&_.kpi-seg]:mdt-min-h-0"
          style={{ width: '100%' }}
          items={row}
        />
      ))}
    </div>
  );
};

/** The drawers' list: one bordered container, a hairline between rows (the console's RowList), on the sessions rows' scale. */
export const List = ({ children }: { children: ReactNode }) => (
  <RowList density="two-line">{children}</RowList>
);

/**
 * A row of the list as the Users sessions rows draw it: a 40 tile with a 20 glyph, the title over a line, and at
 * the end the row's ⋯. A row that opens is a button with no chevron - the console draws none; the lift under the
 * pointer is the cue. The neutral tile sits on neutral-10, as the console sets it (Pranjal: "the bg color of the
 * device icons is way too dark, make it very light"; the library's slate is a step darker - a logged gap).
 */
export const Row = ({
  icon = 'file-text',
  tone = 'slate',
  title,
  description = DUMMY,
  onClick,
  menu = false,
}: {
  icon?: IconName;
  tone?: 'slate' | 'blue' | 'green' | 'amber' | 'rose';
  title: ReactNode;
  description?: ReactNode;
  onClick?: () => void;
  menu?: boolean;
}) => (
  <ListRow
    leading={
      <IconTile
        icon={<Icon name={icon} />}
        tone={tone}
        size="lg"
        {...(tone === 'slate' ? { className: 'mdt-bg-neutral-10' } : {})}
      />
    }
    {...(onClick ? { onClick } : {})}
    {...(menu
      ? {
          actions: (
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              ariaLabel={`Actions for ${typeof title === 'string' ? title : 'this row'}`}
              leftIcon={<Icon name="more-horizontal" />}
            />
          ),
        }
      : {})}
  >
    <RowTitle primary={title} secondary={description} />
  </ListRow>
);

/** A section of label · value rows. */
export const Fields = ({ title, n = 4 }: { title: string; n?: number }) => (
  <SheetSection title={title}>
    <SheetFields>
      {Array.from({ length: n }, (_, i) => (
        <SheetField key={i} label={`Field ${String(i + 1)}`}>
          {DUMMY}
        </SheetField>
      ))}
    </SheetFields>
  </SheetSection>
);

/** A section of rows. */
export const Rows = ({ title, n = 3, from = 1 }: { title: string; n?: number; from?: number }) => (
  <SheetSection title={title}>
    <List>
      {Array.from({ length: n }, (_, i) => (
        <Row key={i} title={`Row ${String(from + i)}`} menu />
      ))}
    </List>
  </SheetSection>
);

/* ── Tab 3: the module rows (the agent drawer's Modules tab, 2026-11-10 - "for tab 3 show this kind of UI") ──────
 * One card a module, four columns alike on every row so the cards read down like a table (Modules.tsx, agentDrawer.css
 * .afm-modcard): the name with «Core» · the health as a dot in the state's colour and its word · the enablement - a
 * core module's lock and «Always on», an optional one's small switch with «Enabled» / «Disabled» as its label · «View
 * details →», the library ghost button, opening the item's page. 56 high, 12 · 16 inside, a 12 corner, the cards 8
 * apart. In the 480 drawer the row folds: the name and View on the first line, health and enablement under them. */

type ModuleState = 'healthy' | 'degraded' | 'off';
const MODULE_ROWS: readonly { item: Item; core: boolean; state: ModuleState }[] = [
  { item: 'Item 1', core: true, state: 'degraded' },
  { item: 'Item 2', core: true, state: 'healthy' },
  { item: 'Item 3', core: false, state: 'healthy' },
  { item: 'Item 4', core: false, state: 'off' },
];
const HEALTH: Record<ModuleState, { word: string; ink: string; dot: string }> = {
  healthy: {
    word: 'Healthy',
    ink: 'mdt-text-neutral-90',
    dot: 'mdt-bg-[var(--mdt-badge-success-dot)]',
  },
  degraded: {
    word: 'Degraded',
    ink: 'mdt-text-[var(--mdt-badge-warning-ink)]',
    dot: 'mdt-bg-[var(--mdt-badge-warning-dot)]',
  },
  off: {
    word: 'Not collecting',
    ink: 'mdt-text-neutral-50',
    dot: 'mdt-bg-[var(--mdt-badge-neutral-dot)]',
  },
};

const ModuleRow = ({
  item,
  core,
  state: initial,
  folded,
  onOpen,
}: {
  item: Item;
  core: boolean;
  state: ModuleState;
  folded: boolean;
  onOpen: (item: Item) => void;
}) => {
  const [on, setOn] = useState(initial !== 'off');
  const state: ModuleState = core
    ? initial
    : on
      ? initial === 'off'
        ? 'healthy'
        : initial
      : 'off';
  const health = HEALTH[state];
  const sid = `module-switch-${item.replace(/\s+/g, '-').toLowerCase()}`;
  const name = (
    <span className="mdt-inline-flex mdt-min-w-0 mdt-items-center mdt-gap-space-200">
      <span className="mdt-truncate mdt-text-size-body-large mdt-font-medium mdt-leading-500 mdt-text-neutral-130">
        {item}
      </span>
      {core && (
        <Badge size="sm" tone="neutral" shape="square">
          Core
        </Badge>
      )}
    </span>
  );
  const healthCell = (
    <span
      data-state={state}
      className={`mdt-inline-flex mdt-min-w-0 mdt-items-center mdt-gap-space-200 mdt-whitespace-nowrap mdt-text-size-body mdt-leading-500 ${health.ink}`}
    >
      <span aria-hidden className={`mdt-size-2 mdt-shrink-0 mdt-rounded-full ${health.dot}`} />
      {health.word}
    </span>
  );
  const enable = core ? (
    <span className="-mdt-ml-space-100 mdt-inline-flex mdt-min-h-7 mdt-items-center mdt-gap-space-200 mdt-whitespace-nowrap mdt-rounded-md mdt-px-space-100 mdt-text-size-body-small mdt-font-medium mdt-leading-400 mdt-text-neutral-50">
      <Icon name="lock" size={14} aria-hidden />
      Always on
    </span>
  ) : (
    <span className="-mdt-ml-space-100 mdt-inline-flex mdt-min-h-7 mdt-items-center mdt-gap-space-200 mdt-whitespace-nowrap mdt-rounded-md mdt-px-space-100 mdt-text-size-body-small mdt-font-medium mdt-leading-400 mdt-text-neutral-90">
      <MotadataSwitch
        id={sid}
        size="sm"
        checked={on}
        aria-label={`${on ? 'Enabled' : 'Disabled'} - ${item}`}
        onCheckedChange={setOn}
      />
      <label htmlFor={sid} className="mdt-cursor-pointer mdt-select-none">
        {on ? 'Enabled' : 'Disabled'}
      </label>
    </span>
  );
  const view = (
    <span className="mdt-inline-flex mdt-justify-self-end">
      <Button
        size="sm"
        variant="ghost"
        ariaLabel={`View ${item} details`}
        className="[&_svg]:mdt-transition-transform [&_svg]:mdt-duration-[120ms] hover:[&_svg]:mdt-translate-x-0.5"
        rightIcon={<Icon name="arrow-right" size={16} aria-hidden />}
        onClick={() => {
          onOpen(item);
        }}
      >
        View details
      </Button>
    </span>
  );
  return (
    <li
      data-slot="module-row"
      className={cn(
        'mdt-grid mdt-min-h-14 mdt-items-center mdt-gap-x-space-400 mdt-gap-y-space-150 mdt-rounded-xl mdt-border mdt-border-divider mdt-bg-background mdt-px-space-400 mdt-py-space-300',
        folded
          ? 'mdt-grid-cols-[minmax(0,1fr)_148px]'
          : 'mdt-grid-cols-[minmax(0,1fr)_120px_168px_128px]'
      )}
    >
      {folded ? (
        <>
          {name}
          {view}
          {healthCell}
          {enable}
        </>
      ) : (
        <>
          {name}
          {healthCell}
          {enable}
          {view}
        </>
      )}
    </li>
  );
};

/** Tab 3's items as the agent drawer's module rows, each with a page of its own: the ⇅ page. */
export const ModuleRows = ({ onOpen }: { onOpen: (item: Item) => void }) => {
  const { size } = useContext(SheetFrameContext);
  return (
    <ul
      className="mdt-m-space-0 mdt-flex mdt-list-none mdt-flex-col mdt-gap-space-200 mdt-p-space-0"
      aria-label="Modules"
    >
      {MODULE_ROWS.map((row) => (
        <ModuleRow key={row.item} {...row} folded={size === 'sm'} onOpen={onOpen} />
      ))}
    </ul>
  );
};

const COLUMN_WIDTHS = [160, 120, 200];

/** A table of dummy rows. */
export const DummyTable = ({ rows = 10, label = 'Table' }: { rows?: number; label?: string }) => (
  <Table label={label}>
    <TableViewport tableWidth={COLUMN_WIDTHS.reduce((a, b) => a + b, 0)}>
      <TableColGroup widths={COLUMN_WIDTHS} tail={0} />
      <TableHeader>
        <tr>
          <TableHead columnKey="c1" label="Column 1" width={160} />
          <TableHead columnKey="c2" label="Column 2" width={120} />
          <TableHead columnKey="c3" label="Column 3" width={200} />
        </tr>
      </TableHeader>
      <TableBody>
        {Array.from({ length: rows }, (_, i) => (
          <TableRow key={i}>
            <TableCell>Row {i + 1}</TableCell>
            <TableCell>{DUMMY}</TableCell>
            <TableCell>
              <span className="mdt-text-faint">{DUMMY}</span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </TableViewport>
  </Table>
);

/** One tab's content: its own KPI cards when asked, then its sections. */
export const TabContent = ({
  tab,
  kpis,
  onOpenItem,
}: {
  tab: string;
  kpis: boolean;
  onOpenItem: (item: Item) => void;
}) => {
  switch (tab) {
    case 'tab-2':
      return (
        <>
          <Banner tone="success" title="Status banner" description={DUMMY} />
          <SheetSection className="mdt-mt-space-500" title="Section 1">
            <List>
              {ITEMS.slice(0, 3).map((item, i) => (
                <Row
                  key={item}
                  icon={i === 0 ? 'alert-triangle' : 'check'}
                  tone={i === 0 ? 'amber' : 'green'}
                  title={item}
                  onClick={() => {
                    onOpenItem(item);
                  }}
                />
              ))}
            </List>
          </SheetSection>
          <Fields title="Section 2" n={3} />
        </>
      );
    case 'tab-3':
      return (
        <>
          {kpis && <KpiRow n={3} />}
          <ModuleRows onOpen={onOpenItem} />
        </>
      );
    case 'tab-4':
      return (
        <>
          {kpis && <KpiRow n={3} />}
          <SheetSection title="Section 1">
            <Input
              type="search"
              aria-label="Search"
              placeholder="Search"
              startAdornment={<Icon name="search" size="sm" aria-hidden />}
            />
            <DummyTable />
          </SheetSection>
        </>
      );
    default:
      return (
        <>
          {kpis && <KpiRow n={4} />}
          <Fields title="Section 1" />
          <Rows title="Section 2" />
        </>
      );
  }
};

/** The record without tabs: three sections in one scroller. */
export const ContentBody = ({ onOpenItem }: { onOpenItem: (item: Item) => void }) => (
  <>
    <Fields title="Section 1" />
    <SheetSection title="Section 2">
      <List>
        {ITEMS.map((item, i) => (
          <Row
            key={item}
            icon={i === 0 ? 'alert-triangle' : 'check'}
            tone={i === 0 ? 'amber' : 'green'}
            title={item}
            onClick={() => {
              onOpenItem(item);
            }}
          />
        ))}
      </List>
    </SheetSection>
    <Rows title="Section 3" />
  </>
);
