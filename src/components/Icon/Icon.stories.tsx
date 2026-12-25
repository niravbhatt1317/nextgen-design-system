import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from './Icon';
import { iconNames } from './icons';
import type { IconProps } from './Icon.types';

/**
 * Copy notification component that renders in a portal. Its colours are the
 * success pair and the overlay shadow (tokens), so the toast follows the theme.
 */
function CopyNotification({ message, onClose }: { message: string | null; onClose: () => void }) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 2500);
      return () => {
        clearTimeout(timer);
      };
    }
    return undefined;
  }, [message, onClose]);

  if (!message) return null;

  return createPortal(
    <div
      role="alert"
      aria-live="polite"
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 20px',
        borderRadius: '8px',
        backgroundColor: 'hsl(var(--mdt-success))',
        color: 'hsl(var(--mdt-success-foreground))',
        fontSize: 'var(--mdt-font-size-body-large)',
        fontWeight: 'var(--mdt-font-weight-medium)',
        boxShadow: 'var(--mdt-shadow-lg)',
        animation: 'slideDown 0.3s ease-out',
      }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
      <span>Copied: </span>
      <code
        style={{
          backgroundColor: 'hsl(var(--mdt-success-foreground) / 0.2)',
          padding: '2px 8px',
          borderRadius: '4px',
          fontFamily: 'monospace',
        }}
      >
        {message}
      </code>
    </div>,
    document.body
  );
}

/**
 * Icon Gallery component with search functionality and click-to-copy
 */
