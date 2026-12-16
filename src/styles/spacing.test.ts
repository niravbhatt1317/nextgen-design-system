import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { cn } from '@/utils';

import { ROOT_FONT_PX, SPACE_SCALE, SPACE_STEPS, SPACE_UTILITIES } from './spacing';

/** `0.625rem` -> 10. The scale is quoted in rem; every assertion below reasons in px. */
const toPx = (rem: string) => Number.parseFloat(rem) * ROOT_FONT_PX;

const GLOBALS = readFileSync(join(__dirname, 'globals.css'), 'utf-8');

/**
 * Three files have to agree about this scale and none of them can import the
 * others: a CSS declaration block, a Tailwind config key, and a class-merger
 * length list. A name present in two of them and missing from the third fails
 * silently - `mdt-p-space-350` would compile to `padding: var(--mdt-space-350)`,
 * resolve to nothing, and paint no padding while every other test passed. That
 * is exactly how `--mdt-nudge` shipped as a token that painted nothing.
 */
describe('the spacing scale', () => {
  describe('globals.css agrees with the list', () => {
    it.each(SPACE_STEPS)('declares --mdt-%s with the value the list gives', (step) => {
      const expected = SPACE_SCALE[step];
      const declaration = new RegExp(`--mdt-${step}:\\s*([^;]+);`);
      const found = declaration.exec(GLOBALS);

      expect(
        found,
        `--mdt-${step} is in src/styles/spacing.ts but not in globals.css`
      ).not.toBeNull();
      expect(found?.[1].trim()).toBe(expected);
    });

    it('declares nothing globals.css has that the list does not', () => {
      const declared = [...GLOBALS.matchAll(/--mdt-(space-[\w]+):/g)].map((m) => m[1]);
      const unknown = declared.filter((name) => !(name in SPACE_SCALE));

      expect(
        unknown,
        'globals.css declares a space token that src/styles/spacing.ts does not'
      ).toEqual([]);
    });

    it('keeps the scale out of the generated dark block, because 8px is 8px in both', () => {
      const darkBlock = GLOBALS.slice(GLOBALS.indexOf("[data-theme='dark']"));

      expect(darkBlock).not.toMatch(/--mdt-space-/);
    });
  });

  describe('the ratio holds', () => {
    const base = toPx(SPACE_SCALE['space-100']);

    it('has an 8px base', () => {
      expect(base).toBe(8);
    });

    it.each(SPACE_STEPS)('%s is its own number as a ratio to the 8px base', (step) => {
      const ratio = Number.parseInt(step.replace('space-', ''), 10) / 100;

      expect(toPx(SPACE_SCALE[step])).toBe(base * ratio);
    });
  });

  /**
   * The whole claim of this change is that converting a component moves no
   * pixels. That holds only while every step equals the Tailwind step it
   * replaces - in the same UNIT, not merely the same number of pixels at a
   * default font size. A px scale would pass a pixel comparison and still pin
   * the library's spacing for any reader who had raised their browser font size.
   */
  describe('each step equals the Tailwind step it replaces, in rem', () => {
    const TAILWIND_EQUIVALENT: Partial<Record<keyof typeof SPACE_SCALE, string>> = {
      'space-0': '0rem', //     mdt-p-0
      'space-025': '0.125rem', // mdt-p-0.5
      'space-050': '0.25rem', //  mdt-p-1
      'space-075': '0.375rem', // mdt-p-1.5
      'space-100': '0.5rem', //   mdt-p-2
      'space-125': '0.625rem', // mdt-p-2.5
      'space-150': '0.75rem', //  mdt-p-3
      'space-175': '0.875rem', // mdt-p-3.5
      'space-200': '1rem', //     mdt-p-4
      'space-250': '1.25rem', //  mdt-p-5
      'space-300': '1.5rem', //   mdt-p-6
      'space-400': '2rem', //     mdt-p-8
      'space-500': '2.5rem', //   mdt-p-10
      'space-600': '3rem', //     mdt-p-12
      'space-800': '4rem', //     mdt-p-16
      'space-1000': '5rem', //    mdt-p-20
    };

    it('covers every step', () => {
      expect(Object.keys(TAILWIND_EQUIVALENT).sort()).toEqual([...SPACE_STEPS].sort());
    });

    it.each(SPACE_STEPS)('%s is declared in rem', (step) => {
      expect(SPACE_SCALE[step]).toMatch(/rem$/);
    });

    it.each(SPACE_STEPS)('%s matches its Tailwind twin exactly', (step) => {
      expect(SPACE_SCALE[step]).toBe(TAILWIND_EQUIVALENT[step]);
    });
  });

  describe('the class merger was told about it', () => {
    it('resolves two token steps to the one written last', () => {
      expect(cn('mdt-p-space-050', 'mdt-p-space-200')).toBe('mdt-p-space-200');
      expect(cn('mdt-gap-space-300', 'mdt-gap-space-100')).toBe('mdt-gap-space-100');
    });

    it('resolves a token step against a Tailwind step, both ways round', () => {
      expect(cn('mdt-p-2', 'mdt-p-space-100')).toBe('mdt-p-space-100');
      expect(cn('mdt-p-space-100', 'mdt-p-2')).toBe('mdt-p-2');
    });

    it('still keeps a narrower rule beside a wider one', () => {
      expect(cn('mdt-px-space-150', 'mdt-pr-space-300')).toBe('mdt-px-space-150 mdt-pr-space-300');
    });
  });

  describe('the Tailwind values point at the custom properties', () => {
    it.each(SPACE_STEPS)('%s reads var(--mdt-...) rather than a literal', (step) => {
      expect(SPACE_UTILITIES[step]).toBe(`var(--mdt-${step})`);
    });
  });
});
