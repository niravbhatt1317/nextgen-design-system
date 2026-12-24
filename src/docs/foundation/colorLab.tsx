import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/Tooltip';
import type { CSSProperties, ReactNode } from 'react';

/* ────────────────────────────────────────────────────────────────
 * Foundation / Colors — the shared bench
 *
 * The reading and measuring the colour pages do, in one place. Both
 * `Colors.stories.tsx` and `ChartColors.stories.tsx` read their swatches LIVE
 * from the running stylesheet, so neither page can drift from the tokens it
 * describes — which is exactly how the page they replace went wrong. Keeping
 * one copy of that machinery is what stops the two pages drifting from each
 * other as well.
 *
 * Lives outside the `.stories.tsx` files on purpose: a second page needed the
 * same twelve helpers, and a copy-paste of 150 lines is a defect by this
 * repository's own rules. Being a plain module also means it is measured by
 * coverage, which the story files are not — see `colorLab.test.ts`.
 * ──────────────────────────────────────────────────────────────── */

/* ── reading the live stylesheet ───────────────────────────── */

/** A custom property's value as the document has it right now, for the theme on screen. */
export const readVar = (name: string): string => {
  if (typeof document === 'undefined') return '';
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
};

/** "218 100% 50%" → that colour as a six-digit hex. Returns '' when the token is missing. */
export const hslToHex = (triplet: string): string => {
  const parts = triplet.replace(/%/g, '').split(/\s+/).map(Number);
  const [h, s, l] = parts;
  if (h === undefined || s === undefined || l === undefined || Number.isNaN(h)) return '';
  const S = s / 100;
  const L = l / 100;
  const c = (1 - Math.abs(2 * L - 1)) * S;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = L - c / 2;
  const segs: [number, number, number][] = [
    [c, x, 0],
    [x, c, 0],
    [0, c, x],
    [0, x, c],
    [x, 0, c],
    [c, 0, x],
  ];
  const seg = segs[Math.floor(h / 60) % 6] ?? [0, 0, 0];
  return `#${seg
    .map((v) =>
      Math.round((v + m) * 255)
        .toString(16)
        .padStart(2, '0')
        .toUpperCase()
    )
    .join('')}`;
};

/** A hex colour's relative luminance, per WCAG 2.1. */
export const luminance = (hex: string): number => {
  const chan = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * (chan[0] ?? 0) + 0.7152 * (chan[1] ?? 0) + 0.0722 * (chan[2] ?? 0);
};

/** The contrast ratio between two hex colours, 1–21. Returns 0 if either is missing. */
export const contrast = (a: string, b: string): number => {
  if (a === '' || b === '') return 0;
  const [hi, lo] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
};

/** The wash step is written `05`, not `5`, everywhere in the stylesheet. */
export const stepName = (step: number): string => (step < 10 ? `0${String(step)}` : String(step));

/** One ramp step's hex, for the theme on screen. */
export const shadeHex = (family: string, step: number): string =>
  hslToHex(readVar(`--mdt-${family}-${stepName(step)}`));

/**
 * Every `:root` rule in the running stylesheet — where the LIGHT values live, whichever
 * theme is switched on. Read from the rules rather than from the element, so a
 * light-against-light comparison still holds while the page is showing dark. A sheet
 * that hides its rules (a font served from elsewhere) is skipped.
 */
export const rootRules = (): CSSStyleRule[] => {
  const found: CSSStyleRule[] = [];
  if (typeof document === 'undefined') return found;
  const walk = (rules: CSSRuleList): void => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule) {
        if (rule.selectorText === ':root') found.push(rule);
      } else if (rule instanceof CSSGroupingRule) {
        walk(rule.cssRules);
      }
    }
  };
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      walk(sheet.cssRules);
    } catch {
      /* a cross-origin sheet hides its rules */
    }
  }
  return found;
};

/**
 * Every rule in the running stylesheet that carries the dark theme's values. Both
 * selectors the generated block writes are matched, so the pairs on a page hold
 * whichever one an app's toggle sets.
 */
export const darkRules = (): CSSStyleRule[] => {
  const found: CSSStyleRule[] = [];
  if (typeof document === 'undefined') return found;
  const isDarkRoot = (selector: string): boolean =>
    /^\[data-theme=['"]?dark['"]?\]$/.test(selector) || selector === '.dark';
  const walk = (rules: CSSRuleList): void => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule) {
        if (rule.selectorText.split(',').some((part) => isDarkRoot(part.trim()))) found.push(rule);
      } else if (rule instanceof CSSGroupingRule) {
        walk(rule.cssRules);
      }
    }
  };
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      walk(sheet.cssRules);
    } catch {
      /* a cross-origin sheet hides its rules */
    }
  }
  return found;
};

/** The last declaration of a token among `rules`; '' when it is not declared there. */
export const varIn = (rules: CSSStyleRule[], name: string): string => {
  let value = '';
  for (const rule of rules) {
    const own = rule.style.getPropertyValue(name).trim();
    if (own !== '') value = own;
  }
  return value;
};

/**
 * A token's value within `rules` as a hex, following `var(--mdt-…)` hops; '' when unreadable.
 *
 * `declaredIn` is for a token that is **declared once and themed through its alias** — the dark
 * block does not repeat `--mdt-chart-quiet: var(--mdt-neutral-40)`, because the alias already
 * resolves to the dark neutral-40 at runtime. Reading only the dark rules therefore finds nothing
 * and reports a token that works perfectly as "missing". Pass the light rules as `declaredIn` and
 * the declaration is taken from there while every hop is still resolved in `rules`, which is what
 * the browser does.
 */
