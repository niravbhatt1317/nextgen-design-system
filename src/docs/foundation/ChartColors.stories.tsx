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
 * The series palette: identity, never a verdict. Assigned in token order and never
 * cycled — `categorical-1` is the first series in a chart, `categorical-8` the eighth.
 * No chart in this library paints with them yet; they are the vocabulary a chart that
 * shows several unrelated things is supposed to reach for instead of inventing one.
 */
const SERIES: Mark[] = [
  {
    token: 'chart-categorical-1',
    job: 'series one — indigo-60, a step we already ship',
    charts: [],
  },
  {
    token: 'chart-categorical-2',
    job: 'series two — magenta-50, a step we already ship',
    charts: [],
  },
  {
    token: 'chart-categorical-3',
    job: 'series three — lime-60, a step we already ship',
    charts: [],
  },
  { token: 'chart-categorical-4', job: 'series four — rust, new', charts: [] },
  { token: 'chart-categorical-5', job: 'series five — violet, new', charts: [] },
  {
    token: 'chart-categorical-6',
    job: 'series six — teal, new, only past five series',
    charts: [],
  },
  {
    token: 'chart-categorical-7',
    job: 'series seven — cyan, new, only past five series',
    charts: [],
  },
  {
    token: 'chart-categorical-8',
    job: 'series eight — plum, new, only past five series',
    charts: [],
  },
];

/** The two grey jobs. Both say "no story here"; they differ in what the mark sits against. */
const GREYS: Mark[] = [
  {
    token: 'chart-quiet',
    job: 'a de-emphasised mark on the card — a column, a bar',
    charts: ['Bar list', 'Columns'],
  },
  {
    token: 'chart-neutral',
    job: 'the same intent against other marks — a stacked segment, a legend key',
    charts: ['Stacked bars'],
  },
];

/** The second magnitude scale: the blue ramp's curve, at the rust hue. */
const SEQ_B: Mark[] = [1, 2, 3, 4, 5].map((n) => ({
  token: `chart-seq-b-${String(n)}`,
  job: n === 1 ? 'the lightest step — nearly nothing' : `level ${String(n)} of five`,
  charts: [] as ChartName[],
}));

/** The Calm theme's eight, in token order. The names are the hues, not the slots. */
const CALM_NAMES = ['clay', 'fern', 'sand', 'steel', 'teal', 'mauve', 'olive', 'iris'] as const;

/**
 * The Calm theme: the same eight slots, held inside a narrow chroma band so that no one
 * series shouts over its neighbours. Picked under a theme attribute, not by a prop.
 */
const CALM: Mark[] = CALM_NAMES.map((hue, i) => ({
  token: `chart-calm-${String(i + 1)}`,
  job: `series ${String(i + 1)} — ${hue}`,
  charts: [] as ChartName[],
}));

/** Calm's two magnitude scales: clay, then teal, on the Default theme's own curve. */
const calmScale = (slot: 'a' | 'b', hue: string): Mark[] =>
  [1, 2, 3, 4, 5].map((n) => ({
    token: `chart-calm-seq-${slot}-${String(n)}`,
    job: n === 1 ? `the lightest ${hue} — nearly nothing` : `level ${String(n)} of five`,
    charts: [] as ChartName[],
  }));
const CALM_SEQ_A = calmScale('a', 'clay');
const CALM_SEQ_B = calmScale('b', 'teal');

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

