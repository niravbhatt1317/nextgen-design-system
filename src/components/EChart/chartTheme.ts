/* ────────────────────────────────────────────────────────────────
 * The bridge between the design system's tokens and ECharts.
 *
 * ECharts wants resolved colour strings. Our tokens are CSS custom
 * properties holding bare HSL triples ("216 71% 63%"), and which
 * value a token carries depends on two attributes that can sit on
 * ANY ancestor — `data-theme` (light/dark) and `data-chart-theme`
 * (default/calm). There is no way to know a token's value without
 * asking the browser about a specific element.
 *
 * So this reads from a live element, and everything here takes one.
 * That is the whole reason this module exists: it is the only place
 * in the chart layer that is allowed to touch computed styles.
 * ──────────────────────────────────────────────────────────────── */

/* the house's own number rule, shared with the hand-rolled charts so a reading reads the
   same whoever draws it */
import type { EChartsOption } from 'echarts';
import { formatReading } from '../Chart/chartFormat';
import { CHART_SIZE } from './chartType';

/** How many series colours the palette publishes. A ninth is never generated — see the Charts page. */
export const SERIES_COUNT = 8;

/** How many steps a magnitude scale has. */
export const SCALE_STEPS = 5;

/**
 * One token's current value as a colour ECharts understands.
 *
 * Returns an `hsl(...)` string, because our tokens hold a bare triple rather than a colour — the
 * stylesheet wraps them at the point of use and so must we. An unknown token yields an empty string,
 * which is the honest answer and lets the caller decide, rather than painting a wrong colour.
 */
export const tokenColor = (el: Element, token: string): string => {
  const raw = getComputedStyle(el).getPropertyValue(`--mdt-${token}`).trim();
  if (raw === '') return '';
  /* COMMAS, not spaces, and this is not a style choice.
     Our tokens hold the modern space-separated triple ("216 71% 63%"). A browser parses that
     happily, which is why the series colours looked right — they go straight onto an SVG fill.
     But ECharts parses colour ITSELF wherever it has to interpolate one: a gradient, a visualMap,
     a heat map. Its parser only understands the legacy comma form, fails silently on the modern
     one, and paints the result black. Found by looking at a heat map, not by any test. */
  const parts = raw.split(/\s+/);
  return parts.length === 3 ? `hsl(${parts.join(', ')})` : `hsl(${raw})`;
};

/**
 * One token's raw value, for the tokens that are not colours.
 *
 * `--mdt-font-sans` is the only one of these so far, and it matters more than it looks: ECharts
 * MEASURES text to lay out a legend, and it cannot measure a font it was told is `inherit`. Give
 * it the real stack or the legend labels overlap each other.
 */
export const tokenValue = (el: Element, token: string): string =>
  getComputedStyle(el).getPropertyValue(`--mdt-${token}`).trim();

/** Every series colour, in token order. Never reordered, never cycled. */
export const seriesColors = (el: Element): string[] =>
  Array.from({ length: SERIES_COUNT }, (_, i) =>
    tokenColor(el, `chart-categorical-${String(i + 1)}`)
  );

/**
 * One magnitude scale, light to dark.
 *
 * @param which - `'a'` is the default blue ramp, `'b'` the rust one for a second quantity.
 */
export const scaleColors = (el: Element, which: 'a' | 'b' = 'a'): string[] =>
  Array.from({ length: SCALE_STEPS }, (_, i) =>
    tokenColor(el, `chart-seq-${which}-${String(i + 1)}`)
  );

/** The three reserved verdict colours. Never borrowed as series colours. */
export const statusColors = (el: Element): { good: string; warn: string; crit: string } => ({
  good: tokenColor(el, 'chart-good'),
  warn: tokenColor(el, 'chart-warn'),
  crit: tokenColor(el, 'chart-crit'),
});

