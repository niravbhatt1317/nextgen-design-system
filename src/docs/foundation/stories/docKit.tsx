import { linkTo } from '@storybook/addon-links';
import { useState } from 'react';

import { Icon } from '@/components/Icon';
import { cn } from '@/utils';

import type { ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * The furniture every Foundation guide page is built from.
 *
 * A guide page is a hero, then sections; a section is prose beside something
 * DRAWN - a specimen, a ladder, a pair of right and wrong. These parts are that
 * and nothing else, so the Typography and Spacing guides read as one book.
 *
 * Story-only: nothing here ships. It sits under `stories/` so coverage treats
 * it as what it is, the same footing as the Side Drawer's story stage.
 * ──────────────────────────────────────────────────────────────── */

const COPIED_MS = 1200;

/** The column a guide page sits in. */
export const DocPage = ({ children }: { children: ReactNode }): ReactNode => (
  <div className="mdt-bg-background mdt-font-sans mdt-text-foreground">
    <div className="mdt-mx-auto mdt-max-w-[1040px] mdt-px-space-600 mdt-pb-space-2000 mdt-pt-space-1000">
      {children}
    </div>
  </div>
);

/** The top of a guide page: where you are, what the page is, one paragraph on why. */
export const Hero = ({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}): ReactNode => (
  <header className="mdt-mb-space-1200 mdt-border-b mdt-border-border mdt-pb-space-1000">
    <div className="mdt-mb-space-300 mdt-text-size-caption mdt-font-semibold mdt-uppercase mdt-tracking-caps mdt-text-muted-foreground">
      {eyebrow}
    </div>
    <h1 className="mdt-m-space-0 mdt-text-size-display-xlarge mdt-font-semibold mdt-tracking-tight">
      {title}
    </h1>
    <p className="mdt-mb-space-0 mdt-mt-space-400 mdt-max-w-[64ch] mdt-text-size-heading-small mdt-text-muted-foreground">
      {children}
    </p>
  </header>
);

/** One part of a guide page, with its heading and an optional paragraph under it. */
export const Section = ({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: ReactNode;
  children: ReactNode;
}): ReactNode => (
  <section className="mdt-mb-space-1600">
    <h2 className="mdt-m-space-0 mdt-text-size-heading mdt-font-semibold mdt-tracking-tight">
      {title}
    </h2>
    {lead !== undefined ? (
      <p className="mdt-mb-space-0 mdt-mt-space-200 mdt-max-w-[72ch] mdt-text-size-body-large mdt-text-muted-foreground">
        {lead}
      </p>
    ) : null}
    <div className="mdt-mt-space-600">{children}</div>
  </section>
);

/** A smaller heading inside a section. */
export const SubHead = ({ children }: { children: ReactNode }): ReactNode => (
  <h3 className="mdt-mb-space-300 mdt-mt-space-800 mdt-text-size-heading-small mdt-font-semibold">
    {children}
  </h3>
);

/** A paragraph of guide prose. */
export const Prose = ({ children }: { children: ReactNode }): ReactNode => (
  <p className="mdt-mb-space-300 mdt-mt-space-0 mdt-max-w-[72ch] mdt-text-size-body-large mdt-text-muted-foreground">
    {children}
  </p>
);

/** A bordered surface for a specimen. */
export const Panel = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}): ReactNode => (
  <div
    className={cn(
      'mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card mdt-p-space-600',
      className
    )}
  >
    {children}
  </div>
);

/** A grid of equal columns that folds to one on a narrow screen. */
export const Columns = ({
  children,
  count = 3,
}: {
  children: ReactNode;
  count?: 2 | 3 | 4;
}): ReactNode => (
  <div
    className={cn(
      'mdt-grid mdt-grid-cols-1 mdt-gap-space-400',
      count === 2 && 'md:mdt-grid-cols-2',
      count === 3 && 'md:mdt-grid-cols-3',
      count === 4 && 'sm:mdt-grid-cols-2 lg:mdt-grid-cols-4'
    )}
  >
    {children}
  </div>
);

/** A token or class name. Click it and it is on the clipboard. */
export const TokenChip = ({ children }: { children: string }): ReactNode => {
  const [copied, setCopied] = useState(false);
  const onCopy = (): void => {
    void navigator.clipboard.writeText(children).then(
      () => {
        setCopied(true);
        window.setTimeout(() => {
          setCopied(false);
        }, COPIED_MS);
      },
      () => {
        setCopied(false);
      }
    );
  };
  return (
    <button
      type="button"
      onClick={onCopy}
      title="Copy"
      className={cn(
        'mdt-cursor-pointer mdt-whitespace-nowrap mdt-rounded-md mdt-border mdt-border-border mdt-bg-muted',
        'mdt-px-space-200 mdt-py-space-050 mdt-font-mono mdt-text-size-code mdt-text-foreground',
        'hover:mdt-border-primary focus-visible:mdt-outline-none focus-visible:mdt-ring-2 focus-visible:mdt-ring-ring'
      )}
    >
      {copied ? 'Copied' : children}
    </button>
  );
};