function IconGalleryComponent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredIcons = iconNames.filter((iconName) =>
    iconName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyToClipboard = async (iconName: string) => {
    const code = `<Icon name="${iconName}" />`;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
    } catch {
      console.warn('Clipboard API not available');
    }
  };

  const handleCloseNotification = () => {
    setCopiedCode(null);
  };

  return (
    <div className="mdt-w-full mdt-max-w-6xl">
      {/* Copy Notification Portal */}
      <CopyNotification message={copiedCode} onClose={handleCloseNotification} />

      {/* Search Input */}
      <div className="mdt-mb-space-400 mdt-flex mdt-items-center mdt-gap-space-400">
        <div className="mdt-relative mdt-flex-1">
          <Icon
            name="search"
            size="sm"
            color="muted"
            className="mdt-absolute mdt-left-3 mdt-top-1/2 mdt--translate-y-1/2"
            aria-hidden
          />
          <input
            type="text"
            placeholder="Search icons..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
            className="mdt-h-9 mdt-w-full mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-pl-space-900 mdt-pr-space-300 mdt-text-size-body-large mdt-text-foreground placeholder:mdt-text-muted-foreground focus:mdt-outline-none focus:mdt-ring-2 focus:mdt-ring-ring"
            aria-label="Search icons"
          />
        </div>
        <span className="mdt-whitespace-nowrap mdt-text-size-body-large mdt-text-muted-foreground">
          {filteredIcons.length} of {iconNames.length} icons
        </span>
      </div>

      {/* Icon Grid - Compact Layout */}
      {filteredIcons.length > 0 ? (
        <div className="mdt-grid mdt-grid-cols-6 mdt-gap-space-200 sm:mdt-grid-cols-8 md:mdt-grid-cols-10 lg:mdt-grid-cols-12">
          {filteredIcons.map((iconName) => (
            <button
              key={iconName}
              type="button"
              onClick={() => {
                void copyToClipboard(iconName);
              }}
              className="mdt-group mdt-flex mdt-cursor-pointer mdt-flex-col mdt-items-center mdt-gap-space-100 mdt-rounded-md mdt-border mdt-border-transparent mdt-p-space-200 mdt-transition-all hover:mdt-border-border hover:mdt-bg-muted"
              title={`Click to copy: <Icon name="${iconName}" />`}
              aria-label={`Copy ${iconName} icon code`}
            >
              <Icon name={iconName} size="md" aria-hidden />
              <span className="mdt-w-full mdt-truncate mdt-text-center mdt-text-size-caption mdt-leading-350 mdt-text-muted-foreground">
                {iconName}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="mdt-flex mdt-flex-col mdt-items-center mdt-justify-center mdt-py-space-1200 mdt-text-muted-foreground">
          <Icon name="search" size="xl" color="muted" aria-hidden />
          <p className="mdt-mt-space-200 mdt-text-size-body-large">
            No icons found for "{searchQuery}"
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
            }}
            className="mdt-mt-space-200 mdt-text-size-body-large mdt-text-primary hover:mdt-underline"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}

const meta: Meta<typeof Icon> = {
  title: 'New Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A flexible icon component system for custom SVG icons designed by your UX team. No third-party dependencies required. All icons use consistent sizing, colors from the theme system, and support full accessibility.\n\n**Line weight is automatic.** Do not pass `strokeWidth` — the stroke ladder sets it from `size` (1.75 at 16px and under, 1.5 above), because the line you see is `strokeWidth × size / 24` and one number does not give one line across five sizes. See the *Stroke ladder* story.',
      },
    },
    controls: {
      exclude: ['class'],
    },
  },
  argTypes: {
    name: {
      control: 'select',
      options: iconNames,
      description: 'Name of the icon to display',
      table: {
        type: { summary: 'IconName' },
      },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Size of the icon (or custom number in pixels)',
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: 'xs | sm | md | lg | xl | number' },
      },
    },
    color: {
      control: 'select',
      options: [
        'current',
        'primary',
        'secondary',
        'success',
        'destructive',
        'warning',
        'info',
        'muted',
        'foreground',
      ],
      description: 'Semantic color from the theme',
      table: {
        defaultValue: { summary: 'current' },
      },
    },
    strokeWidth: {
      control: 'number',
      description:
        'Stroke width. **Leave it unset.** The stroke ladder picks it from `size`: 1.75 at 16px ' +
        'and under, 1.5 above. Set it only to override the ladder deliberately — see the ' +
        '*Stroke ladder* story for why one number does not work at every size.',
      table: {
        defaultValue: { summary: 'the ladder — 1.75 at xs/sm, 1.5 at md/lg/xl' },
        type: { summary: 'number' },
      },
    },
    'aria-label': {
      control: 'text',
      description: 'Accessibility label for screen readers (required if icon conveys meaning)',
    },
    'aria-hidden': {
      control: 'boolean',
      description: 'Whether icon is decorative (hidden from screen readers)',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes to apply',
      table: {
        type: { summary: 'string' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<IconProps>;

/**
 * Default icon with medium size.
 */
export const Default: Story = {
  args: {
    name: 'user',
    'aria-label': 'User icon',
  },
};

/**
 * Icon Gallery - All available icons with search functionality.
 * Use the search box to find icons by name.
 */
export const IconGallery: Story = {
  parameters: {
    layout: 'padded',
  },
  render: () => <IconGalleryComponent />,
};

/**
 * All size variants displayed together.
 */
export const Sizes: Story = {
  render: () => (
    <div className="mdt-flex mdt-items-end mdt-gap-space-600">
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="user" size="xs" aria-label="Extra small user icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">xs (12px)</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="user" size="sm" aria-label="Small user icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">sm (16px)</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="user" size="md" aria-label="Medium user icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">md (20px)</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="user" size="lg" aria-label="Large user icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">lg (24px)</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="user" size="xl" aria-label="Extra large user icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">xl (32px)</span>
      </div>
    </div>
  ),
};

/**
 * Custom numeric size (in pixels).
 */
export const CustomSize: Story = {
  render: () => (
    <div className="mdt-flex mdt-items-end mdt-gap-space-600">
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="settings" size={18} aria-label="18px settings icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">18px</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="settings" size={28} aria-label="28px settings icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">28px</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="settings" size={48} aria-label="48px settings icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">48px</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="settings" size={64} aria-label="64px settings icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">64px</span>
      </div>
    </div>
  ),
};

/**
 * All color variants from the theme system.
 */
export const Colors: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-wrap mdt-gap-space-600">
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="check" size="lg" color="current" aria-label="Current color check icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">current</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="check" size="lg" color="primary" aria-label="Primary color check icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">primary</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="check" size="lg" color="secondary" aria-label="Secondary color check icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">secondary</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="check" size="lg" color="success" aria-label="Success color check icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">success</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon
          name="check"
          size="lg"
          color="destructive"
          aria-label="Destructive color check icon"
        />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">destructive</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="check" size="lg" color="warning" aria-label="Warning color check icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">warning</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="check" size="lg" color="info" aria-label="Info color check icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">info</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="check" size="lg" color="muted" aria-label="Muted color check icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">muted</span>
      </div>
    </div>
  ),
};

/**
 * Different stroke widths.
 */
/**
 * **The stroke ladder — the line weight is automatic, and you should not set it.**
 *
 * The artwork is a 24-unit viewBox, so the line a person sees is `strokeWidth × size / 24`.
 * One number for every size therefore does not give one line: a flat 1.5 draws 2px at `xl`
 * and 0.75px at `xs`. Measured at 1x, that 0.75px line never exceeds **38% ink** — an icon
 * asked for in `neutral-110` arrives at about a third of that contrast.
 *
 * So the default steps once: **1.75 at 16px and under, 1.5 above.** The top row is what you
 * get for free. The second row is a flat 1.5 at every size, for comparison — look at `xs`
 * and `sm`, which is where the console actually lives: table rows, buttons, input affixes.
 */
export const StrokeLadder: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    const sizes = [
      { size: 'xs', px: 12, stroke: 1.75 },
      { size: 'sm', px: 16, stroke: 1.75 },
      { size: 'md', px: 20, stroke: 1.5 },
      { size: 'lg', px: 24, stroke: 1.5 },
      { size: 'xl', px: 32, stroke: 1.5 },
    ] as const;
    const names = ['search', 'settings', 'calendar', 'user', 'check'] as const;

    const row = (label: string, flat: number | undefined) => (
      <div className="mdt-flex mdt-items-end mdt-gap-space-800">
        <span className="mdt-w-28 mdt-shrink-0 mdt-text-size-body-small mdt-text-muted-foreground">
          {label}
        </span>
        {sizes.map((s) => (
          <div key={s.size} className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <div className="mdt-flex mdt-items-end mdt-gap-space-300" style={{ minHeight: 32 }}>
              {names.map((n) => (
                <Icon
                  key={n}
                  name={n}
                  size={s.size}
                  {...(flat === undefined ? {} : { strokeWidth: flat })}
                  aria-hidden
                />
              ))}
            </div>
            <span className="mdt-text-size-caption mdt-text-muted-foreground">
              {s.size} · {s.px}px · {flat ?? s.stroke}
            </span>
          </div>
        ))}
      </div>
    );

    return (
      <div className="mdt-flex mdt-flex-col mdt-gap-space-800">
        {row('the ladder', undefined)}
        {row('flat 1.5', 1.5)}
        <div className="mdt-text-size-body-small mdt-text-muted-foreground">
          <p className="mdt-mb-space-200 mdt-font-medium mdt-text-foreground">
            Rendered line and peak ink, measured at 1x
          </p>
          <table className="mdt-border-collapse">
            <thead>
              <tr>
                {['', '12px', '16px', '20px', '24px', '32px'].map((h) => (
                  <th
                    key={h}
                    className="mdt-px-space-300 mdt-py-space-100 mdt-text-left mdt-font-medium"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  'stroke 2',
                  '1.00 / 50%',
                  '1.33 / 67%',
                  '1.67 / 84%',
                  '2.00 / 100%',
                  '2.66 / 100%',
                ],
                [
                  'stroke 1.75',
                  '0.87 / 44%',
                  '1.16 / 58%',
                  '1.45 / 73%',
                  '1.75 / 87%',
                  '2.33 / 100%',
                ],
                [
                  'stroke 1.5',
                  '0.75 / 38%',
                  '1.00 / 50%',
                  '1.25 / 62%',
                  '1.50 / 75%',
                  '2.00 / 100%',
                ],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td
                      key={c}
                      className={
                        i === 0
                          ? 'mdt-px-space-300 mdt-py-space-100 mdt-font-medium'
                          : 'mdt-px-space-300 mdt-py-space-100'
                      }
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  },
};

/**
 * **Overriding the ladder.** `strokeWidth` still wins when you pass it, but you are opting out
 * of a rule that exists for a measured reason — so have one. Every value here is drawn at `xl`,
 * where the difference is easiest to see and least consequential.
 */
export const StrokeWidth: Story = {
  render: () => (
    <div className="mdt-flex mdt-items-end mdt-gap-space-600">
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="search" size="xl" strokeWidth={1} aria-label="Thin stroke search icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">strokeWidth: 1</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="search" size="xl" strokeWidth={2} aria-label="Normal stroke search icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">strokeWidth: 2</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="search" size="xl" strokeWidth={3} aria-label="Bold stroke search icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">strokeWidth: 3</span>
      </div>
      <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
        <Icon name="search" size="xl" strokeWidth={4} aria-label="Extra bold stroke search icon" />
        <span className="mdt-text-size-body-small mdt-text-muted-foreground">strokeWidth: 4</span>
      </div>
    </div>
  ),
};

/**
 * Icons used in buttons.
 */
export const InButtons: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
      <button
        className="mdt-inline-flex mdt-h-9 mdt-items-center mdt-gap-space-200 mdt-rounded-md mdt-bg-primary mdt-px-space-400 mdt-text-size-body-large mdt-font-medium mdt-text-primary-foreground hover:mdt-bg-primary/90"
        aria-label="Add new item"
      >
        <Icon name="plus" size="sm" aria-hidden />
        Add Item
      </button>
      <button
        className="mdt-inline-flex mdt-h-9 mdt-items-center mdt-gap-space-200 mdt-rounded-md mdt-border mdt-border-input mdt-bg-background mdt-px-space-400 mdt-text-size-body-large mdt-font-medium mdt-text-foreground hover:mdt-bg-muted"
        aria-label="Search"
      >
        <Icon name="search" size="sm" aria-hidden />
        Search
      </button>
      <button
        className="mdt-inline-flex mdt-h-9 mdt-w-9 mdt-items-center mdt-justify-center mdt-rounded-md mdt-bg-destructive mdt-text-destructive-foreground hover:mdt-bg-destructive/90"
        aria-label="Close"
      >
        <Icon name="x" size="sm" aria-hidden />
      </button>
    </div>
  ),
};

