/* The pages inside the Side Drawer stories' drawer: an item (with the ⇅ switcher in its trail), a
 * row of the list, a sub-row, and the decision as a page. On a page only the title row stays; the
 * header section, banners and tabs belong to the record. Story material, not library code. */
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Badge } from '../../Badge';
import { Banner } from '../../Banner';
import { Button } from '../../Button';
import { CodeWell } from '../../CodeWell';
import { Icon } from '../../Icon';
import { IconTile } from '../../IconTile';
import { Input } from '../../Input';
import { SheetBody } from '../Sheet';
import { useSheetLeaveGuard, useSheetNavigation } from '../SheetNavigation';
import { SheetField, SheetFields, SheetIdentity, SheetSection } from '../SheetParts';
import { DecisionBody } from './bodies';
import { DUMMY, Fields, KpiRow, List, Row } from './record';
import type { Item } from './record';
import type { StageApi } from './stage';

/* ── the item page: ⇅ in the trail, its numbers, its settings ────────────────────────────── */

export interface ItemPageProps {
  item: Item;
  dirty: boolean;
  onDirty: (dirty: boolean) => void;
  stage: StageApi;
}

/** Editable fields; a change is a draft that goes to an approver. */
const Draft = ({ dirty, onDirty, stage }: Omit<ItemPageProps, 'item'>) => {
  const [generation, setGeneration] = useState(0);
  const reset = (): void => {
    onDirty(false);
    setGeneration((g) => g + 1);
  };
  return (
    <SheetSection title="Section 1" hint="Change a field, then press ‹">
      {dirty && (
        <Banner
          tone="info"
          description="Values changed. They go to an approver before they apply."
          actions={
            <>
              <Button variant="ghost" size="sm" onClick={reset}>
                Cancel
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  reset();
                  stage.toast('Sent for approval');
                }}
              >
                Submit
              </Button>
            </>
          }
        />
      )}
      <SheetFields key={generation}>
        {[1, 2, 3].map((n) => (
          <SheetField key={n} label={`Field ${String(n)}`} htmlFor={`item-field-${String(n)}`}>
            <Input
              id={`item-field-${String(n)}`}
              defaultValue={DUMMY}
              onChange={() => {
                onDirty(true);
              }}
            />
          </SheetField>
        ))}
      </SheetFields>
    </SheetSection>
  );
};

export const ItemPage = ({ item, dirty, onDirty, stage }: ItemPageProps) => {
  useSheetLeaveGuard((leave) => {
    if (!dirty) return true;
    stage.confirm({
      title: 'Discard unsaved changes?',
      text: 'What you changed here is not saved yet.',
      confirmLabel: 'Discard',
      tone: 'destructive',
      onConfirm: () => {
        onDirty(false);
        // goes where the person asked: one page up, or a step further back on the trail
        leave();
      },
    });
    return false;
  });
  return (
    <SheetBody>
      <KpiRow n={3} />
      {item === 'Item 1' ? (
        <Draft dirty={dirty} onDirty={onDirty} stage={stage} />
      ) : (
        <SheetSection
          title="Section 1"
          action={
            <Button variant="outline" size="sm" leftIcon={<Icon name="plus" />}>
              Add
            </Button>
          }
        >
          <List>
            {[1, 2, 3].map((n) => (
              <Row key={n} title={`${item} · Row ${String(n)}`} />
            ))}
          </List>
        </SheetSection>
      )}
      <SheetSection title="Keyboard">
        <SheetFields>
          <SheetField label="↑ / ↓ on the crumb">
            the previous or next item, without opening the list
          </SheetField>
          <SheetField label="Click the crumb">the list; ✓ marks where you are</SheetField>
          <SheetField label="‹">back to Tab 3, at the scroll you left</SheetField>
        </SheetFields>
      </SheetSection>
    </SheetBody>
  );
};

/* ── a row's page: one level down the list ────────────────────────────────────────────────── */

export const SUB_ROWS = ['Sub-row 1', 'Sub-row 2', 'Sub-row 3'] as const;

export const RowPage = ({
  onOpenSubRow,
  stage,
}: {
  onOpenSubRow: (sub: string) => void;
  stage: StageApi;
}) => {
  const { push } = useSheetNavigation();
  return (
    <SheetBody>
      <Banner
        tone="warning"
        description={DUMMY}
        actions={
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              stage.toast(`Action: ${DUMMY}`);
            }}
          >
            Action
          </Button>
        }
      />
      <SheetSection className="mdt-mt-space-500" title="Section 1">
        <List>
          {SUB_ROWS.map((sub) => (
            <Row
              key={sub}
              icon="layers"
              tone="blue"
              title={sub}
              onClick={() => {
                onOpenSubRow(sub);
                push({ id: 'subrow', title: sub });
              }}
            />
          ))}
        </List>
      </SheetSection>
      <SheetSection title="Section 2">
        <ol className="mdt-m-space-0 mdt-flex mdt-list-none mdt-flex-col mdt-gap-space-300 mdt-p-space-0">
          {[1, 2, 3].map((n) => (
            <li
              key={n}
              className="mdt-flex mdt-gap-space-300 mdt-text-size-body-large mdt-leading-500"
            >
              <span
                aria-hidden
                className={`mdt-mt-space-150 mdt-size-2 mdt-shrink-0 mdt-rounded-full ${n === 3 ? 'mdt-bg-primary' : 'mdt-bg-neutral-40'}`}
              />
              <span className="mdt-flex mdt-flex-col">
                <span>Event {n}</span>
                <span className="mdt-text-size-body mdt-text-faint">{DUMMY}</span>
              </span>
            </li>
          ))}
        </ol>
      </SheetSection>
    </SheetBody>
  );
};

/* ── a sub-row's page: two levels down ────────────────────────────────────────────────────── */

export const SubRowPage = ({ sub }: { sub: string }) => (
  <SheetBody>
    <SheetIdentity
      mark={<IconTile icon={<Icon name="layers" />} tone="amber" size="lg" />}
      name={sub}
      status={
        <Badge size="sm" tone="warning" dot>
          Status
        </Badge>
      }
      lines={[[DUMMY, DUMMY, DUMMY]]}
    />
    <SheetSection className="mdt-mt-space-500" title="Section 1">
      <CodeWell value={`${DUMMY}\n${DUMMY}`}>{`${DUMMY}\n${DUMMY}`}</CodeWell>
    </SheetSection>
    <Fields title="Section 2" n={2} />
  </SheetBody>
);

/* ── the decision as a page of the record ─────────────────────────────────────────────────── */

export const DecisionPage = ({ name, stage }: { name: string; stage: StageApi }) => {
  const { back } = useSheetNavigation();
  return (
    <DecisionBody
      name={name}
      stage={stage}
      onCancel={() => {
        back();
      }}
    />
  );
};

/** The crumbs a page shows in the title row, by page. */
export const trailFor = (
  id: string,
  words: { name: string; row: string; sub: string; itemCrumb: ReactNode }
): { id: string; label: ReactNode }[] => {
  switch (id) {
    case 'item':
      return [
        { id: 'tab', label: 'Tab 3' },
        { id: 'item', label: words.itemCrumb },
      ];
    case 'row':
      return [
        { id: 'list', label: 'List' },
        { id: 'row', label: words.row },
      ];
    case 'subrow':
      return [
        { id: 'list', label: 'List' },
        { id: 'row', label: words.row },
        { id: 'subrow', label: words.sub },
      ];
    default:
      return [
        { id: 'record', label: words.name },
        { id: 'decision', label: 'Delete record' },
      ];
  }
};
