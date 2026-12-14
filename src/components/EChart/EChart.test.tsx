import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { EChart } from './EChart';
import {
  SCALE_STEPS,
  SERIES_COUNT,
  buildTheme,
  readPalette,
  readTheme,
  scaleColors,
  seriesColors,
  statusColors,
  tokenColor,
} from './chartTheme';
import type { ChartPalette } from './chartTheme';
import type { EChartsOption } from 'echarts';
import { HEADROOM, withHeadroom } from './chartScale';

/* ECharts draws to a real box. jsdom gives every element a zero one and has no SVG measurement,
   so the engine itself is mocked: what is worth asserting here is that we init with a theme,
   push the option, resize on a box change and dispose on unmount — not that ECharts can draw. */
/**
 * What `EChart` binds to the live instance: a click on a mark means the same as Enter on it.
 *
 * Captured rather than ignored, so a test can fire the handler the component registered and prove
 * the pointer reaches `onStep` — jsdom has no ECharts to click.
 */
const listen = vi.fn();
/** Fire the handler `EChart` registered for `click`. */
const clickMark = (seriesIndex: number, dataIndex: number): void => {
  const bound = listen.mock.calls.find((c) => c[0] === 'click');
  (bound?.[1] as ((e: unknown) => void) | undefined)?.({ seriesIndex, dataIndex });
};

const init = vi.fn();
const setOption = vi.fn();
const resize = vi.fn();
const dispose = vi.fn();
/** What a keyboard step asks the engine to do: show a mark, or let it go. */
const dispatchAction = vi.fn();

vi.mock('echarts/core', () => ({
  use: vi.fn(),
  init: (...args: unknown[]) => {
    init(...args);
    return { setOption, resize, dispose, dispatchAction, on: listen };
  },
}));
vi.mock('echarts/charts', () => ({
  BarChart: {},
  GaugeChart: {},
  HeatmapChart: {},
  LineChart: {},
  PieChart: {},
  ScatterChart: {},
}));
vi.mock('echarts/components', () => ({
  BrushComponent: {},
  DataZoomComponent: {},
  GraphicComponent: {},
  GridComponent: {},
  LegendComponent: {},
  MarkLineComponent: {},
  TooltipComponent: {},
  VisualMapComponent: {},
}));
vi.mock('echarts/renderers', () => ({ SVGRenderer: {}, CanvasRenderer: {} }));

const OPTION: EChartsOption = { series: [{ type: 'line', data: [1, 2, 3] }] };

/** Paint the tokens the bridge reads onto the document, so getComputedStyle has something to find. */
const paintTokens = (): HTMLStyleElement => {
  const style = document.createElement('style');
  const series = Array.from(
    { length: SERIES_COUNT },
    (_, i) => `--mdt-chart-categorical-${String(i + 1)}: ${String(i * 10)} 50% 50%;`
  ).join('');
  const scales = (['a', 'b'] as const)
    .map((w) =>
      Array.from(
        { length: SCALE_STEPS },
        (_, i) => `--mdt-chart-seq-${w}-${String(i + 1)}: 200 50% ${String(90 - i * 10)}%;`
      ).join('')
    )
    .join('');
  style.textContent = `:root{${series}${scales}
    --mdt-chart-good: 150 73% 29%; --mdt-chart-warn: 42 76% 49%; --mdt-chart-crit: 354 64% 47%;
    --mdt-neutral-20: 0 0% 92%; --mdt-accent: 214 60% 95%; --mdt-chart-info: 214 68% 50%; --mdt-chart-bar: 217 71% 63%; --mdt-chart-quiet: 0 0% 85%; --mdt-chart-neutral: 0 0% 60%;
    --mdt-border: 0 0% 80%; --mdt-muted-foreground: 0 0% 40%; --mdt-foreground: 0 0% 10%;
    --mdt-background: 0 0% 100%; --mdt-inverse: 216 31% 23%; --mdt-inverse-foreground: 0 0% 100%;}`;
  document.head.appendChild(style);
  return style;
};

