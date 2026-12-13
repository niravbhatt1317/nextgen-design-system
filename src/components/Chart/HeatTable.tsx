import { forwardRef, useCallback, useId, useRef, useState } from 'react';
import { cn } from '@/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../Tooltip';
import { formatCount, shareOf } from './chartFormat';
import type { HeatTableProps } from './Chart.types';
import './chart.css';

/* how far a cell's own rate is from the whole's, as the five shades: at most half, 0.85, 1.15, 1.6 times, or more */
const STEPS = [0.5, 0.85, 1.15, 1.6];
const RAMP = [1, 2, 3, 4, 5];

/** The shade of a cell: 0 when it has none, else 1 (far better than the whole) to 5 (far worse). */
function levelOf(rate: number, base: number) {
  if (rate === 0) return 0;
  const x = rate / (base || 0.0001);
  const i = STEPS.findIndex((s) => x <= s);
  return i === -1 ? STEPS.length + 1 : i + 1;
}

/** Where the one bubble is pointing, in the wrap's own coordinates. */
interface Aim {
  /** Which cell, so the cell can say the bubble describes it while it is open. */
  key: string;
  text: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * HeatTable - groups by problems as a table of shaded cells, each shaded against the whole's rate (lighter is better,
 * darker worse), with the ramp named under it.
 *
 * Ported from the console Health's `HeatTable` ("Where the problems are", both fleets). Each cell shows its count and,
 * under it, its share of the row; a cell is a button opening its members, with a one-line hover ("Retail stores ·
 * Silent · 16 agents"); hover darkens the cell's own shade, keyboard focus rings it. A zero cell is disabled. On the
 * two darkest shades the share reads in the full ink, where the quiet grey would lose its contrast.
 *
 * **This is the one chart that stayed a table** when the rest moved onto the engine, and the reason is in its job: it
 * is read by looking DOWN a row and ACROSS a column, which is what a `<table>` is for. Real table markup gives a
 * screen reader "Retail stores, Silent, 16" from the headers alone, and gives everyone text selection and
 * find-in-page; an `<svg>` gives one label for the whole picture. The engine can draw it - `The move onto
 * ECharts / The heat table` holds the proof - and drawing it would have cost all three (Nirav, 2026-12-13).
 *
 * @example
 * ```tsx
 * <HeatTable head="Zone" countLabel="Agents" cols={['Silent', 'Over budget']} rows={[{ label: 'Retail stores',
 *   n: 1075, cells: [{ n: 16, of: 1075, fleetRate: 0.015, tip: 'Retail stores · Silent · 16 agents', onPick }] }]} />
 * ```
 */
export const HeatTable = forwardRef<HTMLDivElement, HeatTableProps>(
  ({ head, countLabel, cols, rows, className }, ref) => {
    const wrap = useRef<HTMLDivElement | null>(null);
    const [aim, setAim] = useState<Aim | null>(null);
    /* the bubble's own id, so the cell it is pointing at can name it as its description */
    const said = useId();

    /**
     * Point the one bubble at whatever the pointer or the keyboard is on.
     *
     * The alternative is a tooltip per cell, which is what this chart used to do, and it is the
     * only thing here that does not scale: at 200 rows a Radix `Root` per cell is a thousand
     * React state machines that exist so one of them might open, and measured, four fifths of the
     * render went on them. One bubble whose ANCHOR moves costs the same at any size, and keeps
     * Radix's collision flipping, its portal and the design system's own pill (Nirav,
     * 2026-12-13).
     */
    const aimAt = useCallback((target: EventTarget | null) => {
      const box = wrap.current;
      const hit = (target as HTMLElement | null)?.closest<HTMLElement>('[data-tip]') ?? null;
      if (hit === null || box === null) {
        setAim(null);
        return;
      }
      const h = hit.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      setAim({
        key: hit.dataset.cell ?? '',
        text: hit.dataset.tip ?? '',
        left: h.left - b.left + box.scrollLeft,
        top: h.top - b.top + box.scrollTop,
        width: h.width,
        height: h.height,
      });
    }, []);
    const letGo = useCallback(() => {
      setAim(null);
    }, []);

    return (
      <div ref={ref} className={cn('mdt-chart-heat-wrap', className)}>
        <TooltipProvider>
          {/* The anchor is positioned against this, and scrolls with the cells. */}
          {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions -- this div is not
              a control and never takes the interaction: every target inside it is a real
              `<button>`. It only WATCHES, so that one bubble can follow the pointer and the focus
              instead of a thousand tooltips waiting for their own turn. */}
          <div
            ref={wrap}
            className="mdt-chart-heat-aim"
            onPointerOver={(e) => {
              aimAt(e.target);
            }}
            onPointerLeave={letGo}
            onFocus={(e) => {
              aimAt(e.target);
            }}
            onBlur={letGo}
          >
            <table className="mdt-chart-heat">
              <thead>
                <tr>
                  <th>{head}</th>
                  <th>{countLabel}</th>
                  {cols.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <td>
                      {r.label}
                      {r.note ? <span className="mdt-chart-note"> {r.note}</span> : null}
                    </td>
                    <td className="mdt-chart-heat__n">{formatCount(r.n)}</td>
                    {r.cells.map((c, i) => (
                      <td
                        // eslint-disable-next-line react/no-array-index-key -- a cell is its column; the columns are fixed
                        key={i}
                        className="mdt-chart-heat__c"
                        data-level={levelOf(c.n / (c.of || 1), c.fleetRate)}
                        data-tip={c.tip}
                        data-cell={`${r.label}-${String(i)}`}
                      >
                        {/* Radix used to put an `aria-describedby` on the cell WHILE THE BUBBLE
                            WAS OPEN, because the cell was the trigger. The one bubble is anchored
                            to a span instead, so the cell says it itself — and only while it is
                            the cell being pointed at, which is what Radix did. */}
                        <button
                          type="button"
                          aria-describedby={
                            aim?.key === `${r.label}-${String(i)}` ? said : undefined
                          }
                          onClick={c.onPick}
                          disabled={!c.n}
                        >
                          {formatCount(c.n)}
                          <span>{shareOf(c.n, c.of)}%</span>
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <Tooltip instant open={aim !== null}>
              <TooltipTrigger asChild>
                <span
                  aria-hidden="true"
                  className="mdt-chart-heat-anchor"
                  style={{
                    left: aim?.left ?? 0,
                    top: aim?.top ?? 0,
                    width: aim?.width ?? 0,
                    height: aim?.height ?? 0,
                  }}
                />
              </TooltipTrigger>
              <TooltipContent side="top" maxWidth={320}>
                {/* the id goes on the TEXT, not on the bubble: Radix puts its own id on its
                    content and a cell pointing at that one would point at nothing */}
                <span id={said} className="mdt-chart-tip">
                  {aim?.text ?? ''}
                </span>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
        <div className="mdt-chart-ramp" aria-hidden="true">
          Better than the fleet{' '}
          {RAMP.map((l) => (
            <i key={l} data-level={l} />
          ))}{' '}
          Worse than the fleet
        </div>
      </div>
    );
  }
);
HeatTable.displayName = 'HeatTable';
