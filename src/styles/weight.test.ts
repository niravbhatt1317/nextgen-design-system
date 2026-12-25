import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { cn } from '@/utils';

import { WEIGHT_SCALE, WEIGHT_STEPS, WEIGHT_UTILITIES } from './weight';

const GLOBALS = readFileSync(join(__dirname, 'globals.css'), 'utf-8');

/**
 * The same arrangement as spacing, type and leading: the list, `globals.css`
 * and the Tailwind config cannot import each other, and a utility pointing at a
 * property nobody declared resolves to nothing - the text silently takes the
 * weight it inherited.
 */
describe('the font weights', () => {
  describe('globals.css agrees with the list', () => {
    it.each(WEIGHT_STEPS)('declares --mdt-font-weight-%s with the value the list gives', (step) => {
      const found = new RegExp(`--mdt-font-weight-${step}:\\s*([^;]+);`).exec(GLOBALS);

      expect(found, `--mdt-font-weight-${step} is missing from globals.css`).not.toBeNull();
      expect(found?.[1].trim()).toBe(WEIGHT_SCALE[step]);
    });

    it('declares nothing globals.css has that the list does not', () => {
      const declared = [...GLOBALS.matchAll(/--mdt-font-weight-([\w-]+):/g)].map((m) => m[1]);

      expect(declared.filter((name) => !(name in WEIGHT_SCALE))).toEqual([]);
    });
  });

  it('is 400, 500, 600 and 700 - the four the product writes', () => {
    expect(WEIGHT_STEPS.map((step) => Number(WEIGHT_SCALE[step]))).toEqual([400, 500, 600, 700]);
  });

  it("keeps Tailwind's own utility names, so no component had to be renamed", () => {
    expect(WEIGHT_UTILITIES).toEqual({
      normal: 'var(--mdt-font-weight-regular)',
      medium: 'var(--mdt-font-weight-medium)',
      semibold: 'var(--mdt-font-weight-semibold)',
      bold: 'var(--mdt-font-weight-bold)',
    });
  });

  it('still collapses two weights to the last one written', () => {
    expect(cn('mdt-font-medium', 'mdt-font-semibold')).toBe('mdt-font-semibold');
  });
});
