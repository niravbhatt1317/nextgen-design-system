import { forwardRef, useContext } from 'react';
import { cn } from '../../utils/cn';
import { metaLine } from '../_internal/MetaLine/metaLine';
import { Heading } from '../Heading';
import { InfoTip } from '../InfoTip';
import { Text } from '../Text';
import { SheetDividersContext, SheetFrameContext } from './Sheet';
import type {
  SheetFieldProps,
  SheetFieldsProps,
  SheetIdentityProps,
  SheetSectionProps,
} from './Sheet.types';

/* THE DRAWERS' MEASURES (the console's Users drawer, ProfileDrawer.jsx SECTION · L · V · ROW · DIV, which both fleets'
 * drawers copy in drawer/style.ts): a section head 14/600 in the heading ink on a 24 row, 16 to its content; a row in
 * two equal halves with no gap between them, the label 13 in the secondary ink, the value 13/500 in the heading ink, 18
 * between rows (SheetFields); a full-width hairline in neutral-20, 22 above and below, between two sections - the Users
 * drawer's divider (Nikhil, 2026-12-09: "keep my hairline", over the fleets' 32 with no line). */

/**
 * SheetIdentity - the identity block an object drawer opens with: the mark, the
 * name and its status, the quiet lines under them, and Edit / ⋯ at the top right
 * (the console's IdentityBand, Users and Access profiles).
 *
 * THE ONE ACTION (Nikhil's side drawer spec, 2026-11-03): `actions` holds the record's one
 * action as an outline button and a ⋯ menu for every other verb - never a row of buttons. In the
 * 480 drawer (`size="sm"`) the actions drop under the name, so the name keeps its room. The
 * record's figures (`SheetFigures`) go in `children`, on the identity's own ground.
 *
 * @example
 * <SheetIdentity
 *   mark={<IconTile icon={<Icon name="key-round" />} tone="blue" size="2xl" />}
 *   name="Helpdesk Access"
 *   status={<Badge tone="success" dot>Active</Badge>}
 *   lines={[['IT Support, Security Team', 'Teams'], ['Created by Natasha Manglore', '12 Aug 2026']]}
 *   actions={<Button variant="outline" size="sm">Edit</Button>}
 * />
 */
const SheetIdentity = forwardRef<HTMLDivElement, SheetIdentityProps>(
  ({ mark, name, status, lines, actions, children, className, ...props }, ref) => {
    const { size } = useContext(SheetFrameContext);
    const hasActions = actions !== undefined;
    /* the 480 drawer: the mark and the words on the first row, the actions under the words */
    const folded = hasActions && size === 'sm';
    return (
      <div
        ref={ref}
        data-slot="sheet-identity"
        data-folded={folded ? 'true' : undefined}
        className={cn('mdt-flex mdt-flex-col mdt-gap-space-400', className)}
        {...props}
      >
        <div
          className={cn(
            folded
              ? 'mdt-grid mdt-grid-cols-[auto_minmax(0,1fr)] mdt-items-center mdt-gap-x-space-350 mdt-gap-y-space-300'
              : 'mdt-flex mdt-items-center mdt-gap-space-350'
          )}
        >
          {mark}
          <div className="mdt-flex mdt-min-w-0 mdt-flex-1 mdt-flex-col mdt-gap-space-100">
            <div className="mdt-flex mdt-min-w-0 mdt-items-center mdt-gap-space-200">
              {/* the name 16/600 in the heading ink, as the drawer's title and its section heads */}
              <Text size="heading-small" weight="semibold" tone="primary" truncate>
                {name}
              </Text>
              {status}
            </div>
            {lines?.map((line, i) => (
              <Text
                as="div"
                size="body"
                // eslint-disable-next-line react/no-array-index-key -- the lines are positional and never reorder
                key={i}
                /* 13 in the drawers' muted ink (the console's `t.muted`, #8FA0BD - neutral-50 here), the parts split by
                 * a 1 × 14 hairline in neutral-40 with 8 each side (the agent and collector drawers' line); whole parts
                 * wrap onto the next line when the words are short of room (beside the actions at 560) */
                className="mdt-flex mdt-min-w-0 mdt-flex-wrap mdt-items-center mdt-text-neutral-50 [&>span]:mdt-whitespace-nowrap"
              >
                {Array.isArray(line) ? metaLine(line, { rule: 'strong' }) : line}
              </Text>
            ))}
          </div>
          {hasActions && (
            <div
              data-slot="sheet-identity-actions"
              className={cn(
                'mdt-flex mdt-shrink-0 mdt-items-center mdt-gap-space-200',
                folded ? 'mdt-col-start-2' : 'mdt-self-start'
              )}
            >
              {actions}
            </div>
          )}
        </div>
        {children}
      </div>
    );
  }
);
SheetIdentity.displayName = 'SheetIdentity';

