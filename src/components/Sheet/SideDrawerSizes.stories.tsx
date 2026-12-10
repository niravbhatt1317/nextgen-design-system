import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComposedDrawer } from './stories/compose';

/* The three widths of the Side Drawer spec, the same record in each, so what reflows is visible. */

const meta: Meta = {
  title: 'New Components/Side Drawer/Sizes',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'A drawer picks one size and keeps it: **480** (`sm`) for a decision, a short form, a notice; **560** (`md`)',
          'for most records and forms; **720** (`lg`) for tables, dense tabs and four KPI cards. The inset follows what',
          'the drawer is for, not its width: 20 on a record at every size; 24 on a task, 20 at 480. What reflows between',
          'the sizes is the content, never the frame.',
          '',
          '| Part | 480 | 560 | 720 |',
          '| --- | --- | --- | --- |',
          '| Content width | 440 | 520 record · 512 task | 680 record · 672 task |',
          '| Figures on the identity | two by two | 4 in a row | 4 in a row |',
          '| KPI cards (in a tab) | two rows of two | 4 in a row | 4 in a row |',
          '| Short form fields | one column | paired | paired |',
          '| Identity actions | under the name | beside the name | beside the name |',
          '| Banner strip | the lead and the action never truncate; the line ellipses | the same | the same |',
          '| Tabs | the strip scrolls sideways | up to five | up to seven |',
          '',
          "The same record at each width below: identity with four figures, tabs, Tab 1's four KPI cards.",
        ].join('\n'),
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** 480 · inset 20: figures two by two, actions under the name, KPI cards in two rows of two. */
export const W480: Story = {
  name: '480',
  render: () => (
    <ComposedDrawer size={480} header="text" section="figures" banners={0} body="tabsKpis" />
  ),
};

/** 560 · inset 20, a record: four figures in a row, four KPI cards in a row. */
export const W560: Story = {
  name: '560',
  render: () => (
    <ComposedDrawer size={560} header="text" section="figures" banners={0} body="tabsKpis" />
  ),
};

/** 720 · inset 20, a record: four KPI cards with room, a wide table on Tab 4. */
export const W720: Story = {
  name: '720',
  render: () => (
    <ComposedDrawer size={720} header="text" section="figures" banners={0} body="tabsKpis" />
  ),
};
