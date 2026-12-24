import type { Meta, StoryObj } from '@storybook/react-vite';
import { Anatomy as AnatomyBlock } from './stories/anatomy';
import { BODIES, ComposedDrawer, HEADERS, SECTIONS } from './stories/compose';
import type { DrawerConfig } from './stories/compose';

/* THE SIDE DRAWER SPEC (Nikhil, 2026-11-03 to 2026-11-06, the design-system chat): four sections
 * - header, header section, body, footer - each with its variants, in three sizes, composed here
 * from the library's own parts: Sheet (the drawer frame), SheetIdentity + SheetFigures, BannerStack,
 * Tabs, Stepper, KpiCard, Breadcrumb, SheetTitleMenu, SheetSwitcher, SheetNavigation. Six stories:
 * three detail drawers (detail view · identity view · tabbed view), a form, a wizard, and the anatomy last;
 * every other combination is a control on them. Every drawer is live and drawn at true size on a
 * mock page; the stage scales only when the column is narrower than the drawer, and says so. The
 * content is placeholder text - Record 1, Tab 1, KPI card 1, Dummy text - except the two forms the
 * console has (the attribute drawer, Add department), whose own words are the spec. */

const meta: Meta<DrawerConfig> = {
  title: 'New Components/Side Drawer',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'The side drawer, section by section. **Four sections, top to bottom:** the **header** (the title row: text,',
          'breadcrumbs with ‹, a dropdown, or breadcrumbs ending in a dropdown - then only the ✕), the **header section**',
          "(the identity row with the record's **one action** and **⋯** for every other verb, and its **figures** on the",
          'same grey ground when the record has numbers), the **body** (content; tabs then content; tabs then the',
          "tab's KPI cards then content; a form; a settings form; a choice form; a stepper; a list with pages; a typed",
          'decision - with the **banners** at the top of the scroller, edge to edge, above the header section), and the',
          '**footer** (tasks only: the escape or a status line left, the verbs right).',
          '',
          "**The measures are the console's** - its Users, Service accounts, Teams, Roles, Access profiles, My",
          'Organization, Client Organizations, attribute, Agent Fleet and Collector Fleet drawers, measured in the DOM on',
          '2026-11-10, going by what most of them do: the title 14/600; every hairline in neutral-20, two sections 22 apart',
          'on one; a section head on its own row, 8 to a list, a table or a card under it and 16 to label rows; label ·',
          'value rows in two halves 18 apart; the inset 20 on a record and 24 on a task; the list rows',
          "one bordered container with a hairline between rows (`RowList`); the figures the KPI card's quiet fill; a 10",
          'scrollbar with a neutral-20 thumb where nothing pins, none where a strip pins; the scrim the ink at 25%.',
          '',
          '**The stories:** three detail drawers - the *detail view* (header · body), the *identity view* (header ·',
          'identity or identity + figures · body) and the *tabbed view* (header · header section · tabs · body) - then',
          'a *form*, a *wizard*, and the *anatomy* last. Everything else is a control on those stories: the width, the header kind, the',
          "banners, the console's settings and choice forms, a list with pages, a typed decision.",
          '',
          'The header and the footer are fixed. Everything between them is one scroller: banners, the header section,',
          'the tab strip and the body. The tab strip sticks to the top of the scroller once what is above it has',
          'scrolled off, a tab switch keeps it where it is, and a tabbed body can always scroll far enough for it to pin.',
          '',
          "A tab's KPI cards are the body's first content: one library `KpiCard` group on the quiet fill with no edge",
          '(`variant="filled"`), its segments split by hairlines, the `sm` figure - the fleet drawers\' card. Never',
          'four white cards in a row.',
          '',
          '**Three widths** - 480 · 560 · 720 (`size` sm · md · lg). A drawer picks one and keeps it. The inset follows',
          'what the drawer is for: **20 on a record** (a view, its tabs, its lists) at every width, **24 on a task** (a',
          'form, a stepper, a decision) and 20 at 480 - the title row, the body and the footer all stand on it. What',
          'reflows is the content: KPI cards 4 in a row or two rows of two, short fields one',
          "column or paired, four figures two by two or in a row, the identity's actions under the name at 480.",
          '',
          '**Moving inside a drawer.** A drawer never opens another drawer on top of itself. A deeper view is a page of',
          "the same drawer (`SheetNavigation`): breadcrumbs replace the title, ‹ goes one step up and restores that level's",
          'scroll, every crumb before the last is a way back too, and when the page has siblings the last crumb is the ⇅',
          'switcher. On a page only the title row stays.',
          'Escape, ✕ and the scrim close the whole drawer, from any depth - never "back".',
          '',
          '| Part | 480 | 560 | 720 |',
          '| --- | --- | --- | --- |',
          '| Content width | 440 | 520 record · 512 task | 680 record · 672 task |',
          '| Figures on the identity | two by two | 4 in a row | 4 in a row |',
          '| KPI cards (in a tab) | two rows of two | 4 in a row | 4 in a row |',
          '| Short form fields | one column | paired | paired |',
          '| Identity actions | under the name | beside the name | beside the name |',
          '',
          '**Open decisions**, each built one way so it can be tried: the one action is `outline` (a primary would make',
          "it the page's call to action); a drawer with no header section has no ⋯ (its verbs are in the footer or the",
          'rows); banners scroll away with the content rather than pinning; a flow keeps one',
          "width; the banner stack is the collector fleet's (one slot, a rail of ticks, turns every 10 s, the fan on",
          'hover); the scrollbar is hidden where a strip pins; a page keeps only the title row; «▾» says "what this',
          'drawer is" and «⇅» "step between siblings"; the settings form keeps its cards while the plain form keeps flat',
          'sections.',
          '',
          'Sub-pages: **Header**, **Header section**, **Footer**, **Sizes**.',
        ].join('\n'),
      },
    },
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: [480, 560, 720],
      description:
        'The width from the scale: sm · md · lg. Inset 20 on a record; 24 on a task, 20 at 480.',
    },
    header: {
      control: { type: 'inline-radio', labels: HEADERS },
      options: Object.keys(HEADERS),
      description: 'The title row. A page inside the drawer always shows the trail.',
    },
    section: {
      control: { type: 'inline-radio', labels: SECTIONS },
      options: Object.keys(SECTIONS),
      description: 'The identity row with its one action and ⋯; with its figures; or nothing.',
    },
    banners: {
      control: { type: 'inline-radio', labels: { 0: 'None', 1: 'One', 3: 'Three', 5: 'Five' } },
      options: [0, 1, 3, 5],
      description:
        'The standing notices above the header section. Several stack and take turns every 10 s.',
    },
    body: {
      control: { type: 'select', labels: BODIES },
      options: Object.keys(BODIES),
      description: 'What the scroller holds. The footer follows the body.',
    },
    tabCounts: {
      control: 'boolean',
      description: 'Counts on the tabs (the tabbed bodies only).',
    },
    dividers: {
      name: 'section hairline',
      control: 'boolean',
      description:
        'The hairline between sections (`SheetBody dividers`): on for a profile drawer, off for an object drawer, ' +
        'whose sections stand 32 apart with nothing drawn (Nirav, 2026-12-10). The content bodies only.',
    },
  },
  args: {
    size: 560,
    header: 'text',
    section: 'identity',
    banners: 0,
    body: 'tabs',
    tabCounts: false,
    dividers: true,
  },
};
export default meta;
type Story = StoryObj<DrawerConfig>;