/* between two sections: the hairline, 22 above and below it (a profile drawer); or 32 and nothing drawn (an object drawer) */
const SECTION_HAIRLINE =
  '[&+&]:mdt-mt-space-550 [&+&]:mdt-border-t [&+&]:mdt-border-divider [&+&]:mdt-pt-space-550';
const SECTION_APART = '[&+&]:mdt-mt-space-800';

/**
 * SheetSection - a titled section of a drawer's body: a 14/600 heading with an
 * action at its right end, an optional hint, then the content. Sections that
 * follow one another are split by a hairline (`--mdt-divider`) with 22 above and
 * below it - the Users drawer's divider - never by a card inside a drawer. In a
 * body with `dividers={false}` (an object drawer) they stand 32 apart instead,
 * with nothing drawn.
 *
 * The heading row 24 high at least, the heading 14/600 in the title ink on its
 * 1.5 line, 12 to the action; the hint 12 on a 1.5 line in the quiet ink, 4
 * under the heading; the content 16 under them. The hairline is Nikhil's ruling
 * of 2026-12-09 ("keep my hairline"), settling the open question between the
 * fleets' 32 with no line (his step 309, 2026-10-13) and the Users drawer.
 * Nirav, 2026-12-10, keeps both: the line in a profile drawer, none in an
 * object drawer, because each presents its content that way.
 *
 * @example
 * <SheetSection title="Health" hint="The last 24 hours.">
 *   <SheetField label="Uptime">99.2%</SheetField>
 * </SheetSection>
 */
const SheetSection = forwardRef<HTMLElement, SheetSectionProps>(
  ({ title, hint, action, children, className, ...props }, ref) => {
    const dividers = useContext(SheetDividersContext);
    return (
      <section
        ref={ref}
        data-slot="sheet-section"
        className={cn(
          'mdt-flex mdt-flex-col',
          dividers ? SECTION_HAIRLINE : SECTION_APART,
          className
        )}
        {...props}
      >
        <div
          data-slot="sheet-section-head"
          className="mdt-flex mdt-min-h-6 mdt-items-center mdt-justify-between mdt-gap-space-300"
        >
          <Heading level={3} tone="primary">
            {title}
          </Heading>
          {action}
        </div>
        {hint !== undefined && (
          <Text
            as="p"
            size="body-small"
            leading="450"
            className="mdt-mt-space-100 mdt-text-neutral-70"
          >
            {hint}
          </Text>
        )}
        {children !== undefined && (
          <div
            data-slot="sheet-section-content"
            className="mdt-mt-space-400 mdt-flex mdt-flex-col mdt-gap-space-300"
          >
            {children}
          </div>
        )}
      </section>
    );
  }
);
SheetSection.displayName = 'SheetSection';

