import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { KpiBarsOld as KpiBars, KpiGaugeOld as KpiGauge } from './KpiChartsOld';
import type { KpiGaugeZone } from './KpiCard.types';

/*
 * The hand-drawn charts' own tests, which read the SVG they draw.
 *
 * They moved here with the component when `KpiGauge` and `KpiBars` went onto the engine: every
 * one of them reaches for a `.kpi-ring-fill` or a `.kpi-zones-dot` and asserts an attribute on
 * it, which is a test of THIS drawing rather than of the chart's contract. The engine versions
 * have their own, and the two drawings are held together by a pixel diff instead
 * (Nirav, 2026-12-13).
 */

describe('charts', () => {
  it('the bars describe themselves', () => {
    render(<KpiBars values={[56, 44, 32, 38, 26, 34]} base={22} threshold={40} />);
    expect(
      screen.getByRole('img', { name: '34 now, base 22, 2x threshold 40' })
    ).toBeInTheDocument();
  });

  it('the gauge is the half gauge by default', () => {
    const { container } = render(<KpiGauge percent={82} caption="capacity" />);
    const svg = screen.getByRole('img', { name: '82% capacity' });
    expect(svg).toHaveClass('kpi-gauge');
    expect(svg).toHaveAttribute('width', '104');
    expect(container.querySelector('.kpi-ring')).toBeNull();
  });
});

describe('KpiGauge shape="ring"', () => {
  it('draws the console health ring: 150 square, radius 58, a 10px rounded fill from twelve o’clock', () => {
    const { container } = render(
      <KpiGauge shape="ring" percent={50} label="Configuration health 50%" />
    );
    const svg = screen.getByRole('img', { name: 'Configuration health 50%' });
    expect(svg).toHaveClass('kpi-ring');
    expect(svg).toHaveAttribute('width', '150');
    expect(svg).toHaveAttribute('viewBox', '-5 -5 150 150');
    expect(svg).not.toHaveAttribute('data-bad');
    expect(svg).not.toHaveAttribute('data-done');
    const track = container.querySelector('.kpi-ring-track');
    expect(track).toHaveAttribute('r', '58');
    expect(track).toHaveAttribute('stroke-width', '10');
    const fill = container.querySelector('.kpi-ring-fill');
    expect(fill).toHaveAttribute('stroke-linecap', 'round');
    expect(fill).toHaveAttribute('transform', 'rotate(-90 70 70)');
    const c = 2 * Math.PI * 58;
    expect(fill).toHaveAttribute('stroke-dasharray', `${(c / 2).toFixed(1)} ${c.toFixed(1)}`);
    expect(container.querySelector('.kpi-ring-halo')).toBeNull();
    expect(container.querySelector('.kpi-ring-number')).toHaveTextContent('50%');
  });

  it('at 100% the fill is one closed circle and the thin outer ring appears', () => {
    const { container } = render(<KpiGauge shape="ring" percent={100} />);
    const svg = screen.getByRole('img', { name: '100%' });
    expect(svg).toHaveAttribute('data-done', '');
    const fill = container.querySelector('.kpi-ring-fill');
    expect(fill).not.toHaveAttribute('stroke-dasharray');
    expect(fill).not.toHaveAttribute('stroke-linecap');
    const halo = container.querySelector('.kpi-ring-halo');
    expect(halo).toHaveAttribute('r', '71');
    expect(halo).toHaveAttribute('stroke-width', '2');
  });

  it('at 0% shows only the track; bad turns the fill to the danger colour', () => {
    const { container, rerender } = render(<KpiGauge shape="ring" percent={0} />);
    expect(container.querySelector('.kpi-ring-fill')).toBeNull();
    expect(container.querySelector('.kpi-ring-track')).not.toBeNull();
    rerender(<KpiGauge shape="ring" percent={25} bad />);
    expect(screen.getByRole('img')).toHaveAttribute('data-bad', '');
  });

  it('speaks the rounded figure and draws no caption', () => {
    const { container } = render(<KpiGauge shape="ring" percent={66.6} caption="health" />);
    expect(screen.getByRole('img', { name: '67% health' })).toBeInTheDocument();
    // the ring draws no caption; it is spoken only
    expect(container.querySelectorAll('text')).toHaveLength(1);
  });
});

