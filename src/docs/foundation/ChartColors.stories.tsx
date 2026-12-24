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
import { DataTypes, Questions as QuestionsBlock } from './chartGuide';
import type { CSSProperties, ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Colors / Charts
 *
 * The colours a chart is allowed to paint with, and the rules for picking one.
 *
 * WHO THIS PAGE IS FOR: someone building a chart, who needs to know which token
 * to reach for. It is deliberately NOT the record of how the values were chosen.
 * That reasoning — the colour-difference measurements, the lightness maths, the
 * options that were tried and rejected — lives in `TOKENS.md` and
 * `DECISIONS.md`, and in the comments beside the tokens in `globals.css`. It was
 * on this page once and made it unreadable (Nirav, 2026-12-10: "why are we
 * showcasing this much info ... make the entire charts page clean"). If you are
 * tempted to add a measurement here, put it in the record and link to it.
 *
 * The line is MEASUREMENTS, not reasoning. `Types of data` and `Questions` carry
 * the why — why not the brand colours, what order, what to do past eight — in
 * plain words, added 2026-12-10 after Nirav asked for the Uber Base treatment.
 * Both live in `chartGuide.tsx`, because this file is near the 1000-line blocker.
 * Explain freely there; just never with a number that belongs in the record.
 *
 * Every hex is read live out of the running stylesheet, light and dark side by
 * side, the same way the Palette page reads its ladders. Nothing on this page
 * states a colour from memory, so a value here cannot go stale.
 *
 * There used to be a token-by-chart grid as well, removed 2026-12-10: it claimed
 * to be a measurement of `chart.css` but was hand-typed from one walk of it, and
 * had already drifted. If that mapping is wanted back it has to be GENERATED
 * from `chart.css`, the way `component-catalog.json` is generated from the CVA
 * definitions — not retyped.
 * ──────────────────────────────────────────────────────────────── */

interface Mark {
  token: string;
  job: string;
}

/** A mark's state. Reserved: never reach for one of these as "series four". */
const STATUS: Mark[] = [
  {
    token: 'chart-good',
    job: 'the mark is healthy',
  },
  {
    token: 'chart-warn',
    job: 'the mark needs attention',
  },
  {
    token: 'chart-crit',
    job: 'the mark is in trouble',
  },
];

/** A measurement that carries no verdict — how much, not how bad. */
const MAGNITUDE: Mark[] = [
  { token: 'chart-info', job: 'a neutral line' },
  { token: 'chart-bar', job: 'a count bar' },
];

/** One hue, light to dark: the only ramp in the chart palette. */
const SCALE: Mark[] = [1, 2, 3, 4, 5].map((n) => ({
  token: `chart-s${String(n)}`,
  job: n === 1 ? 'the lightest cell — nearly nothing' : `level ${String(n)} of five`,
}));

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
  },
  {
    token: 'chart-categorical-2',
    job: 'series two — magenta-50, a step we already ship',
  },
  {
    token: 'chart-categorical-3',
    job: 'series three — lime-60, a step we already ship',
  },
  { token: 'chart-categorical-4', job: 'series four — rust, new' },
  { token: 'chart-categorical-5', job: 'series five — violet, new' },
  {
    token: 'chart-categorical-6',
    job: 'series six — teal, new, only past five series',
  },
  {
    token: 'chart-categorical-7',
    job: 'series seven — cyan, new, only past five series',
  },
  {
    token: 'chart-categorical-8',
    job: 'series eight — plum, new, only past five series',
  },
];

/** The two grey jobs. Both say "no story here"; they differ in what the mark sits against. */
const GREYS: Mark[] = [
  {
    token: 'chart-quiet',
    job: 'a de-emphasised mark on the card — a column, a bar',
  },
  {
    token: 'chart-neutral',
    job: 'the same intent against other marks — a stacked segment, a legend key',
  },
];

/** The second magnitude scale: the blue ramp's curve, at the rust hue. */
const SEQ_B: Mark[] = [1, 2, 3, 4, 5].map((n) => ({
  token: `chart-seq-b-${String(n)}`,
  job: n === 1 ? 'the lightest step — nearly nothing' : `level ${String(n)} of five`,
}));

