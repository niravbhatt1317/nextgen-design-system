import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComposedDrawer } from './stories/compose';

/* Section 2 of the Side Drawer spec: the header section is who the record is and, when it has
 * numbers, its figures on the same ground. */

const meta: Meta = {
  title: 'New Components/Side Drawer/Header section',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'The identity row (`SheetIdentity`): a mark 56, the name 16/600, a pill only for state, the meta line split',
          "by hairlines; on the right the record's **one action** (outline) and **⋯** for every other verb - edits and",
          'lifecycle first, a hairline, the destructive verb red and last; a disabled item keeps its place and says why.',
          '',
          "A record with numbers keeps them here too, as **figures** on the identity's own grey ground (`SheetFigures` -",
          'the library KPI card on its quiet fill): two or four segments split by hairlines, the label 12/500 in the',
          "secondary ink over the value 13/500 in the reading ink; a problem keeps its tone on the number (the fleet drawers'",
          "card); a figure can open where the number comes from, with the KPI card's own hover cue. Never as cards",
          'standing alone under the header - KPI cards belong inside a tab (the tabbed view).',
          '',
          'The whole section scrolls away with the body. At 480 the actions drop under the name and four figures go two',
          'by two.',
        ].join('\n'),
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** The identity row alone: one action; Hold, Action 2, a disabled action and the destructive action in ⋯. ⋯ works here. */
export const Identity: Story = {
  render: () => (
    <ComposedDrawer
      size={560}
      header="text"
      section="identity"
      banners={0}
      body="content"
      height={520}
    />
  ),
};

/** At 720: the four figures on the identity's ground, 16 under the meta line. Figure 2 is a door to the Item 1 page. */
export const IdentityWithFigures: Story = {
  name: 'Identity + figures (720)',
  render: () => (
    <ComposedDrawer
      size={720}
      header="text"
      section="figures"
      banners={0}
      body="content"
      height={520}
    />
  ),
};