/** The resolved palette and furniture a chart is drawn from. */
export interface ChartPalette {
  series: string[];
  scaleA: string[];
  scaleB: string[];
  good: string;
  warn: string;
  crit: string;
  /** The single-series blue the hand-rolled charts paint with (`--mdt-chart-bar`). Not one of the
      eight: it is what a chart showing ONE thing wears, where identity is not in question. */
  bar: string;
  /** A de-emphasised mark, and the grey for a mark with no verdict. */
  quiet: string;
  /** `--mdt-muted`: the ground under something with no reading at all, a step lighter than `quiet`. */
  muted: string;
  /** `.kpi-gauge-track`: the pale rail a gauge's fill runs over. */
  gaugeTrack: string;
  /** `.kpi-gauge-fill` with no tone on it: the strongest neutral ink. */
  gaugeInk: string;
  /** `.kpi-gauge-number`: NOT `text`, which is pure black — the ramp's own darkest step. */
  numberInk: string;
  /** `.kpi-gauge-caption`: a step softer than the number, and not `mutedText` either. */
  captionInk: string;
  /** `.kpi-ring-fill`: `--mdt-success`, which is NOT `--mdt-chart-good`. */
  success: string;
  /** `.kpi-ring[data-bad] .kpi-ring-fill`: `--mdt-destructive`, likewise not `chart-crit`. */
  destructive: string;
  neutral: string;
  /** The neutral blue a trend line and its wash wear (`--mdt-chart-info`). */
  info: string;
  /** The pale rail a bar sits on where a chart shows one (`--mdt-neutral-20`). A step paler than
      `quiet`, so a quiet bar still reads against it. */
  track: string;
  /** The wash under the row or column being hovered — what `.mdt-chart-bar:hover` paints. */
  hoverWash: string;
  /**
   * The wash under a STACKED bar's row (`--mdt-secondary`), which is not the same step.
   *
   * `.mdt-chart-stack-row:hover` paints `secondary` where every other chart's row paints `accent`.
   * Both are carried rather than one quietly standing in for the other: the difference is in the
   * console's own stylesheet, so picking a winner here would change a colour nobody asked to
   * change. Worth settling one day; not worth settling by accident (Nirav, 2026-12-13).
   */
  rowWash: string;
  /** The axis rule and every gridline. */
  line: string;
  /** Axis numbers and captions. */
  mutedText: string;
  /** A figure beside a mark. */
  text: string;
  /** The page behind the chart — also the ring that keeps a dot off the line behind it. */
  ground: string;
  /** The surface a hover sits on, and its ink — the inverse pair the library Tooltip wears, so an
      engine hover is the same dark pill as `ChartTip` rather than a pale popover of its own. */
  tipGround: string;
  tipText: string;
  /** The real font stack, resolved — never 'inherit'. See `tokenValue`. */
  font: string;
}

/** What to measure with where the page has not defined the font token. */
const FALLBACK_FONT = 'system-ui, sans-serif';

/** Read every colour a chart needs, as the given element currently sees them. */
export const readPalette = (el: Element): ChartPalette => ({
  series: seriesColors(el),
  scaleA: scaleColors(el, 'a'),
  scaleB: scaleColors(el, 'b'),
  ...statusColors(el),
  bar: tokenColor(el, 'chart-bar'),
  quiet: tokenColor(el, 'chart-quiet'),
  muted: tokenColor(el, 'muted'),
  gaugeTrack: tokenColor(el, 'neutral-30'),
  gaugeInk: tokenColor(el, 'neutral-110'),
  numberInk: tokenColor(el, 'neutral-130'),
  captionInk: tokenColor(el, 'neutral-90'),
  success: tokenColor(el, 'success'),
  destructive: tokenColor(el, 'destructive'),
  neutral: tokenColor(el, 'chart-neutral'),
  info: tokenColor(el, 'chart-info'),
  track: tokenColor(el, 'neutral-20'),
  hoverWash: tokenColor(el, 'accent'),
  rowWash: tokenColor(el, 'secondary'),
  line: tokenColor(el, 'border'),
  mutedText: tokenColor(el, 'muted-foreground'),
  text: tokenColor(el, 'foreground'),
  ground: tokenColor(el, 'background'),
  tipGround: tokenColor(el, 'inverse'),
  tipText: tokenColor(el, 'inverse-foreground'),
  font: tokenValue(el, 'font-sans') || FALLBACK_FONT,
});