describe('KpiGauge tone and target (the console status gauge)', () => {
  it('a tone paints the half gauge in its status colour and keeps one decimal', () => {
    const { container } = render(<KpiGauge percent={96.44} caption="sending data" tone="warn" />);
    const svg = screen.getByRole('img', { name: '96.4% sending data' });
    expect(svg).toHaveAttribute('data-tone', 'warn');
    expect(container.querySelector('.kpi-gauge-number')).toHaveTextContent('96.4%');
    expect(container.querySelector('.kpi-gauge-tick')).toBeNull();
  });

  it('a toned gauge keeps its dot at 0% and never closes the arc at 100%', () => {
    const { container, rerender } = render(<KpiGauge percent={0} tone="crit" caption="up" />);
    const fill = () => container.querySelector('.kpi-gauge-fill');
    expect(fill()).not.toBeNull();
    expect(fill()?.getAttribute('d')).not.toBe('M8 56 A44 44 0 0 1 8.00 56.00');
    rerender(<KpiGauge percent={100} tone="good" caption="up" />);
    expect(fill()?.getAttribute('d')).not.toBe('M8 56 A44 44 0 0 1 96.00 56.00');
    rerender(<KpiGauge percent={0} caption="up" />);
    expect(fill()).toBeNull();
  });

  it('a target draws the "good at" tick across the band and says it', () => {
    const { container } = render(
      <KpiGauge percent={82} caption="capacity" tone="good" target={50} />
    );
    expect(
      screen.getByRole('img', { name: '82% capacity, good at 50% or more' })
    ).toBeInTheDocument();
    const tick = container.querySelector('.kpi-gauge-tick');
    expect(tick).toHaveAttribute('x1', '52.00');
    expect(tick).toHaveAttribute('y1', '19.00');
    expect(tick).toHaveAttribute('y2', '5.00');
    expect(tick).toHaveAttribute('stroke-width', '2');
  });

  it('a neutral gauge can carry a target too; a label overrides what is said', () => {
    render(<KpiGauge percent={40} target={80} label="Licences in use" />);
    expect(screen.getByRole('img', { name: 'Licences in use' })).not.toHaveAttribute('data-tone');
  });

  it('the ring ignores a tone and keeps its rounded figure', () => {
    render(<KpiGauge shape="ring" percent={66.6} tone="good" caption="health" />);
    expect(screen.getByRole('img', { name: '67% health' })).toBeInTheDocument();
  });
});

describe('KpiGauge shape="zones" (the console Health headline gauge)', () => {
  const ZONES = [
    { from: 90, to: 96, tone: 'crit' as const, word: 'Low' },
    { from: 96, to: 98, tone: 'warn' as const, word: 'Below target' },
    { from: 98, to: 100, tone: 'good' as const, word: 'On target' },
  ];

  it('draws on 120 × 76 shown at 104 × 62: the zones, the dot, the value, its word and the ends', () => {
    const { container } = render(
      <KpiGauge shape="zones" percent={98.46} min={90} zones={ZONES} caption="sending data" />
    );
    const svg = screen.getByRole('img', { name: '98.5% sending data: On target' });
    expect(svg).toHaveClass('kpi-zones');
    expect(svg).toHaveAttribute('width', '104');
    expect(svg).toHaveAttribute('height', '62');
    expect(svg).toHaveAttribute('viewBox', '0 6 120 71.5');
    const zones = container.querySelectorAll('.kpi-zones-zone');
    expect([...zones].map((z) => z.getAttribute('data-tone'))).toEqual(['crit', 'warn', 'good']);
    expect(zones[0]).toHaveAttribute('stroke-width', '9');
    expect(zones[0]).toHaveAttribute('d', 'M16.00 56.00 A44 44 0 0 1 73.60 14.15');
    const dot = container.querySelector('.kpi-zones-dot');
    expect(dot).toHaveAttribute('data-tone', 'good');
    expect(dot).toHaveAttribute('r', '6.5');
    expect(container.querySelector('.kpi-zones-number')).toHaveTextContent('98.5%');
    const word = container.querySelector('.kpi-zones-word');
    expect(word).toHaveTextContent('On target');
    expect(word).toHaveAttribute('data-tone', 'good');
    expect([...container.querySelectorAll('.kpi-zones-end')].map((e) => e.textContent)).toEqual([
      '90%',
      '100%',
    ]);
  });

  it('a value on a shared edge reads as the first zone that holds it; off the scale it sits at the end', () => {
    const { container, rerender } = render(
      <KpiGauge shape="zones" percent={96} min={90} zones={ZONES} caption="working normally" />
    );
    expect(screen.getByRole('img', { name: '96% working normally: Low' })).toBeInTheDocument();
    rerender(<KpiGauge shape="zones" percent={40} min={90} zones={ZONES} caption="x" />);
    expect(screen.getByRole('img', { name: '40% x: Low' })).toBeInTheDocument();
    expect(container.querySelector('.kpi-zones-dot')).toHaveAttribute('cx', '16.00');
  });

  it('starts at 0 and ends at 100 by default; without zones it is the bare dot and number', () => {
    const { container } = render(<KpiGauge shape="zones" percent={50.94} caption="on 7.4.0" />);
    expect(screen.getByRole('img', { name: '50.9% on 7.4.0' })).toBeInTheDocument();
    expect(container.querySelectorAll('.kpi-zones-zone')).toHaveLength(0);
    expect(container.querySelector('.kpi-zones-dot')).not.toHaveAttribute('data-tone');
    expect([...container.querySelectorAll('.kpi-zones-end')].map((e) => e.textContent)).toEqual([
      '0%',
      '100%',
    ]);
  });

  it('a label overrides what it says; a flat scale does not divide by zero', () => {
    const { container } = render(
      <KpiGauge shape="zones" percent={5} min={5} max={5} zones={ZONES} label="Flat" />
    );
    expect(screen.getByRole('img', { name: 'Flat' })).toBeInTheDocument();
    expect(container.querySelector('.kpi-zones-dot')).toHaveAttribute('cx', '16.00');
  });
});
