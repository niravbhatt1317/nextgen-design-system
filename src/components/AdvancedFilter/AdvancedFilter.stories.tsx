import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { AdvancedFilter, applyAdvanced, countConditions, EMPTY_FILTER } from './AdvancedFilter';
import type { FilterKey, FilterValue } from './AdvancedFilter.types';
import { Icon } from '@/components/Icon';
import { ToolbarButton } from '@/components/Toolbar';

/* The door is the library's own ToolbarButton, drawn exactly as the table draws its More filters door (DataTable): the
 * funnel, the words, the applied count. Until 2026-12-09 this story drew a look-alike by hand from the console's old
 * `.tool-square`; the console has been on ToolbarButton since 2026-09-26, so the look-alike had drifted from it. */

/**
 * The "More filters" panel: rows of key · operator · value that stack, and
 * groups of them. Ruled on the Users list (2026-09-17 → 20) and built there
 * first; this is the same panel as a library part.
 */
const meta: Meta<typeof AdvancedFilter> = {
  title: 'New Components/AdvancedFilter',
  component: AdvancedFilter,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Key · operator · value rows that stack; the one And / Or switch on the second row; a key with options takes many values - chips and a "+N" in the field, and a list that opens on one header line: a count, Select all and Clear. A key whose entries hold several values at once (Tags) offers Any / All, and its operator carries the choice: at the second value picked, "is" turns into "is any of" - lit light blue for a second - and its menu offers is any of, is all of, is none of and is not all of, each over a line that says what it means. There is no separate Any / All control. A key is used once; a row can become a group with its own And / Or. Apply, or Enter, hands the page a filter to run through applyAdvanced().',
      },
      /* EACH STORY IN ITS OWN FRAME on this page (Nikhil, 2026-12-11: "when i reopen the filter it does not open").
       * An open panel swallows every press outside itself - that is its rule - and this page drew six open panels in
       * one document, so each took the press meant for another's door. A frame a story gives each panel its own
       * document, as a page has. */
      story: { inline: false, iframeHeight: 640 },
    },
  },
};
export default meta;
type Story = StoryObj<typeof AdvancedFilter>;

/* ── a small list to filter ── */
interface Person {
  name: string;
  email: string;
  role: string;
  team: string;
  source: 'Manual' | 'LDAP' | 'SCIM';
  org: string;
  vip: boolean;
  lastLogin: Date | null;
}
const daysAgo = (n: number): Date => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};
const PEOPLE: Person[] = [
  {
    name: 'Michael Smith',
    email: 'michael.smith@company.com',
    role: 'Account Manager',
    team: 'HR Manager',
    source: 'Manual',
    org: 'Acme Corp',
    vip: true,
    lastLogin: daysAgo(0),
  },
  {
    name: 'Emily Davis',
    email: 'emily.davis@company.com',
    role: 'Approver',
    team: 'Developer - Full Stack',
    source: 'LDAP',
    org: 'Beta Innovations',
    vip: false,
    lastLogin: daysAgo(2),
  },
  {
    name: 'Ava Thompson',
    email: 'ava.thompson@company.com',
    role: 'Client Operator',
    team: 'UX Designer',
    source: 'LDAP',
    org: 'Acme Corp',
    vip: false,
    lastLogin: daysAgo(9),
  },
  {
    name: 'Noah White',
    email: 'noah.white@company.com',
    role: 'Client Technician',
    team: 'Product Owner',
    source: 'LDAP',
    org: 'Gamma Ltd',
    vip: false,
    lastLogin: daysAgo(1),
  },
  {
    name: 'Owen Green',
    email: 'owen.green@company.com',
    role: 'Content Strategist',
    team: 'Data Scientist',
    source: 'SCIM',
    org: 'Beta Innovations',
    vip: true,
    lastLogin: daysAgo(30),
  },
  {
    name: 'Reyansh Patel',
    email: 'reyansh.patel@company.com',
    role: 'Data Scientist',
    team: 'Marketing Specialist',
    source: 'Manual',
    org: 'Acme Corp',
    vip: false,
    lastLogin: null,
  },
  {
    name: 'Zoya Patel',
    email: 'zoya.patel@company.com',
    role: 'Developer - Full Stack',
    team: 'Product Manager',
    source: 'Manual',
    org: 'Gamma Ltd',
    vip: false,
    lastLogin: daysAgo(4),
  },
  {
    name: 'Diya Iyer',
    email: 'diya.iyer@company.com',
    role: 'End User',
    team: 'UX Designer',
    source: 'Manual',
    org: 'Beta Innovations',
    vip: false,
    lastLogin: daysAgo(12),
  },
  {
    name: 'Vihaan Iyer',
    email: 'vihaan.iyer@company.com',
    role: 'Finance',
    team: 'Support Ops',
    source: 'SCIM',
    org: 'Acme Corp',
    vip: true,
    lastLogin: daysAgo(0),
  },
  {
    name: 'Aditya Iyer',
    email: 'aditya.iyer@company.com',
    role: 'Account Manager',
    team: 'Developer - Full Stack',
    source: 'LDAP',
    org: 'Gamma Ltd',
    vip: false,
    lastLogin: daysAgo(60),
  },
  {
    name: 'Isha Khan',
    email: 'isha.khan@company.com',
    role: 'Approver',
    team: 'Contractors',
    source: 'Manual',
    org: 'Beta Innovations',
    vip: false,
    lastLogin: daysAgo(3),
  },
  {
    name: 'Arjun Khan',
    email: 'arjun.khan@company.com',
    role: 'End User',
    team: 'Interns',
    source: 'SCIM',
    org: 'Acme Corp',
    vip: false,
    lastLogin: null,
  },
];
const uniq = (pick: (p: Person) => string): string[] => [...new Set(PEOPLE.map(pick))].sort();
/* a person carries several tags at once: the one key here whose rows hold a list */
const TAG_LIST = ['Contractor', 'Finance', 'On-call', 'Remote'];
const tagsOf = (p: Person): string[] => {
  const n = PEOPLE.indexOf(p) + 1;
  return TAG_LIST.filter((_, bit) => (n >> bit) & 1);
};
const KEYS: FilterKey<Person>[] = [
  { id: 'name', label: 'Name', type: 'text' },
  { id: 'email', label: 'Email', type: 'text' },
  { id: 'role', label: 'Role', type: 'pick', options: uniq((p) => p.role) },
  { id: 'team', label: 'Team', type: 'pick', options: uniq((p) => p.team) },
  { id: 'source', label: 'Source of truth', type: 'pick', options: ['Manual', 'LDAP', 'SCIM'] },
  { id: 'org', label: 'Organization', type: 'pick', options: uniq((p) => p.org) },
  {
    id: 'vip',
    label: 'VIP',
    type: 'pick',
    options: ['Yes', 'No'],
    get: (p) => (p.vip ? 'Yes' : 'No'),
  },
  { id: 'lastLogin', label: 'Last login', type: 'date' },
  { id: 'tags', label: 'Tags', type: 'pick', options: TAG_LIST, many: true, get: tagsOf },
];

