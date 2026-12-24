import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { KPI_CHART_WIDTH, KPI_FLOOR, KpiCard, formatKpiValue } from './KpiCard';
import { KpiBars, KpiGauge } from '../EChart/KpiCharts';
import { KpiStrip } from './KpiStrip';

describe('formatKpiValue', () => {
  it('rounds to one decimal with k or M, the console way', () => {
    expect(formatKpiValue(256)).toBe('256');
    expect(formatKpiValue(1204)).toBe('1.2k');
    expect(formatKpiValue(7640)).toBe('7.6k');
    expect(formatKpiValue(8200)).toBe('8.2k');
    expect(formatKpiValue(10001)).toBe('10k');
    expect(formatKpiValue(2500000)).toBe('2.5M');
  });
});

describe('KpiCard', () => {
  it('shows the label, the rounded number and the supporting line at the 174 floor', () => {
    const { container } = render(
      <KpiCard label="Total users" value={8200} hint="across all organisations" />
    );
    expect(screen.getByText('Total users')).toBeInTheDocument();
    expect(screen.getByText('8.2k')).toBeInTheDocument();
    expect(screen.getByText('across all organisations')).toBeInTheDocument();
    const card = container.firstElementChild as HTMLElement;
    expect(card.style.width).toBe(`${String(KPI_FLOOR)}px`);
    expect(card.style.minWidth).toBe(`${String(KPI_FLOOR)}px`);
    expect(card.style.maxWidth).toBe('');
    expect(card).toHaveClass('mdt-rounded-xl', 'mdt-border-neutral-30');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('carries the trend as a Badge that speaks its direction', () => {
    render(
      <KpiCard
        label="Privileged accounts"
        value={12}
        delta={{ label: '4.5%', direction: 'up', tone: 'caution' }}
      />
    );
    const chip = screen.getByLabelText('up 4.5%');
    expect(chip).toHaveTextContent('4.5%');
    expect(chip.querySelector('svg')).not.toBeNull();
  });

  it('with a chart it has no floor, starts at 270 and pins the chart to the right', () => {
    const { container } = render(
      <KpiCard
        label="Licensed users limit"
        value={8200}
        hint="10k allowed"
        chart={<KpiGauge percent={82} caption="capacity" />}
      />
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.style.width).toBe(`${String(KPI_CHART_WIDTH)}px`);
    expect(card.style.minWidth).toBe('0px');
    expect(screen.getByRole('img', { name: '82% capacity' })).toBeInTheDocument();
    expect(container.querySelector('.kpi-chart')).not.toBeNull();
  });

  it('becomes a button with the cue when given a click, and stays a plain card otherwise', async () => {
    const onClick = vi.fn();
    const { container } = render(<KpiCard label="Pending invites" value={11} onClick={onClick} />);
    const button = screen.getByRole('button', { name: /Pending invites/ });
    expect(button).toHaveClass('kpi-btn');
    expect(container.querySelector('.kpi-gear')).not.toBeNull();
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('as a group it is one named surface with a segment per metric, the sum of their floors wide', () => {
    const { container } = render(
      <KpiCard
        label="Invitations"
        items={[
          { label: 'Pending invites', value: 11 },
          { label: 'Active invitation links', value: 4 },
          { label: 'Licensed users limit', value: 8200, chart: <KpiGauge percent={82} /> },
        ]}
      />
    );
    const group = screen.getByRole('group', { name: 'Invitations' });
    expect(container.querySelectorAll('.kpi-seg')).toHaveLength(3);
    expect(group.style.width).toBe(`${String(KPI_FLOOR * 2 + KPI_CHART_WIDTH)}px`);
    expect(group.style.minWidth).toBe(`${String(KPI_FLOOR * 2)}px`);
    expect(group.style.getPropertyValue('--kpi-grow')).toBe('3');
  });

  it('lets each segment carry its own click', async () => {
    const first = vi.fn();
    render(
      <KpiCard
        items={[
          { label: 'Pending invites', value: 11, onClick: first },
          { label: 'Expired links', value: 2 },
        ]}
      />
    );
    expect(screen.getAllByRole('button')).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: /Pending invites/ }));
    expect(first).toHaveBeenCalledTimes(1);
  });
});

/* Pranjal, 2026-10-15, on the two-column settings pages: "use smaller text so that it doesnt get that much
 * attention just enough to show its there". */
describe('KpiCard size', () => {
  const card = (container: HTMLElement) => container.firstElementChild as HTMLElement;

  it('draws the 24px figure by default', () => {
    const { container } = render(<KpiCard label="Total users" value={8200} />);
    expect(card(container)).toHaveAttribute('data-size', 'md');
    expect(screen.getByText('8.2k')).toHaveClass('mdt-text-size-display', 'mdt-font-medium');
    expect(screen.getByText('8.2k')).not.toHaveClass(
      'mdt-text-size-heading-small',
      'mdt-font-semibold'
    );
  });

  it('sm steps the number down to 16/24 at 600 and leaves the label and hint alone', () => {
    const { container } = render(
      <KpiCard size="sm" label="Sites" value={12} hint="across three regions" />
    );
    expect(card(container)).toHaveAttribute('data-size', 'sm');
    const value = screen.getByText('12');
    expect(value).toHaveClass(
      'kpi-value',
      'mdt-text-size-heading-small',
      'mdt-leading-600',
      'mdt-font-semibold'
    );
    expect(value).not.toHaveClass('mdt-text-size-display', 'mdt-font-medium');
    expect(screen.getByText('Sites')).toHaveClass('mdt-text-size-body-small');
    expect(screen.getByText('across three regions')).toHaveClass('mdt-text-size-body-small');
  });

  it('sm reaches every segment of a group', () => {
    render(
      <KpiCard
        size="sm"
        label="Structure"
        items={[
          { label: 'Sites', value: 12 },
          { label: 'Departments', value: 48 },
        ]}
      />
    );
    expect(screen.getByRole('group', { name: 'Structure' })).toHaveAttribute('data-size', 'sm');
    expect(screen.getByText('12')).toHaveClass('mdt-text-size-heading-small');
    expect(screen.getByText('48')).toHaveClass('mdt-text-size-heading-small');
  });

  it('a card holding a chart keeps the 24px figure, on every segment', () => {
    const { container } = render(
      <KpiCard
        size="sm"
        label="Capacity"
        items={[
          { label: 'Active users', value: 7640 },
          { label: 'Licensed', value: 8200, chart: <KpiGauge percent={82} caption="capacity" /> },
        ]}
      />
    );
    expect(card(container)).toHaveAttribute('data-size', 'md');
    expect(screen.getByText('7.6k')).toHaveClass('mdt-text-size-display');
    expect(screen.getByText('8.2k')).toHaveClass('mdt-text-size-display');
  });
});

/* Ronak, 2026-10-27: the drawers' grey facts card as a variant of the library card, not a hand-styled one. */
describe('KpiCard variant', () => {
  const card = (container: HTMLElement) => container.firstElementChild as HTMLElement;

  it('is outlined by default: the card ground inside the neutral-30 hairline', () => {
    const { container } = render(<KpiCard label="Total users" value={8200} />);
    expect(card(container)).toHaveAttribute('data-variant', 'outlined');
    expect(card(container)).toHaveClass('mdt-border', 'mdt-border-neutral-30', 'mdt-bg-card');
    expect(card(container)).not.toHaveClass('mdt-bg-neutral-10');
  });

  it('filled draws the neutral-10 ground with no edge and keeps the corners and the floor', () => {
    const { container } = render(
      <KpiCard variant="filled" label="Total users" value={8200} hint="across all organisations" />
    );
    const c = card(container);
    expect(c).toHaveAttribute('data-variant', 'filled');
    expect(c).toHaveClass('mdt-bg-neutral-10', 'mdt-border-0', 'mdt-rounded-xl');
    expect(c).not.toHaveClass('mdt-border-neutral-30', 'mdt-bg-card');
    expect(c.style.minWidth).toBe(`${String(KPI_FLOOR)}px`);
    expect(screen.getByText('8.2k')).toHaveClass('mdt-text-size-display');
  });

  it('filled reaches a group, and a clickable segment keeps its switch', async () => {
    const onClick = vi.fn();
    const { container } = render(
      <KpiCard
        variant="filled"
        label="Yield"
        items={[
          { label: 'Targets', value: 1180, onClick },
          { label: 'Discovered', value: 402 },
        ]}
      />
    );
    expect(screen.getByRole('group', { name: 'Yield' })).toHaveAttribute('data-variant', 'filled');
    expect(container.querySelectorAll('.kpi-seg')).toHaveLength(2);
    await userEvent.click(screen.getByRole('button', { name: /Targets/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

/* Pranjal, 2026-09-30: "why is there this empty space in the kpi card in the bottom"; Ronak, 2026-10-17: four text
 * segments stood 696 wide in a 680 drawer. The console's adapter sized these from outside; the card does it now. */
describe('KpiCard text segment', () => {
  const line = (text: string) => <span>{text}</span>;

  it('a node with nothing else on the segment drops the 98 floor and the 174 width floor', () => {
    const { container } = render(
      <KpiCard
        variant="filled"
        label="Facts"
        items={[
          { label: 'Type', value: line('SNMP v2c') },
          { label: 'Status', value: line('Active') },
        ]}
      />
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.style.minWidth).toBe('0px');
    expect(card.style.width).toBe(`${String(KPI_FLOOR * 2)}px`);
    const segs = [...container.querySelectorAll<HTMLElement>('.kpi-seg')];
    expect(segs).toHaveLength(2);
    for (const s of segs) {
      expect(s).not.toHaveClass('mdt-min-h-[98px]');
      expect(s.style.minWidth).toBe('0px');
    }
  });

  it('a number, a string, or a hint keeps both floors, so rows still line up', () => {
    const { container } = render(
      <KpiCard
        items={[
          { label: 'Targets', value: 1180 },
          { label: 'Coverage', value: '34%' },
          { label: 'Type', value: line('SNMP v2c'), hint: 'read-only' },
        ]}
      />
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.style.minWidth).toBe(`${String(KPI_FLOOR * 3)}px`);
    for (const s of container.querySelectorAll('.kpi-seg')) {
      expect(s).toHaveClass('mdt-min-h-[98px]');
    }
  });

  it('a single text card has no floor either', () => {
    const { container } = render(<KpiCard label="Type" value={line('SNMP v2c')} />);
    const card = container.firstElementChild as HTMLElement;
    expect(card.style.minWidth).toBe('0px');
    expect(container.querySelector('.kpi-seg')).not.toHaveClass('mdt-min-h-[98px]');
  });
});

describe('KpiStrip', () => {
  it('is a named, keyboard-reachable row that bleeds through the page inset', () => {
    render(
      <KpiStrip label="Key figures" inset={32} gap={16}>
        <KpiCard label="Total users" value={8200} />
      </KpiStrip>
    );
    const strip = screen.getByRole('region', { name: 'Key figures' });
    expect(strip).toHaveAttribute('tabindex', '0');
    expect(strip.style.marginInline).toBe('-32px');
    expect(strip.style.paddingInline).toBe('32px');
    expect(strip.style.gap).toBe('16px');
    expect(strip).not.toHaveClass('kpi-strip-snap');
  });

  it('can snap to cards', () => {
    render(
      <KpiStrip label="Key figures" snap>
        <KpiCard label="Total users" value={8200} />
      </KpiStrip>
    );
    expect(screen.getByRole('region', { name: 'Key figures' })).toHaveClass('kpi-strip-snap');
  });
});
