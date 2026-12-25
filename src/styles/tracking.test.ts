import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { cn } from '@/utils';

import { TRACKING_SCALE, TRACKING_STEPS, TRACKING_UTILITIES } from './tracking';

const GLOBALS = readFileSync(join(__dirname, 'globals.css'), 'utf-8');

/** The list, `globals.css` and the Tailwind config cannot import each other; this is what keeps them agreeing. */
describe('letter spacing', () => {
  describe('globals.css agrees with the list', () => {
    it.each(TRACKING_STEPS)('declares --mdt-tracking-%s with the value the list gives', (step) => {
      const found = new RegExp(`--mdt-tracking-${step}:\\s*([^;]+);`).exec(GLOBALS);

      expect(found, `--mdt-tracking-${step} is missing from globals.css`).not.toBeNull();
      expect(found?.[1].trim()).toBe(TRACKING_SCALE[step]);
    });

    it('declares nothing globals.css has that the list does not', () => {
      const declared = [...GLOBALS.matchAll(/--mdt-tracking-([\w-]+):/g)].map((m) => m[1]);

      expect(declared.filter((name) => !(name in TRACKING_SCALE))).toEqual([]);
    });
  });

  it('is two values, in em so each follows the size it sits on', () => {
    expect(TRACKING_SCALE).toEqual({ tight: '-0.01em', caps: '0.04em' });
  });

  it.each(TRACKING_STEPS)('points the %s utility at its own var()', (step) => {
    expect(TRACKING_UTILITIES[step]).toBe(`var(--mdt-tracking-${step})`);
  });

  it('collapses two letter spacings to the last one written', () => {
    expect(cn('mdt-tracking-tight', 'mdt-tracking-caps')).toBe('mdt-tracking-caps');
    expect(cn('mdt-tracking-caps', 'mdt-tracking-widest')).toBe('mdt-tracking-widest');
  });
});
