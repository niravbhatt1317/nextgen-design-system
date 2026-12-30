import type { Preview, Decorator } from '@storybook/react-vite';
import { withDeprecationWarning } from './decorators/withDeprecationWarning';
import { getInitialTheme, themeFor } from './themes';
import '../src/styles/globals.css';
// Covers the Docs chrome that `docs.theme` cannot reach when the Theme toolbar
// is switched manually, away from the operating system preference.
import './docs-theme.css';
import './gallery-face.css'; /* the console's Inter stack, so widths measure alike */

/**
 * Applies the design system's own theming to the preview canvas.
 *
 * Setting `data-theme="dark"` on the root element flips every semantic token, and
 * `globals.css` paints the body from `--mdt-background`. That means the canvas
 * background follows the theme on its own — there is deliberately no separate
 * `backgrounds` toolbar here. One switch, not two.
 *
 * WHY data-theme AND NOT THE `.dark` CLASS (2026-09-26): the dark theme is the colour map, generated into
 * globals.css by scripts/theme-dark.cjs, and it keys off `data-theme` - the switch the console has used since
 * 2026-09-24. The `dark:` utilities still in the components were written for the old built-in dark palette; under
 * the map they paint the wrong steps (a menu row's `dark:mdt-text-neutral-10` is near-black now). The console never
 * sets the class, so those utilities never applied there; the storybook now matches it. They are dead code, retired
 * family by family (the colour gate counts them down) - every removal should change nothing on screen.
 */
const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme as string | undefined) ?? 'light';

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    // a class left by an older preview build would switch the retired utilities back on
    document.documentElement.classList.remove('dark');
  }

  return Story();
};

// Start from the remembered choice, falling back to the operating system
// setting, so the interface, the Docs pages and the canvas all agree on load.
const startingTheme = getInitialTheme();

// Exported as the object itself rather than through a `preview` variable, and
// that is not a style choice. Storybook reads `options.storySort` by parsing
// this file as TEXT before anything runs, and its parser cannot follow a
// variable - so behind one, the sort is silently ignored. No error, no warning;
// the sidebar just falls back to the order the files happened to be walked in,
// which puts the most recently touched component at the very bottom.
//
// `satisfies` keeps the type checking and the parser strips it before reading.
export default {
  parameters: {
    options: {
      // The sidebar's order is Pranjal's (2026-09-22): Foundation and Layout on
      // top, then New Components - everything new or worked on, by anyone (his rule,
      // 2026-11-04) - then Components - what nobody has touched since it was added -
      // then Deprecated 2, Deprecated; the two guides close the list.
      //
      // `order` names the top-level groups; `method` sorts everything it does
      // not name, so a new component still turns up where its name says it
      // should. The array has to be a literal here for the same reason this
      // whole object is: the parser reads it as text and cannot follow a
      // variable.
      //
      // Foundation leads because it is what the system is made of - the tokens,
      // the colour families, the page structure. A designer opening this for the
      // first time landed in Accordion, which tells them nothing about how
      // anything here is built.
      //
      // Foundation's own children are named in full, which they did not need to
      // be until Colors became a folder of two pages (Palette, Charts) on
      // 2026-12-08. Inside a group the sort is alphabetical, and that puts
      // Charts above Palette - backwards, since the palette is what the chart
      // colours are an application of. Naming the order fixes it. The cost: a
      // NEW Foundation page that is not listed here lands after the ones that
      // are, rather than in its alphabetical place. Add it to the list.
      storySort: {
        order: [
          'Foundation',
          [
            'Accessibility',
            'Colors',
            ['Palette', 'Charts'],
            'Field',
            'Page structure',
            'Shape',
            [
              'Overview',
              'Corner radius',
              'Border width',
              'Opacity',
              'Focus ring',
              'Elevation',
              'Using shape',
            ],
            'Spacing',
            ['Overview', 'Scale', 'Using spacing'],
            'Table columns',
            'Typography',
            [
              'Overview',
              'Type scale',
              'Weight and line height',
              'Using type',
              'Rulings and exceptions',
            ],
          ],
          'Layout',
          'New Components',
          'Components',
          'Deprecated 2',
          'Deprecated',
          'Introduction',
          'Getting Started',
        ],
        method: 'alphabetical',
        locales: 'en-US',
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    // Docs pages are chrome, not components — Storybook paints them, so it needs
    // the theme handed to it. Without this the page renders on a hardcoded white
    // panel while the text follows the dark theme, which is unreadable.
    docs: {
      theme: themeFor(startingTheme),
    },
    // No `backgrounds` parameter on purpose — the canvas is painted by the
    // design system's own `--mdt-background` token via the theme toggle above.
    // Re-adding it would hardcode colours that live in globals.css.
    layout: 'centered',
  },
  globalTypes: {
    // Deliberately no `toolbar` here. Storybook's built-in toolbar control can
    // only reach the preview iframe, which is what left the interface light
    // while the components went dark. The single toggle in manager.tsx drives
    // this global instead — one control for the whole of Storybook.
    theme: {
      description: 'Light or dark, across the whole of Storybook',
      defaultValue: startingTheme,
    },
  },
  decorators: [withDeprecationWarning, withTheme],
  tags: ['autodocs'],
} satisfies Preview;