/* The mark specs the chart layer holds every chart to. Named, because a magic 2 in six
   places is six places to disagree with each other later. */
const STROKE = 2;
const MARKER = 8;
const END_RADIUS = 4;
const LABEL_SIZE = 11;
const LEGEND_CHIP = 8;
const LEGEND_GAP = 18;
const AREA_FADE = 0.12;
const TIP_RADIUS = 8;
const TIP_ARROW = 10;
/** The class that turns the arrow the other way up, for a pill placed under its mark. */
const TIP_BELOW = 'mdt-echart-tip--below';

/** What a tooltip position callback is handed. */
/**
 * A mark's own box, where the hover is on a mark at all.
 *
 * ECharts reports **`null`** here for an axis-triggered hover, not `undefined`. Guarding only
 * against `undefined` let the null through, `rect.x` threw, and ECharts quietly swallowed the
 * error and fell back to its own placement — which put the pill hundreds of pixels below the
 * chart, over the prose underneath. A thrown error in a tooltip callback is invisible.
 */
export type MarkBox = { x: number; y: number; width: number; height?: number } | null | undefined;

export interface TipAnchor {
  point: number[];
  /** A mark's own box. **`null`**, not `undefined`, on an axis-triggered hover. */
  rect: MarkBox;
  size: { contentSize: number[] };
}

/**
 * Put the hover above the MARK rather than above the pointer.
 *
 * A bar hands back its own box, so centring on it is easy. A line does not: an axis-triggered
 * hover reports only where the cursor is, and the cursor is wherever someone's hand happens to
 * be — which left the pill floating in the middle of the plot while the line was at the top.
 * So the live chart is asked to convert the hovered reading into pixels, which is the one thing
 * only it can answer. Without an instance it falls back to the pointer, which is ECharts' own
 * behaviour and never worse than it.
 */
export const anchorAbove =
  (chart: {
    readonly current: { convertToPixel: (f: never, v: never) => number[] | null } | null;
  }) =>
  (
    point: number[],
    params: unknown,
    _dom: unknown,
    rect: TipAnchor['rect'],
    size: TipAnchor['size']
  ): number[] => {
    const box = rect ?? undefined;
    if (box !== undefined) {
      return placePill(_dom, box.x + box.width / 2, box.y, box.y + (box.height ?? 0), size);
    }
    const first = (Array.isArray(params) ? params[0] : params) as
      | { dataIndex?: number; value?: unknown }
      | undefined;
    const at = chart.current;
    if (at !== null && first?.dataIndex !== undefined) {
      const px: number[] | null = at.convertToPixel(
        { seriesIndex: 0 } as never,
        [first.dataIndex, Number(first.value)] as never
      );
      /* the x of the READING, so the pill sits over the hairline rather than over the cursor;
         the y is constant, so it stays clear of the line whatever the value */
      if (px !== null) return pillClearOfPlot(_dom, px[0] ?? 0, size);
    }
    return pillClearOfPlot(_dom, point[0] ?? 0, size);
  };

/* A hover on a LINE sits at a constant height rather than riding up and down with the value —
   what the hand-rolled chart does, because its hover is anchored to a full-height strip rather
   than to the point (Nirav, 2026-12-11: "this is original tooltip position and it constant").
   The pill never covers the line it describes, and the eye does not have to chase it. */

/**
 * The constant-height placement a line's hover uses.
 *
 * It sits CLEAR OF THE PLOT — above the chart's own box, overlapping whatever is above it — not
 * inside it. Inside, the pill lands on top of the line and the wash it is describing, which is
 * the one thing a hover must not do. The hand-rolled version gets this for free by portalling to
 * the body; here it is a negative offset from the container's top.
 *
 * It flips below the chart when there is no room on screen above — a chart near the top of the
 * window would otherwise push the pill off it. That is the same collision rule Radix applies to
 * `ChartTip`, and it is why the arrow has to be able to point either way.
 */