/* the drawer starts over whenever its setup changes, as a fresh drawer would */
const live: Story['render'] = (args) => <ComposedDrawer key={JSON.stringify(args)} {...args} />;

/* ── the detail drawers ───────────────────────────────────────────────────────────────────── */

/**
 * The detail view at its plainest: the title row, then one scroller of sections - fields, then
 * item cards. No footer: a detail drawer has nothing to commit. **Try:** Banners → Three in the
 * controls; Size → 480. An item card opens its page in the same drawer.
 */
export const DetailView: Story = {
  name: '1 · Detail view',
  args: { size: 560, header: 'text', section: 'none', banners: 0, body: 'content' },
  render: live,
};

/**
 * The identity view: the identity row - mark, name, a pill for state, the meta line - with the one
 * action and ⋯ on the right, and when the record has numbers its figures on the same grey ground.
 * It all scrolls away with the body. **Try:** Section → Identity for the row alone. Figure 2 is a
 * door - it opens the Item 1 page. At 480 the figures go two by two and the actions drop under the
 * name.
 */
export const IdentityView: Story = {
  name: '2 · Identity view',
  args: { size: 720, header: 'text', section: 'figures', banners: 0, body: 'content' },
  render: live,
};

/**
 * The tabbed view: the identity row, then the tab strip that sticks to the top of the scroller
 * once what is above it has scrolled off, then the body - the tab's own KPI cards as one group on
 * the quiet fill, then its sections. **Try:** scroll, then switch tabs - the strip stays. Body →
 * Tabs · content for tabs without KPI cards. View details opens the ⇅ page; ⋯ › Destructive action
 * opens as a page.
 */
export const TabbedView: Story = {
  name: '3 · Tabbed view',
  args: { size: 720, header: 'text', section: 'identity', banners: 0, body: 'tabsKpis' },
  render: live,
};

/* ── the tasks ────────────────────────────────────────────────────────────────────────────── */

/**
 * Fields in sections; Save waits in the footer until something changes. **Try:** type, then press ✕ -
 * the guard asks first. At 480 the pairs stack. Body → Settings form for the attribute drawer
 * («Text ▾» as the title), Choice form for Add department.
 */
export const Form: Story = {
  name: '4 · Form',
  args: { size: 560, header: 'text', section: 'none', banners: 0, body: 'form' },
  render: live,
};

/**
 * The wizard: a multi-step task with the stepper pinned in the band under the header, the step's
 * body, Back and Next in the footer. **Try:** pick, Next, pick, Next, Generate. Click Step 1 to go
 * back - your progress keeps.
 */
export const Wizard: Story = {
  name: '5 · Wizard (stepper)',
  args: { size: 560, header: 'text', section: 'none', banners: 0, body: 'stepper' },
  render: live,
};

/* ── the anatomy ──────────────────────────────────────────────────────────────────────────── */

/**
 * One shell, four sections, top to bottom: the notes on the left, and on the right one drawer with
 * every section at once, redlined - a dashed line at each part's top edge and its name and measure
 * beside it. Scroll the figure: the banner and the identity go, the strip sticks.
 */
export const Anatomy: Story = {
  name: '6 · Anatomy',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="mdt-p-space-800">
      <AnatomyBlock />
    </div>
  ),
};
