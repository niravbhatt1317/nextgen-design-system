import type { ComponentPropsWithoutRef, ReactNode } from 'react';

/**
 * Where the crumb sits, which settles its type and what goes before it.
 *
 * `page` is the header band's crumb: 12/500 in the faint ink (#8FA0BD), the place you
 * are on in the foreground, the ancestors clickable when they are given
 * somewhere to go.
 *
 * `drawer` replaces a drawer's title while a page is open inside it. It wears
 * the drawer title's own 14 on a 20 line: the parent at 400 in the faint ink,
 * the step at 600 in the title's ink, seven either side of a chevron 14, and a
 * back button with a nick before the trail. The back button goes one step up;
 * **every earlier step that is given an `onSelect` or an `href` is a way back
 * too** - the faint ink at rest, the foreground and a dashed underline under
 * the pointer. The last step is where you are and is never one.
 */
export type BreadcrumbVariant = 'page' | 'drawer';

export interface BreadcrumbItem {
  /** What the place is called. Stays on one line and is never shortened, as the console has it. */
  label: ReactNode;

  /** A real address. Renders an anchor. In the drawer form the last step ignores it. */
  href?: string | undefined;

  /**
   * Something to do rather than somewhere to go - a router push, a view
   * switch, a step back up a drawer's pages. Renders a button. In the drawer
   * form the last step ignores it.
   */
  onSelect?: (() => void) | undefined;

  /** Used as the React key. Falls back to the position. */
  id?: string | undefined;
}

export interface BreadcrumbOwnProps {
  /** The trail, root first. The last one is where you are now. */
  items: readonly BreadcrumbItem[];

  /** @default 'page' */
  variant?: BreadcrumbVariant | undefined;

  /**
   * Drawer form only: what the back button does - one step up. It takes the
   * caller's path, so a dirty draft still gets its discard question first.
   * Without it no button (and no nick) is drawn, and the trail's own steps are
   * the way back.
   */
  onBack?: (() => void) | undefined;

  /**
   * Drawer form only: the back button's accessible name.
   * @default "Back to <the first item>"
   */
  backLabel?: string | undefined;

  /** @default 'Breadcrumb' */
  'aria-label'?: string | undefined;

  className?: string | undefined;
}

export type BreadcrumbProps = BreadcrumbOwnProps &
  Omit<ComponentPropsWithoutRef<'nav'>, 'className' | 'aria-label' | 'children'>;
