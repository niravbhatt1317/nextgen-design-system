import { SPACE_STEPS } from './spacing';
import {
  SHIPPED_PREFIX,
  TAILWIND_SPACE_STEPS,
  shippedClasses,
  shippedSpacingClasses,
  shippedTypeClasses,
} from './shipped';

describe('shipped utility classes', () => {
  it('carries the old-form classes a product lost in 2.8.0', () => {
    const all = shippedClasses();
    for (const name of [
      'mdt-gap-1.5',
      'mdt-pt-3',
      'mdt-gap-x-px',
      'mdt-py-0',
      'mdt-leading-normal',
    ]) {
      expect(all).toContain(name);
    }
  });

  it('carries every token-named step for padding, margin and gap', () => {
    const spacing = shippedSpacingClasses();
    for (const step of SPACE_STEPS) {
      expect(spacing).toContain(`mdt-p-${step}`);
      expect(spacing).toContain(`mdt-mx-${step}`);
      expect(spacing).toContain(`mdt-gap-${step}`);
    }
  });

  it('carries every Tailwind step in the old form', () => {
    const spacing = shippedSpacingClasses();
    for (const step of TAILWIND_SPACE_STEPS) {
      expect(spacing).toContain(`mdt-pl-${step}`);
    }
  });

  it('gives margins a negative form, and padding none', () => {
    const spacing = shippedSpacingClasses();
    expect(spacing).toContain('-mdt-ml-2');
    expect(spacing).toContain('-mdt-ms-space-300');
    expect(spacing).not.toContain('-mdt-p-2');
    expect(spacing).not.toContain('-mdt-gap-2');
  });

  it('has no negative zero', () => {
    const spacing = shippedSpacingClasses();
    expect(spacing).not.toContain('-mdt-m-0');
    expect(spacing).not.toContain('-mdt-m-space-0');
  });

  it('carries the type token names and Tailwind’s own', () => {
    const type = shippedTypeClasses();
    for (const name of [
      'mdt-text-size-body',
      'mdt-leading-450',
      'mdt-font-semibold',
      'mdt-tracking-caps',
      'mdt-text-xs',
    ]) {
      expect(type).toContain(name);
    }
  });

  it('prefixes every class and repeats none', () => {
    const all = shippedClasses();
    expect(all.every((name) => name.replace(/^-/, '').startsWith(SHIPPED_PREFIX))).toBe(true);
    expect(new Set(all).size).toBe(all.length);
  });
});