const th: CSSProperties = {
  textAlign: 'left',
  padding: '8px 10px',
  borderBottom: '1px solid hsl(var(--mdt-border))',
  fontSize: 11.5,
  fontWeight: 600,
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
  color: 'hsl(var(--mdt-muted-foreground))',
  /* Deliberately NOT nowrap. A heading like "Text on it, light" sets a hard floor on its column,
     and six of those floors pushed the table past the docs column — which is 810px at a 1200px
     viewport, not the full width — so every table grew its own horizontal scrollbar. The token
     cell keeps its nowrap, because a token name is for copying and must not break mid-name. */
  hyphens: 'none',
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
type Measure = 'mark' | 'fill' | 'quiet';

/**
 * `quiet` has no floor on purpose. A de-emphasis grey is faint BECAUSE that is the job — it is
 * the mark you are being asked not to look at. Holding it to the 3:1 a mark wants would report a
 * failure that is a design decision, which is how a real one gets lost in the noise. The charts
 * that use it print the figure as text beside it, so colour is never the only carrier.
 */
const FLOOR: Record<Measure, number> = { mark: 3, fill: 4.5, quiet: 0 };

const HEADS: Record<Measure, [string, string]> = {
  mark: ['On light card', 'On dark card'],
  fill: ['Text on it, light', 'Text on it, dark'],
  quiet: ['On light card', 'On dark card'],
};

/** The ratio a group cares about, for one theme's rules. */
const ratioFor = (measure: Measure, rules: CSSStyleRule[], hex: string): number =>
  measure === 'fill'
    ? contrast(hexIn(rules, '--mdt-foreground'), hex)
    : contrast(hex, hexIn(rules, '--mdt-card'));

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
  const darkHex = hexIn(dark, name, light);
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
          'Every `--mdt-chart-*` colour — the only tokens in the system that paint a data mark —',
          'and the general tokens the charts borrow for everything that is not data.',
          '',
          '**Light and dark are side by side on every row**, both read live from the stylesheet, so',
          'a pair cannot go stale and dark is never a guess. Click any swatch to copy its hex.',
          '',
          'Two sets, ruled two months apart. The **status, magnitude and scale** tokens landed',
          '2026-10-28, from the ten Pranjal picked for the console’s Health charts on 2026-10-15.',
          'The **series palette** — eight colours for identity, two greys, and a second magnitude',
          'scale — was ruled by Nirav on 2026-12-10 as the first of three chart themes, and the',
          '**Calm theme** the same day as the second. A theme is picked with a `data-chart-theme`',
          'attribute on any ancestor; the Default theme needs no attribute, which is what makes it',
          'the default. Lively, the third, is not here yet.',
          '',
          'See [Palette](?path=/docs/foundation-colors-palette--docs) for the twelve families every',
          'other colour in the system comes from.',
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
      <Title lead="The ten that answer “how good” and “how much”. The eight that answer “which one” are on the Series page. Every hex is read from the running stylesheet; click a swatch to copy it.">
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
        heading="Scale A — one hue, five steps"
        lead="A ramp, and the one place a chart colour means a quantity rather than a state. Lighter is less. Addressable as chart-seq-a-1…5 as well, which is how Scale B is addressed; the s1…s5 names stay because a published name never leaves."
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
 * The Default chart theme: eight colours for identity, two greys for de-emphasis, and a
 * second magnitude scale beside the blue one. Every hex is read live, light and dark.
 */
export const TheSeries: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Eight colours that answer “which one”, and nothing else. Ruled 2026-12-10; the first of three chart themes.">
        The series palette
      </Title>
      <Note>
        <b>Two rules, and they are the whole of it.</b>
        <br />
        <b>1 · Assign in order, never cycle.</b> The first series in a chart is{' '}
        <code style={mono}>categorical-1</code>, the second <code style={mono}>categorical-2</code>.
        A ninth series is never a generated hue — it folds into “Other”, or the chart becomes small
        multiples. Colour follows the entity, never its rank, so a filter that removes a series must
        not repaint the ones that survive.
        <br />
        <b>2 · Never mix these with status.</b> <code style={mono}>chart-good</code>,{' '}
        <code style={mono}>warn</code> and <code style={mono}>crit</code> answer “how bad”. These
        answer “which one”. A chart that shows both in the same plot teaches people that a colour
        means two different things, and the reserved set stops meaning anything.
      </Note>
      <Group
        heading="Series — identity, no verdict"
        lead="All 28 pairs measure ΔE 15.1 or better in OKLab, in both themes, and every value clears 3:1 against its own surface. Past five series separation falls off — 6, 7 and 8 are for the charts that genuinely need them, and they still carry a legend."
        marks={SERIES}
        measure="mark"
      />
      <Group
        heading="Grey — no story to tell"
        lead="Not one token, because it is not one job. A column on a card only has to recede from the card. A stacked segment sits against its neighbours, where the lighter grey would disappear instead of reading as a deliberate choice. Both point at ramp steps the charts were already naming directly."
        marks={GREYS}
        measure="quiet"
      />
      <Note>
        <b>The faintness is the point, so these two carry no floor.</b>{' '}
        <code style={mono}>chart-quiet</code> measures about 1.5:1 against the light card — well
        under what a mark wants — and that is the design, not a defect: it is the mark you are being
        asked not to look at. Every chart that uses it prints the figure as text beside it (
        <code style={mono}>mdt-chart-col__n</code>, <code style={mono}>mdt-chart-bar__v</code>), so
        colour is never the only thing carrying the value.
      </Note>
      <Group
        heading="Scale B — magnitude, second hue"
        lead="Generated on the exact lightness and chroma curve of the blue scale above, at the rust hue, so the two behave identically and differ only in hue. Two is this theme's cap: a third drops the worst pair from ΔE 18.3 to 13.3 at the two steps where hue still does any work."
        marks={SEQ_B}
        measure="fill"
      />
      <Note>
        <b>Where the dark values come from.</b> Not from the Category ramps. Their dark generation
        collapses eleven steps onto four near-white pastels that sit ΔE 2.1 apart, which cannot
        carry eight series. Dark here is the light set lifted by a constant +0.08 in OKLab lightness
        — holding the lift constant is what keeps the two themes reading as one family — except 6
        and 7, hand-picked because the plain lift put dark teal and dark cyan at a colour-blind ΔE
        of 4.3.
      </Note>
    </div>
  ),
};

