import type { Meta, StoryObj } from '@storybook/react-vite';
import { useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { BannerStack } from '../BannerStack';
import type { BannerStackItem } from '../BannerStack';
import { Breadcrumb } from '../Breadcrumb';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { Input } from '../Input';
import { Stepper } from '../Stepper';
import { Tabs, TabsList, TabsTrigger } from '../Tabs';
import {
  SheetBand,
  SheetBody,
  SheetFooter,
  SheetFrameContext,
  SheetHeader,
  SheetTitle,
} from './Sheet';
import { RowList, Row, RowTitle } from '../RowList';
import { SheetNavigation, SheetPage, useSheetNavigation } from './SheetNavigation';
import { SheetField, SheetFields, SheetIdentity, SheetSection } from './SheetParts';
import type { SheetSize } from './Sheet.types';
import { DrawerStage, insetFor, useStage } from './stories/stage';
import type { DrawerKind } from './stories/stage';

/* THE SIDE DRAWER'S STRUCTURE (Nikhil, 2026-11-12: "in foundation add side drawer structure where
 * we will define the structure and behaviour (take reference from page structure)"). The page
 * beside Foundation / Page structure: where a drawer's sections go and how they behave, drawn
 * with the real frame - Sheet's header, band, body and footer, the Tabs strip, the Stepper, the
 * BannerStack, SheetNavigation - and flat blanks for everything a product would put in them.
 * What the sections look like is New Components / Side Drawer. */

/* ────────────────────────────────────────────────────────────
 * Wireframe blanks - the Page structure page's own.
 *
 * NOT the Skeleton component: Skeleton pulses, because it means "this content
 * is on its way". Nothing here is loading - these stories are about where
 * things sit and how they behave, so the blanks are one flat neutral and hold
 * still. Real names and numbers would only invite you to read them.
 * ──────────────────────────────────────────────────────────── */
const Blank = ({ w, h = 8, r = 4 }: { w: number; h?: number; r?: number }): ReactNode => (
  <span
    className="mdt-block mdt-max-w-full mdt-flex-none mdt-bg-muted"
    style={{ width: w, height: h, borderRadius: r }}
  />
);

/** A blank centred on the 20 line a row of words stands on, so the rows keep their true pitch. */
const Line = ({ w, h }: { w: number; h?: number }): ReactNode => (
  <span className="mdt-flex mdt-h-5 mdt-items-center">
    <Blank w={w} {...(h === undefined ? {} : { h })} />
  </span>
);

const LABEL_W = [72, 96, 64, 88] as const;
const VALUE_W = [148, 112, 176, 96] as const;
const TITLE_W = [104, 132, 88, 120] as const;
const LINE_W = [176, 148, 196, 132] as const;

/** A section of label · value rows: the real SheetSection and SheetField, the words blank. */
const FieldsBlank = ({ title, rows = 4 }: { title: string; rows?: number }): ReactNode => (
  <SheetSection title={title}>
    <SheetFields>
      {Array.from({ length: rows }, (_, i) => (
        <SheetField key={`f${String(i)}`} label={<Line w={LABEL_W[i % 4] ?? 72} />}>
          <Line w={VALUE_W[i % 4] ?? 120} />
        </SheetField>
      ))}
    </SheetFields>
  </SheetSection>
);

/** A section holding a list: the library's RowList, one bordered container with a line between rows. */
const ListBlank = ({ title, rows = 3 }: { title: string; rows?: number }): ReactNode => (
  <SheetSection title={title}>
    <RowList>
      {Array.from({ length: rows }, (_, i) => (
        <Row key={`r${String(i)}`} leading={<Blank w={32} h={32} r={8} />}>
          <RowTitle
            primary={<Blank w={TITLE_W[i % 4] ?? 104} h={9} />}
            secondary={<Blank w={LINE_W[i % 4] ?? 160} h={7} />}
          />
        </Row>
      ))}
    </RowList>
  </SheetSection>
);

/**
 * A tab's KPI cards: one quiet group on the secondary fill, its segments split by hairlines -
 * four in a row, and two rows of two in the 480 drawer.
 */
const KpiBlank = (): ReactNode => {
  const { size } = useContext(SheetFrameContext);
  const folded = size === 'sm';
  return (
    <div
      data-slot="kpi-blank"
      className={cn(
        'mdt-grid mdt-overflow-hidden mdt-rounded-xl mdt-bg-secondary',
        folded ? 'mdt-grid-cols-2' : 'mdt-grid-cols-4'
      )}
    >
      {[
        [48, 34],
        [60, 28],
        [44, 40],
        [56, 30],
      ].map(([label, value], i) => (
        <div
          key={String(label)}
          className={cn(
            'mdt-border-divider mdt-px-space-400 mdt-py-space-350',
            folded ? i % 2 === 1 && 'mdt-border-l' : i > 0 && 'mdt-border-l',
            folded && i > 1 && 'mdt-border-t'
          )}
        >
          <Blank w={label ?? 48} h={7} />
          <span className="mdt-mt-space-250 mdt-block">
            <Blank w={value ?? 32} h={12} />
          </span>
        </div>
      ))}
    </div>
  );
};

/** One form field: a label and a 32 control. */
const InputBlank = ({ w }: { w: number }): ReactNode => (
  <div className="mdt-flex mdt-flex-col mdt-gap-space-150">
    <Line w={w} />
    <span className="mdt-block mdt-h-8 mdt-rounded-lg mdt-border mdt-border-neutral-30" />
  </div>
);

/** A section of a form. */
const FormBlank = ({ title, fields = 3 }: { title: string; fields?: number }): ReactNode => (
  <SheetSection title={title}>
    <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
      {Array.from({ length: fields }, (_, i) => (
        <InputBlank key={`i${String(i)}`} w={LABEL_W[i % 4] ?? 72} />
      ))}
    </div>
  </SheetSection>
);

/** The empty state fills the body and nothing more. */
const EmptyBlank = (): ReactNode => (
  <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-300 mdt-px-space-500 mdt-py-14">
    <span className="mdt-size-11 mdt-rounded-[10px] mdt-border-2 mdt-border-dashed mdt-border-neutral-30" />
    <Blank w={168} h={10} />
    <Blank w={232} />
  </div>
);

/**
 * The header section: the real SheetIdentity - a 56 mark, the name, a pill for its state, the
 * meta line - with the record's one action and ⋯ at the right. `flush` is the identity straight
 * over the content (no tab strip under it): the body's own 20 is the gap.
 */
const IdentityBlank = ({
  flush = false,
  figures = false,
}: {
  flush?: boolean;
  figures?: boolean;
}): ReactNode => (
  <SheetBand hairline={false}>
    <SheetIdentity
      className={flush ? 'mdt-pb-space-0 mdt-pt-space-400' : 'mdt-pb-space-500 mdt-pt-space-400'}
      mark={<Blank w={56} h={56} r={12} />}
      name="Record name"
      status={<Blank w={52} h={18} r={999} />}
      lines={[<Line key="meta" w={236} />]}
      actions={
        <>
          <Button variant="outline">Action</Button>
          <Button
            variant="outline"
            iconOnly
            ariaLabel="More actions"
            leftIcon={<Icon name="more-horizontal" aria-hidden />}
          />
        </>
      }
    >
      {figures && <KpiBlank />}
    </SheetIdentity>
  </SheetBand>
);

const TABS = ['Tab 1', 'Tab 2', 'Tab 3', 'Tab 4'] as const;
const FIRST_TAB: string = TABS[0];

/** The tab strip: the library's underline list, 48 tall, its line on the drawer's own. */
const TabStrip = ({
  value,
  onValueChange,
}: {
  value: string;
  onValueChange: (value: string) => void;
}): ReactNode => (
  <Tabs value={value} onValueChange={onValueChange}>
    <TabsList type="underline" hairline className="mdt-h-12">
      {TABS.map((tab) => (
        <TabsTrigger key={tab} value={tab}>
          {tab}
        </TabsTrigger>
      ))}
    </TabsList>
  </Tabs>
);

/** What each tab holds: a full one, a long one, a short one and an empty one. */
const TabBody = ({ tab }: { tab: string }): ReactNode => {
  switch (tab) {
    case 'Tab 2':
      return <ListBlank title="Section 1" rows={12} />;
    case 'Tab 3':
      return <FieldsBlank title="Section 1" rows={2} />;
    case 'Tab 4':
      return <EmptyBlank />;
    default:
      return (
        <>
          <div className="mdt-mb-space-500">
            <KpiBlank />
          </div>
          <FieldsBlank title="Section 1" />
          <ListBlank title="Section 2" rows={4} />
          <FieldsBlank title="Section 3" rows={3} />
        </>
      );
  }
};

const notice = (n: number, tone: BannerStackItem['tone']): BannerStackItem => ({
  id: `notice-${String(n)}`,
  tone,
  title: `Standing notice ${String(n)}`,
  description: 'What is true, then what it costs.',
});

/* ── the stage ────────────────────────────────────────────────────────────────────────────── */

interface FrameProps {
  /** @default 'lg' for a record, 'md' for a task */
  size?: SheetSize;
  height?: number;
  note?: string;
  children: ReactNode;
}

/** A drawer open on a mock page at true size, on the inset its kind takes. */
const Frame = ({
  kind,
  size,
  height,
  note,
  children,
}: FrameProps & { kind: DrawerKind; size: SheetSize }): ReactNode => (
  <DrawerStage
    size={size}
    inset={insetFor(size, kind)}
    {...(height === undefined ? {} : { height })}
    {...(note === undefined ? {} : { note })}
  >
    {children}
  </DrawerStage>
);

/** A record: a view, its tabs, its lists. 720 unless told otherwise, inset 20. */
const RecordDrawer = ({ size = 'lg', ...rest }: FrameProps): ReactNode => (
  <Frame kind="record" size={size} {...rest} />
);

/** A task: a form, a stepper, a decision. 560 unless told otherwise, inset 24. */
const TaskDrawer = ({ size = 'md', ...rest }: FrameProps): ReactNode => (
  <Frame kind="task" size={size} {...rest} />
);

/* ── the drawers ──────────────────────────────────────────────────────────────────────────── */

const WholeStack = ({ long = false }: { long?: boolean }): ReactNode => {
  const [tab, setTab] = useState(FIRST_TAB);
  return (
    <>
      <SheetHeader>
        <SheetTitle>Record details</SheetTitle>
      </SheetHeader>
      <SheetBody
        lead={
          <>
            {!long && <BannerStack rotate={10000} label="Notices" items={[notice(1, 'warning')]} />}
            <IdentityBlank />
          </>
        }
        tabs={<TabStrip value={tab} onValueChange={setTab} />}
        tab={tab}
      >
        <TabBody tab={tab} />
        {long && tab === FIRST_TAB && (
          <>
            <ListBlank title="Section 4" rows={6} />
            <FieldsBlank title="Section 5" rows={5} />
          </>
        )}
      </SheetBody>
    </>
  );
};

const Plain = (): ReactNode => (
  <>
    <SheetHeader>
      <SheetTitle>Record details</SheetTitle>
    </SheetHeader>
    <SheetBody>
      <FieldsBlank title="Section 1" />
      <ListBlank title="Section 2" rows={3} />
      <FieldsBlank title="Section 3" rows={3} />
    </SheetBody>
  </>
);

const WithIdentity = (): ReactNode => (
  <>
    <SheetHeader>
      <SheetTitle>Record details</SheetTitle>
    </SheetHeader>
    <SheetBody lead={<IdentityBlank flush figures />}>
      <FieldsBlank title="Section 1" />
      <ListBlank title="Section 2" rows={4} />
      <FieldsBlank title="Section 3" rows={3} />
    </SheetBody>
  </>
);

const WithTabs = ({ empty = false }: { empty?: boolean }): ReactNode => {
  const [tab, setTab] = useState(empty ? 'Tab 4' : FIRST_TAB);
  return (
    <>
      <SheetHeader>
        <SheetTitle>Record details</SheetTitle>
      </SheetHeader>
      <SheetBody
        lead={<IdentityBlank />}
        tabs={<TabStrip value={tab} onValueChange={setTab} />}
        tab={tab}
      >
        <TabBody tab={tab} />
      </SheetBody>
    </>
  );
};

const WithNotices = (): ReactNode => (
  <>
    <SheetHeader>
      <SheetTitle>Record details</SheetTitle>
    </SheetHeader>
    <SheetBody
      lead={
        <>
          <BannerStack
            rotate={10000}
            label="Notices"
            items={[notice(1, 'danger'), notice(2, 'warning'), notice(3, 'info')]}
          />
          <IdentityBlank flush />
        </>
      }
    >
      <FieldsBlank title="Section 1" />
      <ListBlank title="Section 2" rows={5} />
      <FieldsBlank title="Section 3" rows={3} />
    </SheetBody>
  </>
);

const TaskForm = (): ReactNode => {
  const stage = useStage();
  return (
    <>
      <SheetHeader>
        <SheetTitle>Edit record</SheetTitle>
      </SheetHeader>
      <SheetBody>
        <FormBlank title="Section 1" fields={3} />
        <FormBlank title="Section 2" fields={4} />
        <FormBlank title="Section 3" fields={2} />
      </SheetBody>
      <SheetFooter
        start={
          <Button variant="ghost" onClick={stage.close}>
            Cancel
          </Button>
        }
      >
        <Button>Save changes</Button>
      </SheetFooter>
    </>
  );
};

const STEPS = [{ label: 'Step 1' }, { label: 'Step 2' }, { label: 'Step 3' }] as const;
const LAST_STEP = STEPS.length - 1;
const STEP_FIELDS = [4, 7, 2] as const;

const Wizard = (): ReactNode => {
  const stage = useStage();
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const go = (index: number): void => {
    setStep(index);
    setReached((r) => Math.max(r, index));
  };
  return (
    <>
      <SheetHeader>
        <SheetTitle>Multi-step task</SheetTitle>
      </SheetHeader>
      <SheetBand>
        <div className="mdt-py-space-300">
          <Stepper
            layout="underline"
            current={step}
            reached={reached}
            steps={STEPS}
            aria-label="Steps"
            onStepSelect={go}
          />
        </div>
      </SheetBand>
      <SheetBody>
        <FormBlank title={`Step ${String(step + 1)}`} fields={STEP_FIELDS[step] ?? 3} />
      </SheetBody>
      <SheetFooter
        start={
          <Button variant="ghost" onClick={stage.close}>
            Cancel
          </Button>
        }
      >
        {step > 0 && (
          <Button
            variant="outline"
            onClick={() => {
              go(step - 1);
            }}
          >
            Back
          </Button>
        )}
        {step < LAST_STEP ? (
          <Button
            onClick={() => {
              go(step + 1);
            }}
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={() => {
              stage.toast('Finished');
              stage.close();
            }}
          >
            Finish
          </Button>
        )}
      </SheetFooter>
    </>
  );
};

/* ── pages inside one drawer ──────────────────────────────────────────────────────────────── */

const ROWS = Array.from({ length: 12 }, (_, i) => `Row ${String(i + 1)}`);
const SUB_ROWS = ['Sub-row 1', 'Sub-row 2', 'Sub-row 3'] as const;

const words = (node: ReactNode): string => (typeof node === 'string' ? node : '');

/**
 * The title row: the drawer's name on the first page; on a page, the trail from the tab the page
 * sits under - «‹ | Tab 1 › Row 3». ‹ goes one step up, every step before the last goes to its
 * own level, and the last is where you are.
 */
const PageTitle = ({ tab }: { tab: string }): ReactNode => {
  const { stack, depth, back, backTo } = useSheetNavigation();
  if (depth === 0) return <>Record details</>;
  const steps: { id: string; label: ReactNode }[] = [
    { id: 'tab', label: tab },
    ...stack.slice(1).map((entry) => ({ id: entry.id, label: entry.title })),
  ];
  const before = words(steps[steps.length - 2]?.label);
  return (
    <Breadcrumb
      variant="drawer"
      aria-label={steps.map((s) => words(s.label)).join(' › ')}
      onBack={() => {
        back();
      }}
      {...(before === '' ? {} : { backLabel: `Back to ${before}` })}
      items={steps.map((step, index) => ({
        ...step,
        onSelect: () => {
          backTo(index);
        },
      }))}
    />
  );
};

const RootPage = ({ tab, onTab }: { tab: string; onTab: (tab: string) => void }): ReactNode => {
  const { push } = useSheetNavigation();
  return (
    <SheetBody
      lead={<IdentityBlank />}
      tabs={<TabStrip value={tab} onValueChange={onTab} />}
      tab={tab}
    >
      {tab === FIRST_TAB ? (
        <SheetSection title="Section 1" hint="Open a row: it is a page of this drawer.">
          <RowList>
            {ROWS.map((row, i) => (
              <Row
                key={row}
                leading={<Blank w={32} h={32} r={8} />}
                onClick={() => {
                  push({ id: 'row', title: row });
                }}
              >
                <RowTitle primary={row} secondary={<Blank w={LINE_W[i % 4] ?? 160} h={7} />} />
              </Row>
            ))}
          </RowList>
        </SheetSection>
      ) : (
        <TabBody tab={tab} />
      )}
    </SheetBody>
  );
};

const RowPage = (): ReactNode => {
  const { push } = useSheetNavigation();
  return (
    <SheetBody>
      <FieldsBlank title="Section 1" rows={3} />
      <SheetSection title="Section 2" hint="One level deeper: the trail grows by a step.">
        <RowList>
          {SUB_ROWS.map((sub, i) => (
            <Row
              key={sub}
              leading={<Blank w={32} h={32} r={8} />}
              onClick={() => {
                push({ id: 'sub', title: sub });
              }}
            >
              <RowTitle primary={sub} secondary={<Blank w={LINE_W[i % 4] ?? 160} h={7} />} />
            </Row>
          ))}
        </RowList>
      </SheetSection>
    </SheetBody>
  );
};

const SubRowPage = (): ReactNode => (
  <SheetBody>
    <FieldsBlank title="Section 1" rows={5} />
    <ListBlank title="Section 2" rows={3} />
  </SheetBody>
);

const Pages = (): ReactNode => {
  const [tab, setTab] = useState(FIRST_TAB);
  return (
    <SheetNavigation root={{ id: 'root', title: 'Record details' }}>
      <SheetHeader>
        <SheetTitle>
          <PageTitle tab={tab} />
        </SheetTitle>
      </SheetHeader>
      <SheetPage id="root">
        <RootPage tab={tab} onTab={setTab} />
      </SheetPage>
      <SheetPage id="row">
        <RowPage />
      </SheetPage>
      <SheetPage id="sub">
        <SubRowPage />
      </SheetPage>
    </SheetNavigation>
  );
};

/* ── closing ──────────────────────────────────────────────────────────────────────────────── */

const SAVED = 'Dummy text';

const Draft = (): ReactNode => {
  const stage = useStage();
  const [value, setValue] = useState(SAVED);
  const dirty = value !== SAVED;

  /* ✕, Escape and the scrim ask the drawer first while the draft has changed */
  useEffect(() => {
    stage.setGuard(() => !dirty);
    return () => {
      stage.setGuard(null);
    };
  }, [stage, dirty]);

  const cancel = (): void => {
    if (!dirty) {
      stage.close();
      return;
    }
    stage.confirm({
      title: 'Discard unsaved changes?',
      text: 'What you changed here is not saved yet.',
      confirmLabel: 'Discard',
      tone: 'destructive',
      onConfirm: stage.close,
    });
  };

  return (
    <>
      <SheetHeader>
        <SheetTitle>Edit record</SheetTitle>
      </SheetHeader>
      <SheetBody>
        <SheetSection title="Section 1">
          <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
            <Input
              label="Field 1"
              value={value}
              helperText="Change this, then press ✕, Escape, the scrim or Cancel."
              onChange={(event) => {
                setValue(event.target.value);
              }}
            />
            <InputBlank w={96} />
            <InputBlank w={64} />
          </div>
        </SheetSection>
      </SheetBody>
      <SheetFooter
        start={
          <Button variant="ghost" onClick={cancel}>
            Cancel
          </Button>
        }
      >
        <Button
          disabled={!dirty}
          onClick={() => {
            stage.toast('Saved');
            stage.close();
          }}
        >
          Save changes
        </Button>
      </SheetFooter>
    </>
  );
};

/* ── the page ─────────────────────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: 'Foundation/Side drawer structure',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          '**Behaviour reference — Claude artifacts:** [Side Drawer Spec](https://claude.ai/artifact/XNccdioxerNNMHzFqqDQsX), the four sections and their variants as they were decided, and the [Side Drawer Census](https://claude.ai/artifact/UaqTqQjLS7eNTJE5N4yv61), every drawer of the console sorted into families with live replicas. Open them to see how a drawer is meant to behave — they are what these parts were designed from.',
          '',
          'The default side drawer of the console, and the layer above the components:',
          'where things go and how they behave, rather than what they look like. What the sections',
          'look like is **New Components / Side Drawer**.',
          '',
          'A drawer is a panel on the right edge of the view, as tall as the view, over a scrim (the ink',
          'at 25%). It attends to the page under it: the page stays where it was, and closing the drawer',
          'returns you to it. Inside, **two rows never move — the header and, on a task, the footer — and',
          'everything between them is one scroller.** Sections are optional; their order is not.',
          '',
          '| Section | Part | What it holds | Height | Behaviour |',
          '| --- | --- | --- | --- | --- |',
          '| Header | `SheetHeader` · `SheetTitle` | The title — a name, a trail with ‹, a title that is a menu, or a trail ending in a switcher — and the ✕. Nothing else | 60 | Fixed |',
          "| Band | `SheetBand` | A task's stepper | 58 | Fixed, under the header |",
          "| Banners | `BannerStack` in the body's `lead` | Standing conditions on the record, edge to edge | content | Scroll away |",
          "| Header section | `SheetIdentity` (+ `SheetFigures`) in the body's `lead` | The mark, the name, its state and meta line; the one action and ⋯; the record's figures | content | Scrolls away |",
          "| Tab strip | `Tabs` (underline) in the body's `tabs` | The record's tabs | 48 | Sticks to the top of the scroller |",
          '| Body | `SheetBody` | Sections, label rows, lists, tables, KPI cards, a form | fills | The one scroller |',
          '| Footer | `SheetFooter` | Tasks only: the escape (or a status line) left, the verbs right | 65 | Fixed |',
          '',
          '**Three widths, and a drawer keeps the one it opens with.** 480 (`sm`) for a decision or a',
          'short form; 560 (`md`) for most forms and short records; 720 (`lg`) for a record with tabs,',
          'tables or four KPI cards. The width does not change while the drawer is open — not between',
          'tabs, not between pages, not between steps. What reflows is the content, never the frame.',
          '',
          '**One inset per drawer, set by what the drawer is for.** 20 on a **record** — a view, its tabs,',
          'its lists — at every width. 24 on a **task** — a form, a stepper, a decision — and 20 at 480.',
          'The title, the tab strip, the body and the footer all stand on that one edge (`inset` on',
          '`SheetContent`); only the banners and the line under the tab strip run edge to edge.',
          '',
          '**The header is the title and the ✕, nothing else.** 60 tall, the title 14/600 on a 20 line.',
          "A record's verbs live in the header section — one action as an outline button, ⋯ for every",
          "other — and a task's verbs live in the footer. A verb never appears in two places.",
          '',
          '**One scroller.** Banners, the header section, the tab strip and the body share a single',
          'scroll (`SheetBody` with `lead` and `tabs`). The lead travels up under the header; the tab',
          'strip catches at the top of the scroller and holds; nothing else is ever pinned. A tabbed body',
          'is always tall enough for the strip to reach the top, and a tab switch keeps the strip where',
          'it is — the new tab starts at its top, the drawer does not jump back to the identity.',
          '',
          '**The lines.** Every hairline a drawer draws is neutral-20 — under the header, over the',
          "footer, between two sections. The line under the tab strip is the tabs' own neutral-30 and",
          'runs edge to edge, the strip sitting on it: one line, never two. A band holding the underline',
          "stepper draws no line of its own — the stepper's bars are the line.",
          '',
          '**The scrollbar** is a 10 bar, the thumb a neutral-20 pill with no track, where nothing pins.',
          'Where a tab strip pins, the bar is hidden.',
          '',
          '**Inside the body.** 20 above the first thing and 20 below the last. Sections',
          '(`SheetSection`) stand 22 apart on a hairline — never cards inside a drawer. A section heading',
          'is 14/600 with its one action at the right end; its content starts **8 under the heading when',
          'it is a list, a table or a card, 16 when label rows come first**; label · value rows',
          "(`SheetField`) are two halves, 18 apart. A tab's KPI cards are the first thing in its body.",
          '',
          '**A footer means a task.** A record has no footer. A form, a stepper, a decision or a review',
          'has one: the escape — Cancel, or a status line — on the left, the verbs on the right, the',
          'primary last. Save stays disabled until something has changed.',
          '',
          '**A drawer never opens another drawer.** A deeper view is a page of the same drawer',
          '(`SheetNavigation`): the body is replaced and the title becomes a trail — «‹ | Tab › Page» —',
          'that starts from the tab the page sits under. ‹ goes one step up; every step before the last',
          'is a way back too; the last step is where you are, and when the page has siblings it is the ⇅',
          'switcher. On a page only the title row stays: the header section and the tab strip belong to',
          'the level above, and going back returns that level as it was left, its scroll included. The',
          'one thing that may open over a drawer is a confirmation.',
          '',
          '**Closing.** ✕, Escape and the scrim close the whole drawer, from any page — never "back".',
          'A draft that has changed asks first («Discard unsaved changes?»). Escape inside a control that',
          'handles it — an open menu, a tags editor — stays with the control.',
          '',
          '**An empty state fills the body and nothing more.** The header section and the tab strip',
          'stay where they were, so the way out of the emptiness stays with them.',
          '',
          'Every drawer below is live at its true size on a mock page — scroll it, switch its tabs, close',
          'it. Content is drawn as flat blanks on purpose — not the `Skeleton` component, which pulses',
          'because it means "this is still loading". Nothing here is loading.',
        ].join('\n'),
      },
    },
  },
};

export default meta;
type Story = StoryObj;

/**
 * The default record drawer: the header, then one scroller holding a banner, the header section,
 * the tab strip and the tab's body. Scroll it — the banner and the identity travel up under the
 * header, the tab strip catches at the top and holds, and the body goes on under it. No footer:
 * a record has nothing to commit.
 */
export const TheWholeStack: Story = {
  render: () => (
    <RecordDrawer>
      <WholeStack />
    </RecordDrawer>
  ),
};

/**
 * The leanest drawer there is: the title row and one scroller of sections. Sections stand 22
 * apart on a hairline; a heading is 16 over label rows and 8 over a list.
 */
export const HeaderAndBody: Story = {
  render: () => (
    <RecordDrawer size="md">
      <Plain />
    </RecordDrawer>
  ),
};

/**
 * The header section is the record's identity: the mark, the name, a pill for its state, the meta
 * line — with the record's **one action** as an outline button and **⋯** for every other verb, and
 * its figures on the same ground when the record has numbers.
 *
 * It is the first thing in the scroller, not a second header: scroll, and it leaves with the
 * content. With no tab strip under it the body's own 20 is the gap to the first section.
 */
export const WithAHeaderSection: Story = {
  render: () => (
    <RecordDrawer>
      <WithIdentity />
    </RecordDrawer>
  ),
};

/**
 * A record with tabs: the strip is the last thing above the body, 48 tall, its first label on the
 * drawer's inset and its line running edge to edge.
 *
 * Switch tabs — Tab 2 is long, Tab 3 is two rows, Tab 4 is empty. The strip never moves when the
 * tab changes, and even the two-row tab can be scrolled until the strip reaches the top: a tabbed
 * body is always tall enough for the strip to pin.
 */
export const WithATabStrip: Story = {
  render: () => (
    <RecordDrawer>
      <WithTabs />
    </RecordDrawer>
  ),
};

/**
 * Scroll this one. Two things hold — the header, and the tab strip once it reaches the top of
 * the scroller — and the header section travels up underneath them. Nothing else in a drawer is
 * ever pinned, and where a strip pins the scrollbar is hidden.
 *
 * Now switch to Tab 2 while the strip is pinned: the strip stays where it is and the new tab
 * starts at its top. The drawer does not jump back to the identity.
 */
export const ScrollBehaviour: Story = {
  render: () => (
    <RecordDrawer>
      <WholeStack long />
    </RecordDrawer>
  ),
};

/**
 * Standing conditions on the record — a paused sync, a failed check — sit at the very top of the
 * scroller, edge to edge, above the header section. Several share one slot and take turns every
 * 10 seconds; point at the stack to fan them out.
 *
 * They scroll away with the content. A banner is never pinned, and never sits between the tab
 * strip and the body.
 */
export const WithBanners: Story = {
  render: () => (
    <RecordDrawer>
      <WithNotices />
    </RecordDrawer>
  ),
};

/**
 * The footer appears only when the drawer is a task. The escape stays on the left, the verbs on
 * the right, the primary last — and the body scrolls between a header and a footer that do not
 * move. A task stands on an inset of 24; this one is 560 wide.
 *
 * A record never has a footer, and a verb never appears in both the header section and the footer.
 */
export const ATaskHasAFooter: Story = {
  render: () => (
    <TaskDrawer>
      <TaskForm />
    </TaskDrawer>
  ),
};

/**
 * A task in steps carries its stepper in the band: fixed under the header, never in the scroller,
 * and with no line of its own — the underline stepper's bars are the line. Press Next: the body
 * changes, the frame does not, and the footer becomes Cancel · Back · Next.
 *
 * A band holds a stepper or nothing. A record's tabs are not a band — they live in the scroller.
 */
export const AStepperInTheBand: Story = {
  render: () => (
    <TaskDrawer>
      <Wizard />
    </TaskDrawer>
  ),
};

/**
 * A drawer never opens another drawer. Open a row: the body is replaced, and the title becomes
 * the trail «‹ | Tab 1 › Row 3», starting from the tab the page sits under. Open a sub-row and the
 * trail grows by a step.
 *
 * ‹ goes one step up. Every step before the last is a way back too — point at one. On a page only
 * the title row stays: the header section and the tab strip belong to the level above. Scroll the
 * list, open Row 10, come back: the list is where you left it.
 */
export const APageInsideTheDrawer: Story = {
  render: () => (
    <RecordDrawer>
      <Pages />
    </RecordDrawer>
  ),
};

/**
 * ✕, Escape and the scrim close the whole drawer, from any page — never "back". Close this one,
 * then open it again.
 *
 * Now change Field 1 first: Save wakes up, and ✕, Escape, the scrim and Cancel all ask before they
 * throw the draft away. The confirmation is the one thing that may open over a drawer.
 */
export const ClosingTheDrawer: Story = {
  render: () => (
    <TaskDrawer>
      <Draft />
    </TaskDrawer>
  ),
};

/**
 * The empty state fills the body and nothing more.
 *
 * The title, the header section and the tab strip all stay where they were. An empty state that
 * swallows the whole drawer is a defect — it takes away the tabs that would get someone out of it.
 */
export const AnEmptyBody: Story = {
  render: () => (
    <RecordDrawer>
      <WithTabs empty />
    </RecordDrawer>
  ),
};

/**
 * The same record at 480, 560 and 720. The frame does not change between them — the header, the
 * inset (20 on a record at every width) and the order of the sections are the same. What reflows
 * is the content: at 480 the identity's actions drop under the name and the KPI cards go two by
 * two.
 */
export const TheThreeWidths: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-800">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <RecordDrawer key={size} size={size} height={440}>
          <WithTabs />
        </RecordDrawer>
      ))}
    </div>
  ),
};
