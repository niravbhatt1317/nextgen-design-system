/* ────────────────────────────────────────────────────────────────
 * The explaining half of Foundation / Colors / Charts.
 *
 * The tables on the Charts page say WHICH token. This file says WHY
 * these colours and HOW to choose between them — the two questions
 * people actually arrive with, and the two a token table cannot
 * answer. Modelled on the way Uber's Base documents its data
 * visualisation palette (Nirav, 2026-12-10).
 *
 * It lives in its own module rather than in the stories file for a
 * boring reason: that file was at 847 lines against a 1000-line
 * blocker. Keep prose here and story exports there.
 *
 * SAME RULE AS THE STORIES FILE: plain language, no measurements.
 * "How were these picked" describes the method, never the numbers.
 * The numbers belong in `TOKENS.md` and `DECISIONS.md`.
 * ──────────────────────────────────────────────────────────────── */
import { Note, Title, mono } from './colorLab';
import type { CSSProperties, ReactNode } from 'react';

const MUTED = 'hsl(var(--mdt-muted-foreground))';
const SEMIBOLD = 'var(--mdt-font-weight-semibold)';

const prose: CSSProperties = {
  margin: '0 0 14px',
  fontSize: 'var(--mdt-font-size-body)',
  maxWidth: '72ch',
  lineHeight: 'var(--mdt-leading-500)',
  color: MUTED,
};

const h2: CSSProperties = {
  fontSize: 'var(--mdt-font-size-heading-small)',
  fontWeight: SEMIBOLD,
  margin: '28px 0 8px',
};

const card: CSSProperties = {
  border: '1px solid hsl(var(--mdt-border))',
  borderRadius: 8,
  padding: 16,
  marginBottom: 14,
  background: 'hsl(var(--mdt-card))',
};

/** One branch of the data-type tree: what it is, what it looks like here, what to paint it with. */
interface Leaf {
  name: string;
  what: string;
  example: string;
  reach: string;
  token: string;
}
interface Branch {
  family: string;
  kind: string;
  blurb: string;
  leaves: [Leaf, Leaf];
}

const TREE: [Branch, Branch] = [
  {
    family: 'Categorical',
    kind: 'qualitative — names, not amounts',
    blurb: 'Things you can count how many OF, but cannot do arithmetic on.',
    leaves: [
      {
        name: 'Nominal',
        what: 'Named groups with no order. Rearranging them loses nothing.',
        example: 'Service, agent, ticket category, site, region, vendor',
        reach: 'Series colours, in token order',
        token: 'chart-categorical-1…8',
      },
      {
        name: 'Ordinal',
        what: 'Groups that do have an order, but not one you can measure the gaps in.',
        example: 'Priority P1–P4, severity, satisfaction rating, T-shirt sizing',
        reach:
          'A scale, so the order is visible. If the order runs good → bad, that is status, not a scale.',
        token: 'chart-seq-a-1…5  ·  chart-good / warn / crit',
      },
    ],
  },
  {
    family: 'Numerical',
    kind: 'quantitative — amounts you can do arithmetic on',
    blurb: 'A value where the distance between two readings means something.',
    leaves: [
      {
        name: 'Discrete',
        what: 'Whole numbers. There is no value between two of them.',
        example: 'Open tickets, agents online, failed jobs, assets imported',
        reach:
          'Usually one colour and the number itself. A scale only when you are shading by size.',
        token: 'chart-categorical-1  ·  chart-seq-a-1…5',
      },
      {
        name: 'Continuous',
        what: 'Any value in a range, including the ones between.',
        example: 'Response time, CPU %, memory used, uptime, cost',
        reach: 'A scale. This is what scales are for.',
        token: 'chart-seq-a-1…5',
      },
    ],
  },
];

const LeafBox = ({ leaf }: { leaf: Leaf }): ReactNode => (
  <div style={{ minWidth: 0 }}>
    <div style={{ fontSize: 'var(--mdt-font-size-body)', fontWeight: SEMIBOLD, marginBottom: 2 }}>
      {leaf.name}
    </div>
    <p style={{ ...prose, margin: '0 0 8px' }}>{leaf.what}</p>
    <p style={{ ...prose, margin: '0 0 8px', fontStyle: 'italic' }}>e.g. {leaf.example}</p>
    <div
      style={{ fontSize: 'var(--mdt-font-size-body-small)', fontWeight: SEMIBOLD, marginBottom: 2 }}
    >
      → {leaf.reach}
    </div>
    <code style={{ ...mono, fontSize: 'var(--mdt-font-size-code)', color: MUTED }}>
      {leaf.token}
    </code>
  </div>
);

const BranchCard = ({ branch }: { branch: Branch }): ReactNode => (
  <section style={card}>
    <div
      style={{
        fontSize: 'var(--mdt-font-size-body-large)',
        fontWeight: 'var(--mdt-font-weight-semibold)',
      }}
    >
      {branch.family}
    </div>
    <div style={{ fontSize: 'var(--mdt-font-size-body-small)', color: MUTED, marginBottom: 4 }}>
      {branch.kind}
    </div>
    <p style={{ ...prose, margin: '0 0 14px' }}>{branch.blurb}</p>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 20,
        borderTop: '1px solid hsl(var(--mdt-border))',
        paddingTop: 14,
      }}
    >
      {branch.leaves.map((leaf) => (
        <LeafBox key={leaf.name} leaf={leaf} />
      ))}
    </div>
  </section>
);