describe('chartTheme', () => {
  let style: HTMLStyleElement;
  beforeEach(() => {
    style = paintTokens();
  });
  afterEach(() => {
    style.remove();
  });

  describe('tokenColor', () => {
    it('wraps a token triple as an hsl() colour', () => {
      expect(tokenColor(document.documentElement, 'chart-good')).toBe('hsl(150, 73%, 29%)');
    });

    /* The comma matters: ECharts parses colour itself when it interpolates one, and its parser
       does not understand the modern space-separated form. A heat map went black over this. */
    it('emits the legacy comma form that the engine can parse', () => {
      expect(tokenColor(document.documentElement, 'chart-good')).toContain(',');
    });

    /* Only a three-part triple becomes the comma form; anything else is handed over untouched,
       because guessing at a shape we do not use would corrupt it silently. */
    it('leaves a value that is not a three-part triple alone', () => {
      const odd = document.createElement('style');
      odd.textContent = ':root{--mdt-chart-odd: 1 2 3 4;}';
      document.head.appendChild(odd);
      expect(tokenColor(document.documentElement, 'chart-odd')).toBe('hsl(1 2 3 4)');
      odd.remove();
    });

    it('returns an empty string for a token that does not exist', () => {
      expect(tokenColor(document.documentElement, 'chart-nonsense')).toBe('');
    });
  });

  describe('palette readers', () => {
    it('reads all eight series colours in token order', () => {
      const s = seriesColors(document.documentElement);
      expect(s).toHaveLength(SERIES_COUNT);
      expect(s[0]).toBe('hsl(0, 50%, 50%)');
      expect(s[7]).toBe('hsl(70, 50%, 50%)');
    });

    it('reads scale A by default and scale B when asked', () => {
      expect(scaleColors(document.documentElement)).toHaveLength(SCALE_STEPS);
      expect(scaleColors(document.documentElement, 'b')[0]).toBe('hsl(200, 50%, 90%)');
    });

    it('reads the three reserved status colours', () => {
      expect(statusColors(document.documentElement)).toEqual({
        good: 'hsl(150, 73%, 29%)',
        warn: 'hsl(42, 76%, 49%)',
        crit: 'hsl(354, 64%, 47%)',
      });
    });

    it('reads the furniture alongside the marks', () => {
      const p = readPalette(document.documentElement);
      expect(p.line).toBe('hsl(0, 0%, 80%)');
      expect(p.mutedText).toBe('hsl(0, 0%, 40%)');
      expect(p.tipGround).toBe('hsl(216, 31%, 23%)');
      expect(p.series).toHaveLength(SERIES_COUNT);
      /* the single-series blue is not one of the eight — a chart showing ONE thing wears it */
      expect(p.bar).toBe('hsl(217, 71%, 63%)');
    });
  });

  describe('buildTheme', () => {
    const palette = (): ChartPalette => readPalette(document.documentElement);

    it('puts the series colours on the theme in order', () => {
      expect(buildTheme(palette()).color).toEqual(seriesColors(document.documentElement));
    });

    it('leaves the ground transparent so the card behind shows through', () => {
      expect(buildTheme(palette()).backgroundColor).toBe('transparent');
    });

    /* Never 'inherit': ECharts measures text to lay out a legend, and it cannot measure a font it
       was not told. With 'inherit' the legend labels overlapped each other in the browser. */
    it('names the real font stack so the engine can measure text', () => {
      const f = (buildTheme(palette()).textStyle as { fontFamily: string }).fontFamily;
      expect(f).not.toBe('inherit');
      expect(f).toContain('system-ui');
    });

    it('falls back to a system stack where the font token is not defined', () => {
      const bare = document.createElement('div');
      document.body.appendChild(bare);
      expect(readPalette(bare).font).toBe('system-ui, sans-serif');
      bare.remove();
    });

    it('hides axis ticks and the category split line', () => {
      const t = buildTheme(palette());
      expect(t.categoryAxis).toMatchObject({
        axisTick: { show: false },
        splitLine: { show: false },
      });
    });

    it('keeps line marks thin and their points hidden until hover', () => {
      expect(buildTheme(palette()).line).toMatchObject({
        lineStyle: { width: 2 },
        showSymbol: false,
      });
    });

    it('rounds the data end of a bar and leaves its baseline square', () => {
      expect(buildTheme(palette()).bar).toMatchObject({
        itemStyle: { borderRadius: [4, 4, 0, 0] },
      });
    });

    /* Caught in a browser, not here: ECharts' own visualMap ramp is a blue-violet close enough to
       ours to pass a glance, so a heat map silently painted colours that were not tokens. */
    it('paints a visualMap from the magnitude scale, not from ECharts own ramp', () => {
      const t = buildTheme(palette());
      expect(t.visualMap).toMatchObject({
        inRange: { color: scaleColors(document.documentElement, 'a') },
      });
    });

    it('readTheme reads and builds in one step', () => {
      expect(readTheme(document.documentElement)).toEqual(buildTheme(palette()));
    });
  });
});

