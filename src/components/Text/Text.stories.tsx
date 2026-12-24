import type { Meta, StoryObj } from '@storybook/react';

import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'New Components/Text',
  component: Text,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Running text on the type scale. One prop picks the size and its line height; weight and ink are ' +
          'inherited unless asked for. For an uppercase micro-heading use `Label`, for a key `Kbd`, for a ' +
          'block of code `CodeWell`.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SAMPLE = 'Discovery runs on the collectors you assign to this profile.';

export const Default: Story = { args: { children: SAMPLE } };

/** Each size brings its own line height. */
export const Sizes: Story = {
  render: () => (
    <div className="mdt-grid mdt-gap-space-300">
      {(['caption', 'body-small', 'body', 'body-large', 'heading-small', 'code'] as const).map(
        (size) => (
          <div
            key={size}
            className="mdt-grid mdt-grid-cols-[140px_1fr] mdt-items-baseline mdt-gap-space-400"
          >
            <Text size="code" tone="muted">
              {size}
            </Text>
            <Text size={size} tone="primary">
              {SAMPLE}
            </Text>
          </div>
        )
      )}
    </div>
  ),
};

/** Bold has one job: a word made strong inside a sentence. */
export const Weights: Story = {
  render: () => (
    <div className="mdt-grid mdt-gap-space-200">
      <Text weight="regular">Regular, for reading text and plain rows</Text>
      <Text weight="medium">Medium, for labels, buttons and names</Text>
      <Text weight="semibold">Semibold, for the active tab and an avatar letter</Text>
      <Text>
        Type{' '}
        <Text as="strong" size="inherit" weight="bold" tone="primary">
          delete
        </Text>{' '}
        to confirm
      </Text>
    </div>
  ),
};

/** The inks. `inherit`, the default, writes no colour and follows the parent. */
export const Tones: Story = {
  render: () => (
    <div className="mdt-grid mdt-gap-space-200">
      {(['primary', 'secondary', 'muted', 'faint', 'foreground'] as const).map((tone) => (
        <Text key={tone} tone={tone}>
          {tone}: {SAMPLE}
        </Text>
      ))}
      <div className="mdt-text-red-70">
        <Text>inherit: this line takes the red of the box it sits in.</Text>
      </div>
    </div>
  ),
};

/** `leading` departs from the size's own line height; `inherit` hands it back to the parent. */
export const Leading: Story = {
  render: () => (
    <div className="mdt-grid mdt-max-w-[320px] mdt-gap-space-400">
      <Text as="p" size="body-small" tone="secondary">
        12 on its own 16 line. {SAMPLE} {SAMPLE}
      </Text>
      <Text as="p" size="body-small" leading="450" tone="secondary">
        12 on the 18 line, as a table cell sets it. {SAMPLE} {SAMPLE}
      </Text>
    </div>
  ),
};

export const Truncate: Story = {
  render: () => (
    <div className="mdt-grid mdt-max-w-[260px] mdt-gap-space-400">
      <Text truncate tone="primary">
        {SAMPLE} {SAMPLE}
      </Text>
      <Text as="p" truncate={2} tone="primary">
        {SAMPLE} {SAMPLE}
      </Text>
      <Text as="p" truncate={3} tone="primary">
        {SAMPLE} {SAMPLE} {SAMPLE}
      </Text>
    </div>
  ),
};

/** Fixed-width figures line up in a column. */
export const Tabular: Story = {
  render: () => (
    <div className="mdt-grid mdt-w-[120px] mdt-justify-items-end mdt-gap-space-100">
      {['1,204', '118', '21,911'].map((n) => (
        <Text key={n} tabular tone="primary">
          {n}
        </Text>
      ))}
    </div>
  ),
};

export const AsLabel: Story = {
  render: () => (
    <div className="mdt-grid mdt-w-[240px] mdt-gap-space-100">
      <Text as="label" htmlFor="text-story-code" size="body-small" weight="medium" tone="secondary">
        One-time code
      </Text>
      <input
        id="text-story-code"
        className="mdt-h-8 mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-200"
      />
    </div>
  ),
};
