import type { Meta, StoryObj } from '@storybook/react';
import {
  CopySwatch,
  Note,
  Title,
  contrast,
  hexIn,
  mono,
  page,
  rootRules,
  shadeHex,
  stepName,
} from './colorLab';
import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Colors / Palette
 *
 * Every swatch on this page is read LIVE from the running stylesheet.
 * Nothing is typed out, so nothing can drift from the token it describes —
 * which is exactly how the page this replaces went wrong.
 *
 * The reading, measuring and copying all of that needs now lives in
 * `colorLab.tsx`, because the Charts page next door needs the same twelve
 * helpers and two copies of them would drift. What stays here is what is only
 * true of the ladders: the families, the job of each step, and the disagreement
 * list.
 * ──────────────────────────────────────────────────────────────── */

interface Family {
  key: string;
  name: string;
  role: string;
  steps: number[];
  /** The lightest step that still reads at 4.5:1 on this family's own tint. */
  ink: number | null;
  added: boolean;
}

const RAMP = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

const FAMILIES: Family[] = [
  {
    key: 'neutral',
    name: 'Neutral',
    role: 'Text, borders and surfaces',
    steps: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160],
    ink: null,
    added: false,
  },
  {
    key: 'red',
    name: 'Red',
    role: 'Danger',
    steps: [5, 10, 20, 30, 40, 50, 60, 65, 70, 80, 90, 100],
    ink: 70,
    added: false,
  },
  {
    key: 'orange',
    name: 'Orange',
    role: 'Warning',
    steps: [5, 10, 20, 30, 40, 50, 60, 65, 70, 80, 90, 100],
    ink: 80,
    added: false,
  },
  { key: 'yellow', name: 'Yellow', role: 'Caution', steps: RAMP, ink: 90, added: false },
  { key: 'green', name: 'Green', role: 'Success', steps: RAMP, ink: 80, added: false },
  {
    key: 'blue',
    name: 'Blue',
    role: 'Brand, information, the focus edge',
    steps: [5, 10, 20, 30, 40, 50, 55, 60, 65, 70, 80, 90, 100],
    ink: 80,
    added: false,
  },
  { key: 'purple', name: 'Purple', role: 'AI', steps: RAMP, ink: 90, added: false },
  {
    key: 'indigo',
    name: 'Indigo',
    role: 'Category — the LDAP source chip',
    steps: RAMP,
    ink: 70,
    added: true,
  },
  {
    key: 'teal',
    name: 'Teal',
    role: 'Category — the SCIM source chip',
    steps: RAMP,
    ink: 80,
    added: true,
  },
  { key: 'magenta', name: 'Magenta', role: 'Category', steps: RAMP, ink: 80, added: true },
  { key: 'cyan', name: 'Cyan', role: 'Category', steps: RAMP, ink: 80, added: true },
  { key: 'lime', name: 'Lime', role: 'Category', steps: RAMP, ink: 80, added: true },
];

/** What each rung of a ladder is good for. A number alone is not a system. */
const JOBS: Record<number, [string, string]> = {
  5: ['Wash', 'the faintest possible ground'],
  10: ['Tint', 'chip and banner backgrounds'],
  20: ['Tint strong', 'avatar circles, a pressed tint'],
  30: ['Border soft', 'dividers drawn inside a tint'],
  40: ['Border', 'outlines and control edges'],
  50: ['Light solid', 'disabled fills, chart bands'],
  55: ['Half-step', 'between light and solid'],
  60: ['Solid', 'the colour itself — dots, icons, fills'],
  65: ['Half-step', 'between solid and its hover'],
  70: ['Solid dark', 'hover and pressed'],
  80: ['Ink', 'text sitting on a tint'],
  90: ['Ink deep', 'text that needs more weight'],
  100: ['Deepest', 'dark-mode grounds'],
  110: ['—', 'deep neutral'],
  120: ['—', 'deep neutral'],
  130: ['—', 'deep neutral'],
  140: ['—', 'deep neutral'],
  150: ['—', 'deep neutral'],
  160: ['Near-black', 'the darkest ground'],
};

/**
 * The names the console and this library both use, for different colours. Only the
 * console's value is typed in: its stylesheet is not loaded here, so it cannot be read
 * live. The library's value, and how far apart the two sit, are read from the light
 * stylesheet when the story renders.
 */