/**
 * Icons in list items.
 */
export const InListItems: Story = {
  render: () => (
    <div className="mdt-w-64 mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card">
      <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-border-b mdt-border-border mdt-p-space-300 hover:mdt-bg-muted">
        <Icon name="home" size="sm" color="muted" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-foreground">Home</span>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-border-b mdt-border-border mdt-p-space-300 hover:mdt-bg-muted">
        <Icon name="user" size="sm" color="muted" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-foreground">Profile</span>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-border-b mdt-border-border mdt-p-space-300 hover:mdt-bg-muted">
        <Icon name="settings" size="sm" color="muted" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-foreground">Settings</span>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-p-space-300 hover:mdt-bg-muted">
        <Icon name="bell" size="sm" color="muted" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-foreground">Notifications</span>
      </div>
    </div>
  ),
};

/**
 * Icons with status indicators.
 */
export const WithStatusColors: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
      <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-rounded-lg mdt-border mdt-border-success mdt-bg-green-10 mdt-p-space-300">
        <Icon name="check" size="md" color="success" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-green-80">Operation successful</span>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-rounded-lg mdt-border mdt-border-destructive mdt-bg-red-10 mdt-p-space-300">
        <Icon name="x" size="md" color="destructive" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-red-80">Operation failed</span>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-rounded-lg mdt-border mdt-border-warning mdt-bg-orange-10 mdt-p-space-300">
        <Icon name="bell" size="md" color="warning" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-orange-80">
          Warning: Check your settings
        </span>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-rounded-lg mdt-border mdt-border-info mdt-bg-blue-10 mdt-p-space-300">
        <Icon name="file" size="md" color="info" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-blue-80">New file uploaded</span>
      </div>
    </div>
  ),
};

