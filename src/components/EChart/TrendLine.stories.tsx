import type { Meta, StoryObj } from '@storybook/react';
import { TrendLine } from './TrendLine';
import type { TrendPoint } from '../Chart/Chart.types';

/* The first of the seven moved onto the engine. Prop-for-prop the same as the CSS version it
   replaces (now `Trend line Old`, under Deprecated), so a page upgrades by taking the new
   version rather than by being rewritten. */

/* The SAME readings the CSS version's own stories use, so the two can be put side by side and
   judged — different data would only prove the two draw different pictures. */
const hh = (n: number) => String(n).padStart(2, '0');
const START = Date.UTC(2026, 10, 4, 17, 0);
const HALF_HOUR = 30 * 60 * 1000;
const timeOf = (t: number) => {
  const d = new Date(t);
  return `${hh(d.getUTCHours())}:${hh(d.getUTCMinutes())}`;
};
/* "On the current version" over the last 24 hours, rising to 50.9% (example figures) */
const ROLLOUT: TrendPoint[] = Array.from({ length: 48 }, (_, i) => ({
  t: START + i * HALF_HOUR,
  v: i === 47 ? 50.9 : 50 + (0.9 * i) / 47 + (((i * 13) % 5) - 2) * 0.03,
}));
/* agents sending data, around 99% with one dip */
const SENDING: TrendPoint[] = ROLLOUT.map((p, i) => ({
  t: p.t,
  v: [30, 31, 32].includes(i) ? 96.4 + (i - 30) * 0.4 : 98.9 + ((i * 7) % 5) / 10,
}));

const meta = {
  title: 'New Components/Chart/Trend line',
  component: TrendLine,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'A reading over time: a line, a pale wash under it, a three-step side scale and a hover',
          'on every point. Drawn by ECharts, and **prop-for-prop identical** to the CSS version it',
          'replaces — a page upgrades by taking the new version, not by being rewritten.',
          '',
          'What changes under it: the hover is the engine’s crosshair. What is lost: each point was',
          'a focusable element, so its hover opened from the keyboard; the engine draws one `<svg>`',
          'and nothing inside it takes focus.',
        ].join('\n'),
      },
    },
  },
  args: {
    points: ROLLOUT,
    lo: 0,
    hi: 60,
    tone: 'good',
    axis: ['17:00', '05:00', 'Now'],
    tip: (p: TrendPoint, i: number) => `${i === 47 ? 'Now' : timeOf(p.t)} · ${p.v.toFixed(1)}%`,
  },
  decorators: [
    (Story) => (
      <div className="mdt-w-[720px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TrendLine>;

export default meta;
type Story = StoryObj<typeof meta>;

/** On the current version, in the good green. */
export const Default: Story = {};

/** The neutral blue, on a zoomed scale. */
export const Info: Story = {
  args: { points: SENDING, lo: 95, hi: 100, tone: 'info' },
};

/** A reading that is not a percentage: the unit follows every number on the scale. */
export const OtherUnit: Story = {
  args: {
    points: ROLLOUT.map((p) => ({ t: p.t, v: p.v * 8 })),
    lo: 0,
    hi: 480,
    unit: 'ms',
    tone: 'info',
    tip: (p: TrendPoint) => `${timeOf(p.t)} · ${String(Math.round(p.v))}ms`,
  },
};
