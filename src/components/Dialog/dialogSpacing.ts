import { createContext, useContext } from 'react';
import type { DialogDensity } from './Dialog.types';

/**
 * The density the surrounding `DialogContent` was set to.
 *
 * Every region reads it rather than being told, so a caller sets the density in
 * one place and the header, steps, body and footer all move together.
 */
export const DialogDensityContext = createContext<DialogDensity>('comfortable');

/**
 * One number per density, and everything else derived from it.
 *
 * `compact` 12 · `comfortable` 16 · `spacious` 24.
 *
 * Not evenly spaced, on purpose. 12 → 16 is the difference between a control
 * panel and a form; 16 → 24 is the difference between a form and a page that
 * happens to be in a box. A step between 16 and 24 would be a choice nobody
 * could make from a screenshot.
 *
 * Two things fall out of the number rather than being listed beside it:
 *
 * - **The bottom is the number minus 4.** The buttons sit closer to the bottom
 *   edge than the reading does to the top, because the footer already carries
 *   its rule and a full gutter under it as well left the actions floating away
 *   from the box. Measured once at `comfortable`, and it holds at every step -
 *   which is why it is arithmetic here rather than a third map to keep in sync.
 * - **The rule above the buttons is the same minus 4**, so the footer is even
 *   about its own contents. This is what `compact` was getting wrong: it kept
 *   `comfortable`'s 12 above the buttons while using 8 below them.
 *
 * What deliberately does **not** scale: the gap between a title and its
 * description, and the 4px `DialogSteps` adds beneath itself. Both are
 * relationships between two pieces of text rather than between text and a box.
 */
const GUTTER = {
  compact: 'mdt-px-space-300',
  comfortable: 'mdt-px-space-400',
  spacious: 'mdt-px-space-600',
} as const;

/** The space above the first region. The bottom belongs to the content. */
const TOP = {
  compact: 'mdt-pt-space-300',
  comfortable: 'mdt-pt-space-400',
  spacious: 'mdt-pt-space-600',
} as const;

/** The step minus 4: the room between the footer's rule and its buttons. */
const FOOTER_TOP = {
  compact: 'mdt-pt-space-200',
  comfortable: 'mdt-pt-space-300',
  spacious: 'mdt-pt-space-500',
} as const;

/**
 * Where the close button starts, before `CLOSE_PULL` moves it.
 *
 * The same number as the gutter, so the two follow each other by construction
 * rather than by two maps that happen to agree today.
 *
 * A plain map rather than a hook - `DialogContent` is what provides the
 * density, so it cannot read its own context.
 */
export const CLOSE_POSITION = {
  compact: 'mdt-right-3 mdt-top-3',
  comfortable: 'mdt-right-4 mdt-top-4',
  spacious: 'mdt-right-6 mdt-top-6',
} as const;

/**
 * And then pulled back onto the title, by the same amount at every density.
 *
 * The close button is a 28px hit area around a 16px glyph, so it comes out of
 * the gutter by 6 to put the glyph's own edge on it, and up by 4 to centre the
 * box on the title's line rather than on the padding above it. Measured before
 * this existed: the glyph sat 4px low of the title beside it.
 */
export const CLOSE_PULL = '-mdt-mr-space-150 -mdt-mt-space-100';

/** The left and right padding every region in this dialog shares. */
export const useDialogGutter = () => GUTTER[useContext(DialogDensityContext)];

/** The padding above the first region. */
export const useDialogTop = () => TOP[useContext(DialogDensityContext)];

/** The room between the footer's rule and its buttons. */
export const useDialogFooterTop = () => FOOTER_TOP[useContext(DialogDensityContext)];

/**
 * Which part of a tall dialog scrolls, for the regions that have to know.
 *
 * Only `DialogBody` reads it. The header and the footer behave the same either
 * way - they are the parts that do not move - and it is the body that has to
 * decide between growing and scrolling.
 */
export const DialogScrollContext = createContext<'page' | 'body'>('page');

/** Whether this dialog scrolls its body rather than the page behind it. */
export const useDialogScrollsBody = () => useContext(DialogScrollContext) === 'body';

/**
 * What the footer pulls up by when the body scrolls, to cancel the content's
 * own gap above it.
 *
 * The same number as the gap, from the same place, so the two cannot drift.
 * Without it the body's clipping edge sits a gap's width above the rule, and
 * content disappears before it reaches the line - which reads as content cut
 * short rather than content continuing underneath.
 */
const FOOTER_PULL = {
  compact: '[&>[data-dialog-scroller]+*]:-mdt-mt-space-300',
  comfortable: '[&>[data-dialog-scroller]+*]:-mdt-mt-space-400',
  spacious: '[&>[data-dialog-scroller]+*]:-mdt-mt-space-600',
} as const;

/**
 * The pull that puts the footer's rule on the body's clipping edge.
 *
 * Applied by the **content**, to whatever directly follows the scroller, rather
 * than by the footer to itself. The footer cannot know what is above it, and a
 * pull it applies unconditionally collapses the gap on a dialog that has no
 * scrolling body at all - measured at 0px between a description and the rule,
 * with the two touching.
 */
export const useDialogScrollerPull = () => FOOTER_PULL[useContext(DialogDensityContext)];

/**
 * Room under the last thing in a scrolling body.
 *
 * The same number as the gap between blocks - the rule below is the next block,
 * and it gets the same distance as anything else would.
 *
 * **Inside the scroller, not below it.** That distinction is the whole point:
 * padding here scrolls with the content, so the clipping edge stays on the rule
 * and the fade still runs into it. A margin outside would push the scroller off
 * the rule and open the gap that was just closed - fixing the resting state by
 * breaking the scrolling one.
 */
const SCROLL_TAIL = {
  compact: 'mdt-pb-space-300',
  comfortable: 'mdt-pb-space-400',
  spacious: 'mdt-pb-space-600',
} as const;

/** The room under the last thing in a scrolling body. */
export const useDialogScrollTail = () => SCROLL_TAIL[useContext(DialogDensityContext)];