export const hexIn = (rules: CSSStyleRule[], name: string, declaredIn?: CSSStyleRule[]): string => {
  let value = varIn(rules, name);
  if (value === '' && declaredIn !== undefined) value = varIn(declaredIn, name);
  for (let hop = 0; hop < 5 && value.startsWith('var('); hop += 1) {
    const ref = /var\(\s*(--mdt-[a-z0-9-]+)/.exec(value)?.[1];
    if (ref === undefined) return '';
    value = varIn(rules, ref);
  }
  if (value === '') return '';
  return value.startsWith('#') ? value.toUpperCase() : hslToHex(value);
};

/* ── page furniture ────────────────────────────────────────── */

/** The column every colour page sits in. */
export const page: CSSProperties = {
  maxWidth: 1080,
  margin: '0 auto',
  padding: '32px 24px 72px',
  fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  color: 'hsl(var(--mdt-foreground))',
};

/** The face a hex code wears, so a value never reads as prose. */
export const mono: CSSProperties = {
  fontFamily: 'var(--mdt-font-mono)',
};

/** A page heading with an optional lead paragraph under it. */
export const Title = ({ children, lead }: { children: ReactNode; lead?: string }): ReactNode => (
  <header style={{ marginBottom: 28 }}>
    <h1
      style={{
        fontSize: 'var(--mdt-font-size-display)',
        fontWeight: 'var(--mdt-font-weight-semibold)',
        letterSpacing: 'var(--mdt-tracking-tight)',
        margin: 0,
      }}
    >
      {children}
    </h1>
    {lead !== undefined ? (
      <p
        style={{
          margin: '10px 0 0',
          maxWidth: '68ch',
          fontSize: 'var(--mdt-font-size-body-large)',
          lineHeight: 'var(--mdt-leading-600)',
          color: 'hsl(var(--mdt-muted-foreground))',
        }}
      >
        {lead}
      </p>
    ) : null}
  </header>
);

/** An aside: the reason behind something on the page, set apart from it. */
export const Note = ({ children }: { children: ReactNode }): ReactNode => (
  <div
    style={{
      borderLeft: '3px solid hsl(var(--mdt-blue-60))',
      background: 'hsl(var(--mdt-muted) / 0.5)',
      borderRadius: '0 10px 10px 0',
      padding: '14px 18px',
      margin: '24px 0',
      fontSize: 'var(--mdt-font-size-body)',
      lineHeight: 'var(--mdt-leading-600)',
      maxWidth: '80ch',
    }}
  >
    {children}
  </div>
);

/* Pranjal, 2026-09-29: "when i click any color it should be copied. It was there but now its not there". The copy was
 * silent and relied on the async clipboard alone, which a browser withholds outside a secure address (the gallery opened
 * by its network address, not localhost) - then nothing happened and nothing said so. Now it falls back to the old
 * select-and-copy, and the swatch says "Copied" for a second. */
const copyFallback = (value: string): boolean => {
  const area = document.createElement('textarea');
  area.value = value;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- the only copy a browser allows outside a secure address
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
};

/** Put a value on the clipboard, by whichever route this address allows. */
export const copy = async (value: string): Promise<boolean> => {
  if (
    typeof navigator !== 'undefined' &&
    (navigator.clipboard as unknown) !== undefined &&
    window.isSecureContext
  ) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return copyFallback(value);
    }
  }
  return copyFallback(value);
};

/** The hatch a swatch wears when its token is not declared at all. */
const MISSING_FILL =
  'repeating-linear-gradient(45deg, hsl(var(--mdt-red-60)) 0 6px, hsl(var(--mdt-card)) 6px 12px)';

/**
 * A clickable swatch. Click it to copy its hex (Pranjal, 2026-09-29: "not the token name but copy
 * the hex code, and copied should be in a tooltip just above the pallete") — the library Tooltip
 * says "Copied" above the swatch for a second. `children` is the caption under the colour, which
 * each page writes for itself; a token that cannot be read is hatched red and the button disabled.
 */
export const CopySwatch = ({
  hex,
  token,
  height = 46,
  children,
}: {
  hex: string;
  token: string;
  height?: number;
  children?: ReactNode;
}): ReactNode => {
  const [copied, setCopied] = useState(false);
  return (
    <TooltipProvider>
      <Tooltip open={copied}>
        <TooltipTrigger asChild>
          <button
            type="button"
            data-copied={copied ? 'true' : undefined}
            disabled={hex === ''}
            onClick={() => {
              void copy(hex).then((ok) => {
                if (!ok) return;
                setCopied(true);
                window.setTimeout(() => {
                  setCopied(false);
                }, 1200);
              });
            }}
            title={`${token} — ${hex === '' ? 'MISSING' : hex}`}
            style={{
              all: 'unset',
              /* `all: unset` leaves the button inline. A grid cell blockifies it anyway, which is
               * why the ladders never needed this; anywhere else the colour block inside collapses
               * to a 1px line. Stated rather than inherited from the layout around it. */
              display: 'block',
              width: '100%',
              boxSizing: 'border-box',
              cursor: 'pointer',
              borderRadius: 8,
              overflow: 'hidden',
              border: '1px solid hsl(var(--mdt-border))',
              background: 'hsl(var(--mdt-card))',
            }}
          >
            <span
              style={{
                display: 'block',
                height,
                background: hex === '' ? MISSING_FILL : hex,
              }}
            />
            {children !== undefined ? (
              <span style={{ display: 'block', padding: '5px 4px 6px', textAlign: 'center' }}>
                {children}
              </span>
            ) : null}
          </button>
        </TooltipTrigger>
        <TooltipContent side="top">Copied</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