const pillClearOfPlot = (dom: unknown, cx: number, size: { contentSize: number[] }): number[] => {
  const [w = 0, h = 0] = size.contentSize;
  const el = dom as HTMLElement | null;
  const host = el?.parentElement ?? null;
  const box = host?.getBoundingClientRect();
  const above = -(h + TIP_ARROW);
  const x = cx - w / 2;
  /* off the top of the window? then it goes under the chart instead, arrow the other way up */
  if (box !== undefined && box.top + above < 0) {
    el?.classList.toggle(TIP_BELOW, true);
    return [x, box.height + TIP_ARROW];
  }
  el?.classList.toggle(TIP_BELOW, false);
  return [x, above];
};

/**
 * Place the pill above its mark, or below it where there is no room.
 *
 * Flipping is not a nicety: near the top of a plot a pill placed above is cut off by the chart's
 * own edge. The hand-rolled `ChartTip` flips in the same spot, so this matches it — and tells the
 * stylesheet which way the arrow should point, which is the one thing CSS cannot work out alone.
 */
export const placePill = (
  dom: unknown,
  cx: number,
  markTop: number,
  markBottom: number,
  size: { contentSize: number[] }
): number[] => {
  const [w = 0, h = 0] = size.contentSize;
  const above = markTop - h - TIP_ARROW;
  const el = dom as HTMLElement | null;
  /* Flip against the WINDOW, not against the chart. Measuring from the chart's own top made the
     first row of a bar list flip downward and land across the rows under it, when there was a
     whole page of room above — the pill is allowed outside the chart, as the hand-rolled one is
     by portalling to the body. */
  const box = el?.parentElement?.getBoundingClientRect();
  const below = box !== undefined && box.top + above < 0;
  el?.classList.toggle(TIP_BELOW, below);
  return [cx - w / 2, below ? markBottom + TIP_ARROW : above];
};

/** One row ECharts reports under the pointer. */
interface TipRow {
  seriesName?: string;
  axisValueLabel?: string;
  name?: string;
  value?: unknown;
  /** The colour ECharts drew this series in — the only thing tying a row to its line. */
  color?: string;
}

/**
 * The house one-liner, for EVERY chart the engine draws.
 *
 * Pranjal's rule for a chart hover is one line — "1–2 days silent · 18 agents", "14:00 · 98.2%" —
 * never a stack of rows with a swatch, which is what ECharts writes left to itself. This sits in
 * the THEME rather than in a component so a chart built straight on `EChart` gets it too; the
 * likeness pages were showing the engine's own "18 / ● 24" because the rule lived a layer too
 * high. A chart that wants its own words still sets `tooltip.formatter` and overrides this.
 */
/** The legend's own mark, repeated in the hover so a row can be matched to its line. */
const swatch = (colour: string | undefined): string =>
  colour === undefined
    ? ''
    : `<i class="mdt-echart-tip__dot" style="--mdt-tip-dot: ${colour}"></i>`;

const houseTip = (params: unknown): string => {
  const rows = (Array.isArray(params) ? params : [params]) as TipRow[];
  const first = rows[0];
  if (first === undefined) return '';
  /* a value axis hands back a number; a heat map or a time series hands back a tuple, whose
     LAST member is the reading */
  const value = (r: TipRow): string => {
    const v: unknown = Array.isArray(r.value)
      ? (r.value as unknown[])[r.value.length - 1]
      : r.value;
    /* `formatReading`, not String(): a raw reading prints as 98.2326507847976, which is not a
       number anybody wants to read off a hover. Up to two decimals, no trailing zeros. */
    if (typeof v === 'number') return formatReading(v);
    return typeof v === 'string' ? v : '';
  };
  const when = first.axisValueLabel ?? first.name ?? '';
  if (rows.length === 1) {
    const only = value(first);
    return when === '' ? only : `${when} · ${only}`;
  }
  /* One line per series needs the series' COLOUR, or four names and four numbers say nothing
     about which line is which — the reading has to be matched back by eye and there is nothing
     to match it against (Nirav, 2026-12-12). The swatch is the same mark the legend uses, and it
     carries its colour in a custom property so the sizes stay in the stylesheet. */
  const lines = rows
    .map((r) => `${swatch(r.color)}${r.seriesName ?? ''} · ${value(r)}`)
    .join('<br>');
  return when === '' ? lines : `${when}<br>${lines}`;
};