/**
 * The switch, painted live. The top row reads `--mdt-chart-categorical-1..8` with no
 * attribute set; the bottom row is the identical markup inside one
 * `data-chart-theme="calm"` wrapper. If the two rows ever match, the switch is broken.
 */
const SwitchProof = (): ReactNode => {
  const row = (label: string, theme?: 'calm') => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <span style={{ ...mono, fontSize: 12, width: 190, flexShrink: 0 }}>{label}</span>
      <div
        {...(theme === undefined ? {} : { 'data-chart-theme': theme })}
        style={{ display: 'flex', gap: 4, flex: 1 }}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div
            key={n}
            style={{
              flex: 1,
              height: 34,
              borderRadius: 4,
              background: `hsl(var(--mdt-chart-categorical-${String(n)}))`,
            }}
          />
        ))}
      </div>
    </div>
  );
  return (
    <section style={{ marginBottom: 34 }}>
      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>The switch, painted live</h2>
      <p
        style={{
          margin: '0 0 12px',
          fontSize: 13,
          maxWidth: '72ch',
          lineHeight: 1.6,
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        Both rows are the same eight <code style={mono}>div</code>s reading the same eight slot
        names. The only difference is one attribute on the wrapper. No component below knows a theme
        exists.
      </p>
      {row('no attribute', undefined)}
      {row('data-chart-theme="calm"', 'calm')}
    </section>
  );
};

/**
 * The Calm chart theme: the same eight slots and two scales as Default, at a narrow
 * chroma band. Second of the three themes. Every hex read live, light and dark.
 */
export const TheCalmTheme: Story = {
  render: () => (
    <div style={page}>
      <Title lead="The same eight slots, held to a narrow chroma band so nothing shouts. Ruled 2026-12-10; second of three chart themes.">
        The Calm theme
      </Title>
      <Note>
        <b>A theme is an attribute, not a prop.</b> Put{' '}
        <code style={mono}>data-chart-theme=&quot;calm&quot;</code> on any ancestor of a chart and
        every <code style={mono}>--mdt-chart-categorical-*</code> and{' '}
        <code style={mono}>--mdt-chart-seq-*</code> slot inside it points at Calm&apos;s own values
        instead. <b>No chart component changes to gain a theme</b>, and nothing has to match
        &ldquo;dark AND calm&rdquo; — the Calm tokens carry their own dark values, so one rule
        serves both. The Default theme needs no attribute, which is what makes it the default.
      </Note>
      <SwitchProof />
      <Group
        heading="Calm series — identity, inside a narrow chroma band"
        lead="Chroma is held between 0.095 and 0.118 in OKLch across all eight. That band is the theme. It is also what it costs: with chroma near-constant, separation comes from lightness and hue alone, and the worst of the 28 pairs measures ΔE 14.1 rather than Default's 15.1. Colour-blind separation is better than Default's, at 9.0 against 7.1, and every value clears 3:1 on its own surface in both themes. The two contrast columns are measured against --mdt-card, which is white in light and #07101F in dark; on a raised card (--mdt-surface-raised, #172336) every dark figure is about 0.8 lower and the lowest becomes 3.19:1."
        marks={CALM}
        measure="mark"
      />
      <Note>
        <b>ΔE 14.1 is under the 15 floor, and that was chosen rather than missed.</b> A six-colour
        Calm set does clear 15; it was offered on 2026-12-10 and declined, because a theme that
        cannot carry eight series is not the same theme. The floor exists because a pair below it is
        hard to tell apart in full colour, so <b>Calm charts owe a legend and direct labels</b> —
        the same debt every chart in this library already carries.
      </Note>
      <Group
        heading="Calm scale A — magnitude, clay"
        lead="Clay and teal are the two of Calm's eight that stay readable across a whole ramp. Both scales ride the mean of the Default theme's blue and rust curves, so every scale in the library behaves identically and differs only in hue."
        marks={CALM_SEQ_A}
        measure="fill"
      />
      <Group
        heading="Calm scale B — magnitude, teal"
        lead="Two scales, as in Default. Clay against teal separates by ΔE 24.8 at the top step and 2.4 at the lightest — the same shape as Default's own two (25.9 and 2.3), because two ramps that both start near-white must meet there. A scale is read against its own neighbours, not against the other scale's first step."
        marks={CALM_SEQ_B}
        measure="fill"
      />
      <Note>
        <b>Dark is a constant lift, but not the same constant.</b> Calm&apos;s dark set is the light
        set lifted by <b>+0.138</b> in OKLab lightness, against Default&apos;s +0.08. The constant
        is a property of where a theme&apos;s light band sits, not a universal: Calm&apos;s bottoms
        at L 0.419 against Default&apos;s 0.449.
        <br />
        <b>The two dark surfaces disagree, and that is what settled it.</b>{' '}
        <code style={mono}>--mdt-card</code> is <code style={mono}>#07101F</code>;{' '}
        <code style={mono}>--mdt-surface-raised</code>, a card on a card, is{' '}
        <code style={mono}>#172336</code>. Charts appear on both. At +0.08 Calm clears the 3:1 mark
        floor on the card by 0.02 at mauve and <b>fails on a raised surface</b>, where fern, steel
        and mauve measure 2.74, 2.90 and 2.50:1. Lifting only those three was measured and rejected
        — it pulls mauve into clay and takes the set from ΔE 14.2 to 9.9. Lifted together: ΔE 14.0,
        CVD 9.2, and 3.85:1 on the card against 3.19:1 on a raised surface — more headroom than the
        Default theme&apos;s own 3.74 and 3.10 — with nothing sitting on the gamut edge.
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
      <Title lead="Two of the three gaps this page carried were closed by the 2026-12-10 ruling. What is left, and what the ruling opened, is below — none of it is a colour to invent.">
        What is missing
      </Title>

      <Note>
        <b>Closed 2026-12-10.</b>
        <br />
        <b>The quiet tone had no token.</b> It reached straight into the neutral ramp, at two
        different steps depending on the chart. It now has two:{' '}
        <code style={mono}>chart-quiet</code> for a mark on the card and{' '}
        <code style={mono}>chart-neutral</code> for a mark against other marks. Same two ramp steps,
        so nothing moved a pixel — the role is what is named now.
        <br />
        <b>There was no series palette.</b> There is one:{' '}
        <code style={mono}>chart-categorical-1…8</code> on the{' '}
        <a href="?path=/docs/foundation-colors-charts--the-series">Series</a> page, with its own
        dark values rather than the Category ramps&rsquo;, because those collapse onto four
        near-white pastels in dark.
      </Note>

      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '26px 0 4px' }}>
        1 — the amber is under 3:1 against the light card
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
        2 — there is no divergent scale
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
        Nothing here answers &ldquo;above or below a baseline&rdquo; — faster and slower than
        target, over and under budget, a change that can go either way. A sequential scale cannot do
        it: it has one hue and one direction. That needs two poles and a neutral midpoint, and the
        only pair that holds in both themes is magenta ↔ cyan; red ↔ blue breaks in dark, where the
        lightness stops climbing. Ruled but not built.
      </p>

      <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px' }}>
        3 — two of the three chart themes are not built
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
        The 2026-12-10 ruling set three: <b>Default</b> (this one), <b>Calm</b> for dense
        operational dashboards, and <b>Lively</b> for surfaces people read rather than operate. Only
        Default exists. A chart asking for either of the others today has nothing to reach for.
      </p>
      <Note>
        <b>Lively is blocked on a capability, not on a decision.</b> Three of its sixteen values sit
        under 3:1 on their own surface, which is legal for a large fill carrying a legend, a label
        and a table view, and illegal for a 2px line or an 8px marker. Something has to enforce that
        split before the tokens ship, or the tokens are a trap. Calm is blocked on nothing but
        sequence, and is the next one.
      </Note>
    </div>
  ),
};
