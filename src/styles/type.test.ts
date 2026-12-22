import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { cn } from '@/utils';

import { TYPE_ROOT_PX, TYPE_SCALE, TYPE_STEPS, TYPE_UTILITIES } from './type';

/** `0.8125rem` -> 13. Every assertion below reasons in px, because every ruling is written in px. */
const toPx = (value: string) => Number.parseFloat(value) * TYPE_ROOT_PX;

const GLOBALS = readFileSync(join(__dirname, 'globals.css'), 'utf-8');

/**
 * The same three files have to agree about this scale as about spacing, and none
 * of them can import the others: a CSS declaration block, a Tailwind config key,
 * and a class-merger group. A name present in two and missing from the third
 * fails SILENTLY - the utility compiles to `font-size: var(--mdt-font-size-NNN)`,
 * resolves to nothing, and the text falls back to whatever it inherited while
 * every other test passes. That is how `--mdt-nudge` shipped painting nothing,
 * and it is the same failure the console hit this month when a `font:` shorthand
 * reached for an undefined `--fs-22` and silently rendered 13px/400 instead of
 * 22px/600.
 *
 * No utility class is spelled out in full in this comment: Tailwind scans files
 * under `src/` for class names and cannot tell a comment from code, so a
 * hypothetical example here would emit a real rule into the published stylesheet.
 */
describe('the type scale', () => {
  describe('globals.css agrees with the list', () => {
    it.each(TYPE_STEPS)('declares --mdt-font-%s with the value the list gives', (step) => {
      const declaration = new RegExp(`--mdt-font-${step}:\\s*([^;]+);`);
      const found = declaration.exec(GLOBALS);

      expect(
        found,
        `--mdt-font-${step} is in src/styles/type.ts but not in globals.css`
      ).not.toBeNull();
      expect(found?.[1].trim()).toBe(TYPE_SCALE[step]);
    });

    it('declares nothing globals.css has that the list does not', () => {
      const declared = [...GLOBALS.matchAll(/--mdt-font-(size-[\w-]+):/g)].map((m) => m[1]);
      const unknown = declared.filter((name) => !(name in TYPE_SCALE));

      expect(
        unknown,
        'globals.css declares a font-size token that src/styles/type.ts does not'
      ).toEqual([]);
    });

    it('keeps the scale out of the generated dark block, because 13px is 13px in both', () => {
      const darkBlock = GLOBALS.slice(GLOBALS.indexOf("[data-theme='dark']"));

      expect(darkBlock).not.toMatch(/--mdt-font-size-/);
    });
  });

  describe('the scale is the one the rulebook rules', () => {
    const px = TYPE_STEPS.map((step) => toPx(TYPE_SCALE[step]));

    it('is exactly the nine ruled steps, in order', () => {
      expect(px).toEqual([11, 12, 13, 14, 16, 20, 24, 30, 32]);
    });

    /** T-08: text with no reason to be otherwise takes 13. */
    it('makes 13 the default, under the name `body`', () => {
      expect(toPx(TYPE_SCALE['size-body'])).toBe(13);
    });

    /** T-06: nothing below 11. */
    it('floors at 11, under the name `caption`', () => {
      expect(Math.min(...px)).toBe(11);
      expect(toPx(TYPE_SCALE['size-caption'])).toBe(11);
    });

    /** T-07 named 20 and 24; 30 and 32 were ruled on 2026-12-21. */
    it('tops out at 32, and the four steps above 16 are the sanctioned ones', () => {
      expect(px.filter((v) => v > 16)).toEqual([20, 24, 30, 32]);
    });

    it('has no gap a half-pixel could hide in - every step is a whole number', () => {
      expect(px.filter((v) => !Number.isInteger(v))).toEqual([]);
    });

    /**
     * Quoted in rem so the type moves when a reader raises their browser's font
     * size. A px scale would have pinned it. Spacing makes one exception for the
     * hairline, which aligns to a border; type has no such case.
     */
    it('quotes every step in rem, with no exception', () => {
      const notRem = TYPE_STEPS.filter((step) => !TYPE_SCALE[step].endsWith('rem'));

      expect(notRem).toEqual([]);
    });
  });

  describe('the utilities point at the custom properties', () => {
    it.each(TYPE_STEPS)('maps %s to its own var()', (step) => {
      expect(TYPE_UTILITIES[step]).toBe(`var(--mdt-font-${step})`);
    });
  });

  /**
   * The merger is the half that is easy to get wrong, because `text-` serves BOTH
   * font size and text colour in Tailwind. These assertions are the reason the
   * steps carry a `size-` namespace at all, and they are measured rather than
   * reasoned about: before the `font-size` class group was extended, the first
   * two cases kept both classes.
   */
  describe('the class merger tells a size from a colour', () => {
    it('collapses two sizes to the last one written', () => {
      expect(cn('mdt-text-size-body', 'mdt-text-size-heading')).toBe('mdt-text-size-heading');
      expect(cn('mdt-text-size-heading', 'mdt-text-size-body')).toBe('mdt-text-size-body');
    });

    it('lets a size and a colour coexist, in either order', () => {
      expect(cn('mdt-text-subtle', 'mdt-text-size-body')).toBe('mdt-text-subtle mdt-text-size-body');
      expect(cn('mdt-text-size-body', 'mdt-text-subtle')).toBe('mdt-text-size-body mdt-text-subtle');
    });

    it("still conflicts with Tailwind's own size steps, which components still use", () => {
      expect(cn('mdt-text-sm', 'mdt-text-size-body')).toBe('mdt-text-size-body');
    });
  });
});
