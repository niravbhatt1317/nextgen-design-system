/* One drawer from its setup: header kind, header section kind, banners, body kind and size -
 * the Side Drawer spec's builder, composed from the library's parts on the stories' stage. */
import { useState } from 'react';
import type { ReactNode } from 'react';
import { BannerStack } from '../../BannerStack';
import { Breadcrumb } from '../../Breadcrumb';
import { Icon } from '../../Icon';
import { SheetBand, SheetBody, SheetHeader, SheetTitle } from '../Sheet';
import { SheetNavigation, SheetPage, useSheetNavigation } from '../SheetNavigation';
import { SheetSwitcher } from '../SheetSwitcher';
import { SheetTitleMenu } from '../SheetTitleMenu';
import { AttributeBody, ChoiceBody, DecisionBody, FormBody, ListBody, StepperBody } from './bodies';
import { DecisionPage, ItemPage, RowPage, SubRowPage, trailFor } from './pages';
import {
  ContentBody,
  DrawerTabs,
  FIELD_TYPES,
  FIELD_TYPE_NAMES,
  ITEMS,
  RECORDS,
  RecordIdentity,
  TabContent,
  asItems,
  recordFigures,
  recordNotices,
} from './record';
import type { Item, NoticeCount } from './record';
import { DrawerStage, SIZE_PX, insetFor, useStage } from './stage';
import type { DrawerKind } from './stage';

export type HeaderKind = 'text' | 'crumbs' | 'dropdown' | 'crumbs+dropdown';
export type SectionKind = 'identity' | 'figures' | 'none';
export type BodyKind =
  | 'content'
  | 'tabs'
  | 'tabsKpis'
  | 'form'
  | 'attribute'
  | 'choice'
  | 'stepper'
  | 'list'
  | 'decision';
export type Width = 480 | 560 | 720;

export interface DrawerConfig {
  size: Width;
  header: HeaderKind;
  section: SectionKind;
  banners: NoticeCount;
  body: BodyKind;
  /** Counts on the tabs. */
  tabCounts?: boolean;
  /** The hairline between sections: on for a profile drawer, off for an object drawer. */
  dividers?: boolean;
}

export const HEADERS: Record<HeaderKind, string> = {
  text: 'Text',
  crumbs: 'Breadcrumbs',
  dropdown: 'Dropdown',
  'crumbs+dropdown': 'Breadcrumbs + dropdown',
};
export const SECTIONS: Record<SectionKind, string> = {
  identity: 'Identity',
  figures: 'Identity + figures',
  none: 'None',
};
export const BODIES: Record<BodyKind, string> = {
  content: 'Content',
  tabs: 'Tabs · content',
  tabsKpis: 'Tabs · KPIs · content',
  form: 'Form',
  attribute: 'Settings form',
  choice: 'Choice form',
  stepper: 'Stepper',
  list: 'List with pages',
  decision: 'Decision',
};
/** The title row's words, by body; a record is titled by its name, an attribute by its type. */
const DECISION = 'Delete record';
export const TITLES: Partial<Record<BodyKind, string>> = {
  form: 'Edit record',
  choice: 'Add department',
  stepper: 'Multi-step task',
  list: 'List',
  decision: DECISION,
};
/** What the footer holds follows the body. */
export const FOOTERS: Partial<Record<BodyKind, string>> = {
  form: 'Cancel · Save changes',
  stepper: 'Cancel · Back · Next',
  decision: 'Cancel · Delete record',
  attribute: 'Cancel · Create attribute',
  choice: 'Cancel · Add department',
};

interface DrawerState {
  name: string;
  type: string;
  held: boolean;
  tab: string;
  item: Item;
  itemDirty: boolean;
  row: string;
  sub: string;
}

interface Inside {
  cfg: DrawerConfig;
  st: DrawerState;
  set: (patch: Partial<DrawerState>) => void;
}

const isRecord = (body: BodyKind): boolean =>
  body === 'content' || body === 'tabs' || body === 'tabsKpis';

/** A record and its lists are read (inset 20); everything else is a task with a footer (24). */
const kindOf = (body: BodyKind): DrawerKind =>
  isRecord(body) || body === 'list' ? 'record' : 'task';

