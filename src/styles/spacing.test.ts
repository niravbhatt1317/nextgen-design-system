import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { cn } from '@/utils';

import { ROOT_FONT_PX, SPACE_SCALE, SPACE_STEPS, SPACE_UTILITIES } from './spacing';

/**
 * `0.625rem` -> 10, `1px` -> 1. Every assertion below reasons in px.
 *
 * One step is quoted in px rather than rem - `space-025`, the hairline - because
 * all of its uses align to a 1px border, which does not grow with the reader's
 * font size. See the note in spacing.ts.
 */
const toPx = (value: string) =>
  value.endsWith('rem') ? Number.parseFloat(value) * ROOT_FONT_PX : Number.parseFloat(value);

/** The steps NOT quoted in rem, and there is exactly one. */
const PX_STEPS: readonly string[] = ['space-025'];

const GLOBALS = readFileSync(join(__dirname, 'globals.css'), 'utf-8');

/**
 * Three files have to agree about this scale and none of them can import the
 * others: a CSS declaration block, a Tailwind config key, and a class-merger
 * length list. A name present in two of them and missing from the third fails
 * silently: a utility would compile to `padding: var(--mdt-space-NNN)`, resolve to
 * nothing, and paint no padding while every other test passed. That is exactly how
 * `--mdt-nudge` shipped as a token that painted nothing.
 *
 * This comment used to name a padding utility on step 350 as the hypothetical
 * missing step. That step now exists, so the example had become wrong - and worse,
 * Tailwind scans this file for class names and cannot tell a comment from code, so
 * the phantom example was emitting a real rule into the published stylesheet. A
 * class name written anywhere under `src/` ships, prose included, which is why no
 * utility is spelled out in full here.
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

    it('has a 4px base', () => {
      expect(base).toBe(4);
    });

    /**
     * The base moved from 8px to 4px on 2026-12-17 and NO VALUE CHANGED - every
     * step kept its pixels and took a new name. The reason is arithmetic: a step
     * can only be named when `px / base * 100` is a whole number, so an 8px base
     * names even pixels only, and nine of the platform's fourteen off-scale values
     * are odd. A 4px base names every integer pixel.
     */
    it.each(SPACE_STEPS)('%s is its own number as a ratio to the base', (step) => {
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
      'space-025': '1px', //    mdt-p-px — Tailwind's only non-rem spacing step
      'space-050': '0.125rem', // mdt-p-0.5
      'space-100': '0.25rem', //  mdt-p-1
      'space-150': '0.375rem', // mdt-p-1.5
      'space-200': '0.5rem', //   mdt-p-2
      'space-250': '0.625rem', // mdt-p-2.5
      'space-300': '0.75rem', //  mdt-p-3
      'space-350': '0.875rem', // mdt-p-3.5
      'space-400': '1rem', //     mdt-p-4
      'space-500': '1.25rem', //  mdt-p-5
      'space-600': '1.5rem', //   mdt-p-6
      'space-700': '1.75rem', //  mdt-p-7
      'space-800': '2rem', //     mdt-p-8
      'space-1000': '2.5rem', //   mdt-p-10
      'space-1200': '3rem', //     mdt-p-12
      'space-1600': '4rem', //     mdt-p-16
      'space-2000': '5rem', //    mdt-p-20
    };

    /**
     * Steps that Tailwind has no equivalent for, and why each one exists anyway.
     *
     * Until 2026-12-17 every step named a value Tailwind already had, so the test
     * below could simply assert a twin for all of them. These three name values
     * the PRODUCT had and neither Tailwind nor this library could express; they
     * became visible only by measuring the console alongside this repository.
     * Listing them explicitly keeps the original protection - a step WITH a twin
     * still has to match it exactly - while making a deliberate new step a thing
     * someone has to write down rather than a silent drift.
     */
    const NO_TAILWIND_TWIN: Partial<Record<keyof typeof SPACE_SCALE, string>> = {
      'space-450': '18px: ~31 platform uses, 28 of them in the console. Tailwind jumps 16 -> 20.',
      'space-075': '3px: 32 platform uses, 27 in the console. Tailwind jumps 2 -> 4.',
      'space-125': '5px: 35 platform uses, 32 in the console. Tailwind jumps 4 -> 6.',
      'space-900': '36px: 11 console uses across 9 files, all rhythm. Tailwind jumps 32 -> 40.',
      'space-550': '22px: ~31 platform uses, 27 of them in the console. Tailwind jumps 20 -> 24.',
    };

    it('covers every step, as a twin or as a declared exception', () => {
      expect(
        [...Object.keys(TAILWIND_EQUIVALENT), ...Object.keys(NO_TAILWIND_TWIN)].sort()
      ).toEqual([...SPACE_STEPS].sort());
    });

    it('no step is both a twin and an exception', () => {
      const both = Object.keys(TAILWIND_EQUIVALENT).filter((k) => k in NO_TAILWIND_TWIN);
      expect(both).toEqual([]);
    });

    it.each(Object.keys(NO_TAILWIND_TWIN))('%s records why it has no twin', (step) => {
      expect(NO_TAILWIND_TWIN[step as keyof typeof SPACE_SCALE]).toMatch(/\d/);
    });

    it.each(SPACE_STEPS)('%s is declared in rem, or is the one declared px step', (step) => {
      if (PX_STEPS.includes(step)) {
        expect(SPACE_SCALE[step]).toMatch(/^\d+px$/);
        return;
      }
      expect(SPACE_SCALE[step]).toMatch(/rem$/);
    });

    it('only the hairline is quoted in px', () => {
      const inPx = SPACE_STEPS.filter((step) => /^\d+px$/.test(SPACE_SCALE[step]));
      expect(inPx).toEqual(PX_STEPS);
    });

    it.each(Object.keys(TAILWIND_EQUIVALENT))('%s matches its Tailwind twin exactly', (step) => {
      const key = step as keyof typeof SPACE_SCALE;
      expect(SPACE_SCALE[key]).toBe(TAILWIND_EQUIVALENT[key]);
    });
  });

  describe('the class merger was told about it', () => {
    it('resolves two token steps to the one written last', () => {
      expect(cn('mdt-p-space-100', 'mdt-p-space-400')).toBe('mdt-p-space-400');
      expect(cn('mdt-gap-space-600', 'mdt-gap-space-200')).toBe('mdt-gap-space-200');
    });

    it('resolves a token step against a Tailwind step, both ways round', () => {
      expect(cn('mdt-p-2', 'mdt-p-space-200')).toBe('mdt-p-space-200');
      expect(cn('mdt-p-space-200', 'mdt-p-2')).toBe('mdt-p-2');
    });

    it('still keeps a narrower rule beside a wider one', () => {
      expect(cn('mdt-px-space-300', 'mdt-pr-space-600')).toBe('mdt-px-space-300 mdt-pr-space-600');
    });
  });

  describe('the Tailwind values point at the custom properties', () => {
    it.each(SPACE_STEPS)('%s reads var(--mdt-...) rather than a literal', (step) => {
      expect(SPACE_UTILITIES[step]).toBe(`var(--mdt-${step})`);
    });
  });
});