/** The Calm theme's eight, in token order. The names are the hues, not the slots. */
const CALM_NAMES = ['clay', 'fern', 'sand', 'steel', 'teal', 'mauve', 'olive', 'iris'] as const;

/**
 * The Calm theme: the same eight slots, every colour held to a similar intensity so that
 * no one series shouts over its neighbours. Picked with an attribute, not a prop.
 */
const CALM: Mark[] = CALM_NAMES.map((hue, i) => ({
  token: `chart-calm-${String(i + 1)}`,
  job: `series ${String(i + 1)} — ${hue}`,
}));

/** Calm's two magnitude scales: clay, then teal, on the Default theme's own curve. */
const calmScale = (slot: 'a' | 'b', hue: string): Mark[] =>
  [1, 2, 3, 4, 5].map((n) => ({
    token: `chart-calm-seq-${slot}-${String(n)}`,
    job: n === 1 ? `the lightest ${hue} — nearly nothing` : `level ${String(n)} of five`,
  }));
const CALM_SEQ_A = calmScale('a', 'clay');
const CALM_SEQ_B = calmScale('b', 'teal');

/**
 * The general tokens the charts borrow. None of these carries a value — they are
 * the furniture: where the axis sits, what is empty, what you are hovering.
 */
const CHROME: { token: string; job: string; where: string }[] = [
  {
    token: 'border',
    job: 'the axis rule and every gridline',
    where: 'border-bottom, stroke',
  },
  {
    token: 'muted',
    job: 'a cell with no data at all',
    where: "background on [data-level='0']",
  },
  {
    token: 'muted-foreground',
    job: 'axis numbers, captions, the footnote under a chart',
    where: 'color',
  },
  {
    token: 'foreground',
    job: 'a figure beside a mark, and the focus outline',
    where: 'color, outline',
  },
  {
    token: 'background',
    job: 'the 2px ring that keeps a dot off the line behind it',
    where: 'box-shadow, color',
  },
  {
    token: 'accent',
    job: 'the row or bin under the pointer',
    where: 'background on :hover',
  },
  {
    token: 'secondary',
    job: 'the row under the pointer',
    where: 'background on :hover',
  },
  {
    token: 'ring',
    job: 'the focus ring on a cell, a row, a legend button',
    where: 'outline on :focus-visible',
  },
  {
    token: 'neutral-20',
    job: 'the empty part of a bar track, and a legend button hovered',
    where: 'background',
  },
  {
    token: 'neutral-30',
    job: 'the edge of a legend button hovered',
    where: 'border-color',
  },
  {
    token: 'neutral-90',
    job: 'the second line of a row name, and the side figures',
    where: 'color',
  },
];

