import { Fragment } from 'react';
import type { ReactNode } from 'react';

/**
 * The short hairline between a meta line's parts, 8 clear on each side.
 * `soft`: 10 tall in neutral-20 - the settings cards' line (ActionCard).
 * `strong`: 14 tall in neutral-40 - the drawers' identity line (the Users and fleet drawers'
 * «10.32.0.0/16 | Windows 11 | agent 7.2.6»).
 */
const RULE = {
  soft: 'mdt-mx-space-200 mdt-h-2.5 mdt-w-px mdt-shrink-0 mdt-bg-neutral-20',
  strong: 'mdt-mx-space-200 mdt-h-3.5 mdt-w-px mdt-shrink-0 mdt-bg-neutral-40',
} as const;

/**
 * metaLine - a meta line's parts split by a short hairline: "SAML 2.0 | 2,104 sign-ins".
 * Shared by ActionCard and SheetIdentity so the separator is drawn one way.
 */
export const metaLine = (
  parts: readonly ReactNode[],
  { rule = 'soft' }: { rule?: keyof typeof RULE } = {}
): ReactNode =>
  parts.map((part, i) => (
    // eslint-disable-next-line react/no-array-index-key -- the parts are positional and never reorder
    <Fragment key={i}>
      {i > 0 && <span className={RULE[rule]} aria-hidden />}
      <span className="mdt-min-w-0">{part}</span>
    </Fragment>
  ));
