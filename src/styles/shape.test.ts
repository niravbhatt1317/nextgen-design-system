import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { cn } from '@/utils';

import {
  BORDER_WIDTH_KEYS,
  BORDER_WIDTH_SCALE,
  BORDER_WIDTH_STEPS,
  BORDER_WIDTH_UTILITIES,
  FOCUS_CLASSES,
  FOCUS_SCALE,
  FOCUS_STEPS,
  OPACITY_KEYS,
  OPACITY_SCALE,
  OPACITY_STEPS,
  OPACITY_UTILITIES,
  RADIUS_SCALE,
  RADIUS_STEPS,
  RADIUS_UTILITIES,
} from './shape';
import { shippedClasses, shippedShapeClasses } from './shipped';

const GLOBALS = readFileSync(join(__dirname, 'globals.css'), 'utf-8');

/** The light block only: everything before the generated dark block. */
const LIGHT = GLOBALS.slice(0, GLOBALS.indexOf("[data-theme='dark']"));

const declared = (name: string) => new RegExp(`--mdt-${name}:\\s*([^;]+);`).exec(LIGHT)?.[1].trim();

const ROOT_FONT_PX = 16;
const toPx = (value: string) =>
  value.endsWith('rem') ? Number.parseFloat(value) * ROOT_FONT_PX : Number.parseFloat(value);

/**
 * Four files have to agree about these names and none can import the others. A name in the list
 * and missing from the stylesheet compiles to `border-radius: var(--mdt-radius-NNN)`, resolves to
 * nothing, and paints a square corner while every other test passes. No utility is spelled out in
 * full in this file's prose, because Tailwind scans comments too and would ship it.
 */
