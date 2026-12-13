import type { Meta, StoryObj } from '@storybook/react';
import {
  CopySwatch,
  Note,
  Title,
  contrast,
  darkRules,
  hexIn,
  mono,
  page,
  rootRules,
} from './colorLab';
import type { CSSProperties, ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Colors / Charts
 *
 * The ten colours the charts paint their marks with, and the general tokens
 * they borrow for everything else. Every hex on this page — light AND dark,
 * side by side — is read live out of the running stylesheet, the same way the
 * Palette page reads its ladders. The mapping of token to chart is not typed
 * from memory either: it was taken off `src/components/Chart/chart.css` by
 * walking its rules, which is why the `quiet` tone below is on the page at all.
 * ──────────────────────────────────────────────────────────────── */

const CHARTS = [
  'Bar list',
  'Columns',
  'Heat table',
  'Histogram',
  'Stacked bars',
  'Status blocks',
  'Trend line',
] as const;

type ChartName = (typeof CHARTS)[number];

interface Mark {
  token: string;
  job: string;
  charts: ChartName[];
}

/** A mark's state. Reserved: never reach for one of these as "series four". */
const STATUS: Mark[] = [
  {
    token: 'chart-good',
    job: 'the mark is healthy',
    charts: ['Bar list', 'Stacked bars', 'Status blocks', 'Trend line'],
  },
  {
    token: 'chart-warn',
    job: 'the mark needs attention',
    charts: ['Stacked bars', 'Status blocks'],
  },
  {
    token: 'chart-crit',
    job: 'the mark is in trouble',
    charts: ['Bar list', 'Columns', 'Histogram', 'Stacked bars', 'Status blocks'],
  },
];

/** A measurement that carries no verdict — how much, not how bad. */
const MAGNITUDE: Mark[] = [
  { token: 'chart-info', job: 'a neutral line', charts: ['Trend line'] },
  { token: 'chart-bar', job: 'a count bar', charts: ['Bar list', 'Columns', 'Histogram'] },
];

/** One hue, light to dark: the only ramp in the chart palette. */
const SCALE: Mark[] = [1, 2, 3, 4, 5].map((n) => ({
  token: `chart-s${String(n)}`,
  job: n === 1 ? 'the lightest cell — nearly nothing' : `level ${String(n)} of five`,
  charts: ['Heat table'] as ChartName[],
}));

const DATA_MARKS = [...STATUS, ...MAGNITUDE, ...SCALE];

/**
 * The general tokens the charts borrow. None of these carries a value — they are
 * the furniture: where the axis sits, what is empty, what you are hovering.
 */
const CHROME: { token: string; job: string; where: string; charts: ChartName[] }[] = [
  {
    token: 'border',
    job: 'the axis rule and every gridline',
    where: 'border-bottom, stroke',
    charts: ['Columns', 'Histogram', 'Stacked bars', 'Trend line'],
  },
  {
    token: 'muted',
    job: 'a cell with no data at all',
    where: "background on [data-level='0']",
    charts: ['Heat table'],
  },
  {
    token: 'muted-foreground',
    job: 'axis numbers, captions, the footnote under a chart',
    where: 'color',
    charts: ['Columns', 'Heat table', 'Histogram', 'Stacked bars', 'Status blocks', 'Trend line'],
  },
  {
    token: 'foreground',
    job: 'a figure beside a mark, and the focus outline',
    where: 'color, outline',
    charts: ['Bar list', 'Columns', 'Heat table', 'Histogram', 'Stacked bars', 'Status blocks'],
  },
  {
    token: 'background',
    job: 'the 2px ring that keeps a dot off the line behind it',
    where: 'box-shadow, color',
    charts: ['Stacked bars', 'Trend line'],
  },
  {
    token: 'accent',
    job: 'the row or bin under the pointer',
    where: 'background on :hover',
    charts: ['Bar list', 'Histogram'],
  },
  {
    token: 'secondary',
    job: 'the row under the pointer',
    where: 'background on :hover',
    charts: ['Stacked bars'],
  },
  {
    token: 'ring',
    job: 'the focus ring on a cell, a row, a legend button',
    where: 'outline on :focus-visible',
    charts: ['Heat table', 'Stacked bars'],
  },
  {
    token: 'neutral-20',
    job: 'the empty part of a bar track, and a legend button hovered',
    where: 'background',
    charts: ['Bar list', 'Stacked bars'],
  },
  {
    token: 'neutral-30',
    job: 'the edge of a legend button hovered',
    where: 'border-color',
    charts: ['Stacked bars'],
  },
  {
    token: 'neutral-90',
    job: 'the second line of a row name, and the side figures',
    where: 'color',
    charts: ['Stacked bars'],
  },
];

/** Mark colours with no `--mdt-chart-*` name of their own. Read off the stylesheet, not assumed. */
const UNNAMED: { token: string; job: string; where: string }[] = [
  {
    token: 'neutral-40',
    job: 'a column or bar asking for the quiet tone — a published choice, from a raw ramp step',
    where: "[data-tone='quiet'] on .mdt-chart-col__b and .mdt-chart-bar__b",
  },
  {
    token: 'neutral-50',
    job: 'the same tone again, one step darker, on a stacked segment and its legend key',
    where: "[data-tone='quiet'] on .mdt-chart-stack-seg and .mdt-chart-stack-key",
  },
];

const th: CSSProperties = {
  textAlign: 'left',
  padding: '8px 10px',
  borderBottom: '1px solid hsl(var(--mdt-border))',
  fontSize: 11.5,
  fontWeight: 600,
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  color: 'hsl(var(--mdt-muted-foreground))',
  whiteSpace: 'nowrap',
};

const td: CSSProperties = {
  padding: '9px 10px',
  borderBottom: '1px solid hsl(var(--mdt-border))',
  fontSize: 13,
  verticalAlign: 'middle',
};

/**
 * How a group's contrast is measured. A mark sits ON the card, so it is measured against
 * the card and wants 3:1. A scale step is a GROUND with text on it, so it is measured
 * against the text and wants 4.5:1 — measuring a pale cell against the card would report
 * a failure that is not one.
 */
type Measure = 'mark' | 'fill';

const FLOOR: Record<Measure, number> = { mark: 3, fill: 4.5 };

const HEADS: Record<Measure, [string, string]> = {
  mark: ['On light card', 'On dark card'],
  fill: ['Text on it, light', 'Text on it, dark'],
};

/** The ratio a group cares about, for one theme's rules. */
const ratioFor = (measure: Measure, rules: CSSStyleRule[], hex: string): number =>
  measure === 'mark'
    ? contrast(hex, hexIn(rules, '--mdt-card'))
    : contrast(hexIn(rules, '--mdt-foreground'), hex);

/** A ratio, with the figure the eye should distrust called out rather than hidden. */
const Ratio = ({ value, floor }: { value: number; floor: number }): ReactNode => {
  const weak = value < floor;
  return (
    <span
      style={{
        ...mono,
        fontSize: 12,
        fontWeight: weak ? 700 : 400,
        color: weak ? 'hsl(var(--mdt-red-70))' : 'hsl(var(--mdt-muted-foreground))',
      }}
    >
      {value === 0 ? '—' : `${value.toFixed(2)}:1`}
    </span>
  );
};

/** One mark: its light value and its dark value, both read live, side by side. */
const Pair = ({
  mark,
  light,
  dark,
  measure,
}: {
  mark: Mark;
  light: CSSStyleRule[];
  dark: CSSStyleRule[];
  measure: Measure;
}): ReactNode => {
  const name = `--mdt-${mark.token}`;
  const lightHex = hexIn(light, name);
  const darkHex = hexIn(dark, name);
  return (
    <tr>
      <td style={{ ...td, ...mono, whiteSpace: 'nowrap' }}>{name}</td>
      <td style={td}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 54 }}>
            <CopySwatch hex={lightHex} token={`${name} (light)`} height={26} />
          </div>
          <span style={{ ...mono, fontSize: 12 }}>{lightHex === '' ? 'missing' : lightHex}</span>
        </div>
      </td>
      <td style={td}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 54 }}>
            <CopySwatch hex={darkHex} token={`${name} (dark)`} height={26} />
          </div>
          <span style={{ ...mono, fontSize: 12 }}>{darkHex === '' ? 'missing' : darkHex}</span>
        </div>
      </td>
      <td style={td}>
        <Ratio value={ratioFor(measure, light, lightHex)} floor={FLOOR[measure]} />
      </td>
      <td style={td}>
        <Ratio value={ratioFor(measure, dark, darkHex)} floor={FLOOR[measure]} />
      </td>
      <td style={{ ...td, color: 'hsl(var(--mdt-muted-foreground))' }}>{mark.job}</td>
    </tr>
  );
};

