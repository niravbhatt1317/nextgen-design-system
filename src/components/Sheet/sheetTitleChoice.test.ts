import { describe, expect, it } from 'vitest';
import { TITLE_CHOICE, stepTo } from './sheetTitleChoice';

const OPTIONS = [{ value: 'a' }, { value: 'b' }, { value: 'c' }];

describe('stepTo', () => {
  it('goes to the option after on ArrowDown and the one before on ArrowUp', () => {
    expect(stepTo(OPTIONS, 'b', 'ArrowDown')).toBe('c');
    expect(stepTo(OPTIONS, 'b', 'ArrowUp')).toBe('a');
  });

  it('wraps at both ends', () => {
    expect(stepTo(OPTIONS, 'c', 'ArrowDown')).toBe('a');
    expect(stepTo(OPTIONS, 'a', 'ArrowUp')).toBe('c');
  });

  it('ignores every other key', () => {
    for (const key of ['ArrowLeft', 'ArrowRight', 'Enter', ' ', 'Tab', 'a']) {
      expect(stepTo(OPTIONS, 'b', key)).toBeNull();
    }
  });

  it('has nowhere to go with no options', () => {
    expect(stepTo([], 'a', 'ArrowDown')).toBeNull();
    expect(stepTo([], 'a', 'ArrowUp')).toBeNull();
  });

  it('has nowhere to go with one option - the next is the current', () => {
    expect(stepTo([{ value: 'only' }], 'only', 'ArrowDown')).toBeNull();
    expect(stepTo([{ value: 'only' }], 'only', 'ArrowUp')).toBeNull();
  });

  it('steps from the first option when the value is not in the set', () => {
    expect(stepTo(OPTIONS, 'zz', 'ArrowDown')).toBe('b');
    expect(stepTo(OPTIONS, 'zz', 'ArrowUp')).toBe('c');
  });
});

describe('TITLE_CHOICE', () => {
  it('is the drawer title’s own 14/600 on a 20 line, in the title’s ink', () => {
    const classes = TITLE_CHOICE.split(' ');
    expect(classes).toEqual(
      expect.arrayContaining([
        'mdt-text-size-body-large',
        'mdt-font-semibold',
        'mdt-leading-500',
        'mdt-text-inherit',
      ])
    );
    expect(classes).not.toContain('mdt-text-size-heading-small');
  });

  it('is a quiet box 32 tall, 8 either side, pulled 8 left so the words sit where a plain title’s would', () => {
    const classes = TITLE_CHOICE.split(' ');
    expect(classes).toEqual(
      expect.arrayContaining([
        'mdt-h-8',
        'mdt-px-space-200',
        '-mdt-ml-space-200',
        'mdt-gap-space-150',
        'mdt-border-0',
        'mdt-bg-transparent',
      ])
    );
  });

  it('leaves the corner and the fill under the pointer to each part', () => {
    expect(TITLE_CHOICE).not.toMatch(/hover:mdt-bg-/);
    expect(TITLE_CHOICE).not.toMatch(/mdt-rounded/);
  });
});