/**
 * Navigation icons with chevron.
 */
export const Navigation: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-200">
      <button
        className="mdt-inline-flex mdt-items-center mdt-gap-space-200 mdt-rounded-md mdt-p-space-200 mdt-text-size-body-large mdt-text-foreground hover:mdt-bg-muted"
        aria-label="Navigate forward"
      >
        <Icon name="chevron-right" size="sm" aria-hidden />
        <span>Next Page</span>
      </button>
      <div className="mdt-flex mdt-items-center mdt-gap-space-200 mdt-text-size-body-large mdt-text-muted-foreground">
        <Icon name="home" size="sm" aria-hidden />
        <span>/</span>
        <Icon name="chevron-right" size="xs" aria-hidden />
        <span>Projects</span>
        <Icon name="chevron-right" size="xs" aria-hidden />
        <span>Settings</span>
      </div>
    </div>
  ),
};

/**
 * Decorative icons (aria-hidden for accessibility).
 */
export const DecorativeIcons: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
      <div className="mdt-flex mdt-items-center mdt-gap-space-200">
        <Icon name="user" size="md" aria-hidden />
        <span className="mdt-text-size-body-large mdt-text-foreground">
          The icon here is decorative because the text already conveys the meaning
        </span>
      </div>
      <div className="mdt-flex mdt-items-center mdt-gap-space-200">
        <Icon name="check" size="md" color="success" aria-label="Completed task" />
        <span className="mdt-text-size-body-large mdt-text-foreground">
          This icon has aria-label because it conveys additional meaning
        </span>
      </div>
    </div>
  ),
};

