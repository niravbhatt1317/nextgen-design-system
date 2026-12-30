import type { Config } from 'tailwindcss';

import { shippedClasses } from './src/styles/shipped';
import { BORDER_WIDTH_UTILITIES, OPACITY_UTILITIES, RADIUS_UTILITIES } from './src/styles/shape';
import { SPACE_UTILITIES } from './src/styles/spacing';
import { LEADING_UTILITIES } from './src/styles/leading';
import { TRACKING_UTILITIES } from './src/styles/tracking';
import { WEIGHT_UTILITIES } from './src/styles/weight';
import { TYPE_FONT_SIZE } from './src/styles/type';

const config: Config = {
  // THE ONE SWITCH is <html data-theme="dark"> (2026-09-26; the console's since
  // 2026-09-24). The theme itself is tokens: globals.css carries a generated
  // [data-theme='dark'] block from the colour map, and no component carries a
  // `dark:` utility any more - the colour gate (scripts/colour-gate.cjs) refuses
  // a new one. This selector is kept only so that, should a `dark:` class ever
  // slip in, it follows the same switch rather than the operating system. An
  // attribute selector is used because Tailwind would prefix a class selector
  // with `mdt-` and it would never match.
  // Both switches, matching the block globals.css emits: `data-theme` is the real one,
  // and `[class~="dark"]` is the migration aid for an app coming from 1.0.0 (out in
  // 3.0.0). `variant` is the strategy that takes two; `class` takes one.
  //
  // THE SECOND ONE IS AN ATTRIBUTE SELECTOR AND MUST STAY THAT WAY. Writing it as
  // `.dark` is the trap this file has fallen into twice: with `prefix: 'mdt-'`,
  // Tailwind prefixes a class even inside a literal variant string, so `&:is(.dark *)`
  // compiles to `:is(.mdt-dark *)` and matches nothing, while the app puts plain
  // `.dark` on the root. An attribute selector is not prefixed, so it survives.
  // Measured in the built CSS: both `:is([data-theme="dark"]` and `:is([class~="dark"]`.
  darkMode: ['variant', ['&:is([data-theme="dark"] *)', '&:is([class~="dark"] *)']],
  content: ['./src/**/*.{ts,tsx}', './.storybook/**/*.{ts,tsx}'],
  prefix: 'mdt-',
  // Spacing and type utilities ship whether or not a component here still writes them. Tailwind only
  // emits what it finds in src/, so a class the library stopped using left styles.css, and a product
  // that wrote it lost the style with no error (2.8.0, mdt-gap-1.5). See src/styles/shipped.ts.
  safelist: shippedClasses(),
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--mdt-border) / <alpha-value>)',
        divider: 'hsl(var(--mdt-divider) / <alpha-value>)',
        input: 'hsl(var(--mdt-input) / <alpha-value>)',
        ring: 'hsl(var(--mdt-ring) / <alpha-value>)',
        background: 'hsl(var(--mdt-background) / <alpha-value>)',
        foreground: 'hsl(var(--mdt-foreground) / <alpha-value>)',
        primary: {
          DEFAULT: 'hsl(var(--mdt-primary) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-primary-foreground) / <alpha-value>)',
          'foreground-muted': 'hsl(var(--mdt-primary-foreground-muted) / <alpha-value>)',
          'foreground-subtle': 'hsl(var(--mdt-primary-foreground-subtle) / <alpha-value>)',
          hover: 'hsl(var(--mdt-primary-hover) / <alpha-value>)',
          active: 'hsl(var(--mdt-primary-active) / <alpha-value>)',
        },
        // The AI gradient's three stops, so the mark can be drawn from classes
        // as well as from the SVG's own `stop-color`.
        'ai-gradient': {
          from: 'hsl(var(--mdt-ai-gradient-from) / <alpha-value>)',
          via: 'hsl(var(--mdt-ai-gradient-via) / <alpha-value>)',
          to: 'hsl(var(--mdt-ai-gradient-to) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'hsl(var(--mdt-secondary) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-secondary-foreground) / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'hsl(var(--mdt-destructive) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-destructive-foreground) / <alpha-value>)',
        },
        // The faint ink - placeholders, resting tab labels, the meta line, a
        // disabled field's text and its lock. Points at neutral-50; see
        // globals.css.
        faint: 'hsl(var(--mdt-faint) / <alpha-value>)',
        muted: {
          DEFAULT: 'hsl(var(--mdt-muted) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-muted-foreground) / <alpha-value>)',
          'foreground-subtle': 'hsl(var(--mdt-muted-foreground-subtle) / <alpha-value>)',
        },
        // The faint ink - placeholders, resting tab labels, the meta line, a
        // disabled field's text and its lock. The console's neutral-70
        // (#8FA0BD), which the library's neutral ramp does not hold; see
        // globals.css.
        faint: 'hsl(var(--mdt-faint) / <alpha-value>)',
        accent: {
          DEFAULT: 'hsl(var(--mdt-accent) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-accent-foreground) / <alpha-value>)',
        },
        popover: {
          DEFAULT: 'hsl(var(--mdt-popover) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-popover-foreground) / <alpha-value>)',
        },
        // The inverse surface: a dark ground on a light page (the tooltip), and the
        // ink on it. Both themes come from the tokens; see globals.css.
        inverse: {
          DEFAULT: 'hsl(var(--mdt-inverse) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-inverse-foreground) / <alpha-value>)',
        },
        card: {
          DEFAULT: 'hsl(var(--mdt-card) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-card-foreground) / <alpha-value>)',
        },
        warning: {
          DEFAULT: 'hsl(var(--mdt-warning) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-warning-foreground) / <alpha-value>)',
        },
        success: {
          DEFAULT: 'hsl(var(--mdt-success) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-success-foreground) / <alpha-value>)',
        },
        info: {
          DEFAULT: 'hsl(var(--mdt-info) / <alpha-value>)',
          foreground: 'hsl(var(--mdt-info-foreground) / <alpha-value>)',
        },
        // The feedback surface - Org Mgmt's banner palette, taken exactly.
        // Scoped to Toast and Banner on purpose; see globals.css.
        feedback: {
          info: {
            bg: 'hsl(var(--mdt-feedback-info-bg) / <alpha-value>)',
            border: 'hsl(var(--mdt-feedback-info-border) / <alpha-value>)',
            icon: 'hsl(var(--mdt-feedback-info-icon) / <alpha-value>)',
          },
          warning: {
            bg: 'hsl(var(--mdt-feedback-warning-bg) / <alpha-value>)',
            border: 'hsl(var(--mdt-feedback-warning-border) / <alpha-value>)',
            icon: 'hsl(var(--mdt-feedback-warning-icon) / <alpha-value>)',
          },
          danger: {
            bg: 'hsl(var(--mdt-feedback-danger-bg) / <alpha-value>)',
            border: 'hsl(var(--mdt-feedback-danger-border) / <alpha-value>)',
            icon: 'hsl(var(--mdt-feedback-danger-icon) / <alpha-value>)',
          },
          success: {
            bg: 'hsl(var(--mdt-feedback-success-bg) / <alpha-value>)',
            border: 'hsl(var(--mdt-feedback-success-border) / <alpha-value>)',
            icon: 'hsl(var(--mdt-feedback-success-icon) / <alpha-value>)',
          },
          ai: {
            bg: 'hsl(var(--mdt-feedback-ai-bg) / <alpha-value>)',
            border: 'hsl(var(--mdt-feedback-ai-border) / <alpha-value>)',
            icon: 'hsl(var(--mdt-feedback-ai-icon) / <alpha-value>)',
          },
          neutral: {
            bg: 'hsl(var(--mdt-feedback-neutral-bg) / <alpha-value>)',
            border: 'hsl(var(--mdt-feedback-neutral-border) / <alpha-value>)',
            icon: 'hsl(var(--mdt-feedback-neutral-icon) / <alpha-value>)',
          },
          title: 'hsl(var(--mdt-feedback-title) / <alpha-value>)',
          text: 'hsl(var(--mdt-feedback-text) / <alpha-value>)',
        },

        // A surface sitting above the page. The same white as the page in light
        // mode - white is the ceiling, nothing can be lighter - and a genuine
        // step lighter in dark, which is where tone does the separating.
        surface: {
          raised: 'hsl(var(--mdt-surface-raised) / <alpha-value>)',
        },

        // Core colors
        white: 'hsl(var(--mdt-white) / <alpha-value>)',
        black: 'hsl(var(--mdt-black) / <alpha-value>)',

        // Neutral scale - both hex and CSS variables
        // Console foundation colours (2026-09-03), names provisional
        ink: {
          400: 'hsl(var(--mdt-ink-400) / <alpha-value>)',
          500: 'hsl(var(--mdt-ink-500) / <alpha-value>)',
        },
        azure: {
          60: 'hsl(var(--mdt-azure-60) / <alpha-value>)',
        },
        emerald: {
          60: 'hsl(var(--mdt-emerald-60) / <alpha-value>)',
        },
        neutral: {
          10: 'hsl(var(--mdt-neutral-10) / <alpha-value>)',
          20: 'hsl(var(--mdt-neutral-20) / <alpha-value>)',
          30: 'hsl(var(--mdt-neutral-30) / <alpha-value>)',
          40: 'hsl(var(--mdt-neutral-40) / <alpha-value>)',
          50: 'hsl(var(--mdt-neutral-50) / <alpha-value>)',
          60: 'hsl(var(--mdt-neutral-60) / <alpha-value>)',
          70: 'hsl(var(--mdt-neutral-70) / <alpha-value>)',
          80: 'hsl(var(--mdt-neutral-80) / <alpha-value>)',
          90: 'hsl(var(--mdt-neutral-90) / <alpha-value>)',
          100: 'hsl(var(--mdt-neutral-100) / <alpha-value>)',
          110: 'hsl(var(--mdt-neutral-110) / <alpha-value>)',
          120: 'hsl(var(--mdt-neutral-120) / <alpha-value>)',
          130: 'hsl(var(--mdt-neutral-130) / <alpha-value>)',
          140: 'hsl(var(--mdt-neutral-140) / <alpha-value>)',
          150: 'hsl(var(--mdt-neutral-150) / <alpha-value>)',
          160: 'hsl(var(--mdt-neutral-160) / <alpha-value>)',
        },
        // Red scale - Destructive/Error
        red: {
          5: 'hsl(var(--mdt-red-05) / <alpha-value>)',
          10: 'hsl(var(--mdt-red-10) / <alpha-value>)',
          20: 'hsl(var(--mdt-red-20) / <alpha-value>)',
          30: 'hsl(var(--mdt-red-30) / <alpha-value>)',
          40: 'hsl(var(--mdt-red-40) / <alpha-value>)',
          50: 'hsl(var(--mdt-red-50) / <alpha-value>)',
          60: 'hsl(var(--mdt-red-60) / <alpha-value>)',
          65: 'hsl(var(--mdt-red-65) / <alpha-value>)',
          70: 'hsl(var(--mdt-red-70) / <alpha-value>)',
          80: 'hsl(var(--mdt-red-80) / <alpha-value>)',
          90: 'hsl(var(--mdt-red-90) / <alpha-value>)',
          100: 'hsl(var(--mdt-red-100) / <alpha-value>)',
        },
        // Orange scale - Warning
        orange: {
          5: 'hsl(var(--mdt-orange-05) / <alpha-value>)',
          10: 'hsl(var(--mdt-orange-10) / <alpha-value>)',
          20: 'hsl(var(--mdt-orange-20) / <alpha-value>)',
          30: 'hsl(var(--mdt-orange-30) / <alpha-value>)',
          40: 'hsl(var(--mdt-orange-40) / <alpha-value>)',
          50: 'hsl(var(--mdt-orange-50) / <alpha-value>)',
          60: 'hsl(var(--mdt-orange-60) / <alpha-value>)',
          65: 'hsl(var(--mdt-orange-65) / <alpha-value>)',
          70: 'hsl(var(--mdt-orange-70) / <alpha-value>)',
          80: 'hsl(var(--mdt-orange-80) / <alpha-value>)',
          90: 'hsl(var(--mdt-orange-90) / <alpha-value>)',
          100: 'hsl(var(--mdt-orange-100) / <alpha-value>)',
        },
        // Yellow scale - Caution
        yellow: {
          5: 'hsl(var(--mdt-yellow-05) / <alpha-value>)',
          10: 'hsl(var(--mdt-yellow-10) / <alpha-value>)',
          20: 'hsl(var(--mdt-yellow-20) / <alpha-value>)',
          30: 'hsl(var(--mdt-yellow-30) / <alpha-value>)',
          40: 'hsl(var(--mdt-yellow-40) / <alpha-value>)',
          50: 'hsl(var(--mdt-yellow-50) / <alpha-value>)',
          60: 'hsl(var(--mdt-yellow-60) / <alpha-value>)',
          70: 'hsl(var(--mdt-yellow-70) / <alpha-value>)',
          80: 'hsl(var(--mdt-yellow-80) / <alpha-value>)',
          90: 'hsl(var(--mdt-yellow-90) / <alpha-value>)',
          100: 'hsl(var(--mdt-yellow-100) / <alpha-value>)',
        },
        // Green scale - Success
        green: {
          5: 'hsl(var(--mdt-green-05) / <alpha-value>)',
          10: 'hsl(var(--mdt-green-10) / <alpha-value>)',
          20: 'hsl(var(--mdt-green-20) / <alpha-value>)',
          30: 'hsl(var(--mdt-green-30) / <alpha-value>)',
          40: 'hsl(var(--mdt-green-40) / <alpha-value>)',
          50: 'hsl(var(--mdt-green-50) / <alpha-value>)',
          60: 'hsl(var(--mdt-green-60) / <alpha-value>)',
          70: 'hsl(var(--mdt-green-70) / <alpha-value>)',
          80: 'hsl(var(--mdt-green-80) / <alpha-value>)',
          90: 'hsl(var(--mdt-green-90) / <alpha-value>)',
          100: 'hsl(var(--mdt-green-100) / <alpha-value>)',
        },
        // Blue scale - Info/Primary
        blue: {
          5: 'hsl(var(--mdt-blue-05) / <alpha-value>)',
          10: 'hsl(var(--mdt-blue-10) / <alpha-value>)',
          20: 'hsl(var(--mdt-blue-20) / <alpha-value>)',
          30: 'hsl(var(--mdt-blue-30) / <alpha-value>)',
          40: 'hsl(var(--mdt-blue-40) / <alpha-value>)',
          50: 'hsl(var(--mdt-blue-50) / <alpha-value>)',
          55: 'hsl(var(--mdt-blue-55) / <alpha-value>)',
          60: 'hsl(var(--mdt-blue-60) / <alpha-value>)',
          65: 'hsl(var(--mdt-blue-65) / <alpha-value>)',
          70: 'hsl(var(--mdt-blue-70) / <alpha-value>)',
          80: 'hsl(var(--mdt-blue-80) / <alpha-value>)',
          90: 'hsl(var(--mdt-blue-90) / <alpha-value>)',
          100: 'hsl(var(--mdt-blue-100) / <alpha-value>)',
        },
        // Purple scale - Creative/Premium
        purple: {
          5: 'hsl(var(--mdt-purple-05) / <alpha-value>)',
          10: 'hsl(var(--mdt-purple-10) / <alpha-value>)',
          20: 'hsl(var(--mdt-purple-20) / <alpha-value>)',
          30: 'hsl(var(--mdt-purple-30) / <alpha-value>)',
          40: 'hsl(var(--mdt-purple-40) / <alpha-value>)',
          50: 'hsl(var(--mdt-purple-50) / <alpha-value>)',
          60: 'hsl(var(--mdt-purple-60) / <alpha-value>)',
          70: 'hsl(var(--mdt-purple-70) / <alpha-value>)',
          80: 'hsl(var(--mdt-purple-80) / <alpha-value>)',
          90: 'hsl(var(--mdt-purple-90) / <alpha-value>)',
          100: 'hsl(var(--mdt-purple-100) / <alpha-value>)',
        },
      },
      // Spacing. EXTENDS Tailwind's steps rather than replacing them, which is
      // the opposite of what boxShadow and zIndex below do, and deliberately:
      // 3,387 uses of `mdt-p-2` and friends across the components are not a
      // migration to do in one change, and every value this scale names is a
      // value Tailwind's steps already name, so the two cannot disagree about
      // pixels. Both vocabularies are therefore correct while the components
      // move across.
      //
      // The keys carry their own `space-` namespace, so a utility reads
      // `mdt-p-space-100` rather than `mdt-p-100`. Tailwind's numbers are a
      // ratio to 4px and ours to 8px, so a bare number would mean 400px to one
      // reader and 8px to another. See src/styles/spacing.ts, which is the one
      // list this, globals.css and src/utils/cn.ts all agree about - and
      // src/styles/spacing.test.ts, which fails when they stop agreeing.
      spacing: SPACE_UTILITIES,
      // Nine ruled steps, each pointing at its custom property so a consumer
      // overriding --mdt-font-size-body moves every utility built on it.
      // `extend`, not an override: Tailwind's own text-sm and friends keep
      // working, because ~1,900 uses of that form are not one change.
      // See src/styles/type.ts, the one list, and src/styles/type.test.ts,
      // which fails when globals.css and that list stop agreeing.
      fontSize: TYPE_FONT_SIZE,
      // The leading ladder. `extend`, so Tailwind's own leading keys - which
      // the components use about 160 times - keep working beside it.
      lineHeight: LEADING_UTILITIES,
      // The four weights. Tailwind's own keys, re-pointed at custom properties,
      // so the ~650 existing uses resolve to tokens without a rename.
      fontWeight: WEIGHT_UTILITIES,
      // Letter spacing: two jobs. `tight` replaces Tailwind's own -0.025em.
      letterSpacing: TRACKING_UTILITIES,
      width: {
        toast: 'var(--mdt-toast-width)',
      },
      // Corner radius. The seven ruled steps carry their own `radius-` namespace,
      // so a utility reads `mdt-rounded-radius-200`, as spacing reads
      // `mdt-p-space-200`. `sm`, `md` and `lg` are the three names the
      // components wrote first; they used to be sums on `--mdt-radius` (8, 8 - 2,
      // 8 - 4) and now point straight at the step each one always resolved to,
      // so nothing moves and no arithmetic is left to drift. See
      // src/styles/shape.ts.
      borderRadius: {
        ...RADIUS_UTILITIES,
        lg: 'var(--mdt-radius-200)',
        md: 'var(--mdt-radius-150)',
        sm: 'var(--mdt-radius-100)',
      },
      // Border width: four steps in px. The key keeps `width-` because a bare
      // `border-none` is already Tailwind's `border-style: none`.
      borderWidth: BORDER_WIDTH_UTILITIES,
      // Opacity: one name per job, beside Tailwind's own numeric steps.
      opacity: OPACITY_UTILITIES,
      // Elevation. These REPLACE Tailwind's defaults rather than extending
      // them, so `mdt-shadow-md` now reads our token instead of a value nobody
      // chose. The light values are identical to what Tailwind shipped, so
      // nothing moves on screen; dark mode gains a much stronger shadow and a
      // hairline edge. See globals.css.
      boxShadow: {
        none: 'var(--mdt-shadow-none)',
        xs: 'var(--mdt-shadow-xs)',
        sm: 'var(--mdt-shadow-sm)',
        DEFAULT: 'var(--mdt-shadow-sm)',
        md: 'var(--mdt-shadow-md)',
        lg: 'var(--mdt-shadow-lg)',
        xl: 'var(--mdt-shadow-xl)',
        // A field's focus halo, and the red one it takes in error. Named keys, not
        // `shadow-[var(...)]`: Tailwind reads an arbitrary `var()` after `shadow-`
        // as a shadow COLOUR, so that spelling compiles and paints nothing.
        'focus-halo': 'var(--mdt-focus-halo)',
        'focus-halo-danger': 'var(--mdt-focus-halo-danger)',
        // The filter panel's one-second light: a 4px glow in the nudge colour over
        // the floating shadow. A named key for the same reason as the halo.
        nudge: '0 0 0 4px hsl(var(--mdt-nudge) / 0.12), var(--mdt-shadow-lg)',
      },
      // Layering. Named intent instead of `z-50` everywhere - see globals.css
      // for why a tooltip sits above a modal.
      zIndex: {
        base: 'var(--mdt-z-base)',
        sticky: 'var(--mdt-z-sticky)',
        'sticky-header': 'var(--mdt-z-sticky-header)',
        'sticky-corner': 'var(--mdt-z-sticky-corner)',
        overlay: 'var(--mdt-z-overlay)',
        modal: 'var(--mdt-z-modal)',
        dropdown: 'var(--mdt-z-dropdown)',
        popover: 'var(--mdt-z-popover)',
        tooltip: 'var(--mdt-z-tooltip)',
        toast: 'var(--mdt-z-toast)',
      },
      fontFamily: {
        sans: ['var(--mdt-font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--mdt-font-mono)', 'monospace'],
      },
      keyframes: {
        // InlineTags: a ticked tag that just slid into Selected - the menu hover wash and a thin nudge-blue edge, fading.
        'tag-landed': {
          '0%, 35%': {
            backgroundColor: 'hsl(var(--mdt-neutral-10))',
            boxShadow: 'inset 2px 0 0 hsl(var(--mdt-nudge))',
          },
          '100%': { boxShadow: 'inset 2px 0 0 transparent' },
        },
        // AdvancedFilter: the operator turned by itself (is ↔ is any of). A wash that comes up over the first 350ms
        // and goes over the rest, opacity only. The timing function is per keyframe interval, so both halves ease.
        'operator-turned': {
          '0%': { opacity: '0' },
          '35%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        // The same second for a person who asked for less motion: the wash is simply there, then it is not.
        'operator-turned-still': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        // A hint of travel, not a transition. The `slide-*` pair below moves
        // 100% because it was built for Dialog and Sheet, where the whole
        // surface arrives; 8px is for a list changing underneath a header that
        // stays put, where the direction is the message and the distance is
        // only there to carry it.
        'nav-in-from-right': {
          from: { opacity: '0', transform: 'translateX(8px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'nav-in-from-left': {
          from: { opacity: '0', transform: 'translateX(-8px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'slide-in-from-top': {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-bottom': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-from-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-out-to-top': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(-100%)' },
        },
        'slide-out-to-bottom': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(100%)' },
        },
        'slide-out-to-left': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        },
        'slide-out-to-right': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(100%)' },
        },
        'zoom-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'zoom-out': {
          from: { opacity: '1', transform: 'scale(1)' },
          to: { opacity: '0', transform: 'scale(0.95)' },
        },
      },
      animation: {
        'tag-landed': 'tag-landed 1.1s ease-out',
        'operator-turned': 'operator-turned 1s cubic-bezier(0.4, 0, 0.6, 1)',
        // steps(1, end) holds the first frame for the whole second
        'operator-turned-still': 'operator-turned-still 1s steps(1, end)',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        // Faster than the 0.2s everything else uses. This one runs on a control
        // you are already looking at, and 200ms of it reads as the panel
        // thinking rather than answering.
        'nav-in-from-right': 'nav-in-from-right 0.16s ease-out',
        'nav-in-from-left': 'nav-in-from-left 0.16s ease-out',
        'fade-out': 'fade-out 0.2s ease-out',
        'slide-in-from-top': 'slide-in-from-top 0.2s ease-out',
        'slide-in-from-bottom': 'slide-in-from-bottom 0.2s ease-out',
        'slide-in-from-left': 'slide-in-from-left 0.2s ease-out',
        'slide-in-from-right': 'slide-in-from-right 0.2s ease-out',
        'slide-out-to-top': 'slide-out-to-top 0.2s ease-out',
        'slide-out-to-bottom': 'slide-out-to-bottom 0.2s ease-out',
        'slide-out-to-left': 'slide-out-to-left 0.2s ease-out',
        'slide-out-to-right': 'slide-out-to-right 0.2s ease-out',
        'zoom-in': 'zoom-in 0.2s ease-out',
        'zoom-out': 'zoom-out 0.2s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