/* the door, the panel under it, and the list that follows */
function Demo({
  initial = EMPTY_FILTER,
  startOpen = true,
}: {
  initial?: FilterValue;
  startOpen?: boolean;
}) {
  const [applied, setApplied] = useState<FilterValue>(initial);
  const [open, setOpen] = useState(startOpen);
  const shown = useMemo(() => applyAdvanced(PEOPLE, applied, KEYS), [applied]);
  const count = countConditions(applied);
  return (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-400" style={{ minHeight: 560 }}>
      <div className="mdt-flex mdt-items-center mdt-gap-space-250">
        {/* the door and the panel share one relative wrapper: the panel hangs 40 under the door's top, on its left edge */}
        <span className="mdt-relative mdt-inline-flex">
          <ToolbarButton
            icon={<Icon name="funnel" />}
            count={count || undefined}
            activeLabel="applied"
            aria-expanded={open}
            onClick={() => {
              /* IN THE STORYBOOK ONLY, a reopen starts the story again (Nikhil, 2026-12-11: "when i open it after
               * closing then it should be reseted to default (for storybook)"): the door puts back what the story
               * was written with, so the same example can be walked again. A page does the opposite - the panel
               * itself opens on what is applied. */
              if (!open) setApplied(initial);
              setOpen((v) => !v);
            }}
          >
            More filters
          </ToolbarButton>
          <AdvancedFilter<Person>
            open={open}
            onClose={() => {
              setOpen(false);
            }}
            keys={KEYS}
            value={applied}
            onApply={setApplied}
          />
        </span>
        <span className="mdt-ml-auto mdt-text-size-body-small mdt-text-neutral-90">
          {count ? String(count) + (count === 1 ? ' filter · ' : ' filters · ') : ''}
          {shown.length} of {PEOPLE.length} people
        </span>
      </div>
      <table className="mdt-w-full mdt-border-collapse mdt-text-size-body">
        <thead>
          <tr className="mdt-bg-neutral-10 mdt-text-left mdt-text-size-caption mdt-font-semibold mdt-uppercase mdt-tracking-caps mdt-text-neutral-90">
            {['Name', 'Role', 'Team', 'Source', 'Organization', 'Tags'].map((h) => (
              <th
                key={h}
                className="mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-200 mdt-font-semibold"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((p) => (
            <tr key={p.email}>
              <td className="mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-foreground">
                {p.name}
              </td>
              <td className="mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90">
                {p.role}
              </td>
              <td className="mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90">
                {p.team}
              </td>
              <td className="mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90">
                {p.source}
              </td>
              <td className="mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90">
                {p.org}
              </td>
              <td className="mdt-border-b mdt-border-divider mdt-px-space-300 mdt-py-space-250 mdt-text-neutral-90">
                {tagsOf(p).join(', ') || '-'}
              </td>
            </tr>
          ))}
          {shown.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="mdt-px-space-300 mdt-py-space-600 mdt-text-center mdt-text-neutral-90"
              >
                Nobody matches these filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/** The panel open on one empty row: Where · Select key · Select operator · Select value. */
export const Empty: Story = {
  render: () => <Demo />,
};

/** The worked example from the mock: Team is three teams · And a group (Source of truth is LDAP · Or Organization is Beta Innovations). */
export const WorkedExample: Story = {
  render: () => (
    <Demo
      initial={{
        join: 'and',
        rows: [
          {
            key: 'team',
            op: 'is',
            value: ['UX Designer', 'Developer - Full Stack', 'Data Scientist'],
          },
          {
            group: true,
            join: 'or',
            rows: [
              { key: 'source', op: 'is', value: ['LDAP'] },
              { key: 'org', op: 'is', value: ['Beta Innovations'] },
            ],
          },
        ],
      }}
    />
  ),
};

/** Any / All on a key whose entries hold several values at once (Tags). Three tags are picked and the filter carries
 * **All**, so the operator reads *is all of* and only the people who carry every one of them stay. Open the operator:
 * the four plural operators, each over a line that says what it means, then *is empty* and *is not empty*. Take chips
 * off until one is left: the operator turns back into *is*, lit for a second; tick a second value and it is *is all
 * of* again - the row keeps its choice. Open the value list: its header is a count, Select all and Clear. */
export const MatchAll: Story = {
  render: () => (
    <Demo
      initial={{
        join: 'and',
        rows: [
          { key: 'tags', op: 'is', value: ['Contractor', 'Finance', 'On-call'], match: 'all' },
        ],
      }}
    />
  ),
};

/** The same key on its default, **Any**, over a row whose key holds one value per person. The first row reads *is any
 * of* because two things are true: Tags offers Any / All, and two values are picked - take one chip off and it reads
 * *is*, tick a second in the list and it is *is any of* again, with a light blue wash each time it turns by itself.
 * Organization keeps *is* and its own operators, however many are picked. */
export const MatchAny: Story = {
  render: () => (
    <Demo
      initial={{
        join: 'and',
        rows: [
          { key: 'tags', op: 'is', value: ['Contractor', 'On-call'] },
          { key: 'org', op: 'is', value: ['Acme Corp', 'Gamma Ltd'] },
        ],
      }}
    />
  ),
};

/** In a group the fields are narrower. The operator is wide enough for its longest words - *is not all of*, *is not
 * empty* - so the row does not move when it turns, and the chips count the room the value field has: one gives way
 * and the "+N" counts it. Nothing runs out of the row. */
export const MatchInAGroup: Story = {
  render: () => (
    <Demo
      initial={{
        join: 'and',
        rows: [
          {
            group: true,
            join: 'or',
            rows: [
              { key: 'tags', op: 'isnot', value: ['Contractor', 'Finance', 'On-call'] },
              { key: 'source', op: 'is', value: ['LDAP', 'SCIM'] },
            ],
          },
        ],
      }}
    />
  ),
};

/** A key whose entries hold ONE value (nobody is in two teams at once) keeps its own operators - All could never be
 * true of it - however many values are picked, and nothing is lit. Its list opens on the same header line. The second
 * row asks *is not empty*, which takes no value, so no value control is drawn. */
export const OneValueKeys: Story = {
  render: () => (
    <Demo
      initial={{
        join: 'and',
        rows: [
          { key: 'team', op: 'is', value: ['UX Designer', 'Developer - Full Stack'] },
          { key: 'role', op: 'notempty', value: null },
        ],
      }}
    />
  ),
};

/** Closed, with two conditions applied: the door counts them and the list is already narrowed. */
export const Applied: Story = {
  render: () => (
    <Demo
      startOpen={false}
      initial={{
        join: 'and',
        rows: [
          { key: 'vip', op: 'is', value: ['Yes'] },
          { key: 'lastLogin', op: 'within', value: '7' },
        ],
      }}
    />
  ),
};

/** Every key in use and a group among them: taller than the room under the door on most screens, so the rows scroll
 * while the header and the footer stay put (Pranjal, 2026-09-27: "provide a scroll with max length"). Make the
 * window short to see the cap. */
const firstOf = (id: string): string => {
  const options = KEYS.find((k) => k.id === id)?.options;
  const list = typeof options === 'function' ? options() : (options ?? []);
  return list[0] ?? '';
};
export const ManyRows: Story = {
  render: () => (
    <Demo
      initial={{
        join: 'and',
        rows: [
          { key: 'name', op: 'contains', value: 'a' },
          { key: 'email', op: 'contains', value: '@' },
          { key: 'role', op: 'is', value: [firstOf('role')] },
          {
            group: true,
            join: 'or',
            rows: [
              { key: 'team', op: 'is', value: [firstOf('team')] },
              { key: 'source', op: 'is', value: ['LDAP'] },
            ],
          },
          { key: 'org', op: 'is', value: [firstOf('org')] },
          { key: 'vip', op: 'is', value: ['Yes'] },
        ],
      }}
    />
  ),
};
