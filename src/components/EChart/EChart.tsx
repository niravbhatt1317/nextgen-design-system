import { forwardRef, useCallback, useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import {
  BarChart,
  GaugeChart,
  HeatmapChart,
  LineChart,
  PieChart,
  ScatterChart,
} from 'echarts/charts';
import {
  BrushComponent,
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
  /* The KpiCard's gauges: arcs, zones, a mark where the value sits and labels at the ends — all
     of which `KpiZones` draws by hand in SVG path arithmetic today (Nirav, 2026-12-13). */
  GaugeChart,
  GridComponent,
  /* Anything drawn beside the plot rather than from the data — a colour key, a note. Nothing
     renders without it and nothing warns, which is how the heat table's scale key came out
     blank (2026-12-11). */
  GraphicComponent,
  TooltipComponent,
  LegendComponent,
  DataZoomComponent,
  /* a bar chart's `onRange`: the pointer drags out a stretch of categories, the engine draws it */
  BrushComponent,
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
      steps,
      stepSeries = 0,
      onStep,
      className,
      style,
      ...rest
    },
    ref
  ) => {
    const host = useRef<HTMLDivElement | null>(null);
    /* where the keyboard is, and the node that says it aloud — see `steps` */
    const cursor = useRef(-1);
    const says = useRef<HTMLElement | null>(null);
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
    const chose = useRef(onStep);
    chose.current = onStep;
    const band = useRef(stepSeries);
    band.current = stepSeries;
    const paint = useRef(renderer);
    paint.current = renderer;

    /* the palette the live instance was built from, so an option FUNCTION can be re-run against
       the same colours when only the option changed */
    const colours = useRef<ChartPalette | null>(null);
    /* the width the option was last built against — see the resize observer */
    const wide = useRef(0);

    const push = useCallback((c: echarts.ECharts) => {
      const o = latest.current;
      /* what the option was last built against, so a resize that did not change the width costs a
         number compare rather than a rebuild of every axis */
      wide.current = host.current?.clientWidth ?? 0;
      const built =
        typeof o === 'function'
          ? o(colours.current ?? readPalette(document.body), wide.current)
          : o;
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
    /**
     * Say a mark aloud, in the words the pill uses.
     *
     * Read back out of the tooltip rather than rebuilt, so the sentence a screen reader hears
     * and the one on screen cannot drift apart — they are the same string.
     */
    const announce = useCallback(() => {
      const node = says.current;
      if (node === null) return;
      node.textContent = host.current?.querySelector('.mdt-echart-tip')?.textContent ?? '';
    }, []);

    /** Show the mark the cursor is on, and say it. */
    const land = useCallback(
      (at: number) => {
        cursor.current = at;
        chart.current?.dispatchAction({ type: 'showTip', seriesIndex: stepSeries, dataIndex: at });
        window.setTimeout(announce, 0);
      },
      [announce, stepSeries]
    );

    const letGo = useCallback(() => {
      cursor.current = -1;
      chart.current?.dispatchAction({ type: 'hideTip' });
      if (says.current !== null) says.current.textContent = '';
    }, []);

    /**
     * The keyboard's whole vocabulary: walk, jump to an end, choose, let go.
     *
     * Arrow keys are claimed, so the page does not scroll under a chart someone is reading.
     */
    const onKey = useCallback(
      (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (steps === undefined || steps <= 0) return;
        const last = steps - 1;
        const now = cursor.current;
        const key = e.key;
        if (key === 'Enter' || key === ' ') {
          if (now >= 0) onStep?.(now);
          e.preventDefault();
          return;
        }
        if (key === 'Escape') {
          letGo();
          return;
        }
        const next =
          key === 'ArrowRight' || key === 'ArrowDown'
            ? Math.min(last, now + 1)
            : key === 'ArrowLeft' || key === 'ArrowUp'
              ? Math.max(0, now < 0 ? 0 : now - 1)
              : key === 'Home'
                ? 0
                : key === 'End'
                  ? last
                  : -2;
        if (next === -2) return;
        e.preventDefault();
        land(next);
      },
      [land, letGo, onStep, steps]
    );

    /**
     * A node that says the mark a keyboard is on.
     *
     * Appended to the host rather than rendered, because ECharts owns that subtree and React
     * must not fight it for children. It is removed with the chart.
     */
    useEffect(() => {
      const el = host.current;
      if (el === null || steps === undefined) return undefined;
      const node = document.createElement('span');
      node.className = 'mdt-sr-only';
      node.setAttribute('aria-live', 'polite');
      el.appendChild(node);
      says.current = node;
      return () => {
        node.remove();
        says.current = null;
      };
    }, [steps]);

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
      /* A mark is CHOSEN by Enter or by a click, and both mean the same thing. Bound here rather
         than in an effect of its own because a palette change disposes the instance and makes a
         new one — anything bound to the old one goes with it. Only the step series answers: the
         real marks are `silent` so a pointer never reaches them. */
      next.on('click', (e: unknown) => {
        const hit = e as { seriesIndex?: number; dataIndex?: number };
        if (hit.seriesIndex !== band.current || hit.dataIndex === undefined) return;
        chose.current?.(hit.dataIndex);
      });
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
        const c = chart.current;
        if (c === null) return;
        c.resize({ height });
        /* A width-dependent option has to be rebuilt, not just re-laid-out: a grid edge given in
           pixels does not scale with the box. Only on a WIDTH change, and only for an option that
           is a function — a height-only change (and the resize this very call provokes) must not
           set the whole option again, which is how the class-watching MutationObserver once
           redrew itself to death. */
        if (typeof latest.current !== 'function') return;
        if ((host.current?.clientWidth ?? 0) === wide.current) return;
        push(c);
      });
      ro.observe(el);
      return () => {
        ro.disconnect();
      };
    }, [height, push]);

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
      /* eslint-disable-next-line jsx-a11y/no-static-element-interactions -- the rule wants a
         native interactive element, and a chart has none. This one carries an interactive role,
         a label, a tab stop and a full keyboard, which is what the rule is there to protect. */
      <div
        ref={setRefs}
        /* A chart nobody can act on is a picture. One with `steps` is a widget whose keys ARE
           the interaction, and `img` would lose them: a screen reader in browse mode claims the
           arrow keys before the handler sees them. `application` hands them over, and
           `aria-roledescription` keeps it announced as a chart rather than as an app. */
        role={steps === undefined ? 'img' : 'application'}
        aria-roledescription={steps === undefined ? undefined : 'chart'}
        aria-label={spoken}
        tabIndex={steps === undefined ? undefined : 0}
        onKeyDown={steps === undefined ? undefined : onKey}
        onBlur={steps === undefined ? undefined : letGo}
        className={cn('mdt-w-full', className)}
        /* `height` first, so a caller's own style ADDS to it rather than replacing it. Spread
           after, a `style` prop dropped the height entirely and the chart collapsed to nothing. */
        style={{ height, ...style }}
        {...rest}
      />
    );
  }
);

EChart.displayName = 'EChart';

export { echarts };