/** Where the hover sits: centred above its mark, leaving room for the arrow under it. */
const tipAbove = (
  point: number[],
  _params: unknown,
  dom: unknown,
  rect: MarkBox,
  size: { contentSize: number[] }
): number[] => {
  /* A bar hands back its own box, so the pill centres on the BAR and sits on top of it. A line
     hands back nothing, and its hover is the constant-height one — see PLOT_TOP. */
  const box = rect ?? undefined;
  if (box === undefined) return pillClearOfPlot(dom, point[0] ?? 0, size);
  return placePill(dom, box.x + box.width / 2, box.y, box.y + (box.height ?? 0), size);
};
const TIP_PAD = 12;

/** An ECharts theme object. Deliberately loose — ECharts' own theme shape is not exported as a type. */
export type EChartsTheme = Record<string, unknown>;

/**
 * Build the ECharts theme for one element's current palette.
 *
 * Everything recessive is deliberate: the grid and axes are furniture, the marks are the content.
 * Axis ticks are off and gridlines are a single hairline in the border token, because a chart people
 * can read is one where the data is the loudest thing on it.
 */
export const buildTheme = (p: ChartPalette): EChartsTheme => {
  const axis = {
    axisLine: { lineStyle: { color: p.line } },
    axisTick: { show: false },
    axisLabel: { color: p.mutedText, fontSize: LABEL_SIZE, fontFamily: p.font },
    splitLine: { lineStyle: { color: p.line } },
  };
  return {
    color: p.series,
    /* transparent, not a colour: the card behind the chart owns the ground, and painting our own
       would show as a slightly-wrong rectangle on any surface that is not --mdt-background. */
    backgroundColor: 'transparent',
    textStyle: { fontFamily: p.font, color: p.text },
    categoryAxis: { ...axis, splitLine: { show: false } },
    valueAxis: { ...axis, axisLine: { show: false } },
    logAxis: axis,
    timeAxis: axis,
    legend: {
      textStyle: { color: p.mutedText, fontSize: LABEL_SIZE, fontFamily: p.font },
      icon: 'roundRect',
      itemWidth: LEGEND_CHIP,
      itemHeight: LEGEND_CHIP,
      /* the chip and its word are one unit; the gap is between pairs, not inside them */
      itemGap: LEGEND_GAP,
    },
    /* The library Tooltip's own shape: the inverse surface, 8 radius, 12 on every side, 12/16
       text, no border. The arrow is a pseudo-element on `mdt-echart-tip` in chart.css — ECharts
       draws no arrow of its own, and a hover that points at nothing is not the same hover. */
    tooltip: {
      className: 'mdt-echart-tip',
      /* The default for every chart: a mark that reports its own box — a bar, a cell — gets the
         pill centred above IT. A line cannot report one, so a chart that holds its instance
         overrides this with `anchorAbove`, which can ask the chart where the reading is. */
      position: tipAbove,
      formatter: houseTip,
      backgroundColor: p.tipGround,
      borderWidth: 0,
      borderRadius: TIP_RADIUS,
      padding: TIP_PAD,
      textStyle: {
        color: p.tipText,
        fontSize: CHART_SIZE.bodySmall,
        lineHeight: 16,
        fontFamily: p.font,
      },
      /* the hairline down to the hovered point, as the hand-rolled trend line draws */
      axisPointer: {
        lineStyle: { color: p.mutedText, width: 1 },
        crossStyle: { color: p.line },
        /* `type: 'shadow'` paints a band across the whole row or column under the pointer, which
           is the engine's only equivalent of `.mdt-chart-bar:hover`'s wash. A chart that wants it
           asks for the shadow pointer; this says what colour it is when it does. */
        shadowStyle: { color: p.hoverWash },
      },
    },
    line: {
      /* same reason as `bar`: the line keeps its colour whatever the pointer is doing */
      blur: { lineStyle: { opacity: 1 }, areaStyle: { opacity: AREA_FADE } },
      lineStyle: { width: STROKE },
      symbolSize: MARKER,
      /* points appear on hover rather than on every reading — a dot per point is noise at any
         real series length, and the hover is where the value is wanted anyway. */
      showSymbol: false,
      emphasis: { lineStyle: { width: STROKE } },
    },
    bar: {
      itemStyle: { borderRadius: [END_RADIUS, END_RADIUS, 0, 0] },
      /* A mark does not change colour because the pointer is near it: ECharts lightens the hovered
         one and DIMS the rest. Our charts say what is hovered with a wash behind the band and a
         hover, not by repainting the data.
         `inherit` and `focus: 'none'`, NOT `disabled: true` — disabling emphasis for the whole bar
         type also silences the hover band's own emphasis, which IS the wash. Measured. */
      emphasis: { focus: 'none', itemStyle: { color: 'inherit' } },
      /* A mark does not change colour because the pointer is near it. ECharts lightens the
         hovered mark and DIMS every other one — our charts say which mark is hovered with a wash
         behind the band and a hover, not by repainting the data.
         `inherit` and `focus: 'none'`, NOT `disabled: true`: disabling emphasis on the whole bar
         type also silenced the hover band's own emphasis, which IS the wash — measured. */
      blur: { itemStyle: { opacity: 1 } },
      /* a hairline of the page between neighbours, so two bars never fuse into one shape */
      barCategoryGap: '30%',
    },
    pie: { itemStyle: { borderColor: p.ground, borderWidth: STROKE } },
    scatter: { symbolSize: MARKER },
    /* A heat map or any other visualMap paints a QUANTITY, so it takes the magnitude scale rather
       than the series colours. Without this ECharts falls back to its own blue-violet ramp, which
       looks close enough to ours to pass a glance and is not one of our tokens at all. */
    visualMap: {
      inRange: { color: p.scaleA },
      textStyle: { color: p.mutedText, fontSize: LABEL_SIZE, fontFamily: p.font },
    },
  };
};