describe('the shape tokens', () => {
  describe.each([
    ['radius', RADIUS_SCALE, RADIUS_STEPS],
    ['border width', BORDER_WIDTH_SCALE, BORDER_WIDTH_STEPS],
    ['opacity', OPACITY_SCALE, OPACITY_STEPS],
    ['focus', FOCUS_SCALE, FOCUS_STEPS],
  ] as const)('%s', (_family, scale, steps) => {
    it.each([...steps])('globals.css declares --mdt-%s with the value the list gives', (step) => {
      expect(declared(step), `--mdt-${step} is in shape.ts but not in globals.css`).toBe(
        (scale as Record<string, string>)[step]
      );
    });
  });

  it('declares no radius, border-width, opacity or focus step the list does not have', () => {
    const known = new Set<string>([
      ...RADIUS_STEPS,
      ...BORDER_WIDTH_STEPS,
      ...OPACITY_STEPS,
      ...FOCUS_STEPS,
      'radius', // the alias
      'focus-color', // a colour, declared with the colours
    ]);
    const found = [
      ...LIGHT.matchAll(/--mdt-((?:radius|border-width|opacity|focus)(?:-[a-z0-9-]+)?):/g),
    ].map((m) => m[1]);
    expect(found.filter((name) => !known.has(name))).toEqual([]);
  });

  describe('radius', () => {
    it('is numbered on the same 4px base as spacing: the number is a hundred times the px over 4', () => {
      for (const step of RADIUS_STEPS) {
        if (step === 'radius-full') continue;
        const ratio = Number(step.replace('radius-', ''));
        expect(toPx(RADIUS_SCALE[step])).toBe((ratio / 100) * 4);
      }
    });

    it('keeps the first name this library shipped, as another name for the 8px step', () => {
      expect(declared('radius')).toBe('var(--mdt-radius-200)');
    });

    it('makes one utility per step, pointing at its custom property', () => {
      expect(RADIUS_UTILITIES['radius-250']).toBe('var(--mdt-radius-250)');
      expect(Object.keys(RADIUS_UTILITIES)).toEqual(RADIUS_STEPS);
    });
  });

  describe('border width', () => {
    it('is quoted in px, because a border does not grow with the font size', () => {
      for (const step of BORDER_WIDTH_STEPS) {
        expect(BORDER_WIDTH_SCALE[step]).toMatch(/^(0|[\d.]+px)$/);
      }
    });

    it('keeps "width" in the utility key, so it cannot be read as a border style', () => {
      expect(BORDER_WIDTH_KEYS).toEqual([
        'width-none',
        'width-hairline',
        'width-mark',
        'width-strong',
      ]);
      expect(BORDER_WIDTH_UTILITIES['width-mark']).toBe('var(--mdt-border-width-mark)');
    });
  });

  describe('opacity', () => {
    it('names five jobs', () => {
      expect(OPACITY_KEYS).toEqual(['disabled', 'dimmed', 'dragging', 'busy', 'glyph']);
      expect(OPACITY_UTILITIES.disabled).toBe('var(--mdt-opacity-disabled)');
    });

    it('holds every value between nothing and everything', () => {
      for (const step of OPACITY_STEPS) {
        const value = Number(OPACITY_SCALE[step]);
        expect(value).toBeGreaterThan(0);
        expect(value).toBeLessThan(1);
      }
    });
  });

  describe('focus', () => {
    it('names the ring colour once, and keeps the old name pointing at it', () => {
      expect(declared('focus-color')).toBe('var(--mdt-azure-60)');
      expect(declared('ring')).toBe('var(--mdt-focus-color)');
    });

    it.each([...FOCUS_CLASSES])('ships the %s class as a keyboard-only rule', (name) => {
      expect(GLOBALS).toContain(`.mdt-${name}:focus-visible {`);
    });

    it('draws the inside ring from the same gap, negative, not from a second number', () => {
      const inset = /\.mdt-focus-ring-inset:focus-visible \{([^}]+)\}/.exec(GLOBALS)?.[1] ?? '';
      expect(inset).toContain('outline-offset: calc(var(--mdt-focus-gap) * -1)');
    });
  });

  describe('the class merger knows them', () => {
    it('lets the later radius win, old name against new', () => {
      expect(cn('mdt-rounded-md', 'mdt-rounded-radius-250')).toBe('mdt-rounded-radius-250');
      expect(cn('mdt-rounded-radius-100', 'mdt-rounded-radius-300')).toBe('mdt-rounded-radius-300');
      expect(cn('mdt-rounded-radius-200', 'mdt-rounded-full')).toBe('mdt-rounded-full');
    });

    it('lets the later border width win, and leaves a border colour alone', () => {
      expect(cn('mdt-border', 'mdt-border-width-strong')).toBe('mdt-border-width-strong');
      expect(cn('mdt-border-width-hairline', 'mdt-border-width-mark')).toBe(
        'mdt-border-width-mark'
      );
      expect(cn('mdt-border-primary', 'mdt-border-width-strong')).toBe(
        'mdt-border-primary mdt-border-width-strong'
      );
    });

    it('lets a field halo and another shadow replace each other', () => {
      expect(cn('mdt-shadow-focus-halo', 'mdt-shadow-none')).toBe('mdt-shadow-none');
      expect(cn('mdt-shadow-sm', 'mdt-shadow-focus-halo-danger')).toBe(
        'mdt-shadow-focus-halo-danger'
      );
    });

    it('lets the later opacity win', () => {
      expect(cn('mdt-opacity-50', 'mdt-opacity-disabled')).toBe('mdt-opacity-disabled');
      expect(cn('mdt-opacity-dimmed', 'mdt-opacity-busy')).toBe('mdt-opacity-busy');
    });
  });

  describe('the stylesheet always ships them', () => {
    it('carries the token-named classes and the names they replace', () => {
      const all = shippedClasses();
      for (const name of [
        'mdt-rounded-radius-200',
        'mdt-rounded-md',
        'mdt-rounded-full',
        'mdt-shadow-md',
        'mdt-shadow-lg',
        'mdt-border-width-mark',
        'mdt-opacity-disabled',
        'mdt-opacity-50',
      ]) {
        expect(all).toContain(name);
      }
    });

    it('prefixes every one', () => {
      expect(shippedShapeClasses().every((name) => name.startsWith('mdt-'))).toBe(true);
    });
  });
});