/**
 * Custom SVG via src prop.
 * Load external or custom SVG icons from a URL or path.
 */
export const CustomSvgFromUrl: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      <div>
        <h4 className="mdt-mb-space-300 mdt-text-size-body-large mdt-font-medium mdt-text-foreground">
          Custom SVG from URL (src prop)
        </h4>
        <p className="mdt-mb-space-400 mdt-text-size-body-small mdt-text-muted-foreground">
          Use the src prop to load SVGs from external URLs or local paths. The icon will be fetched,
          cached, and rendered with full styling support.
        </p>
        <div className="mdt-flex mdt-items-end mdt-gap-space-600">
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/heart.svg"
              size="lg"
              color="destructive"
              aria-label="Heart icon from CDN"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">CDN URL</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/star.svg"
              size="lg"
              color="warning"
              aria-label="Star icon from CDN"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">CDN URL</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/globe.svg"
              size="lg"
              color="info"
              aria-label="Globe icon from CDN"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">CDN URL</span>
          </div>
        </div>
      </div>

      <div className="mdt-rounded-lg mdt-border mdt-border-border mdt-bg-muted/30 mdt-p-space-400">
        <h5 className="mdt-mb-space-200 mdt-text-size-body-small mdt-font-medium mdt-text-foreground">
          Usage Example:
        </h5>
        <pre className="mdt-text-size-body-small mdt-text-muted-foreground">
          {`// From CDN
<Icon src="https://cdn.example.com/icon.svg" />

// From local public folder
<Icon src="/icons/custom-icon.svg" />

// With size and color
<Icon src="/icons/logo.svg" size="lg" color="primary" />`}
        </pre>
      </div>
    </div>
  ),
};

