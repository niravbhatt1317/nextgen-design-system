import type { Meta, StoryObj } from '@storybook/react';

import { Text } from '../Text';
import { Heading } from './Heading';

const meta: Meta<typeof Heading> = {
  title: 'New Components/Heading',
  component: Heading,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A title on the type scale. `level` says what it means (h1 to h6); `size` says how big it looks. ' +
          'Always semibold: a heading takes its rank from size, never from weight.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { level: 1, children: 'Credential profiles' } };

/** With no size, a level takes the size its job usually has. */
export const Levels: Story = {
  render: () => (
    <div className="mdt-grid mdt-gap-space-300 mdt-text-neutral-150">
      <Heading level={1}>Level 1, the page title (20)</Heading>
      <Heading level={2}>Level 2, a drawer or card title (16)</Heading>
      <Heading level={3}>Level 3, a section head (14)</Heading>
    </div>
  ),
};

/** Size is chosen apart from level. The three display sizes take the tight letter spacing. */
export const Sizes: Story = {
  render: () => (
    <div className="mdt-grid mdt-gap-space-400 mdt-text-neutral-150">
      {(
        [
          'body',
          'body-large',
          'heading-small',
          'heading',
          'display',
          'display-large',
          'display-xlarge',
        ] as const
      ).map((size) => (
        <div
          key={size}
          className="mdt-grid mdt-grid-cols-[140px_1fr] mdt-items-baseline mdt-gap-space-400"
        >
          <Text size="code" tone="muted">
            {size}
          </Text>
          <Heading level={2} size={size}>
            Set up discovery
          </Heading>
        </div>
      ))}
    </div>
  ),
};

export const WithText: Story = {
  render: () => (
    <div className="mdt-grid mdt-max-w-[360px] mdt-gap-space-050">
      <Heading level={2} tone="primary">
        Edit credential profile
      </Heading>
      <Text as="p" tone="muted">
        Changes apply to the next run.
      </Text>
    </div>
  ),
};

export const Truncated: Story = {
  render: () => (
    <div className="mdt-max-w-[240px] mdt-text-neutral-150">
      <Heading level={2} truncate>
        SAN-02 backend latency 240 ms, threshold 150 ms
      </Heading>
    </div>
  ),
};

/**
 * `as` draws a span for a title inside an element that cannot hold a heading tag. Inside a button a
 * heading is not allowed at all, so `semantic` is turned off here; elsewhere the span still announces
 * as a heading.
 */
export const AsSpan: Story = {
  render: () => (
    <button
      type="button"
      className="mdt-rounded-md mdt-border mdt-border-border mdt-bg-background mdt-px-space-400 mdt-py-space-300 mdt-text-left mdt-text-neutral-150"
    >
      <Heading level={3} as="span" semantic={false} size="heading-small">
        A card that is one button
      </Heading>
    </button>
  ),
};