/**
 * Give an option a hover if it did not ask for one.
 *
 * ECharts builds its components from the OPTION, not from the theme: an option with no `tooltip`
 * key gets no tooltip component at all, and the theme's careful pill, arrow, placement and wording
 * never run. Every chart on the likeness pages was silent for exactly this reason — they declare
 * series and axes and nothing else.
 *
 * A design system's charts have a hover by default, so this adds the empty object that makes the
 * theme apply. A chart that genuinely wants none says `tooltip: { show: false }`, which is left
 * alone because it is no longer undefined.
 */
/**
 * Place the pill for a FULL-HEIGHT band — a whole category, not a reading inside one.
 *
 * `tipAbove` puts a pill above the mark it describes, which is right for a bar and wrong for a
 * band: a band starts at the plot top, so a pill ten pixels above it still sits inside the
 * chart, on top of anything kept in that strip. On a marked columns chart that is the marker's
 * own word, and the pill covered it (Nirav, 2026-12-11). A band is an axis pointer in bar
 * clothing, so it gets the placement a line's hover already uses: a constant height, wholly
 * clear of the chart, centred on the band.
 */
export const pillOverBand = (
  point: number[],
  _params: unknown,
  dom: unknown,
  rect: MarkBox,
  size: { contentSize: number[] }
): number[] =>
  pillClearOfPlot(
    dom,
    rect === null || rect === undefined ? (point[0] ?? 0) : rect.x + rect.width / 2,
    size
  );

export const withHover = (option: EChartsOption): EChartsOption => {
  const has = (option as Record<string, unknown>).tooltip !== undefined;
  return has ? option : ({ ...option, tooltip: {} } as EChartsOption);
};

/** Read an element's palette and build its ECharts theme in one step. */
export const readTheme = (el: Element): EChartsTheme => buildTheme(readPalette(el));