const th: CSSProperties = {
  textAlign: 'left',
  padding: '8px 10px',
  borderBottom: '1px solid hsl(var(--mdt-border))',
  fontSize: 'var(--mdt-font-size-caption)',
  fontWeight: 'var(--mdt-font-weight-semibold)',
  letterSpacing: 'var(--mdt-tracking-caps)',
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
  fontSize: 'var(--mdt-font-size-body)',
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
        fontSize: 'var(--mdt-font-size-body-small)',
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
          <span style={{ ...mono, fontSize: 'var(--mdt-font-size-body-small)' }}>
            {lightHex === '' ? 'missing' : lightHex}
          </span>
        </div>
      </td>
      <td style={td}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 54 }}>
            <CopySwatch hex={darkHex} token={`${name} (dark)`} height={26} />
          </div>
          <span style={{ ...mono, fontSize: 'var(--mdt-font-size-body-small)' }}>
            {darkHex === '' ? 'missing' : darkHex}
          </span>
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
      <h2
        style={{
          fontSize: 'var(--mdt-font-size-heading-small)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          margin: '0 0 4px',
        }}
      >
        {heading}
      </h2>
      <p
        style={{
          margin: '0 0 12px',
          fontSize: 'var(--mdt-font-size-body)',
          maxWidth: '72ch',
          lineHeight: 'var(--mdt-leading-500)',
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
          'The colours a chart may paint with, and the rules for picking one.',
          '',
          '**Start with Overview** — it says which kind of colour answers which kind of question,',
          'and carries the three rules. The other pages are the colours themselves.',
          '',
          '**Light and dark sit side by side on every row.** You never choose between them: the',
          'token carries both and the page decides. Click any swatch to copy its hex.',
          '',
          'Charts have three themes. **Default** needs no attribute. **Calm** is picked with',
          '`data-chart-theme="calm"` on any wrapper above the charts — see Themes. **Lively** is',
          'not built yet; see Gaps.',
          '',
          'Why each value is what it is — the measurements, the alternatives that were rejected —',
          'is in `TOKENS.md` and `DECISIONS.md`, deliberately not here.',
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

/** The body text under a gap heading. */
const gapText: CSSProperties = {
  margin: '0 0 22px',
  fontSize: 'var(--mdt-font-size-body)',
  maxWidth: '72ch',
  lineHeight: 'var(--mdt-leading-500)',
  color: 'hsl(var(--mdt-muted-foreground))',
};

const SwitchProof = (): ReactNode => {
  const row = (label: string, theme?: 'calm') => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <span
        style={{ ...mono, fontSize: 'var(--mdt-font-size-body-small)', width: 190, flexShrink: 0 }}
      >
        {label}
      </span>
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
      <h2
        style={{
          fontSize: 'var(--mdt-font-size-heading-small)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          margin: '0 0 4px',
        }}
      >
        See it work
      </h2>
      <p
        style={{
          margin: '0 0 12px',
          fontSize: 'var(--mdt-font-size-body)',
          maxWidth: '72ch',
          lineHeight: 'var(--mdt-leading-500)',
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        Both rows are the same eight swatches asking for the same eight tokens. The only difference
        is one attribute on the wrapper above them.
      </p>
      {row('no attribute', undefined)}
      {row('data-chart-theme="calm"', 'calm')}
    </section>
  );
};

/** A row of the "which colour do I want" table. */
const JOBS: { question: string; use: string; token: string; example: string }[] = [
  {
    question: 'Which one is this?',
    use: 'Series colours',
    token: 'chart-categorical-1…8',
    example: 'Three services on one line chart',
  },
  {
    question: 'How much is this?',
    use: 'A scale',
    token: 'chart-seq-a-1…5, chart-seq-b-1…5',
    example: 'A heat table, a density map',
  },
  {
    question: 'Is this all right?',
    use: 'Status colours',
    token: 'chart-good, chart-warn, chart-crit',
    example: 'An uptime bar, a health block',
  },
  {
    question: 'Nothing — ignore this bit',
    use: 'Grey',
    token: 'chart-quiet, chart-neutral',
    example: 'The empty part of a bar',
  },
];

/** The four jobs, as a table you can read in ten seconds. */
const WhichColour = (): ReactNode => (
  <div style={{ overflowX: 'auto', marginBottom: 28 }}>
    <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 620 }}>
      <thead>
        <tr>
          {['What the chart is saying', 'Reach for', 'Tokens', 'For example'].map((h) => (
            <th key={h} style={th}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {JOBS.map((j) => (
          <tr key={j.question}>
            <td style={{ ...td, fontWeight: 'var(--mdt-font-weight-semibold)' }}>{j.question}</td>
            <td style={td}>{j.use}</td>
            <td style={{ ...td, ...mono, fontSize: 'var(--mdt-font-size-code)' }}>{j.token}</td>
            <td style={{ ...td, color: 'hsl(var(--mdt-muted-foreground))' }}>{j.example}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/**
 * Start here. What each kind of chart colour is for, and the three rules that keep a
 * chart readable. Everything else on this page is the colours themselves.
 */
export const Overview: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Which colour to use, and the three rules. Every hex on this page is read live from the running stylesheet, in both themes — click a swatch to copy it.">
        Chart colours
      </Title>
      <WhichColour />
      <h2
        style={{
          fontSize: 'var(--mdt-font-size-heading-small)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          margin: '0 0 10px',
        }}
      >
        The three rules
      </h2>
      <Note>
        <b>1 · Use series colours in order.</b> The first thing in your chart gets{' '}
        <code style={mono}>categorical-1</code>, the second gets{' '}
        <code style={mono}>categorical-2</code>, and so on. Do not skip, do not pick the one you
        like, and do not start over at one when you run out — if a chart has more than eight things
        in it, group the small ones as &ldquo;Other&rdquo; or split it into several charts.
        <br />
        <br />
        <b>A colour belongs to a thing, not to a position.</b> If a filter hides one series, the
        others keep the colours they had. Repainting them makes people think the data changed.
      </Note>
      <Note>
        <b>2 · Never mix series colours with status colours.</b> Status says{' '}
        <i>good, warning, trouble</i>. Series says <i>which one</i>. Put both in the same chart and
        red stops meaning &ldquo;bad&rdquo; — it starts meaning &ldquo;the third one&rdquo;. Never
        reach for <code style={mono}>chart-crit</code> because you have run out of series colours.
      </Note>
      <Note>
        <b>3 · Colour is never the only signal.</b> Every chart carries a legend, or labels on the
        marks, or both. Roughly one person in twelve cannot separate some of these pairs by colour
        alone, and nobody can read a chart printed in black and white. The colours are chosen to be
        as distinguishable as they can be — they are not a substitute for saying what a mark is.
      </Note>
      <h2
        style={{
          fontSize: 'var(--mdt-font-size-heading-small)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          margin: '26px 0 10px',
        }}
      >
        Reading the tables below
      </h2>
      <Note>
        Each colour shows its <b>light and dark value side by side</b>. You do not pick between them
        — the token carries both, and the page you put it on decides which one shows.
        <br />
        <br />
        The two right-hand columns are <b>contrast</b> against whatever sits behind the mark. A
        shape wants <b>3:1</b>; text sitting on a filled area wants <b>4.5:1</b>. A figure{' '}
        <b style={{ color: 'hsl(var(--mdt-red-70))' }}>in red</b> is below its floor, which means
        that colour must not be the only thing telling you what the mark is. Where that happens it
        is deliberate and said so on the spot.
        <br />
        <br />
        Every pair has also been checked for colour-blind readability. The numbers behind that, and
        the reasoning behind every value, are in <code style={mono}>TOKENS.md</code> and{' '}
        <code style={mono}>DECISIONS.md</code> — they are the record, not something you need to read
        to use these.
      </Note>
    </div>
  ),
};

/**
 * What kind of thing are you colouring? The step before picking a colour at all —
 * four kinds of data, and which palette each one wants.
 */
export const TypesOfData: Story = {
  render: () => (
    <div style={page}>
      <DataTypes />
    </div>
  ),
};

/**
 * The eight identity colours. The ones you reach for when a chart shows several
 * unrelated things and the colour only has to say which is which.
 */
export const Series: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Eight colours that say which one, and nothing else. Use them in order.">
        Series colours
      </Title>
      <Group
        heading="The eight"
        lead="Assign them top to bottom: the first series in your chart is categorical-1, the second is categorical-2. Six, seven and eight exist for the charts that genuinely need that many — past five, any palette gets harder to read, so prefer grouping to adding."
        marks={SERIES}
        measure="mark"
      />
      <Note>
        <b>These say nothing about whether the news is good.</b> They are names, not verdicts. A
        chart that needs to show health reaches for the status colours instead — and never both in
        one plot.
      </Note>
      <Group
        heading="Grey — the mark you are not meant to look at"
        lead="Two tokens, because it is two jobs. Use chart-quiet for something sitting on the card, like the empty part of a bar. Use chart-neutral where it sits against other coloured marks, like a segment in a stacked bar, because the lighter grey would disappear into its neighbours."
        marks={GREYS}
        measure="quiet"
      />
      <Note>
        <b>The greys are faint on purpose</b>, so they sit below the usual contrast floor and the
        figures above are not flagged. That is the job — it is the mark you are being asked to skip
        past. Every chart that uses one prints the number as text beside it, so the value is never
        carried by the colour.
      </Note>
    </div>
  ),
};

/**
 * The magnitude scales. One hue, five steps, light to dark — the only chart colours
 * that mean a quantity rather than a name or a state.
 */
export const Scales: Story = {
  render: () => (
    <div style={page}>
      <Title lead="One hue running light to dark. Lighter means less. Use these when the colour itself is the number.">
        Scales
      </Title>
      <Note>
        <b>A scale is for one measure, not for several things.</b> A heat table, a density map, a
        calendar of busy days. If your chart shows separate things rather than more-and-less of one
        thing, you want the series colours instead.
        <br />
        <br />
        <b>There are two, and that is on purpose.</b> You need a second only when one chart shows
        two different quantities side by side, which is rare. Eight scales — one per series colour —
        would not work even if they existed: a scale uses up its light-to-dark range on the
        quantity, leaving only hue to tell two scales apart, and at the pale end every scale is
        nearly white whatever its hue.
      </Note>
      <Group
        heading="Scale A — blue"
        lead="The default scale. Also addressable as chart-s1…s5, the names it originally shipped under; both work and always will."
        marks={SCALE}
        measure="fill"
      />
      <Group
        heading="Scale B — rust"
        lead="For the second quantity, when a chart genuinely has two. Built on exactly the same light-to-dark curve as Scale A, so the two behave identically and differ only in colour."
        marks={SEQ_B}
        measure="fill"
      />
      <Note>
        Contrast here is measured as <b>text sitting on the colour</b>, not the colour against the
        card — a scale step is a filled area with a label on it, so that is the number that matters.
      </Note>
    </div>
  ),
};

/**
 * The reserved colours. These three mean good, warning and trouble, and they are not
 * available for anything else.
 */
export const Status: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Three colours that carry a verdict. Reserved — never borrowed as extra series colours.">
        Status colours
      </Title>
      <Group
        heading="Status — reserved"
        lead="Use these only when the chart is actually judging what it measures. They always ship with a legend, an icon or a label, because red and green alone are exactly the pair most colour-blind readers cannot separate."
        marks={STATUS}
        measure="mark"
      />
      <Group
        heading="Measured, but not judged"
        lead="Two more for the charts that count something without saying whether the number is good: a neutral line and a plain count bar."
        marks={MAGNITUDE}
        measure="mark"
      />
      <Note>
        <b>The amber sits below the contrast floor on a light card</b> — the figure above says so.
        That was a deliberate choice when these landed, not an oversight, and the condition attached
        to it is that any chart using it carries a legend or a label. Do not quietly brighten it; it
        is a shared token and the console renders it too.
      </Note>
    </div>
  ),
};

/**
 * Themes. The same slots, different values, swapped with one attribute — no component
 * changes and no prop to pass.
 */
export const Themes: Story = {
  render: () => (
    <div style={page}>
      <Title lead="The same eight slots, filled differently. Put one attribute on a wrapper and every chart inside it changes palette.">
        Themes
      </Title>
      <Note>
        <b>How to use one.</b> Put <code style={mono}>data-chart-theme=&quot;calm&quot;</code> on
        any element above your charts — a dashboard, a panel, a single card — and every chart inside
        it picks up that theme.
        <br />
        <br />
        <b>Default needs no attribute.</b> That is what makes it the default, and it means nothing
        you have already built changes. There is no prop to thread through and no component to
        update.
      </Note>
      <SwitchProof />
      <h2
        style={{
          fontSize: 'var(--mdt-font-size-heading-small)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          margin: '0 0 10px',
        }}
      >
        Which theme to use
      </h2>
      <Note>
        <b>Default</b> — the normal choice. The colours are as far apart as they can be, so a busy
        chart with six or seven series stays readable.
        <br />
        <br />
        <b>Calm</b> — for dense operational screens where several charts sit together. Every colour
        is held to a similar intensity, so no single series jumps out and the wall of dashboards
        reads as one surface. The trade is that its colours are a little closer to each other than
        Default&apos;s, so Calm charts lean harder on their legends and labels.
        <br />
        <br />
        <b>Lively</b> is planned and not built yet. See the Gaps page.
      </Note>
      <Group
        heading="Calm — the eight"
        lead="Clay, fern, sand, steel, teal, mauve, olive and iris. These fill the same eight slots: with the attribute set, categorical-1 is clay."
        marks={CALM}
        measure="mark"
      />
      <Group
        heading="Calm — scale A, clay"
        lead="Calm brings its own two scales, on the same light-to-dark curve as every other scale in the library."
        marks={CALM_SEQ_A}
        measure="fill"
      />
      <Group
        heading="Calm — scale B, teal"
        lead="The second quantity, same curve, different hue. Clay and teal are the pair of Calm's eight that stay furthest apart across a whole ramp."
        marks={CALM_SEQ_B}
        measure="fill"
      />
    </div>
  ),
};

/**
 * The general tokens a chart borrows for everything that is not data — grids, labels,
 * hovers. A chart has no colours of its own for these.
 */
export const Furniture: Story = {
  render: () => (
    <div style={page}>
      <Title lead="Everything on a chart that is not a data mark: the grid, the axis, the hover, the labels. None of it is a chart colour.">
        Furniture
      </Title>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 760 }}>
          <thead>
            <tr>
              {['Token', 'Light', 'Dark', 'What it is for', 'What it sets'].map((h) => (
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
                  <td style={{ ...td, ...mono, fontSize: 'var(--mdt-font-size-code)' }}>
                    {row.where}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Note>
        <b>Charts use the system&apos;s own tokens here</b>, the same ones every other component
        uses. That is deliberate: a chart should not have a private idea of what a border or a muted
        label looks like.
        <br />
        <br />
        Three of these reach for a raw ramp step — <code style={mono}>neutral-20</code>,{' '}
        <code style={mono}>neutral-30</code> and <code style={mono}>neutral-90</code> — where the
        rest of the library would use <code style={mono}>border</code>,{' '}
        <code style={mono}>muted</code> and <code style={mono}>muted-foreground</code>. They are
        still tokens, so no rule is broken, but it is worth tidying before the charts grow.
      </Note>
    </div>
  ),
};

/**
 * Why these colours and not the brand's, what order to use them in, and the rest of
 * what people actually ask. The reasoning in words — the numbers stay in the record.
 */
export const Questions: Story = {
  render: () => (
    <div style={page}>
      <QuestionsBlock />
    </div>
  ),
};

/**
 * What this palette does not answer yet. A page that lists only what exists teaches
 * people to improvise the rest, which is how colours get invented.
 */
export const Gaps: Story = {
  render: () => (
    <div style={page}>
      <Title lead="What is not here yet. None of it is a colour to invent — if you need one of these, say so rather than reaching for something close.">
        Gaps
      </Title>
      <h2
        style={{
          fontSize: 'var(--mdt-font-size-heading-small)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          margin: '0 0 4px',
        }}
      >
        1 — nothing shows &ldquo;above or below&rdquo;
      </h2>
      <p style={gapText}>
        There is no scale for a number that can go either way — faster and slower than target, over
        and under budget, up and down on the week. A normal scale cannot do it: it runs in one
        direction from one colour. That needs two colours meeting at a neutral middle, and it is
        ruled but not built.
      </p>
      <h2
        style={{
          fontSize: 'var(--mdt-font-size-heading-small)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          margin: '0 0 4px',
        }}
      >
        2 — the third theme is missing
      </h2>
      <p style={gapText}>
        <b>Default</b> and <b>Calm</b> both ship. <b>Lively</b>, meant for pages people read rather
        than operate, does not. Five of its sixteen colours work as large filled areas but are too
        faint for a thin line or a small dot &mdash; and which five changes between light and dark,
        which is the awkward part. Nothing in the chart layer can currently express &ldquo;this one
        is for fills only&rdquo;, so shipping it before that exists would hand you a trap. The
        colours themselves are finished and written down, so picking it up later is building rather
        than deciding.
      </p>
      <h2
        style={{
          fontSize: 'var(--mdt-font-size-heading-small)',
          fontWeight: 'var(--mdt-font-weight-semibold)',
          margin: '0 0 4px',
        }}
      >
        3 — the amber is under contrast on light
      </h2>
      <p style={gapText}>
        Known, measured on the Status page, and shipped that way on purpose. The condition is that
        any chart using it carries a legend or a label. It is not a colour to quietly brighten.
      </p>
      <Note>
        <b>Found something missing?</b> Log it in <code style={mono}>MISSING-TOKENS.md</code> — say
        what you were looking for, not just what was absent. The next person searches with words,
        and yours are the evidence.
      </Note>
    </div>
  ),
};