describe('headroom', () => {
  const top = (axis: unknown): number => {
    const max = (axis as { max: unknown }).max;
    return typeof max === 'function'
      ? (max as (e: { max: number }) => number)({ min: 0, max: 18 })
      : (max as number);
  };

  /* A max someone wrote is a scale they chose: 0-60% means 60, not 69. */
  it('leaves an axis that names its own max alone', () => {
    const axis = { type: 'value', max: 60 };
    expect(withHeadroom({ yAxis: axis }, 0.15).yAxis).toEqual(axis);
  });

  it('lifts an unset max off the data extent ECharts reports', () => {
    const out = withHeadroom({ yAxis: { type: 'value' } }, 0.15);
    expect(top(out.yAxis)).toBe(21);
  });

  /* Naming a max switches off ECharts' own rounding, and the raw product is not a number anyone
     wants on an axis: 390 x 1.15 is 448.49999999999994, which is what the axis printed. */
  it.each([
    [390, 450],
    [18, 21],
    [1, 1.2],
    [0.3, 0.35],
    [2134, 2500],
  ])('rounds the top of %i up to something printable: %f', (data, want) => {
    const out = withHeadroom({ yAxis: { type: 'value' } }, 0.15);
    const max = (out.yAxis as { max: (e: { max: number }) => number }).max;
    expect(max({ max: data })).toBe(want);
  });

  /* A horizontal bar measures along x, so a bar list needs the same buffer at its right edge. */
  it('lifts the x axis too', () => {
    const out = withHeadroom({ xAxis: { type: 'value' } }, 0.2);
    expect(top(out.xAxis)).toBe(22);
  });

  it('lifts every axis of an array', () => {
    const out = withHeadroom({ yAxis: [{ type: 'value' }, { type: 'category' }] }, 0.5);
    const axes = out.yAxis as unknown[];
    expect(top(axes[0])).toBe(27);
    expect(axes[1]).toEqual({ type: 'category' });
  });

  it('leaves a category axis alone', () => {
    const axis = { type: 'category', data: ['a'] };
    expect(withHeadroom({ xAxis: axis }, 0.15).xAxis).toEqual(axis);
  });

  /* Someone else's maths is theirs; wrapping it would change a result they computed. */
  it('gives an all-zero axis a top anyway, so the plot still has height', () => {
    const out = withHeadroom({ yAxis: { type: 'value' } }, 0.15);
    const max = (out.yAxis as { max: (e: { max: number }) => number }).max;
    expect(max({ max: 0 })).toBe(1);
  });

  it('returns the option untouched at zero', () => {
    const option: EChartsOption = { yAxis: { type: 'value' } };
    expect(withHeadroom(option, 0)).toBe(option);
  });

  it('copes with an option that declares no axes', () => {
    expect(withHeadroom({ series: [] }, 0.15)).toEqual({ series: [] });
  });
});