/** A group of marks under one heading, as a table of light/dark pairs. */
const Group = ({
  heading,
  lead,
  marks,
  measure,
}: {
  heading: string;
  lead: string;
  marks: Mark[];
  measure: Measure;
}): ReactNode => {
  const light = rootRules();
  const dark = darkRules();
  return (
    <section style={{ marginBottom: 34 }}>
      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>{heading}</h2>
      <p
        style={{
          margin: '0 0 12px',
          fontSize: 13,
          maxWidth: '72ch',
          lineHeight: 1.6,
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        {lead}
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 760 }}>
          <thead>
            <tr>
              {['Token', 'Light', 'Dark', ...HEADS[measure], 'What it means'].map((h) => (
                <th key={h} style={th}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {marks.map((mark) => (
              <Pair key={mark.token} mark={mark} light={light} dark={dark} measure={measure} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const meta = {
  title: 'Foundation/Colors/Charts',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: [
          'The ten `--mdt-chart-*` colours, which are the only tokens in the system that paint a',
          'data mark — and the general tokens the charts borrow for everything that is not data.',
          '',
          '**Light and dark are side by side on every row**, both read live from the stylesheet, so',
          'a pair cannot go stale and dark is never a guess. Click any swatch to copy its hex.',
          '',
          'Added 2026-10-28, from the ten Pranjal picked for the console’s Health charts on',
          '2026-10-15. They are a flat set, not a ramp — see [Palette](?path=/docs/foundation-colors-palette--docs)',
          'for the twelve families every other colour in the system comes from.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The ten colours a chart may paint a mark with, in the three jobs they do. Nothing
 * else in the system is allowed to carry a value, and nothing here is allowed to
 * carry anything else.
 */
export const TheMarks: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Ten tokens, each with a light value and a dark one. Every hex is read from the running stylesheet; click a swatch to copy it.">
        Chart colours
      </Title>
      <Group
        heading="Status — reserved"
        lead="A verdict about the thing being measured. These are reserved: a chart never reaches for one of them because it has run out of series colours, and they always ship with a legend or a label, never colour alone."
        marks={STATUS}
        measure="mark"
      />
      <Group
        heading="Magnitude — no verdict"
        lead="How much, not how bad. A count bar and a neutral line, for the charts that measure something without judging it."
        marks={MAGNITUDE}
        measure="mark"
      />
      <Group
        heading="Scale — one hue, five steps"
        lead="The only ramp in the chart palette, and the one place a chart colour means a quantity rather than a state. Lighter is less."
        marks={SCALE}
        measure="fill"
      />
      <Note>
        <b>The amber is the one to watch.</b> Its ratio against the light card is measured above and
        sits well under 3:1, so a chart that uses it carries a legend or a one-line note — colour
        alone would not be readable. That was known when the ten landed and is recorded in{' '}
        <code style={mono}>TOKENS.md</code>.
      </Note>
    </div>
  ),
};

/**
 * Which chart paints with which. Taken off `chart.css` by walking its rules, so this
 * grid is a measurement of the stylesheet rather than a description of it.
 */
export const WhichChartUsesWhich: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Data rows first — the colour is the information. Chrome rows after — the colour is the furniture. Seven charts, and no chart uses more than five of the ten.">
        Which chart uses which
      </Title>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 820 }}>
          <thead>
            <tr>
              <th style={th}>Token</th>
              {CHARTS.map((name) => (
                <th key={name} style={{ ...th, textAlign: 'center' }}>
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                colSpan={CHARTS.length + 1}
                style={{ ...td, ...th, borderBottom: 'none', paddingTop: 16 }}
              >
                Data — the colour is the value
              </td>
            </tr>
            {DATA_MARKS.map((mark) => (
              <tr key={mark.token}>
                <td style={{ ...td, ...mono, whiteSpace: 'nowrap' }}>{`--mdt-${mark.token}`}</td>
                {CHARTS.map((name) => (
                  <td key={name} style={{ ...td, textAlign: 'center' }}>
                    {mark.charts.includes(name) ? (
                      <span
                        aria-label={`${mark.token} is used by ${name}`}
                        style={{
                          display: 'inline-block',
                          width: 9,
                          height: 9,
                          borderRadius: 999,
                          background: `hsl(var(--mdt-${mark.token}))`,
                          boxShadow: '0 0 0 1px hsl(var(--mdt-border))',
                        }}
                      />
                    ) : (
                      <span style={{ color: 'hsl(var(--mdt-neutral-40))' }} aria-hidden="true">
                        ·
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td
                colSpan={CHARTS.length + 1}
                style={{ ...td, ...th, borderBottom: 'none', paddingTop: 20 }}
              >
                Chrome — the colour is the furniture
              </td>
            </tr>
            {CHROME.map((row) => (
              <tr key={row.token}>
                <td style={{ ...td, ...mono, whiteSpace: 'nowrap' }}>{`--mdt-${row.token}`}</td>
                {CHARTS.map((name) => (
                  <td key={name} style={{ ...td, textAlign: 'center' }}>
                    <span
                      style={{
                        color: row.charts.includes(name)
                          ? 'hsl(var(--mdt-foreground))'
                          : 'hsl(var(--mdt-neutral-40))',
                      }}
                    >
                      {row.charts.includes(name) ? '•' : '·'}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note>
        <b>Read the two halves differently.</b> A data row answers &ldquo;what does this colour
        say&rdquo;. A chrome row answers &ldquo;what is this part of the chart made of&rdquo; — an
        axis rule, an empty track, a hover ground — and would mean nothing as a series colour. The
        heat table is the only chart that uses the five-step scale, and the trend line the only one
        that uses <code style={mono}>--mdt-chart-info</code>.
      </Note>
    </div>
  ),
};

/**
 * The general tokens a chart borrows, with the property each one actually sets. A
 * chart is mostly furniture, and all of it comes from the same tokens every other
 * component uses.
 */
export const TheFurniture: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Eleven general tokens, none of which carries a data value. This is why a chart has no colours of its own for a grid, a hover or a label — it uses the system's.">
        The furniture
      </Title>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 760 }}>
          <thead>
            <tr>
              {['Token', 'Light', 'Dark', 'Its job here', 'What it sets'].map((h) => (
                <th key={h} style={th}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CHROME.map((row) => {
              const light = rootRules();
              const dark = darkRules();
              const name = `--mdt-${row.token}`;
              return (
                <tr key={row.token}>
                  <td style={{ ...td, ...mono, whiteSpace: 'nowrap' }}>{name}</td>
                  <td style={td}>
                    <div style={{ width: 54 }}>
                      <CopySwatch hex={hexIn(light, name)} token={`${name} (light)`} height={22} />
                    </div>
                  </td>
                  <td style={td}>
                    <div style={{ width: 54 }}>
                      <CopySwatch hex={hexIn(dark, name)} token={`${name} (dark)`} height={22} />
                    </div>
                  </td>
                  <td style={td}>{row.job}</td>
                  <td style={{ ...td, ...mono, fontSize: 11.5 }}>{row.where}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Note>
        <b>Three of these are raw ramp steps, not semantic names</b> —{' '}
        <code style={mono}>neutral-20</code>, <code style={mono}>neutral-30</code> and{' '}
        <code style={mono}>neutral-90</code>. Every one of them is a token, so no rule is broken,
        but the rest of the library reaches for <code style={mono}>border</code>,{' '}
        <code style={mono}>muted</code> and <code style={mono}>muted-foreground</code> for the same
        three jobs. Worth settling before the charts grow.
      </Note>
    </div>
  ),
};

/**
 * What this palette does not answer. A foundation page that only lists what exists
 * teaches people to improvise the rest, which is how colours get invented.
 */
export const WhatIsMissing: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Three gaps, all of them live. None of these is a colour to invent — each one is a decision for the design owner, logged where decisions are logged.">
        What is missing
      </Title>

      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>
        1 — the <code style={mono}>quiet</code> tone has no token
      </h2>
      <p
        style={{
          margin: '0 0 14px',
          fontSize: 13,
          maxWidth: '72ch',
          lineHeight: 1.65,
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        <code style={mono}>quiet</code> is a published tone, not an internal detail:{' '}
        <code style={mono}>ChartCountTone</code> is{' '}
        <code style={mono}>&apos;bar&apos; | &apos;crit&apos; | &apos;quiet&apos;</code>, and{' '}
        <code style={mono}>StackedBarsTone</code> carries it beside <code style={mono}>good</code>{' '}
        and <code style={mono}>warn</code>. A consumer can ask for it by name. It is the one mark
        colour with no <code style={mono}>--mdt-chart-*</code> token, so it reaches straight into
        the neutral ramp — at two different steps, depending on the chart:
      </p>
      <div style={{ overflowX: 'auto', marginBottom: 26 }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 700 }}>
          <thead>
            <tr>
              {['Token', 'Light', 'Dark', 'Where it is painted'].map((h) => (
                <th key={h} style={th}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {UNNAMED.map((row) => {
              const light = rootRules();
              const dark = darkRules();
              const name = `--mdt-${row.token}`;
              return (
                <tr key={row.token}>
                  <td style={{ ...td, ...mono, whiteSpace: 'nowrap' }}>{name}</td>
                  <td style={td}>
                    <div style={{ width: 54 }}>
                      <CopySwatch hex={hexIn(light, name)} token={`${name} (light)`} height={22} />
                    </div>
                  </td>
                  <td style={td}>
                    <div style={{ width: 54 }}>
                      <CopySwatch hex={hexIn(dark, name)} token={`${name} (dark)`} height={22} />
                    </div>
                  </td>
                  <td style={{ ...td, fontSize: 12.5 }}>
                    <div>{row.job}</div>
                    <div
                      style={{ ...mono, fontSize: 11, color: 'hsl(var(--mdt-muted-foreground))' }}
                    >
                      {row.where}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>
        2 — the amber is under 3:1 against the light card
      </h2>
      <p
        style={{
          margin: '0 0 22px',
          fontSize: 13,
          maxWidth: '72ch',
          lineHeight: 1.65,
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        Measured on the Marks page above, not asserted here. It ships with that known, and the
        mitigation is a legend or a label on every chart that uses it. It is not a colour to quietly
        brighten.
      </p>

      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>
        3 — there is no series palette
      </h2>
      <p
        style={{
          margin: '0 0 8px',
          fontSize: 13,
          maxWidth: '72ch',
          lineHeight: 1.65,
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        Nothing here answers &ldquo;colour six lines that are only different from each other&rdquo;.
        The status colours cannot do it — they carry verdicts. The five-step scale cannot — it is
        one hue. So a chart with six modules on it has nothing on-system to reach for, which is the
        gap that matters most as the chart layer grows.
      </p>
      <Note>
        <b>
          The five <code style={mono}>Category</code> families are the candidates
        </b>{' '}
        — indigo, teal, magenta, cyan and lime, declared on the{' '}
        <a href="?path=/docs/foundation-colors-palette--docs">Palette</a> page as carrying no
        meaning on purpose. They are not on this page yet because a series palette needs a dark step
        that works as a mark, and no Category family has one today. That gap is written down in{' '}
        <code style={mono}>MISSING-TOKENS.md</code> and is the design owner&rsquo;s call. Until it
        is ruled, there is nothing here to use — and inventing one is not an option.
      </Note>
    </div>
  ),
};