/** A table of facts, scrolling sideways by itself on a narrow screen. */
export const SpecTable = ({ head, rows }: { head: string[]; rows: ReactNode[][] }): ReactNode => (
  <div className="mdt-overflow-x-auto mdt-rounded-lg mdt-border mdt-border-border">
    <table className="mdt-w-full mdt-border-collapse mdt-text-left mdt-text-size-body-large">
      <thead>
        <tr className="mdt-bg-muted">
          {head.map((cell) => (
            <th
              key={cell}
              className="mdt-px-space-400 mdt-py-space-250 mdt-text-size-caption mdt-font-semibold mdt-uppercase mdt-tracking-caps mdt-text-muted-foreground"
            >
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          // eslint-disable-next-line react/no-array-index-key -- a static table: rows never reorder
          <tr key={index} className="mdt-border-t mdt-border-border">
            {row.map((cell, cellIndex) => (
              // eslint-disable-next-line react/no-array-index-key -- a static table: cells never reorder
              <td key={cellIndex} className="mdt-px-space-400 mdt-py-space-300 mdt-align-top">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const VERDICT = {
  do: {
    label: 'Do',
    icon: 'tabler-circle-check',
    bar: 'mdt-bg-green-60',
    ink: 'mdt-text-green-70',
  },
  dont: {
    label: "Don't",
    icon: 'tabler-circle-x',
    bar: 'mdt-bg-red-60',
    ink: 'mdt-text-red-70',
  },
} as const;

/** One half of a right-and-wrong pair: the thing drawn, then the sentence that judges it. */
export const Verdict = ({
  kind,
  children,
  caption,
}: {
  kind: keyof typeof VERDICT;
  children: ReactNode;
  caption: ReactNode;
}): ReactNode => {
  const look = VERDICT[kind];
  return (
    <div className="mdt-overflow-hidden mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card">
      <div className="mdt-flex mdt-min-h-[132px] mdt-items-center mdt-p-space-600">{children}</div>
      <div className={cn('mdt-h-[3px]', look.bar)} />
      <div className="mdt-p-space-400">
        <div
          className={cn(
            'mdt-mb-space-100 mdt-flex mdt-items-center mdt-gap-space-150 mdt-text-size-body mdt-font-semibold',
            look.ink
          )}
        >
          <Icon name={look.icon} size="sm" aria-hidden />
          {look.label}
        </div>
        <div className="mdt-text-size-body mdt-text-muted-foreground">{caption}</div>
      </div>
    </div>
  );
};

/** A card that opens another guide page. */
export const PageLink = ({
  to,
  title,
  children,
}: {
  to: string;
  title: string;
  children: ReactNode;
}): ReactNode => (
  <button
    type="button"
    onClick={linkTo(to)}
    className={cn(
      'mdt-group mdt-cursor-pointer mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card mdt-p-space-500 mdt-text-left',
      'mdt-transition-colors hover:mdt-border-primary',
      'focus-visible:mdt-outline-none focus-visible:mdt-ring-2 focus-visible:mdt-ring-ring'
    )}
  >
    <div className="mdt-flex mdt-items-center mdt-justify-between mdt-text-size-heading-small mdt-font-semibold mdt-text-foreground">
      {title}
      <Icon name="arrow-right" size="sm" aria-hidden />
    </div>
    <div className="mdt-mt-space-150 mdt-text-size-body mdt-text-muted-foreground">{children}</div>
  </button>
);

/** A card that opens the evidence a decision was made from, on another site, in a new tab. */
export const EvidenceLink = ({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children: ReactNode;
}): ReactNode => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={cn(
      'mdt-block mdt-rounded-lg mdt-border mdt-border-border mdt-bg-card mdt-p-space-500 mdt-no-underline',
      'mdt-transition-colors hover:mdt-border-primary',
      'focus-visible:mdt-outline-none focus-visible:mdt-ring-2 focus-visible:mdt-ring-ring'
    )}
  >
    <div className="mdt-flex mdt-items-center mdt-justify-between mdt-text-size-heading-small mdt-font-semibold mdt-text-foreground">
      {title}
      <Icon name="external-link" size="sm" aria-hidden />
    </div>
    <div className="mdt-mt-space-150 mdt-text-size-body mdt-text-muted-foreground">{children}</div>
  </a>
);

/** A reason set apart from the page: why a rule is the rule. */
export const Callout = ({ title, children }: { title: string; children: ReactNode }): ReactNode => (
  <div className="mdt-my-space-600 mdt-max-w-[80ch] mdt-rounded-lg mdt-border mdt-border-border mdt-bg-muted mdt-p-space-500">
    <div className="mdt-mb-space-100 mdt-text-size-body-large mdt-font-semibold">{title}</div>
    <div className="mdt-text-size-body-large mdt-text-muted-foreground">{children}</div>
  </div>
);

/** A block of code, kept on its own lines and scrolling sideways if it must. */
export const Code = ({ children }: { children: string }): ReactNode => (
  <pre className="mdt-m-space-0 mdt-overflow-x-auto mdt-rounded-lg mdt-border mdt-border-border mdt-bg-muted mdt-p-space-400 mdt-font-mono mdt-text-size-code mdt-text-foreground">
    <code>{children}</code>
  </pre>
);