/** What the title row says on the first page. */
export const titleOf = (cfg: DrawerConfig, st: { name: string; type: string }): string =>
  cfg.body === 'attribute' ? st.type : isRecord(cfg.body) ? st.name : (TITLES[cfg.body] ?? st.name);

/* ── the title row ────────────────────────────────────────────────────────────────────────── */

const HeaderWords = ({ cfg, st, set }: Inside) => {
  const stage = useStage();
  const { depth, current, back, backTo } = useSheetNavigation();
  const attr = cfg.body === 'attribute';
  const title = titleOf(cfg, st);

  if (depth > 0) {
    const itemCrumb = (
      <SheetSwitcher
        label="Item"
        count={false}
        items={asItems(ITEMS)}
        value={st.item}
        onValueChange={(next) => {
          const go = (): void => {
            set({ item: next as Item, itemDirty: false });
          };
          if (!st.itemDirty) {
            go();
            return;
          }
          stage.confirm({
            title: 'Discard unsaved changes?',
            text: 'What you changed here is not saved yet.',
            confirmLabel: 'Discard',
            tone: 'destructive',
            onConfirm: go,
          });
        }}
      />
    );
    /* ‹ goes one step up; every step before the last goes to its own page - the trail's last
     * step is the page showing, so a step i of n sits n-1-i pages above it */
    const trail = trailFor(current.id, { name: st.name, row: st.row, sub: st.sub, itemCrumb });
    return (
      <Breadcrumb
        variant="drawer"
        onBack={() => {
          back();
        }}
        items={trail.map((step, i) => ({
          ...step,
          onSelect: () => {
            backTo(depth - (trail.length - 1 - i));
          },
        }))}
      />
    );
  }

  const up = (): void => {
    stage.toast('‹ goes up one level - back to where this drawer was opened from');
  };
  const parent = attr ? 'Organization attributes' : 'Parent';

  switch (cfg.header) {
    case 'crumbs':
      return (
        <Breadcrumb
          variant="drawer"
          onBack={up}
          items={[
            { id: 'parent', label: parent, onSelect: up },
            { id: 'current', label: title },
          ]}
        />
      );
    case 'dropdown':
      return attr ? (
        <SheetTitleMenu
          label="Field type"
          value={st.type}
          onValueChange={(type) => {
            set({ type });
          }}
          options={FIELD_TYPES}
        />
      ) : (
        <SheetTitleMenu
          label="Record"
          value={st.name}
          onValueChange={(name) => {
            set({ name });
          }}
          options={RECORDS.map((r) => ({ value: r, label: r, icon: <Icon name="layers" /> }))}
          searchable={false}
        />
      );
    case 'crumbs+dropdown':
      return (
        <Breadcrumb
          variant="drawer"
          onBack={up}
          items={[
            { id: 'parent', label: parent, onSelect: up },
            {
              id: 'current',
              label: attr ? (
                <SheetSwitcher
                  label="Field type"
                  count={false}
                  items={asItems(FIELD_TYPE_NAMES)}
                  value={st.type}
                  onValueChange={(type) => {
                    set({ type });
                  }}
                />
              ) : (
                <SheetSwitcher
                  label="Record"
                  count={false}
                  items={asItems(RECORDS)}
                  value={st.name}
                  onValueChange={(name) => {
                    set({ name });
                  }}
                />
              ),
            },
          ]}
        />
      );
    default:
      return <>{title}</>;
  }
};

/* ── the first page ───────────────────────────────────────────────────────────────────────── */

