import { forwardRef, useCallback, useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import { BarChart, HeatmapChart, LineChart, PieChart, ScatterChart } from 'echarts/charts';
import {
  DataZoomComponent,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components';
import { CanvasRenderer, SVGRenderer } from 'echarts/renderers';
import { cn } from '@/utils';
import './echart.css';
import { buildTheme, readPalette, withHover } from './chartTheme';
import { HEADROOM, withHeadroom } from './chartScale';
import type { ChartPalette } from './chartTheme';
import type { EChartProps } from './EChart.types';

/* The chart types and pieces registered for consumers. ECharts is modular on purpose — registering
   everything would pull the whole library into every bundle that imports one bar chart. This is the
   set the design system draws with; `echarts` is re-exported so an app can `use()` more. */
echarts.use([
  LineChart,
  BarChart,
  PieChart,
  ScatterChart,
  HeatmapChart,
  GridComponent,
  /* Anything drawn beside the plot rather than from the data — a colour key, a note. Nothing
     renders without it and nothing warns, which is how the heat table's scale key came out
     blank (2026-12-11). */
  GraphicComponent,
  TooltipComponent,
  LegendComponent,
  DataZoomComponent,
  MarkLineComponent,
  VisualMapComponent,
  /* Both, so `renderer` can be a prop rather than an edit. SVG is the default here (see the prop's
     own note for why); canvas is what ECharts itself defaults to and what a chart with thousands
     of marks wants. Neither lets the page's font be inherited — ECharts measures text itself
     whichever one runs, which is why the theme has to name a real stack. */
  SVGRenderer,
  CanvasRenderer,
]);

const DEFAULT_HEIGHT = 260;

/**
 * EChart - an ECharts chart wearing the design system's colours, redrawn when the theme changes.
 *
 * Takes a plain ECharts option and supplies everything the design system owns: the eight series
 * colours in token order, the recessive grid and axes, the tooltip surface, and the mark specs.
 * It watches `data-theme` and `data-chart-theme`, so a chart repaints when the page switches
 * theme without the caller passing anything.
 *
 * **The parent must have a width.** Height is yours to set; width always comes from the box this
 * sits in, so a shrink-to-fit parent — an inline-block, a centring wrapper, a flex item left at
 * `auto` — resolves to zero and the chart draws nothing, silently. Give the parent a width, or
 * let it be an ordinary block.
 *
 * @example
 * ```tsx
 * <EChart
 *   spoken="Response time for three services over twelve hours"
 *   option={{ xAxis: { type: 'time' }, yAxis: { type: 'value' }, series }}
 * />
 * ```
 */
export const EChart = forwardRef<HTMLDivElement, EChartProps>(
  (
    {
      option,
      height = DEFAULT_HEIGHT,
      spoken,
      replaceMerge = false,
      headroom = HEADROOM,
      onReady,
      renderer = 'svg',
      className,
      ...rest
    },
    ref
  ) => {
    const host = useRef<HTMLDivElement | null>(null);
    const chart = useRef<echarts.ECharts | null>(null);
    /* what the palette looked like when the live instance was built, so a mutation that changed
       no colour costs a string compare instead of a dispose-and-rebuild */
    const painted = useRef<string>('');

    /* the repo's own two-ref pattern (see InputAction): keep our handle AND honour the caller's */
    const setRefs = (node: HTMLDivElement | null): void => {
      host.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    };

    /* the latest option, without making every redraw depend on its identity — a caller passing a
       fresh object literal each render is normal, and must not rebuild the engine */
    const latest = useRef(option);
    latest.current = option;
    const replace = useRef(replaceMerge);
    replace.current = replaceMerge;
    const air = useRef(headroom);
    air.current = headroom;
    const ready = useRef(onReady);
    ready.current = onReady;
    const paint = useRef(renderer);
    paint.current = renderer;

    /* the palette the live instance was built from, so an option FUNCTION can be re-run against
       the same colours when only the option changed */
    const colours = useRef<ChartPalette | null>(null);

    const push = useCallback((c: echarts.ECharts) => {
      const o = latest.current;
      const built = typeof o === 'function' ? o(colours.current ?? readPalette(document.body)) : o;
      const resolved = withHover(withHeadroom(built, air.current));
      if (replace.current) c.setOption(resolved, { replaceMerge: 'series' });
      else c.setOption(resolved);
    }, []);

    /**
     * Build the instance, or leave it alone if nothing about the palette moved.
     *
     * ECharts bakes its theme in at init, so a theme change means a new instance on the same
     * element — there is no setTheme. The guard matters more than it looks: this runs from a
     * MutationObserver, and rebuilding unconditionally would redraw in response to its own redraw.
     */
    const mount = useCallback(() => {
      const el = host.current;
      if (el === null) return;
      const palette = readPalette(el);
      const sig = `${renderer}|${JSON.stringify(palette)}`;
      if (chart.current !== null && sig === painted.current) return;
      painted.current = sig;
      colours.current = palette;
      chart.current?.dispose();
      const next = echarts.init(el, buildTheme(palette), { renderer: paint.current });
      push(next);
      chart.current = next;
      /* after the option, so whatever binds here sees a chart that already has its data */
      ready.current?.(next);
    }, [push, renderer]);

    useEffect(() => {
      mount();
      return () => {
        chart.current?.dispose();
        chart.current = null;
        painted.current = '';
      };
    }, [mount]);

    /* A new option is an update, not a rebuild — that is what setOption is for. Skipped on the
       first run, because `mount` has just pushed this very option and a second push would redraw
       the chart it had only finished drawing. */
    const settled = useRef(false);
    useEffect(() => {
      if (!settled.current) {
        settled.current = true;
        return;
      }
      if (chart.current !== null) push(chart.current);
    }, [option, replaceMerge, headroom, push]);

    /* The box can change width without the window resizing — a drawer opening, a column splitting. */
    useEffect(() => {
      const el = host.current;
      if (el === null || typeof ResizeObserver === 'undefined') return undefined;
      const ro = new ResizeObserver(() => {
        chart.current?.resize({ height });
      });
      ro.observe(el);
      return () => {
        ro.disconnect();
      };
    }, [height]);

    /* Either attribute can sit on any ancestor, so watch the tree rather than guess which one.
       ONLY these two attributes: an earlier version also watched `class`, and because ECharts
       writes classes onto the nodes it draws, every redraw triggered the next one until the tab
       died. The palette guard in `mount` is the second line of defence against exactly that. */
    useEffect(() => {
      if (typeof MutationObserver === 'undefined') return undefined;
      const mo = new MutationObserver(() => {
        mount();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme', 'data-chart-theme'],
        subtree: true,
      });
      return () => {
        mo.disconnect();
      };
    }, [mount]);

    return (
      <div
        ref={setRefs}
        role="img"
        aria-label={spoken}
        className={cn('mdt-w-full', className)}
        style={{ height }}
        {...rest}
      />
    );
  }
);

EChart.displayName = 'EChart';

export { echarts };
