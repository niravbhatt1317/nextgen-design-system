import { EChart } from './EChart';
import {
  BARS_OVERHANG,
  KPI_SIZE,
  barsOption,
  halfOption,
  ringOption,
  zonesOption,
} from './kpiOptions';
import type { KpiBarsProps, KpiGaugeProps } from '../KpiCard/KpiCard.types';
import '../KpiCard/kpiCard.css';

/**
 * A KPI chart's words, where it has any.
 *
 * Hover is OPT-IN on these, deliberately: most of them sit on a card that is itself a button, and
 * a pill opening inside something you are about to click is noise rather than help (2026-12-13).
 * Give a chart a `tip` and it answers the pointer; leave it out and it stays a picture.
 */
interface Tipped {
  /** What the chart says when hovered. Left out, it says nothing and shows no pill. */
  tip?: string | undefined;
}

/** A chart that answers no pointer at all, which is what these are until given a `tip`. */
const SILENT = { tooltip: { show: false } } as const;

/** What the gauge says aloud: the label, else the number, the caption and the "good at" line. */
const spokenOf = ({ caption, label, target }: KpiGaugeProps, shown: number): string => {
  if (label !== undefined) return label;
  const said = `${String(shown)}% ${caption ?? ''}`.trim();
  return target === undefined ? said : `${said}, good at ${String(target)}% or more`;
};

/** What the zones gauge says aloud: the number, what it counts, and the zone it is in. */
const spokenZones = (props: KpiGaugeProps, shown: number): string => {
  const { caption, label, zones = [] } = props;
  if (label !== undefined) return label;
  const zone = zones.find((z) => shown >= z.from && shown <= z.to) ?? zones[0];
  const said = `${String(shown)}% ${caption ?? ''}`.trim();
  return zone === undefined ? said : `${said}: ${zone.word}`;
};

/**
 * A half ring: a share of a limit, the percent inside, a caption under it.
 *
 * `shape="zones"` splits the ring into status zones with a dot where the value sits; `shape="ring"`
 * draws the full health ring. On the half ring, `tone` paints the fill in a status colour and
 * `target` adds the "good at" tick.
 *
 * Prop for prop the chart it replaces, drawn by the engine. The hand-drawn versions were four
 * inline `<svg>` elements, which this library's own icon rule counts as a defect — a chart drawn
 * by hand cannot be restyled, measured or themed by anything but the stylesheet that drew it.
 *
 * @example
 * ```tsx
 * <KpiGauge percent={72} caption="capacity" target={80} tone="warn" />
 * ```
 */
export function KpiGauge(props: KpiGaugeProps & Tipped): React.JSX.Element {
  const { percent, caption, shape = 'half', bad = false, tone, target, tip, renderer } = props;
  /* `show: false`, not nothing. `EChart` gives an option with no `tooltip` an empty one so the
     theme's pill applies, and an empty tooltip on a gauge is still a tooltip — ECharts falls back
     to its own "name: value" and the picture grew a pill it never had (Nirav, 2026-12-13). */
  const words = tip === undefined ? SILENT : { tooltip: { formatter: () => tip } };

  if (shape === 'zones') {
    const { zones = [], min = 0, max = 100 } = props;
    const shown = Number(percent.toFixed(1));
    return (
      <EChart
        renderer={renderer}
        className="kpi-zones"
        height={KPI_SIZE.zones.height}
        style={{ width: KPI_SIZE.zones.width }}
        spoken={spokenZones(props, shown)}
        option={(p) => ({ ...zonesOption(percent, zones, min, max)(p), ...words })}
      />
    );
  }

  if (shape === 'ring') {
    return (
      <EChart
        renderer={renderer}
        className="kpi-ring"
        height={KPI_SIZE.ring.height}
        style={{ width: KPI_SIZE.ring.width }}
        spoken={spokenOf(props, Math.round(percent))}
        option={(p) => ({ ...ringOption(percent, bad)(p), ...words })}
      />
    );
  }

  /* a toned gauge reads a status, so its number keeps one decimal (96.4%) */
  const toned = tone !== undefined;
  const shown = toned ? Number(percent.toFixed(1)) : Math.round(percent);
  return (
    <EChart
      renderer={renderer}
      className="kpi-gauge"
      height={KPI_SIZE.half.height}
      style={{ width: KPI_SIZE.half.width }}
      spoken={spokenOf(props, shown)}
      option={(p) => ({ ...halfOption(shown, caption ?? '', tone, target)(p), ...words })}
    />
  );
}

/**
 * Recent readings as bars, with a base line and a threshold line in the danger colour.
 *
 * Prop for prop the chart it replaces, drawn by the engine. With a `tip` the readings get a band
 * each, so one can be hovered and walked with the arrow keys; without one the chart is a picture,
 * as the original is.
 *
 * @example
 * ```tsx
 * <KpiBars values={[56, 44, 32, 38, 26, 34]} base={22} threshold={40} />
 * ```
 */
export function KpiBars({
  values,
  base,
  threshold,
  baseLabel = 'Base',
  thresholdLabel = '2x',
  label,
  tip,
  renderer,
}: KpiBarsProps & Tipped): React.JSX.Element {
  const spoken =
    label ??
    `${String(values[values.length - 1] ?? 0)} now, ${baseLabel.toLowerCase()} ${String(base)}, ${thresholdLabel} threshold ${String(threshold)}`;
  return (
    <EChart
      renderer={renderer}
      className="kpi-bars"
      height={KPI_SIZE.bars.height}
      /* Drawn half a gap wider than it measures, and pulled back by the same — see
         `BARS_OVERHANG`. A horizontal margin never collapses, so no wrapper is needed and the
         chart still occupies exactly the 112 the original does. */
      style={{ width: KPI_SIZE.bars.width + BARS_OVERHANG, marginRight: -BARS_OVERHANG }}
      spoken={spoken}
      option={(p) => ({
        ...barsOption(values, base, threshold, baseLabel, thresholdLabel, tip)(p),
        ...(tip === undefined ? SILENT : {}),
      })}
      {...(tip === undefined ? {} : { steps: values.length, stepSeries: 0 })}
    />
  );
}
