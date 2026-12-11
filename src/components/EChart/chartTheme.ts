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
  neutral: string;
  /** The neutral blue a trend line and its wash wear (`--mdt-chart-info`). */
  info: string;
  /** The pale rail a bar sits on where a chart shows one (`--mdt-neutral-20`). A step paler than
      `quiet`, so a quiet bar still reads against it. */
  track: string;
  /** The axis rule and every gridline. */
  line: string;
  /** Axis numbers and captions. */
  mutedText: string;
  /** A figure beside a mark. */
  text: string;
  /** The page behind the chart — also the ring that keeps a dot off the line behind it. */
  ground: string;
  /** The surface a tooltip sits on, and its ink. */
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
  neutral: tokenColor(el, 'chart-neutral'),
  info: tokenColor(el, 'chart-info'),
  track: tokenColor(el, 'neutral-20'),
  line: tokenColor(el, 'border'),
  mutedText: tokenColor(el, 'muted-foreground'),
  text: tokenColor(el, 'foreground'),
  ground: tokenColor(el, 'background'),
  tipGround: tokenColor(el, 'popover'),
  tipText: tokenColor(el, 'popover-foreground'),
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
    tooltip: {
      backgroundColor: p.tipGround,
      borderColor: p.line,
      textStyle: { color: p.tipText, fontSize: 12, fontFamily: p.font },
      axisPointer: { lineStyle: { color: p.line }, crossStyle: { color: p.line } },
    },
    line: {
      lineStyle: { width: STROKE },
      symbolSize: MARKER,
      /* points appear on hover rather than on every reading — a dot per point is noise at any
         real series length, and the hover is where the value is wanted anyway. */
      showSymbol: false,
      emphasis: { lineStyle: { width: STROKE } },
    },
    bar: {
      itemStyle: { borderRadius: [END_RADIUS, END_RADIUS, 0, 0] },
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

/** Read an element's palette and build its ECharts theme in one step. */
export const readTheme = (el: Element): EChartsTheme => buildTheme(readPalette(el));