describe('EChart', () => {
  let style: HTMLStyleElement;
  beforeEach(() => {
    style = paintTokens();
    vi.clearAllMocks();
  });
  afterEach(() => {
    style.remove();
  });

  describe('rendering', () => {
    it('renders a labelled image for a screen reader', () => {
      render(<EChart option={OPTION} spoken="Three services over twelve hours" />);
      expect(
        screen.getByRole('img', { name: 'Three services over twelve hours' })
      ).toBeInTheDocument();
    });

    it('takes its width from the parent and its height from the prop', () => {
      render(<EChart option={OPTION} spoken="x" height={400} />);
      expect(screen.getByRole('img')).toHaveStyle({ height: '400px' });
    });

    it('falls back to a default height', () => {
      render(<EChart option={OPTION} spoken="x" />);
      expect(screen.getByRole('img')).toHaveStyle({ height: '260px' });
    });

    it('keeps a custom className alongside its own', () => {
      render(<EChart option={OPTION} spoken="x" className="custom" />);
      expect(screen.getByRole('img')).toHaveClass('custom');
    });

    it('passes extra div props through', () => {
      render(<EChart option={OPTION} spoken="x" data-testid="plot" />);
      expect(screen.getByTestId('plot')).toBeInTheDocument();
    });
  });

  describe('the engine', () => {
    /* The colours themselves are asserted against the bridge above, not here. jsdom resolves a
       custom property only on an element a rule matches directly — it does not inherit them down
       the tree — so the host div reads every token as empty whatever the page defines. That is a
       jsdom limit, not a bug: the browser check in the stories is what proves the real colours. */
    it('initialises with a theme of the right shape', () => {
      render(<EChart option={OPTION} spoken="x" />);
      expect(init).toHaveBeenCalledTimes(1);
      const [el, theme] = init.mock.calls[0] as [Element, Record<string, unknown>];
      expect(el).toBe(screen.getByRole('img'));
      expect(theme).toEqual(readTheme(el));
      expect(theme.color).toHaveLength(SERIES_COUNT);
      expect(theme.backgroundColor).toBe('transparent');
    });

    it('paints with SVG by default', () => {
      render(<EChart option={OPTION} spoken="x" />);
      const [, , opts] = init.mock.calls[0] as [unknown, unknown, { renderer: string }];
      expect(opts.renderer).toBe('svg');
    });

    /* One word, not an edit: a chart holding thousands of marks wants canvas. */
    it('paints with canvas when asked', () => {
      render(<EChart option={OPTION} spoken="x" renderer="canvas" />);
      const [, , opts] = init.mock.calls[0] as [unknown, unknown, { renderer: string }];
      expect(opts.renderer).toBe('canvas');
    });

    it('rebuilds when the renderer changes, since it is fixed at init', () => {
      const { rerender } = render(<EChart option={OPTION} spoken="x" />);
      expect(init).toHaveBeenCalledTimes(1);
      rerender(<EChart option={OPTION} spoken="x" renderer="canvas" />);
      expect(init).toHaveBeenCalledTimes(2);
    });

    it('pushes the option it was given', () => {
      render(<EChart option={OPTION} spoken="x" />);
      expect(setOption).toHaveBeenCalledWith(expect.objectContaining({ series: OPTION.series }));
    });

    /* ECharts builds its components from the OPTION, not the theme: an option with no `tooltip`
       key gets no tooltip component at all, and the theme's pill never runs. Every chart on the
       likeness pages was silent for exactly this. */
    it('gives a chart a hover even where the option never asked for one', () => {
      render(<EChart option={OPTION} spoken="x" />);
      const sent = setOption.mock.calls[0][0] as { tooltip: unknown };
      expect(sent.tooltip).toEqual({});
    });

    it('leaves a hover the option did ask for alone', () => {
      render(<EChart option={{ ...OPTION, tooltip: { show: false } }} spoken="x" />);
      const sent = setOption.mock.calls[0][0] as { tooltip: unknown };
      expect(sent.tooltip).toEqual({ show: false });
    });

    it('replaces the series instead of merging when asked', () => {
      render(<EChart option={OPTION} spoken="x" replaceMerge />);
      expect(setOption).toHaveBeenCalledWith(expect.objectContaining({ series: OPTION.series }), {
        replaceMerge: 'series',
      });
    });

    it('accepts an option built from the palette, and resolves it', () => {
      render(
        <EChart
          option={(p) => ({ series: [{ type: 'bar', itemStyle: { color: p.good }, data: [1] }] })}
          spoken="x"
        />
      );
      const sent = setOption.mock.calls[0][0] as {
        series: { itemStyle: { color: string } }[];
      };
      expect(sent.series[0].itemStyle.color).toBe(readPalette(screen.getByRole('img')).good);
    });

    it('re-runs an option function against the palette when the option changes', () => {
      const build = vi.fn((p: ChartPalette) => ({
        series: [{ type: 'bar' as const, data: [p.bar] }],
      }));
      const { rerender } = render(<EChart option={build} spoken="x" />);
      const next = vi.fn((p: ChartPalette) => ({
        series: [{ type: 'bar' as const, data: [p.good] }],
      }));
      rerender(<EChart option={next} spoken="x" />);
      expect(next).toHaveBeenCalled();
    });

    it('leaves head-room above the largest reading by default', () => {
      render(<EChart option={{ yAxis: { type: 'value' }, series: [] }} spoken="x" />);
      const sent = setOption.mock.calls[0][0] as { yAxis: { max: (e: { max: number }) => number } };
      expect(sent.yAxis.max({ max: 18 })).toBe(21);
      expect(HEADROOM).toBe(0.15);
    });

    it('lets a chart whose marks are meant to be flush opt out', () => {
      render(<EChart option={{ yAxis: { type: 'value' }, series: [] }} spoken="x" headroom={0} />);
      const sent = setOption.mock.calls[0][0] as { yAxis: { max: unknown } };
      expect(sent.yAxis.max).toBeUndefined();
    });

    it('disposes the instance on unmount', () => {
      const { unmount } = render(<EChart option={OPTION} spoken="x" />);
      unmount();
      expect(dispose).toHaveBeenCalled();
    });

    it('updates a new option through the live instance instead of rebuilding it', () => {
      const next: EChartsOption = { series: [{ type: 'bar', data: [9] }] };
      const { rerender } = render(<EChart option={OPTION} spoken="x" />);
      rerender(<EChart option={next} spoken="x" />);
      expect(setOption).toHaveBeenCalledWith(expect.objectContaining({ series: next.series }));
      expect(init).toHaveBeenCalledTimes(1);
      expect(dispose).not.toHaveBeenCalled();
    });

    it('pushes the option exactly once on mount', () => {
      render(<EChart option={OPTION} spoken="x" />);
      expect(setOption).toHaveBeenCalledTimes(1);
    });

    it('does not rebuild when a re-render changes nothing', () => {
      const { rerender } = render(<EChart option={OPTION} spoken="x" />);
      rerender(<EChart option={OPTION} spoken="x" />);
      expect(init).toHaveBeenCalledTimes(1);
    });
  });

  describe('accessibility', () => {
    it('forwards a ref to the host element', () => {
      const ref = createRef<HTMLDivElement>();
      render(<EChart option={OPTION} spoken="x" ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('accepts a callback ref', () => {
      const seen: (HTMLDivElement | null)[] = [];
      render(<EChart option={OPTION} spoken="x" ref={(n) => seen.push(n)} />);
      expect(seen[0]).toBeInstanceOf(HTMLDivElement);
    });
  });
});

describe('EChart redrawing', () => {
  let style: HTMLStyleElement;
  let observers: ResizeObserverCallback[];
  const RealRO = globalThis.ResizeObserver;

  beforeEach(() => {
    style = paintTokens();
    vi.clearAllMocks();
    observers = [];
    globalThis.ResizeObserver = class {
      constructor(cb: ResizeObserverCallback) {
        observers.push(cb);
      }
      observe = vi.fn();
      disconnect = vi.fn();
      unobserve = vi.fn();
    } as unknown as typeof ResizeObserver;
  });
  afterEach(() => {
    style.remove();
    globalThis.ResizeObserver = RealRO;
    document.documentElement.removeAttribute('data-theme');
  });

  it('resizes the chart when its box changes, keeping the given height', () => {
    render(<EChart option={OPTION} spoken="x" height={300} />);
    expect(observers).toHaveLength(1);
    observers[0]([], {} as ResizeObserver);
    expect(resize).toHaveBeenCalledWith({ height: 300 });
  });

  it('rebuilds when a theme attribute actually changes the palette', async () => {
    render(<EChart option={OPTION} spoken="x" />);
    expect(init).toHaveBeenCalledTimes(1);
    /* The rule has to match the host element ITSELF — jsdom resolves a custom property only where
       a selector matches directly, and never inherits one down the tree. */
    const dark = document.createElement('style');
    dark.textContent = '[data-theme="dark"] [role="img"]{--mdt-chart-categorical-1: 99 50% 50%;}';
    document.head.appendChild(dark);
    document.documentElement.setAttribute('data-theme', 'dark');
    await vi.waitFor(() => {
      expect(init).toHaveBeenCalledTimes(2);
    });
    dark.remove();
  });

  /* The guard that keeps the MutationObserver from answering its own redraw. ECharts writes to
     the DOM as it draws; without this, drawing triggered drawing and the tab died. */
  it('leaves the instance alone when a mutation changes no colour', async () => {
    render(<EChart option={OPTION} spoken="x" />);
    document.documentElement.setAttribute('data-chart-theme', 'calm');
    await vi.waitFor(() => {
      expect(screen.getByRole('img')).toBeInTheDocument();
    });
    expect(init).toHaveBeenCalledTimes(1);
    expect(dispose).not.toHaveBeenCalled();
    document.documentElement.removeAttribute('data-chart-theme');
  });

  it('still renders where the page has no ResizeObserver', () => {
    globalThis.ResizeObserver = undefined as unknown as typeof ResizeObserver;
    render(<EChart option={OPTION} spoken="x" />);
    expect(screen.getByRole('img')).toBeInTheDocument();
    expect(init).toHaveBeenCalledTimes(1);
  });

  /* Some geometry is neither a pixel nor a ratio of the whole: a bar list's label column is
     `minmax(64px, 34%)`, so its plot edge is a measurement. An option FUNCTION is handed it. */
  describe('the measured width', () => {
    const widthIs = (px: number): (() => void) => {
      const was = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientWidth');
      Object.defineProperty(HTMLElement.prototype, 'clientWidth', {
        configurable: true,
        get: () => px,
      });
      return () => {
        if (was === undefined)
          delete (HTMLElement.prototype as Record<string, unknown>).clientWidth;
        else Object.defineProperty(HTMLElement.prototype, 'clientWidth', was);
      };
    };

    /* The chart it replaces is a tree of `<button>`s, so a mouse can press one. Wiring only the
       keyboard left the engine charts looking clickable and doing nothing. */
    it('chooses a mark when it is clicked, as Enter does', () => {
      const onStep = vi.fn();
      render(<EChart option={OPTION} spoken="x" steps={4} stepSeries={0} onStep={onStep} />);
      clickMark(0, 2);
      expect(onStep).toHaveBeenCalledWith(2);
    });

    it('ignores a click on a series that is not the one answering', () => {
      const onStep = vi.fn();
      render(<EChart option={OPTION} spoken="x" steps={4} stepSeries={0} onStep={onStep} />);
      clickMark(1, 2);
      expect(onStep).not.toHaveBeenCalled();
    });

    /* ECharts fires `click` for the blank plot too, with no `dataIndex`. */
    it('ignores a click that landed on no mark at all', () => {
      const onStep = vi.fn();
      render(<EChart option={OPTION} spoken="x" steps={4} stepSeries={0} onStep={onStep} />);
      clickMark(0, undefined as unknown as number);
      expect(onStep).not.toHaveBeenCalled();
    });

    /* `height` is written first and a caller's style spread after, so the two merge. Spread the
       other way round, a `style` prop dropped the height and the chart collapsed to nothing. */
    it('keeps its height when the caller brings a style of its own', () => {
      render(<EChart option={OPTION} spoken="x" height={120} style={{ marginBlock: -3 }} />);
      const host = screen.getByRole('img');
      expect(host).toHaveStyle({ height: '120px', marginBlock: '-3px' });
    });

    it('hands the option function the host’s width', () => {
      const undo = widthIs(640);
      const option = vi.fn(() => OPTION);
      render(<EChart option={option} spoken="x" />);
      expect(option).toHaveBeenCalledWith(expect.anything(), 640);
      undo();
    });

    it('rebuilds the option when the width changes', () => {
      const undo = widthIs(400);
      const option = vi.fn(() => OPTION);
      render(<EChart option={option} spoken="x" />);
      expect(option).toHaveBeenCalledTimes(1);
      const again = widthIs(800);
      observers[0]([], {} as ResizeObserver);
      expect(option).toHaveBeenCalledTimes(2);
      expect(option).toHaveBeenLastCalledWith(expect.anything(), 800);
      again();
      undo();
    });

    /* A height-only change — and the resize this very call provokes — must not set the whole
       option again. Redrawing in answer to a redraw is how the class-watching observer once
       killed the tab. */
    it('leaves it alone when only the height changed', () => {
      const undo = widthIs(400);
      const option = vi.fn(() => OPTION);
      render(<EChart option={option} spoken="x" />);
      observers[0]([], {} as ResizeObserver);
      expect(option).toHaveBeenCalledTimes(1);
      expect(resize).toHaveBeenCalled();
      undo();
    });

    /* A plain object has nothing to re-run, so a resize is a resize and nothing more. */
    it('does not push a plain option again on a resize', () => {
      const undo = widthIs(400);
      render(<EChart option={OPTION} spoken="x" />);
      const before = setOption.mock.calls.length;
      const again = widthIs(900);
      observers[0]([], {} as ResizeObserver);
      expect(setOption.mock.calls).toHaveLength(before);
      again();
      undo();
    });
  });
});

/* The one cost of the move that was not cosmetic: the engine draws ONE `<svg>` where the
   hand-rolled charts drew a button per mark. These pin the keyboard that gives it back. */
describe('the keyboard, when the chart has steps', () => {
  beforeEach(() => {
    dispatchAction.mockClear();
  });

  it('is a picture, and no tab stop, without them', () => {
    render(<EChart option={OPTION} spoken="x" />);
    const el = screen.getByRole('img');
    expect(el).not.toHaveAttribute('tabindex');
  });

  /* `img` would LOSE the keys: a screen reader in browse mode claims the arrows before the
     handler sees them, so a chart whose keys are the interaction says so. */
  it('becomes an application, announced as a chart, with them', () => {
    render(<EChart option={OPTION} spoken="x" steps={3} />);
    const el = screen.getByRole('application');
    expect(el).toHaveAttribute('tabindex', '0');
    expect(el).toHaveAttribute('aria-roledescription', 'chart');
    expect(el).toHaveAccessibleName('x');
  });

  it('walks right from nothing to the first mark', async () => {
    render(<EChart option={OPTION} spoken="x" steps={3} />);
    const el = screen.getByRole('application');
    el.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(dispatchAction).toHaveBeenCalledWith({ type: 'showTip', seriesIndex: 0, dataIndex: 0 });
  });

  it('stops at the last mark rather than wrapping', async () => {
    render(<EChart option={OPTION} spoken="x" steps={2} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}');
    const last = dispatchAction.mock.calls.at(-1);
    expect(last?.[0]).toEqual({ type: 'showTip', seriesIndex: 0, dataIndex: 1 });
  });

  it('stops at the first rather than running past it', async () => {
    render(<EChart option={OPTION} spoken="x" steps={3} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    const last = dispatchAction.mock.calls.at(-1);
    expect(last?.[0]).toEqual({ type: 'showTip', seriesIndex: 0, dataIndex: 0 });
  });

  it('jumps to either end', async () => {
    render(<EChart option={OPTION} spoken="x" steps={5} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{End}');
    expect(dispatchAction).toHaveBeenLastCalledWith({
      type: 'showTip',
      seriesIndex: 0,
      dataIndex: 4,
    });
    await userEvent.keyboard('{Home}');
    expect(dispatchAction).toHaveBeenLastCalledWith({
      type: 'showTip',
      seriesIndex: 0,
      dataIndex: 0,
    });
  });

  /* A band sits in FRONT of the marks on the charts that have one, so it is the series that
     answers and the one a step must show. */
  it('shows the series that answers, not always the first', async () => {
    render(<EChart option={OPTION} spoken="x" steps={3} stepSeries={2} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(dispatchAction).toHaveBeenCalledWith({ type: 'showTip', seriesIndex: 2, dataIndex: 0 });
  });

  it('chooses the mark it is on', async () => {
    const onStep = vi.fn();
    render(<EChart option={OPTION} spoken="x" steps={3} onStep={onStep} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{Enter}');
    expect(onStep).toHaveBeenCalledWith(1);
  });

  it('chooses nothing where it has not landed yet', async () => {
    const onStep = vi.fn();
    render(<EChart option={OPTION} spoken="x" steps={3} onStep={onStep} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{Enter}');
    expect(onStep).not.toHaveBeenCalled();
  });

  it('lets go on Escape', async () => {
    render(<EChart option={OPTION} spoken="x" steps={3} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{ArrowRight}{Escape}');
    expect(dispatchAction).toHaveBeenLastCalledWith({ type: 'hideTip' });
  });

  it('lets go when the focus leaves', async () => {
    render(
      <>
        <EChart option={OPTION} spoken="x" steps={3} />
        <button type="button">after</button>
      </>
    );
    screen.getByRole('application').focus();
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.tab();
    expect(dispatchAction).toHaveBeenLastCalledWith({ type: 'hideTip' });
  });

  it('ignores a key it has no use for', async () => {
    render(<EChart option={OPTION} spoken="x" steps={3} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{a}');
    expect(dispatchAction).not.toHaveBeenCalled();
  });

  it('does nothing where there are no marks to walk', async () => {
    render(<EChart option={OPTION} spoken="x" steps={0} />);
    screen.getByRole('application').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(dispatchAction).not.toHaveBeenCalled();
  });

  /* The sentence a screen reader hears is read back OUT of the pill, so it and the one on
     screen are the same string and cannot drift apart. */
  it('carries a live region that says what the pill says', () => {
    const { container } = render(<EChart option={OPTION} spoken="x" steps={3} />);
    const live = container.querySelector('[aria-live="polite"]');
    expect(live).toBeInTheDocument();
    expect(live).toHaveClass('mdt-sr-only');
  });

  it('carries none where there is nothing to say', () => {
    const { container } = render(<EChart option={OPTION} spoken="x" />);
    expect(container.querySelector('[aria-live]')).toBeNull();
  });
});