/* THE FACT ROW (Pranjal, 2026-10-28: the row family's most used part). The console draws a record's label · value rows
 * by hand in every About tab and profile - the Users drawer's ROW / L / V (ProfileDrawer.jsx), copied value for value
 * into Agent Fleet's drawer parts (afm/screens/drawer/parts.tsx Row / Rows) and from there into Collector Fleet's. Its
 * numbers, measured in the console at :4191 (the agent drawer's About tab and a user's profile):
 *
 *   row     a grid, the label and the value in two halves (rulebook S-98, "rows split 50/50", 2026-09-10) or 3 : 7 (the
 *           agent's About, 2026-10-13), 12 between, centred; a value that is a list of chips can top-align
 *   label   13 / 1.5 in the secondary ink (neutral-90), an ⓘ 4 after it when it needs explaining
 *   value   13 / 500 / 1.5 in the reading ink (neutral-150); text, badges and a control sit in it on one line, 6 apart,
 *           wrapping when they must
 *   stack   18 between two rows (S-98) - SheetFields
 *
 * No floor on the height: a row is as tall as its words (19.5), so a record reads at the console's pitch; a row that
 * holds a 32 field is 32 because the field is. */
const RATIO_COLUMNS = {
  '1:1': 'mdt-grid-cols-2',
  '3:7': 'mdt-grid-cols-[minmax(0,3fr)_minmax(0,7fr)]',
} as const;

/**
 * SheetField - one label · value row of a drawer (the fact row of every About
 * tab and profile): the label in the secondary ink with an optional ⓘ, the
 * value (13/500) or its control beside it, in halves or 3 : 7. The same row
 * reads a record and edits it.
 *
 * @example
 * <SheetField label="Email">sarah.johnson@company.com</SheetField>
 * <SheetField label="Network zone" info="Taken from the agent's address." ratio="3:7">Retail core</SheetField>
 * <SheetField label="Job title" htmlFor="job"><Input id="job" defaultValue="HR Coordinator" /></SheetField>
 */
const SheetField = forwardRef<HTMLDivElement, SheetFieldProps>(
  (
    {
      label,
      htmlFor,
      info,
      infoLabel,
      ratio = '1:1',
      align = 'center',
      children,
      className,
      ...props
    },
    ref
  ) => {
    const named = typeof label === 'string' ? `About ${label.toLowerCase()}` : 'About this';
    return (
      <div
        ref={ref}
        data-slot="sheet-field"
        className={cn(
          /* no gap between the label and the value: the Users profile's rows (Pranjal, 2026-10-28: "Users'"), not
           * Agent Fleet's 12 - both fleets' About rows follow Users' too */
          'mdt-grid mdt-gap-space-0',
          RATIO_COLUMNS[ratio],
          align === 'top' ? 'mdt-items-start' : 'mdt-items-center',
          className
        )}
        {...props}
      >
        <Text
          size="body"
          tone="secondary"
          className="mdt-inline-flex mdt-min-w-0 mdt-items-center mdt-gap-space-100"
        >
          {htmlFor === undefined ? label : <label htmlFor={htmlFor}>{label}</label>}
          {info !== undefined && info !== null ? (
            <InfoTip label={infoLabel ?? named}>{info}</InfoTip>
          ) : null}
        </Text>
        <Text
          as="div"
          size="body"
          weight="medium"
          tone="primary"
          className="mdt-flex mdt-min-w-0 mdt-flex-wrap mdt-items-center mdt-gap-space-150"
        >
          {children ?? '-'}
        </Text>
      </div>
    );
  }
);
SheetField.displayName = 'SheetField';

/**
 * SheetFields - the stack a drawer's fact rows sit in: SheetField rows 18
 * apart, the console's About-tab pitch (rulebook S-98).
 *
 * @example
 * <SheetSection title="Overview">
 *   <SheetFields>
 *     <SheetField label="Agent version">7.4.0</SheetField>
 *     <SheetField label="Address">10.32.0.14</SheetField>
 *   </SheetFields>
 * </SheetSection>
 */
const SheetFields = forwardRef<HTMLDivElement, SheetFieldsProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="sheet-fields"
      className={cn(
        /* 18 between fields, from the grants form (2026-09-14). The console's rulebook marks that
           figure superseded by the field ruling (S-33) - confirm before this moves. */
        'mdt-flex mdt-flex-col mdt-gap-space-450',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
SheetFields.displayName = 'SheetFields';

export { SheetIdentity, SheetSection, SheetField, SheetFields };
