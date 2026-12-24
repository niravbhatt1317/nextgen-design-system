import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';
import { useState } from 'react';
import { Breadcrumb } from '../Breadcrumb';
import { SheetHeader, SheetTitle } from './Sheet';
import { SheetSwitcher } from './SheetSwitcher';
import { SheetTitleMenu } from './SheetTitleMenu';
import { FIELD_TYPES, RECORDS, asItems } from './stories/record';
import { Strip } from './stories/strip';

/* Section 1 of the Side Drawer spec: the header is the title row - the title and the ✕, nothing
 * else. The docs page shows each kind as the title row alone, at 560, drawn by the real
 * SheetHeader; those stories are hidden from the sidebar (`!dev`). «All kinds» is the one entry
 * beside Docs - it stacks the same four for a single visual check and stays off the docs page
 * (`!autodocs`). Storybook folds a component with Docs alone into one docs leaf; the second entry
 * keeps Header a component. */

const noop = (): void => undefined;

const meta: Meta = {
  title: 'New Components/Side Drawer/Header',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'The header holds the title and the ✕, nothing else; actions live in the header section below it. Four ways',
          'to say where you are, each shown below as the title row alone:',
          '',
          "- **Text** - the drawer's noun or the record's name, 14/600 (`SheetTitle`). On an attribute being edited it",
          '  is the locked type.',
          '- **Breadcrumbs** - ‹ then a nick, the parent in the faint ink, the current page in the heading ink',
          '  (`Breadcrumb variant="drawer"`). The page\'s own header: ‹ goes one step up, and every step before the',
          '  last is a way back too - the foreground and a dashed underline under the pointer.',
          '- **Dropdown** - the title is the choice: «Text ▾» on the attribute drawers opens the twelve types in four',
          '  groups with a search, ✓ on the current one; ↑ ↓ step without opening (`SheetTitleMenu`).',
          '- **Breadcrumbs + dropdown** - a page with siblings; the last crumb is the ⇅ switcher (`SheetSwitcher`',
          "  as the last crumb's label, `count={false}` here).",
          '',
          "Every kind is set in the title's 14 on a 20 line. The inks, as the console draws them: the title and the",
          'current step neutral-130; an earlier step and the › between steps the faint ink (neutral-50); the ‹',
          'and the ✕ neutral-90, neutral-130 on neutral-10 under the pointer; the nick neutral-30; the ▾',
          'neutral-90; the ⇅ the faint ink. A title that is a choice sits in a quiet box 32 tall - neutral-20 under',
          'the pointer for the menu, neutral-10 for the switcher.',
          '',
          'The row never changes height: 60, the words and the ✕ centred on it. The menus below work. «All kinds»',
          'beside this page stacks the four in one canvas.',
        ].join('\n'),
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const TextHeader = () => (
  <SheetHeader>
    <SheetTitle>Record 1</SheetTitle>
  </SheetHeader>
);

const BreadcrumbsHeader = () => (
  <SheetHeader>
    <SheetTitle>
      <Breadcrumb
        variant="drawer"
        onBack={noop}
        items={[
          { id: 'parent', label: 'Parent', onSelect: noop },
          { id: 'current', label: 'Record 1' },
        ]}
      />
    </SheetTitle>
  </SheetHeader>
);

const DropdownHeader = () => {
  const [type, setType] = useState('Text');
  return (
    <SheetHeader>
      <SheetTitle>
        <SheetTitleMenu
          label="Field type"
          value={type}
          onValueChange={setType}
          options={FIELD_TYPES}
        />
      </SheetTitle>
    </SheetHeader>
  );
};

const CrumbsAndSwitcherHeader = () => {
  const [record, setRecord] = useState<string>(RECORDS[0]);
  return (
    <SheetHeader>
      <SheetTitle>
        <Breadcrumb
          variant="drawer"
          onBack={noop}
          items={[
            { id: 'parent', label: 'Parent', onSelect: noop },
            {
              id: 'current',
              label: (
                <SheetSwitcher
                  label="Record"
                  items={asItems(RECORDS)}
                  value={record}
                  onValueChange={setRecord}
                  count={false}
                />
              ),
            },
          ]}
        />
      </SheetTitle>
    </SheetHeader>
  );
};

/** The drawer's noun or the record's name. */
export const Text: Story = {
  tags: ['!dev'],
  render: () => (
    <Strip part="sheet-header">
      <TextHeader />
    </Strip>
  ),
};

/** «‹ | Parent › Record 1»: ‹ then the nick, the parent faint (a way back - point at it), the current in ink. */
export const Breadcrumbs: Story = {
  tags: ['!dev'],
  render: () => (
    <Strip part="sheet-header">
      <BreadcrumbsHeader />
    </Strip>
  ),
};

/** «Text ▾» on the attribute drawer: the twelve types in four groups, a search, ✓ on the current. ↑ ↓ on the closed title step. */
export const Dropdown: Story = {
  tags: ['!dev'],
  render: () => (
    <Strip part="sheet-header">
      <DropdownHeader />
    </Strip>
  ),
};

/** The last crumb is the switcher: «Record 1 ⇅». Click for the list; ↑ ↓ to step through the records. */
export const BreadcrumbsAndDropdown: Story = {
  name: 'Breadcrumbs + dropdown',
  tags: ['!dev'],
  render: () => (
    <Strip part="sheet-header">
      <CrumbsAndSwitcherHeader />
    </Strip>
  ),
};

const KINDS: readonly { name: string; Kind: ComponentType }[] = [
  { name: 'Text', Kind: TextHeader },
  { name: 'Breadcrumbs', Kind: BreadcrumbsHeader },
  { name: 'Dropdown', Kind: DropdownHeader },
  { name: 'Breadcrumbs + dropdown', Kind: CrumbsAndSwitcherHeader },
];

/** The four title rows stacked, each the header alone at 560. */
export const AllKinds: Story = {
  name: 'All kinds',
  tags: ['!autodocs'],
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      {KINDS.map(({ name, Kind }) => (
        <section key={name} data-kind={name}>
          <p className="mdt-mb-space-200 mdt-text-size-body mdt-leading-500 mdt-text-neutral-90">
            {name}
          </p>
          <Strip part="sheet-header">
            <Kind />
          </Strip>
        </section>
      ))}
    </div>
  ),
};
