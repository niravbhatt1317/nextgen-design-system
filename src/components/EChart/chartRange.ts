import { alpha } from './kpiOptions';
import type { ChartPalette } from './chartTheme';
import type { EChartsInstance } from './EChart.types';

/* A range picked by dragging across a bar chart, drawn with the engine's own brush: the console's
 * Events timeline (eam/ops/EventsPage.jsx) draws the same thing by hand, as a dashed rectangle
 * while dragging and a tinted one once picked, in the chart blue at 0.10 to 0.12. */

/** The picked stretch's wash: the chart blue at the original's 0.10. */
const WASH = 0.1;

/** Which axis a range runs along, and the brush that draws along it. */
const along = (horizontal: boolean) =>
  horizontal
    ? ({ brushType: 'lineY', axis: 'yAxisIndex' } as const)
    : ({ brushType: 'lineX', axis: 'xAxisIndex' } as const);

/**
 * The `brush` part of a bar chart's option, when it takes a range.
 *
 * `outOfBrush` keeps every bar its own colour: the engine's default greys out whatever the range
 * does not cover, which reads as "these bars are off" rather than "this stretch is picked".
 */
export const rangeBrush = (p: ChartPalette, horizontal: boolean): Record<string, unknown> => {
  const { brushType, axis } = along(horizontal);
  return {
    brush: {
      [axis]: 0,
      brushType,
      brushMode: 'single',
      transformable: false,
      removeOnClick: true,
      brushStyle: { color: alpha(p.info, WASH), borderColor: p.info, borderWidth: 1 },
      outOfBrush: { colorAlpha: 1 },
    },
  };
};

/** The engine's brush-end event, as far as it is read here. */
interface BrushEnd {
  areas?: { coordRange?: number[] }[];
}

/**
 * Turn the pointer into a range picker on a live chart, and hand every finished drag to `onRange`.
 *
 * Called on every `onReady`, since a theme change disposes the instance and makes a new one.
 *
 * @param chart - the live chart
 * @param horizontal - whether the categories run down the side
 * @param count - how many categories, so a drag past either end is clamped to them
 * @param onRange - handed the first and last category's index, both included
 */
export const bindRange = (
  chart: EChartsInstance,
  horizontal: boolean,
  count: number,
  onRange: (from: number, to: number) => void
): void => {
  const { brushType } = along(horizontal);
  chart.dispatchAction({
    type: 'takeGlobalCursor',
    key: 'brush',
    brushOption: { brushType, brushMode: 'single' },
  });
  chart.on('brushEnd', (event: unknown) => {
    const span = (event as BrushEnd).areas?.[0]?.coordRange;
    if (span === undefined || span.length < 2) return;
    const clamp = (v: number): number => Math.min(count - 1, Math.max(0, Math.round(v)));
    const [a = 0, b = 0] = span;
    onRange(clamp(Math.min(a, b)), clamp(Math.max(a, b)));
  });
};

/**
 * Show a range as picked, or clear it with `null`.
 *
 * @param chart - the live chart
 * @param horizontal - whether the categories run down the side
 * @param range - the first and last category's index, or `null` for none
 */
export const showRange = (
  chart: EChartsInstance,
  horizontal: boolean,
  range: readonly [number, number] | null | undefined
): void => {
  const { brushType, axis } = along(horizontal);
  chart.dispatchAction({
    type: 'brush',
    areas:
      range === null || range === undefined
        ? []
        : [{ brushType, [axis]: 0, coordRange: [...range] }],
  });
};
