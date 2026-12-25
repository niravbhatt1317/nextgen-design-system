import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { cn } from '@/utils';

import { LEADING_NAMED_STEPS, LEADING_SCALE, LEADING_STEPS, LEADING_UTILITIES } from './leading';
import { SPACE_SCALE } from './spacing';

const ROOT_PX = 16;
const GLOBALS = readFileSync(join(__dirname, 'globals.css'), 'utf-8');
const NUMBERED = LEADING_STEPS.filter((step) => !LEADING_NAMED_STEPS.includes(step));

/**
 * Three files have to agree about the ladder and none can import the others -
 * the same arrangement as spacing and type, with the same silent failure when
 * they drift: the utility compiles, resolves to nothing, and the text takes
 * whatever line height it inherited.
 */
describe('the leading ladder', () => {
  describe('globals.css agrees with the list', () => {
    it.each(LEADING_STEPS)('declares --mdt-leading-%s with the value the list gives', (step) => {
      const found = new RegExp(`--mdt-leading-${step}:\\s*([^;]+);`).exec(GLOBALS);

      expect(found, `--mdt-leading-${step} is missing from globals.css`).not.toBeNull();
      expect(found?.[1].trim()).toBe(LEADING_SCALE[step]);
    });

    it('declares nothing globals.css has that the list does not', () => {
      const declared = [...GLOBALS.matchAll(/--mdt-leading-([\w-]+):/g)].map((m) => m[1]);

      expect(declared.filter((name) => !(name in LEADING_SCALE))).toEqual([]);
    });
  });

  describe('the steps are the measured ones', () => {
    const px = NUMBERED.map((step) => Number.parseFloat(LEADING_SCALE[step]) * ROOT_PX);

    it('is 14, 16, 18, 20, 24, 28, 32, 36 - the 4px rhythm, its one exception, and the 11px floor', () => {
      expect(px).toEqual([14, 16, 18, 20, 24, 28, 32, 36]);
    });

    it("quotes every numbered step in rem, so it moves with the reader's font size", () => {
      expect(NUMBERED.filter((step) => !LEADING_SCALE[step].endsWith('rem'))).toEqual([]);
    });

    /** The numbers are not a second system: 400 is 16px here because it is 16px there. */
    it.each(NUMBERED)('gives step %s the value the spacing scale gives the same number', (step) => {
      expect(LEADING_SCALE[step]).toBe(SPACE_SCALE[`space-${step}`]);
    });

    it('keeps flat unitless, because it is the one leading that tracks the font size', () => {
      expect(LEADING_SCALE.flat).toBe('1');
    });
  });

  describe('the utilities point at the custom properties', () => {
    it.each(LEADING_STEPS)('maps %s to its own var()', (step) => {
      expect(LEADING_UTILITIES[step]).toBe(`var(--mdt-leading-${step})`);
    });
  });

  describe('the class merger', () => {
    it('collapses two steps to the last one written', () => {
      expect(cn('mdt-leading-400', 'mdt-leading-450')).toBe('mdt-leading-450');
    });

    /** Before `flat` was registered, both of these survived. Measured, not assumed. */
    it('knows flat is a leading too', () => {
      expect(cn('mdt-leading-450', 'mdt-leading-flat')).toBe('mdt-leading-flat');
      expect(cn('mdt-leading-flat', 'mdt-leading-450')).toBe('mdt-leading-450');
    });

    it("still conflicts with Tailwind's own leading keys, which components still use", () => {
      expect(cn('mdt-leading-none', 'mdt-leading-flat')).toBe('mdt-leading-flat');
      expect(cn('mdt-leading-5', 'mdt-leading-500')).toBe('mdt-leading-500');
    });
  });
});