const RootPage = ({ cfg, st, set }: Inside) => {
  const stage = useStage();
  const { push } = useSheetNavigation();
  const openItem = (item: Item): void => {
    set({ item, itemDirty: false });
    push({ id: 'item', title: item });
  };
  const openRow = (row: string): void => {
    set({ row });
    push({ id: 'row', title: row });
  };
  const openDecision = (): void => {
    push({ id: 'decision', title: DECISION });
  };

  const notices = recordNotices(cfg.banners, {
    openItem: () => {
      openItem('Item 1');
    },
    toast: stage.toast,
  });
  const lead: ReactNode =
    notices.length > 0 || cfg.section !== 'none' ? (
      <>
        {notices.length > 0 && <BannerStack rotate={10000} items={notices} label="Notices" />}
        {cfg.section !== 'none' && (
          <SheetBand hairline={false}>
            <RecordIdentity
              name={st.name}
              held={st.held}
              onHold={(held) => {
                set({ held });
              }}
              onDestroy={openDecision}
              stage={stage}
              below={cfg.body === 'tabs' || cfg.body === 'tabsKpis' ? 'tabs' : 'content'}
              figures={
                cfg.section === 'figures'
                  ? recordFigures(() => {
                      openItem('Item 1');
                    })
                  : undefined
              }
            />
          </SheetBand>
        )}
      </>
    ) : undefined;

  switch (cfg.body) {
    case 'tabs':
    case 'tabsKpis':
      return (
        <SheetBody
          lead={lead}
          tabs={
            <DrawerTabs
              value={st.tab}
              onValueChange={(tab) => {
                set({ tab });
              }}
              counts={cfg.tabCounts ?? false}
            />
          }
          tab={st.tab}
          dividers={cfg.dividers ?? true}
        >
          <TabContent tab={st.tab} kpis={cfg.body === 'tabsKpis'} onOpenItem={openItem} />
        </SheetBody>
      );
    case 'form':
      return <FormBody stage={stage} lead={lead} />;
    case 'attribute':
      return <AttributeBody type={st.type} stage={stage} lead={lead} />;
    case 'choice':
      return <ChoiceBody stage={stage} lead={lead} />;
    case 'stepper':
      return <StepperBody stage={stage} lead={lead} />;
    case 'list':
      return <ListBody lead={lead} onOpenRow={openRow} />;
    case 'decision':
      return <DecisionBody name={st.name} stage={stage} lead={lead} onCancel={stage.close} />;
    default:
      return (
        <SheetBody lead={lead} dividers={cfg.dividers ?? true}>
          <ContentBody onOpenItem={openItem} />
        </SheetBody>
      );
  }
};

/* ── the drawer ───────────────────────────────────────────────────────────────────────────── */

const FRESH: DrawerState = {
  name: RECORDS[0],
  type: 'Text',
  held: false,
  tab: 'tab-1',
  item: 'Item 1',
  itemDirty: false,
  row: 'Row 1',
  sub: 'Sub-row 1',
};

/** The drawer's content on its own, for a stage that already exists. */
export const ComposedInside = ({ cfg }: { cfg: DrawerConfig }) => {
  const stage = useStage();
  const [st, setSt] = useState<DrawerState>(FRESH);
  const set = (patch: Partial<DrawerState>): void => {
    setSt((s) => ({ ...s, ...patch }));
  };
  return (
    <SheetNavigation root={{ id: 'root', title: titleOf(cfg, st) }}>
      <SheetHeader>
        <SheetTitle>
          <HeaderWords cfg={cfg} st={st} set={set} />
        </SheetTitle>
      </SheetHeader>
      <SheetPage id="root">
        <RootPage cfg={cfg} st={st} set={set} />
      </SheetPage>
      <SheetPage id="item">
        <ItemPage
          item={st.item}
          dirty={st.itemDirty}
          onDirty={(itemDirty) => {
            set({ itemDirty });
          }}
          stage={stage}
        />
      </SheetPage>
      <SheetPage id="row">
        <RowPage
          stage={stage}
          onOpenSubRow={(sub) => {
            set({ sub });
          }}
        />
      </SheetPage>
      <SheetPage id="subrow">
        <SubRowPage sub={st.sub} />
      </SheetPage>
      <SheetPage id="decision">
        <DecisionPage name={st.name} stage={stage} />
      </SheetPage>
    </SheetNavigation>
  );
};

/** One drawer from its setup, open on the stage at true size. */
export const ComposedDrawer = ({
  height,
  note,
  ...cfg
}: DrawerConfig & { height?: number; note?: string }) => (
  <DrawerStage
    size={SIZE_PX[cfg.size]}
    inset={insetFor(SIZE_PX[cfg.size], kindOf(cfg.body))}
    {...(height === undefined ? {} : { height })}
    {...(note === undefined ? {} : { note })}
  >
    <ComposedInside cfg={cfg} />
  </DrawerStage>
);
