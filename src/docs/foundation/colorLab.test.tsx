import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  CopySwatch,
  Note,
  Title,
  contrast,
  copy,
  darkRules,
  hexIn,
  hslToHex,
  luminance,
  readVar,
  rootRules,
  shadeHex,
  stepName,
  varIn,
} from './colorLab';

/* The bench the two colour pages are built on. It is tested because it is a plain
 * module rather than a story file, and because its arithmetic is load-bearing: a
 * wrong `contrast` here is a wrong accessibility claim on a foundation page. */

const sheet = (css: string): HTMLStyleElement => {
  const el = document.createElement('style');
  el.textContent = css;
  document.head.appendChild(el);
  return el;
};

describe('colorLab', () => {
  afterEach(() => {
    document.querySelectorAll('style[data-test]').forEach((el) => {
      el.remove();
    });
    document.documentElement.removeAttribute('style');
  });

  describe('hslToHex', () => {
    it('converts the real chart-good triplet to its documented hex', () => {
      expect(hslToHex('150 73% 29%')).toBe('#14804A');
    });

    it('converts white and black', () => {
      expect(hslToHex('0 0% 100%')).toBe('#FFFFFF');
      expect(hslToHex('0 0% 0%')).toBe('#000000');
    });

    it('covers every 60-degree segment of the wheel', () => {
      const hues = [0, 60, 120, 180, 240, 300, 360];
      const hexes = hues.map((h) => hslToHex(`${String(h)} 100% 50%`));
      expect(hexes).toEqual([
        '#FF0000',
        '#FFFF00',
        '#00FF00',
        '#00FFFF',
        '#0000FF',
        '#FF00FF',
        '#FF0000',
      ]);
    });

    it('falls back rather than throwing on a hue outside the wheel', () => {
      expect(hslToHex('-60 100% 50%')).toBe('#000000');
    });

    it('returns empty for anything that is not a triplet', () => {
      expect(hslToHex('')).toBe('');
      expect(hslToHex('not a colour')).toBe('');
      expect(hslToHex('150 73%')).toBe('');
    });
  });

  describe('luminance and contrast', () => {
    it('puts white at 1 and black at 0', () => {
      expect(luminance('#FFFFFF')).toBeCloseTo(1, 5);
      expect(luminance('#000000')).toBeCloseTo(0, 5);
    });

    it('measures the maximum ratio as 21:1, either way round', () => {
      expect(contrast('#FFFFFF', '#000000')).toBeCloseTo(21, 2);
      expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 2);
    });

    it('measures the chart amber on white as the sub-3:1 ratio it is', () => {
      const ratio = contrast('#DDA41E', '#FFFFFF');
      expect(ratio).toBeLessThan(3);
      expect(ratio).toBeGreaterThan(2);
    });

    it('returns 0 rather than a wrong number when a colour is missing', () => {
      expect(contrast('', '#FFFFFF')).toBe(0);
      expect(contrast('#FFFFFF', '')).toBe(0);
    });
  });

  describe('stepName', () => {
    it('pads the wash step, because the stylesheet writes it 05', () => {
      expect(stepName(5)).toBe('05');
      expect(stepName(10)).toBe('10');
      expect(stepName(160)).toBe('160');
    });
  });

  describe('readVar and shadeHex', () => {
    it('reads a custom property off the document element', () => {
      document.documentElement.style.setProperty('--mdt-blue-60', '214 100% 50%');
      expect(readVar('--mdt-blue-60')).toBe('214 100% 50%');
      expect(shadeHex('blue', 60)).toBe(hslToHex('214 100% 50%'));
    });

    it('returns empty for a property nobody declared', () => {
      expect(readVar('--mdt-nothing-here')).toBe('');
    });
  });

  describe('reading the stylesheet rules', () => {
    it('finds :root declarations, including inside a grouping rule', () => {
      const el = sheet(
        ':root { --mdt-a: 150 73% 29%; --mdt-b: var(--mdt-a); --mdt-c: #abcdef }' +
          '@media screen { :root { --mdt-d: 0 0% 0% } }'
      );
      el.setAttribute('data-test', '');
      const light = rootRules();
      expect(varIn(light, '--mdt-a')).toBe('150 73% 29%');
      expect(hexIn(light, '--mdt-a')).toBe('#14804A');
      expect(hexIn(light, '--mdt-b')).toBe('#14804A');
      expect(hexIn(light, '--mdt-c')).toBe('#ABCDEF');
      expect(hexIn(light, '--mdt-d')).toBe('#000000');
      expect(hexIn(light, '--mdt-missing')).toBe('');
    });

    it('follows a var() hop written across several lines', () => {
      const el = sheet(':root { --mdt-src: 0 0% 100%; --mdt-ref: var(\n  --mdt-src\n) }');
      el.setAttribute('data-test', '');
      expect(hexIn(rootRules(), '--mdt-ref')).toBe('#FFFFFF');
    });

    it('gives up on a var() hop that names nothing', () => {
      const el = sheet(':root { --mdt-broken: var(20px) }');
      el.setAttribute('data-test', '');
      expect(hexIn(rootRules(), '--mdt-broken')).toBe('');
    });

    it('finds a dark declaration nested inside a grouping rule', () => {
      const el = sheet("@media screen { [data-theme='dark'] { --mdt-a: 0 0% 30% } }");
      el.setAttribute('data-test', '');
      expect(hexIn(darkRules(), '--mdt-a')).toBe('#4D4D4D');
    });

    it('gives up after five var() hops rather than looping', () => {
      const el = sheet(
        ':root { --mdt-h0: 0 0% 100%; --mdt-h1: var(--mdt-h0); --mdt-h2: var(--mdt-h1);' +
          ' --mdt-h3: var(--mdt-h2); --mdt-h4: var(--mdt-h3); --mdt-h5: var(--mdt-h4);' +
          ' --mdt-h6: var(--mdt-h5) }'
      );
      el.setAttribute('data-test', '');
      expect(hexIn(rootRules(), '--mdt-h5')).toBe('#FFFFFF');
      expect(hexIn(rootRules(), '--mdt-h6')).toBe('');
    });

    it('reads the dark values from either selector the generated block writes', () => {
      const el = sheet(
        "[data-theme='dark'] { --mdt-a: 0 0% 10% } .dark { --mdt-b: 0 0% 20% }" +
          ':root { --mdt-a: 0 0% 100% }'
      );
      el.setAttribute('data-test', '');
      const dark = darkRules();
      expect(hexIn(dark, '--mdt-a')).toBe('#1A1A1A');
      expect(hexIn(dark, '--mdt-b')).toBe('#333333');
      expect(hexIn(rootRules(), '--mdt-a')).toBe('#FFFFFF');
    });
  });

  describe('copy', () => {
    it('uses the async clipboard when the address allows it', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      vi.stubGlobal('navigator', { clipboard: { writeText } });
      vi.stubGlobal('isSecureContext', true);
      await expect(copy('#14804A')).resolves.toBe(true);
      expect(writeText).toHaveBeenCalledWith('#14804A');
      vi.unstubAllGlobals();
    });

    it('falls back to select-and-copy when the clipboard refuses', async () => {
      const writeText = vi.fn().mockRejectedValue(new Error('denied'));
      vi.stubGlobal('navigator', { clipboard: { writeText } });
      vi.stubGlobal('isSecureContext', true);
      const exec = vi.fn().mockReturnValue(true);
      Object.defineProperty(document, 'execCommand', { value: exec, configurable: true });
      await expect(copy('#14804A')).resolves.toBe(true);
      expect(exec).toHaveBeenCalledWith('copy');
      vi.unstubAllGlobals();
    });

    it('falls back outside a secure address, and reports a failure honestly', async () => {
      vi.stubGlobal('isSecureContext', false);
      const exec = vi.fn().mockImplementation(() => {
        throw new Error('no');
      });
      Object.defineProperty(document, 'execCommand', { value: exec, configurable: true });
      await expect(copy('#14804A')).resolves.toBe(false);
      vi.unstubAllGlobals();
    });
  });

  describe('Title and Note', () => {
    it('renders a heading on its own', () => {
      render(<Title>Chart colours</Title>);
      expect(screen.getByRole('heading', { name: 'Chart colours' })).toBeInTheDocument();
    });

    it('renders the lead paragraph when there is one', () => {
      render(<Title lead="Ten tokens.">Chart colours</Title>);
      expect(screen.getByText('Ten tokens.')).toBeInTheDocument();
    });

    it('renders a note', () => {
      render(<Note>The amber is the one to watch.</Note>);
      expect(screen.getByText('The amber is the one to watch.')).toBeInTheDocument();
    });
  });

  describe('CopySwatch', () => {
    it('names its token and value in the title, and captions itself', () => {
      render(
        <CopySwatch hex="#14804A" token="--mdt-chart-good">
          <span>good</span>
        </CopySwatch>
      );
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('title', '--mdt-chart-good — #14804A');
      expect(screen.getByText('good')).toBeInTheDocument();
    });

    it('is disabled, and says MISSING, when the token cannot be read', () => {
      render(<CopySwatch hex="" token="--mdt-chart-nope" />);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('title', '--mdt-chart-nope — MISSING');
    });

    it('copies on click and says so', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      vi.stubGlobal('navigator', { clipboard: { writeText } });
      vi.stubGlobal('isSecureContext', true);
      render(<CopySwatch hex="#14804A" token="--mdt-chart-good" />);
      await userEvent.click(screen.getByRole('button'));
      expect(writeText).toHaveBeenCalledWith('#14804A');
      expect(screen.getAllByText('Copied').length).toBeGreaterThan(0);
      vi.unstubAllGlobals();
    });

    it('stops saying Copied a second later, and takes a given height', async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      const writeText = vi.fn().mockResolvedValue(undefined);
      vi.stubGlobal('navigator', { clipboard: { writeText } });
      vi.stubGlobal('isSecureContext', true);
      render(<CopySwatch hex="#14804A" token="--mdt-chart-good" height={22} />);
      await userEvent.click(screen.getByRole('button'));
      expect(screen.getAllByText('Copied').length).toBeGreaterThan(0);
      await act(async () => {
        vi.advanceTimersByTime(1300);
        await Promise.resolve();
      });
      expect(screen.queryAllByText('Copied')).toHaveLength(0);
      vi.useRealTimers();
      vi.unstubAllGlobals();
    });

    it('says nothing when the copy fails', async () => {
      vi.stubGlobal('isSecureContext', false);
      Object.defineProperty(document, 'execCommand', {
        value: vi.fn().mockReturnValue(false),
        configurable: true,
      });
      render(<CopySwatch hex="#14804A" token="--mdt-chart-good" />);
      await userEvent.click(screen.getByRole('button'));
      expect(screen.queryAllByText('Copied')).toHaveLength(0);
      vi.unstubAllGlobals();
    });
  });

  describe('hexIn with declaredIn', () => {
    const rule = (decls: Record<string, string>): CSSStyleRule =>
      ({
        style: {
          getPropertyValue: (n: string) => decls[n] ?? '',
        },
      }) as unknown as CSSStyleRule;

    it('reads a token declared in the passed rules, ignoring the fallback', () => {
      const light = [rule({ '--mdt-x': '0 0% 100%' })];
      const dark = [rule({ '--mdt-x': '0 0% 0%' })];
      expect(hexIn(dark, '--mdt-x', light)).toBe('#000000');
    });

    it('falls back to the declaration but resolves the hop in the asked-for rules', () => {
      // --mdt-quiet is declared only in :root, as an alias; dark redefines only the target.
      const light = [
        rule({ '--mdt-quiet': 'var(--mdt-neutral-40)', '--mdt-neutral-40': '0 0% 100%' }),
      ];
      const dark = [rule({ '--mdt-neutral-40': '0 0% 0%' })];
      expect(hexIn(dark, '--mdt-quiet', light)).toBe('#000000');
    });

    it('still returns empty when neither set declares it', () => {
      expect(hexIn([rule({})], '--mdt-nope', [rule({})])).toBe('');
    });

    it('returns empty for a token missing from the only set it is given', () => {
      expect(hexIn([rule({})], '--mdt-nope')).toBe('');
    });
  });
});
