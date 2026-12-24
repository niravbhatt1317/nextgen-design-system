import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Breadcrumb } from './Breadcrumb';
import { Button } from '../Button';
import { Icon } from '../Icon';
import type { BreadcrumbItem } from './Breadcrumb.types';

const PAGE: BreadcrumbItem[] = [
  { label: 'Settings' },
  { label: 'User management', href: '#user-management' },
  { label: 'Users' },
];

const DRAWER: BreadcrumbItem[] = [{ label: 'User management' }, { label: 'Edit details' }];

const meta: Meta<typeof Breadcrumb> = {
  title: 'New Components/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'A crumb says where you are and offers the way back.',
          '',
          '**Depth, not sequence.** Every place on a crumb already exists; you are simply',
          'standing at the bottom of a path. A journey whose later steps have not happened yet',
          'is `Stepper`; doors you can take in any order are `Tabs`.',
          '',
          '**Two forms.** The `page` form sits in the header band after the panel icon: 12/500',
          'in the faint ink (`--mdt-faint`), the place you are on in the foreground (`--mdt-foreground`), and any ancestor given an',
          "`href` or an `onSelect` can be followed. The `drawer` form replaces a drawer's title",
          'while a page is open inside it — a back button, a 1 × 16 nick in neutral-30, the parent at 400 in the faint ink,',
          "a chevron 14 with 7 either side, the step in the drawer title's own 14/600 on a 20 line in the soft ink",
          '(neutral-130) — so the way back is visible before anyone commits.',
          '',
          '**In the drawer form the back button goes one step up, and every earlier step is a way back too.** Give an',
          'earlier step an `onSelect` (or an `href`) and it is drawn in the faint ink, with the foreground and a dashed',
          'underline under the pointer; the last step is where you are and never follows. The back button takes the',
          "caller's path, so a dirty draft still gets its discard question first. Without `onBack` no button and no",
          'nick are drawn and the steps alone are the way back.',
          '',
          'Every name stays on one line and is never shortened — the console’s crumb is nowrap throughout.',
          '',
          'Announced as a navigation landmark named "Breadcrumb" holding a list, with the last',
          'item marked as the current page. The chevrons are drawing only.',
          '',
          'Measured against the console: /fields for the page form (2026-09-22); the Users drawer’s Edit and the Agent',
          'Fleet module page for the drawer form (2026-11-12).',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['page', 'drawer'] },
    items: { control: false },
    onBack: { control: false },
    backLabel: { control: 'text' },
    'aria-label': { control: 'text' },
  },
  args: {
    items: PAGE,
    variant: 'page',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const Note = ({ children }: { children: React.ReactNode }) => (
  <p className="mdt-mt-space-300 mdt-text-size-body-small mdt-text-muted-foreground">{children}</p>
);

const PageDemo = () => {
  const [went, setWent] = useState<string | null>(null);
  return (
    <div>
      <Breadcrumb
        items={[
          { label: 'Settings' },
          {
            label: 'User management',
            onSelect: () => {
              setWent('User management');
            },
          },
          { label: 'Users' },
        ]}
      />
      <Note>{went ? `Went to ${went}.` : 'Click the middle crumb.'}</Note>
    </div>
  );
};

/**
 * The header band's crumb: three places, the middle one clickable. The last is
 * where you are, in the foreground, and is never a link — you are already here.
 */
export const Page: Story = {
  parameters: { controls: { disable: true } },
  render: () => <PageDemo />,
};

const DrawerDemo = () => {
  const [went, setWent] = useState<string | null>(null);
  return (
    <div>
      <Breadcrumb
        variant="drawer"
        items={[
          {
            label: 'User management',
            onSelect: () => {
              setWent('the parent step');
            },
          },
          { label: 'Edit details' },
        ]}
        onBack={() => {
          setWent('the arrow');
        }}
      />
      <Note>
        {went !== null
          ? `Went back by ${went}.`
          : 'Press the arrow, or the parent step. The arrow is named "Back to User management".'}
      </Note>
    </div>
  );
};

/**
 * The drawer's crumb, standing in the title's place. Back arrow, nick, the
 * parent in the faint ink at 400, a chevron, the step at the title's 14/600 in the soft ink.
 * The arrow goes one step up; the parent step is a way back too - point at it.
 */
export const Drawer: Story = {
  parameters: { controls: { disable: true } },
  render: () => <DrawerDemo />,
};

/**
 * Three steps deep: the arrow goes one page up (to "Modules"), and both earlier
 * steps go back too - "Agent details" straight to the drawer's first page,
 * "Modules" one page back.
 */
export const DrawerThreeSteps: Story = {
  name: 'Drawer · three steps',
  parameters: { controls: { disable: true } },
  render: () => (
    <Breadcrumb
      variant="drawer"
      items={[
        { label: 'Agent details', onSelect: () => undefined },
        { label: 'Modules', onSelect: () => undefined },
        { label: 'Metrics' },
      ]}
      onBack={() => undefined}
      backLabel="Back to Modules"
    />
  ),
};

/**
 * Where the page form lives: the B1 header band at 1440, 60 tall, the one band
 * with a bottom hairline (neutral-30, as the console renders it), padded 16 left so the
 * panel trigger hugs the rail and 24 right, everything 10 apart.
 */
export const InAHeaderBand: Story = {
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: () => (
    <div className="mdt-flex mdt-h-[60px] mdt-w-[1440px] mdt-max-w-full mdt-items-center mdt-gap-space-250 mdt-border-b mdt-border-neutral-30 mdt-bg-card mdt-pl-space-400 mdt-pr-space-600">
      <Button
        variant="ghost"
        iconOnly
        size="sm"
        ariaLabel="Collapse the sidebar"
        leftIcon={<Icon name="panel-left" aria-hidden />}
      />
      <Breadcrumb items={PAGE} />
    </div>
  ),
};

/**
 * Where the drawer form lives: a 720 drawer's head, 60 tall, padded 6 · 20, a neutral-20
 * hairline under it, the crumb where the title was and the close at the right. The ✕ closes the whole
 * drawer; the arrow steps back one page.
 */
export const InADrawerHead: Story = {
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: () => (
    <div className="mdt-flex mdt-min-h-[60px] mdt-w-[720px] mdt-max-w-full mdt-items-center mdt-justify-between mdt-gap-space-300 mdt-border-b mdt-border-divider mdt-bg-card mdt-px-space-500 mdt-py-space-150">
      <Breadcrumb variant="drawer" items={DRAWER} onBack={() => undefined} />
      <Button
        variant="ghost"
        iconOnly
        size="sm"
        ariaLabel="Close"
        leftIcon={<Icon name="x" aria-hidden />}
      />
    </div>
  ),
};