/**
 * Custom SVG with different sizes and colors.
 */
export const CustomSvgVariants: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      <div>
        <h4 className="mdt-mb-space-300 mdt-text-size-body-large mdt-font-medium mdt-text-foreground">
          Size Variants
        </h4>
        <div className="mdt-flex mdt-items-end mdt-gap-space-600">
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/rocket.svg"
              size="xs"
              aria-label="Extra small rocket"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">xs</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/rocket.svg"
              size="sm"
              aria-label="Small rocket"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">sm</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/rocket.svg"
              size="md"
              aria-label="Medium rocket"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">md</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/rocket.svg"
              size="lg"
              aria-label="Large rocket"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">lg</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/rocket.svg"
              size="xl"
              aria-label="Extra large rocket"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">xl</span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="mdt-mb-space-300 mdt-text-size-body-large mdt-font-medium mdt-text-foreground">
          Color Variants
        </h4>
        <div className="mdt-flex mdt-flex-wrap mdt-gap-space-600">
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/zap.svg"
              size="lg"
              color="primary"
              aria-label="Primary zap"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">primary</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/zap.svg"
              size="lg"
              color="success"
              aria-label="Success zap"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">success</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/zap.svg"
              size="lg"
              color="destructive"
              aria-label="Destructive zap"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">destructive</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/zap.svg"
              size="lg"
              color="warning"
              aria-label="Warning zap"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">warning</span>
          </div>
          <div className="mdt-flex mdt-flex-col mdt-items-center mdt-gap-space-200">
            <Icon
              src="https://unpkg.com/lucide-static@latest/icons/zap.svg"
              size="lg"
              color="info"
              aria-label="Info zap"
            />
            <span className="mdt-text-size-body-small mdt-text-muted-foreground">info</span>
          </div>
        </div>
      </div>
    </div>
  ),
};

/**
 * Comparison: Registered vs Custom SVG icons side by side.
 */
export const RegisteredVsCustom: Story = {
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      <div className="mdt-rounded-lg mdt-border mdt-border-border mdt-p-space-400">
        <h4 className="mdt-mb-space-400 mdt-text-size-body-large mdt-font-medium mdt-text-foreground">
          Comparison: name prop vs src prop
        </h4>
        <div className="mdt-grid mdt-grid-cols-2 mdt-gap-space-800">
          <div>
            <h5 className="mdt-mb-space-300 mdt-text-size-body-small mdt-font-medium mdt-text-muted-foreground">
              Registered Icon (name prop)
            </h5>
            <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-rounded-md mdt-bg-muted/50 mdt-p-space-300">
              <Icon name="user" size="lg" color="primary" aria-label="Registered user icon" />
              <div>
                <code className="mdt-text-size-body-small">{`<Icon name="user" />`}</code>
                <p className="mdt-mt-space-100 mdt-text-size-body-small mdt-text-muted-foreground">
                  Type-safe, tree-shakeable, instant render
                </p>
              </div>
            </div>
          </div>
          <div>
            <h5 className="mdt-mb-space-300 mdt-text-size-body-small mdt-font-medium mdt-text-muted-foreground">
              Custom SVG (src prop)
            </h5>
            <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-rounded-md mdt-bg-muted/50 mdt-p-space-300">
              <Icon
                src="https://unpkg.com/lucide-static@latest/icons/user.svg"
                size="lg"
                color="primary"
                aria-label="Custom user icon from URL"
              />
              <div>
                <code className="mdt-text-size-body-small">{`<Icon src="..." />`}</code>
                <p className="mdt-mt-space-100 mdt-text-size-body-small mdt-text-muted-foreground">
                  Flexible, dynamic, fetched & cached
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};