const DISAGREEMENTS: { token: string; console: string }[] = [
  { token: 'purple-70', console: '#5B27B0' },
  { token: 'purple-60', console: '#6C2ED1' },
  { token: 'blue-70', console: '#0A2666' },
  { token: 'orange-60', console: '#FDB13F' },
  { token: 'green-80', console: '#21823A' },
  { token: 'orange-70', console: '#DA7D0B' },
  { token: 'orange-80', console: '#9F6404' },
  { token: 'neutral-100', console: '#384861' },
  { token: 'blue-55', console: '#036EBA' },
  { token: 'neutral-110', console: '#1D2B3E' },
  { token: 'red-50', console: '#E74536' },
  { token: 'neutral-70', console: '#727283' },
];
const SLIGHT = 12;

/** One rung of a ladder: the shared swatch, captioned with its step and hex. */
const Rung = ({
  family,
  step,
  isInk,
}: {
  family: string;
  step: number;
  isInk: boolean;
}): ReactNode => {
  const hex = shadeHex(family, step);
  return (
    <CopySwatch hex={hex} token={`--mdt-${family}-${stepName(step)}`}>
      <span
        style={{
          display: 'block',
          fontSize: 'var(--mdt-font-size-caption)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          color: isInk ? 'hsl(var(--mdt-blue-60))' : 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        {stepName(step)}
      </span>
      <span
        style={{
          ...mono,
          display: 'block',
          fontSize: 'var(--mdt-font-size-caption)',
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        {hex === '' ? 'missing' : hex}
      </span>
    </CopySwatch>
  );
};

const Ladder = ({ family }: { family: Family }): ReactNode => (
  <section style={{ marginBottom: 26 }}>
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 10,
        flexWrap: 'wrap',
        marginBottom: 8,
      }}
    >
      <span
        style={{
          fontSize: 'var(--mdt-font-size-body-large)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
        }}
      >
        {family.name}
      </span>
      <span
        style={{
          fontSize: 'var(--mdt-font-size-body-small)',
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        {family.role}
      </span>
      {family.added ? (
        <span
          style={{
            fontSize: 'var(--mdt-font-size-caption)',
            fontWeight: 'var(--mdt-font-weight-medium)',
            padding: '2px 8px',
            borderRadius: 999,
            background: 'hsl(var(--mdt-indigo-10))',
            color: 'hsl(var(--mdt-indigo-70))',
          }}
        >
          added 2026-09-10
        </span>
      ) : null}
      {family.ink !== null ? (
        <span
          style={{
            ...mono,
            fontSize: 'var(--mdt-font-size-caption)',
            color: 'hsl(var(--mdt-muted-foreground))',
          }}
        >
          text at −{family.ink}
        </span>
      ) : null}
    </div>
    <div style={{ overflowX: 'auto' }}>
      <div
        style={{
          display: 'grid',
          gap: 6,
          minWidth: 760,
          gridTemplateColumns: `repeat(${String(family.steps.length)}, minmax(0, 1fr))`,
        }}
      >
        {family.steps.map((step) => (
          <Rung key={step} family={family.key} step={step} isInk={family.ink === step} />
        ))}
      </div>
    </div>
  </section>
);

const meta = {
  title: 'Foundation/Colors/Palette',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: [
          '**Reference — Claude artifact:** [NextGen Colour Palette](https://claude.ai/code/artifact/db469b11-8470-4b45-9128-94b056cc168d), where the five added families, the job of every shade and the text shade per colour were settled. Open it for the reasoning behind the palette on this page.',
          '',
          'Twelve families, 141 shades. **Every swatch is read live from the running stylesheet**,',
          'so this page cannot drift from the tokens it describes — which is how the page it',
          'replaces went wrong. Click any swatch to copy its hex.',
          '',
          'Reach for a token, never a hex code: `hsl(var(--mdt-blue-60))`.',
          '',
          'The ten colours the charts paint their marks with are an applied set rather than a ramp,',
          'and live on their own page: [Charts](?path=/docs/foundation-colors-charts--overview).',
        ].join('\n'),
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The whole palette, one family per row. Seven families were already here; five
 * were added on 10 Sep 2026 because our interface needed colours that carry no
 * meaning, and there was nothing to reach for — so they had been written by
 * hand into the chip code instead.
 *
 * Click any swatch to copy its hex.
 */
export const Palette: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Twelve families, 141 shades. Read live from the stylesheet, so nothing here can go stale. Click a swatch to copy its hex.">
        Colour palette
      </Title>
      {FAMILIES.map((family) => (
        <Ladder key={family.key} family={family} />
      ))}
      <Note>
        <b>The five category families</b> — indigo, teal, magenta, cyan and lime — carry no meaning
        on purpose, so a source chip or an avatar never reads as success, warning or danger. Their
        anchor shades are exactly the colours those chips already painted by hand, so nothing on
        screen moved when they landed.
      </Note>
    </div>
  ),
};

/**
 * A number on its own is not a system. Every rung has a job, so picking a shade
 * is a decision about what you are drawing rather than a guess at brightness.
 */
export const WhatEachShadeIsFor: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Shown on Blue. Nothing here is a new colour — only a name for what each existing shade is good for.">
        What each shade is for
      </Title>
      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            borderCollapse: 'collapse',
            width: '100%',
            minWidth: 560,
            fontSize: 'var(--mdt-font-size-body)',
          }}
        >
          <thead>
            <tr>
              {['', 'Step', 'Job', 'What you draw with it'].map((h) => (
                <th
                  key={h}
                  style={{
                    textAlign: 'left',
                    fontSize: 'var(--mdt-font-size-caption)',
                    fontWeight: 'var(--mdt-font-weight-semibold)',
                    letterSpacing: 'var(--mdt-tracking-caps)',
                    textTransform: 'uppercase',
                    color: 'hsl(var(--mdt-muted-foreground))',
                    padding: '0 14px 8px 0',
                    borderBottom: '1px solid hsl(var(--mdt-border))',
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(FAMILIES[5]?.steps ?? []).map((step) => {
              const job = JOBS[step] ?? ['—', ''];
              return (
                <tr key={step}>
                  <td
                    style={{
                      padding: '9px 14px 9px 0',
                      borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: 34,
                        height: 22,
                        borderRadius: 5,
                        background: shadeHex('blue', step),
                        border: '1px solid hsl(var(--mdt-border))',
                      }}
                    />
                  </td>
                  <td
                    style={{
                      ...mono,
                      padding: '9px 14px 9px 0',
                      borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {stepName(step)}
                  </td>
                  <td
                    style={{
                      padding: '9px 14px 9px 0',
                      borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                      fontWeight: 'var(--mdt-font-weight-semibold)',
                    }}
                  >
                    {job[0]}
                  </td>
                  <td
                    style={{
                      padding: '9px 14px 9px 0',
                      borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                      color: 'hsl(var(--mdt-muted-foreground))',
                    }}
                  >
                    {job[1]}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  ),
};

/**
 * Each family publishes its own text shade: the lightest step that still reads
 * at 4.5:1 on that family's own tint. It is not the same number everywhere,
 * because a bright hue cannot carry text at a middle shade.
 *
 * The ratios below are measured on the page as it renders, not typed in.
 */
export const TextOnATint: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Tint at −10, dot at −60, text at the family's own text shade. Every ratio is measured live.">
        Text on a tint
      </Title>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
        {FAMILIES.filter((f) => f.ink !== null).map((family) => {
          const tint = shadeHex(family.key, 10);
          const ink = shadeHex(family.key, family.ink ?? 80);
          const dot = shadeHex(family.key, 60);
          const ratio = contrast(ink, tint);
          const passes = ratio >= 4.5;
          return (
            <div key={family.key} style={{ textAlign: 'center' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '4px 11px',
                  borderRadius: 6,
                  fontSize: 'var(--mdt-font-size-body-small)',
                  fontWeight: 'var(--mdt-font-weight-medium)',
                  background: tint,
                  color: ink,
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: 999, background: dot }} />
                {family.name}
              </span>
              <span
                style={{
                  ...mono,
                  display: 'block',
                  marginTop: 4,
                  fontSize: 'var(--mdt-font-size-caption)',
                  fontWeight: 'var(--mdt-font-weight-semibold)',
                  color: passes ? 'hsl(var(--mdt-green-80))' : 'hsl(var(--mdt-red-70))',
                }}
              >
                {ratio.toFixed(2)}:1
              </span>
              <span
                style={{
                  ...mono,
                  display: 'block',
                  fontSize: 'var(--mdt-font-size-caption)',
                  color: 'hsl(var(--mdt-muted-foreground))',
                }}
              >
                −{family.ink}
              </span>
            </div>
          );
        })}
      </div>
      <Note>
        Red reaches 4.5:1 at <b>−70</b>. Blue, green, orange and most of the category families need{' '}
        <b>−80</b>. Yellow and purple have to go all the way to <b>−90</b>. Publishing one text
        shade per family is the only honest answer; a single number across the palette would fail on
        the bright hues.
      </Note>
    </div>
  ),
};

/**
 * One name, two colours. The console re-points a set of these tokens in light
 * mode, so the same token paints differently depending on which side of the
 * fence you are standing on.
 *
 * This is not a bug to fix quietly — it is a decision, and it belongs to Nirav.
 *
 * The library column and the distance are read live from the light stylesheet, so
 * they cannot go stale; the console column is typed in, because the console's
 * stylesheet is not loaded here. Both columns are light values, whichever theme is on.
 */
export const StillDisagreed: Story = {
  render: () => {
    const light = rootRules();
    const rows = DISAGREEMENTS.map((row) => {
      const [family = '', step = ''] = row.token.split('-');
      const fromRules = hexIn(light, `--mdt-${row.token}`);
      const library = fromRules === '' ? shadeHex(family, Number(step)) : fromRules;
      return {
        token: row.token,
        library,
        console: row.console,
        apart: contrast(library, row.console),
      };
    }).sort((a, b) => b.apart - a.apart);
    return (
      <div style={page}>
        <Title lead="Twenty-four token names paint one colour in this library and another in the console. Nothing on either side moves until each one is ruled on.">
          Where the console and the library disagree
        </Title>
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              borderCollapse: 'collapse',
              width: '100%',
              minWidth: 620,
              fontSize: 'var(--mdt-font-size-body)',
            }}
          >
            <thead>
              <tr>
                {['Token', 'This library', 'The console', 'Apart'].map((h) => (
                  <th
                    key={h}
                    style={{
                      textAlign: 'left',
                      fontSize: 'var(--mdt-font-size-caption)',
                      fontWeight: 'var(--mdt-font-weight-semibold)',
                      letterSpacing: 'var(--mdt-tracking-caps)',
                      textTransform: 'uppercase',
                      color: 'hsl(var(--mdt-muted-foreground))',
                      padding: '0 14px 8px 0',
                      borderBottom: '1px solid hsl(var(--mdt-border))',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.token}>
                  <td
                    style={{
                      ...mono,
                      fontWeight: 'var(--mdt-font-weight-semibold)',
                      padding: '9px 14px 9px 0',
                      borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                    }}
                  >
                    {row.token}
                  </td>
                  {(
                    [
                      ['library', row.library],
                      ['console', row.console],
                    ] as const
                  ).map(([side, hex]) => (
                    <td
                      key={side}
                      style={{
                        padding: '9px 14px 9px 0',
                        borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-block',
                          width: 22,
                          height: 22,
                          borderRadius: 5,
                          marginRight: 8,
                          verticalAlign: 'middle',
                          background: hex,
                          border: '1px solid hsl(var(--mdt-border))',
                        }}
                      />
                      <span style={{ ...mono, fontSize: 'var(--mdt-font-size-code)' }}>{hex}</span>
                    </td>
                  ))}
                  <td
                    style={{
                      ...mono,
                      fontWeight: 'var(--mdt-font-weight-semibold)',
                      fontVariantNumeric: 'tabular-nums',
                      padding: '9px 14px 9px 0',
                      borderBottom: '1px solid hsl(var(--mdt-border) / 0.5)',
                      color:
                        row.apart >= 1.4 ? 'hsl(var(--mdt-red-70))' : 'hsl(var(--mdt-orange-80))',
                    }}
                  >
                    {row.apart.toFixed(2)}×
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p
          style={{
            marginTop: 12,
            fontSize: 'var(--mdt-font-size-body-small)',
            color: 'hsl(var(--mdt-muted-foreground))',
          }}
        >
          Plus {SLIGHT} more that differ only slightly — rounding and near-misses, but still two
          answers to the same name.
        </p>
        <Note>
          Each of these is one of three things: <b>the console is right</b> and this library should
          adopt its value; <b>the library is right</b> and the console should drop its override; or{' '}
          <b>both are right</b> and they are genuinely different colours that need different names.
          Purple is the loudest — the console&rsquo;s is more than twice as dark as this
          one&rsquo;s.
        </Note>
      </div>
    );
  },
};