/** "What kind of data is this?" — the step before picking a colour at all. */
export const DataTypes = (): ReactNode => (
  <>
    <Title lead="Before you pick a colour, work out what kind of thing you are colouring. The answer decides the palette, and it is almost always one of four.">
      Types of data
    </Title>
    {TREE.map((branch) => (
      <BranchCard key={branch.family} branch={branch} />
    ))}
    <Note>
      <b>The common mistake is painting a quantity with series colours.</b> Eight named colours on a
      chart of response times says those are eight separate things, when they are eight readings of
      one thing. If more-and-less is the point, you want a scale, however many bars there are.
      <br />
      <br />
      <b>The other one is painting a name with a scale.</b> Five shades of blue across five services
      tells people the services are ranked. They are not — they are just five services.
    </Note>
  </>
);

/** One entry in the questions list. */
interface QA {
  q: string;
  a: ReactNode;
}

const QUESTIONS: QA[] = [
  {
    q: "Why aren't we using our brand colours?",
    a: (
      <>
        Because in this product they already mean something, and data that borrows them inherits the
        meaning by accident. Our <b>primary</b> colour is whatever the main action on a page wears —
        black on a light page, near-white on a dark one — so a bar painted in it reads as something
        you can press rather than as data. Our <b>red</b> is <code style={mono}>destructive</code>:
        the thing you cannot undo. Paint &ldquo;the third region&rdquo; in either and you have spent
        meaning the rest of the product worked to teach.
        <br />
        <br />
        The palette should still look like it belongs to us, though, which is why{' '}
        <b>three of the eight come straight from the global palette</b> —{' '}
        <code style={mono}>categorical-1</code> is <code style={mono}>indigo-60</code>,{' '}
        <code style={mono}>categorical-2</code> is <code style={mono}>magenta-50</code>, and{' '}
        <code style={mono}>categorical-3</code> is <code style={mono}>lime-60</code>. The other five
        were made for charts, because nothing already in the palette answered &ldquo;colour six
        lines that are only different from each other&rdquo;.
      </>
    ),
  },
  {
    q: 'In what order do I use them?',
    a: (
      <>
        Token order. The first thing in your chart gets <code style={mono}>categorical-1</code>, the
        second gets <code style={mono}>-2</code>, and so on. Not the one you like best, not the one
        that matches the page, not the one the last chart used for that series.
      </>
    ),
  },
  {
    q: 'Do I have to use all eight?',
    a: (
      <>
        No — use as many as you have things. Most charts need three or four. The eighth exists so
        that a chart which genuinely has eight does not have to invent one.
        <br />
        <br />
        There is deliberately <b>no &ldquo;preferred five&rdquo;</b> here. Some systems nominate a
        smaller go-to set and keep the rest in reserve; ours does not, because all eight were picked
        together as one group and each one is as usable as the first. The first three are simply the
        first three.
      </>
    ),
  },
  {
    q: 'What if I have more than eight things?',
    a: (
      <>
        Group the small ones into <i>Other</i>, split it into several charts, or show a table.{' '}
        <b>Never start over at one.</b> Two different things wearing the same colour in the same
        chart is worse than no colour at all — it is a wrong answer rather than a missing one. Eight
        is also roughly where a legend stops being readable, so running out is usually the chart
        telling you something.
      </>
    ),
  },
  {
    q: 'Can I use the status red as an extra series colour?',
    a: (
      <>
        No, and this is the one rule worth being rigid about. Status colours carry a verdict:{' '}
        <i>good, warning, trouble</i>. Series colours carry identity: <i>which one</i>. Put both in
        one chart and red stops meaning &ldquo;bad&rdquo; and starts meaning &ldquo;the third
        one&rdquo; — and then the next chart that uses it properly is misread. Status sits outside
        all three themes for the same reason: an alert is the same colour whichever theme a
        dashboard wears.
      </>
    ),
  },
  {
    q: 'A filter hid one of my series. Should the rest move up a colour?',
    a: (
      <>
        No. <b>A colour belongs to a thing, not to a position.</b> If hiding one series repaints the
        others, people read it as the data changing rather than the view narrowing — and anyone
        comparing against a screenshot or a second chart is now reading it wrong.
      </>
    ),
  },
  {
    q: 'How were these picked?',
    a: (
      <>
        Every pair was measured for how far apart it looks — to ordinary vision and to the two
        common kinds of colour blindness — and every value was measured for contrast against the
        surface it actually sits on, in both themes. Where a value sits below its floor that is
        recorded and the chart carries a label, rather than the value being quietly brightened.
        <br />
        <br />
        The scales were <b>generated rather than chosen by eye</b>. Picking five steps that feel
        evenly spaced is a thing people are reliably bad at, so each scale rides one light-to-dark
        curve: every scale in the library behaves identically and differs only in hue. The numbers
        behind all of this are in <code style={mono}>TOKENS.md</code> and{' '}
        <code style={mono}>DECISIONS.md</code> — the record, not something you need to read to use
        these.
      </>
    ),
  },
  {
    q: 'Why are there only two scales, when there are eight series colours?',
    a: (
      <>
        Because a scale spends its light-to-dark range on the quantity, which leaves only hue to
        tell two scales apart — and at the pale end every scale is nearly white whatever hue it
        started from. Two is what survives that. The longer answer is on the <b>Scales</b> page.
      </>
    ),
  },
];

/** The questions people actually arrive with. */
export const Questions = (): ReactNode => (
  <>
    <Title lead="The things worth knowing before you paint anything, and the reasoning behind the palette — in words rather than numbers.">
      Questions
    </Title>
    {QUESTIONS.map((item) => (
      <section key={item.q}>
        <h2 style={h2}>{item.q}</h2>
        <p style={prose}>{item.a}</p>
      </section>
    ))}
  </>
);
