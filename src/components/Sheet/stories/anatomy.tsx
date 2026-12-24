/* The anatomy of the Side Drawer spec: the four sections as notes on the left, and on the right
 * one drawer with every section at once, redlined - a dashed line at each part's top edge and a
 * tag beside it with the part's name and measure. Story material, not library code. */
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Badge } from '../../Badge';
import { BannerStack } from '../../BannerStack';
import { Breadcrumb } from '../../Breadcrumb';
import { Button } from '../../Button';
import { Icon } from '../../Icon';
import { IconTile } from '../../IconTile';
import { Stepper } from '../../Stepper';
import { Tabs, TabsList, TabsTrigger } from '../../Tabs';
import {
  Sheet,
  SheetBand,
  SheetBody,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '../Sheet';
import { SheetFigures } from '../SheetFigures';
import { SheetIdentity } from '../SheetParts';
import { DUMMY, KpiRow, More, Row } from './record';

const WIDTH = 560; // the figure's drawer: md
const HEIGHT = 660; // tall enough for the first body row to show under the KPI cards
const TAGS_W = 176; // the redline tags' column beside the figure
const PINK = 'mdt-text-[hsl(var(--mdt-magenta-60))]';
const LINE = 'mdt-border-[hsl(var(--mdt-magenta-60))]';

/* ── the notes ────────────────────────────────────────────────────────────────────────────── */

const NOTES: { name: string; measure: string; text: ReactNode }[] = [
  {
    name: 'Header',
    measure: '60 · 14/600 · ✕ 28 · hairline neutral-20',
    text: (
      <>
        <b>Text</b>, <b>breadcrumbs</b> («‹ | Parent › Current»), a <b>dropdown</b> (the title
        switches between siblings) or <b>breadcrumbs + dropdown</b>. Then only the ✕. The row never
        changes height.
      </>
    ),
  },
  {
    name: 'Header section',
    measure: 'mark 56 · name 16/600 · action 32 · ⋯ 32 · figures 13/500',
    text: (
      <>
        <b>Identity</b>: avatar or mark, name, a pill for state, the meta line; on the right the{' '}
        <b>one action</b> and ⋯ for every other verb. When the record has numbers, its{' '}
        <b>figures</b> sit on the identity&apos;s own grey ground, 2 or 4 segments. It all scrolls
        away with the body.
      </>
    ),
  },
  {
    name: 'Body',
    measure:
      '20 above and below · inset 20 on a record, 24 on a task · sections 22 apart on a hairline',
    text: (
      <>
        Content; tabs then content; tabs then the tab&apos;s KPI cards then content; a form; a
        stepper (its band pinned under the header). Banners sit at the top of the scroller, edge to
        edge, above the header section - one plainly, several as one stack: the worst in front with
        a rail of ticks, turns every 10 s, the fan on the shade when hovered.
      </>
    ),
  },
  {
    name: 'Footer',
    measure: '16 · hairline above',
    text: (
      <>
        Only tasks have one - forms, steppers, decisions, reviews. The escape or a status line on
        the left; the verbs on the right.
      </>
    ),
  },
];

const Notes = () => (
  <dl className="mdt-m-space-0 mdt-divide-y mdt-divide-border mdt-border-y mdt-border-border">
    {NOTES.map((n) => (
      <div
        key={n.name}
        className="mdt-grid mdt-gap-x-space-800 mdt-gap-y-space-200 mdt-py-space-500 sm:mdt-grid-cols-[180px_minmax(0,1fr)]"
      >
        <dt className="mdt-flex mdt-flex-col mdt-gap-space-100">
          <b className="mdt-text-size-heading-small mdt-font-semibold mdt-leading-600 mdt-text-foreground">
            {n.name}
          </b>
          <span className={`mdt-font-mono mdt-text-size-body-small mdt-leading-500 ${PINK}`}>
            {n.measure}
          </span>
        </dt>
        <dd className="mdt-m-space-0 mdt-text-size-body-large mdt-leading-600 mdt-text-neutral-90 [&_b]:mdt-font-semibold [&_b]:mdt-text-foreground">
          {n.text}
        </dd>
      </div>
    ))}
  </dl>
);

/* ── the figure: every section at once ────────────────────────────────────────────────────── */

const noop = (): void => undefined;

/** Every part the redlines name, in the order they sit, with the selector that finds it inside the figure. */
const PARTS: { key: string; name: string; measure: string; find: string }[] = [
  {
    key: 'header',
    name: 'Header',
    measure: '60 · text, crumbs or a dropdown · ✕',
    find: '[data-slot="sheet-header"]',
  },
  {
    key: 'band',
    name: 'Band',
    measure: 'the stepper · pinned',
    find: '[data-slot="sheet-band"]:has([data-slot="stepper"])',
  },
  {
    key: 'banners',
    name: 'Banners',
    measure: 'full-bleed · scroll away',
    find: '[data-slot="banner-stack"]',
  },
  {
    key: 'section',
    name: 'Header section',
    measure: 'identity · one action · ⋯ · its figures on the same ground',
    find: '[data-slot="sheet-identity"]',
  },
  {
    key: 'tabs',
    name: 'Tabs',
    measure: '48 · sticky in the scroller',
    find: '[data-slot="sheet-body-tabs"]',
  },
  {
    key: 'body',
    name: 'Body',
    measure:
      "the tab's KPI cards, then its content · 20 above · inset 20 on a record, 24 on a task",
    find: '[data-slot="sheet-body-content"]',
  },
  {
    key: 'footer',
    name: 'Footer',
    measure: '16 · escape left · commit right',
    find: '[data-slot="sheet-footer"]',
  },
];

const FigureDrawer = () => {
  const [tab, setTab] = useState('a');
  return (
    <>
      <SheetHeader>
        <SheetTitle>
          <Breadcrumb
            variant="drawer"
            onBack={noop}
            items={[
              { id: 'parent', label: 'Parent', onSelect: noop },
              { id: 'current', label: 'Current page' },
            ]}
          />
        </SheetTitle>
      </SheetHeader>
      <SheetBand>
        <div className="mdt-py-space-300">
          <Stepper
            layout="underline"
            current={1}
            reached={1}
            steps={[{ label: 'Step' }, { label: 'Step' }, { label: 'Step' }]}
            aria-label="Steps"
          />
        </div>
      </SheetBand>
      <SheetBody
        lead={
          <>
            <BannerStack
              items={[
                {
                  id: 'one',
                  tone: 'warning',
                  title: 'A banner',
                  description:
                    'the fact, then what it costs - full-bleed above the header section; it scrolls away.',
                },
              ]}
            />
            <SheetBand hairline={false}>
              <SheetIdentity
                className="mdt-pb-space-400 mdt-pt-space-500"
                mark={<IconTile icon={<Icon name="layers" />} tone="blue" size="xl" />}
                name="Header section"
                status={<Badge size="sm">a pill for state</Badge>}
                lines={[['mark 48', 'name 16/600', 'meta 13 faint']]}
                actions={
                  <>
                    <Button variant="outline" leftIcon={<Icon name="refresh-cw" />}>
                      One action
                    </Button>
                    <More
                      name="the record"
                      items={[
                        { id: 'a', label: 'Every other verb' },
                        { id: 'b', label: 'Lifecycle' },
                        { id: 'c', label: 'Disabled, with why', disabled: true, why: DUMMY },
                        { id: 'sep', sep: true },
                        { id: 'd', label: 'Destructive, last', danger: true },
                      ]}
                    />
                  </>
                }
              >
                <SheetFigures
                  figures={[
                    { label: 'Figure', value: 142 },
                    { label: 'Figure', value: '91 %' },
                  ]}
                />
              </SheetIdentity>
            </SheetBand>
          </>
        }
        tabs={
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList type="underline" hairline>
              <TabsTrigger value="a">Tab</TabsTrigger>
              <TabsTrigger value="b">Tab</TabsTrigger>
              <TabsTrigger value="c">Tab</TabsTrigger>
            </TabsList>
          </Tabs>
        }
        tab={tab}
      >
        <KpiRow n={3} />
        <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Row key={n} title={`Body row ${String(n)}`} />
          ))}
        </div>
      </SheetBody>
      <SheetFooter start={<Button variant="ghost">Cancel</Button>}>
        <Button>Commit</Button>
      </SheetFooter>
    </>
  );
};

interface Tag {
  key: string;
  name: string;
  measure: string;
  /** the part's top edge, in the host's (scaled) pixels */
  line: number;
  /** where the tag sits after the collision pass */
  top: number;
}

/**
 * The figure with its redlines: a bare drawer (no page, no scrim) in a 560 × 600 box, scaled to
 * the room it has, and beside it a tag per part on a dashed line at the part's top edge. The
 * tags are placed after layout and again on every resize; one that would overlap the tag before
 * it moves down.
 */
export const AnatomyFigure = () => {
  const host = useRef<HTMLDivElement | null>(null);
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [tags, setTags] = useState<Tag[]>([]);

  const place = useCallback(() => {
    const h = host.current;
    if (h === null || frame === null) return;
    const origin = h.getBoundingClientRect().top;
    const out: Tag[] = [];
    let floor = 0;
    const box = frame.getBoundingClientRect();
    for (const part of PARTS) {
      const el = frame.querySelector<HTMLElement>(part.find);
      if (el === null) continue;
      const r = el.getBoundingClientRect();
      /* only what shows: a part the scroller clips (the body's rows) is measured to the figure's edge */
      const top = Math.max(r.top, box.top);
      const bottom = Math.min(r.bottom, box.bottom);
      if (bottom <= top) continue;
      const line = top - origin;
      const tagH = 20 + 16 * Math.ceil(part.measure.length / 20); // the name, then the measure's lines
      const want = Math.max((top + bottom) / 2 - origin - tagH / 2, floor);
      out.push({ key: part.key, name: part.name, measure: part.measure, line, top: want });
      floor = want + tagH + 6;
    }
    setTags(out);
  }, [frame]);

  /* the figure keeps its 560 and scales down to the room beside the tags */
  useLayoutEffect(() => {
    const h = host.current;
    if (h === null) return undefined;
    const fit = (): void => {
      setScale(Math.min(1, (h.clientWidth - TAGS_W) / WIDTH));
      requestAnimationFrame(place);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(h);
    const late = setTimeout(place, 600); // fonts and the stack's first measure
    return () => {
      ro.disconnect();
      clearTimeout(late);
    };
  }, [place]);

  return (
    <div ref={host} className="mdt-relative mdt-w-full" style={{ height: HEIGHT * scale }}>
      <div
        ref={setFrame}
        data-figure=""
        className="mdt-relative mdt-origin-top-left mdt-overflow-hidden mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background"
        style={{ width: WIDTH, height: HEIGHT, transform: `scale(${String(scale)})` }}
      >
        <Sheet open modal={false}>
          <SheetContent
            layout="drawer"
            size="md"
            inset={24}
            container={frame}
            overlay={false}
            closeOnOutsideClick={false}
            closeOnEscape={false}
            aria-describedby={undefined}
            onOpenAutoFocus={(event) => {
              event.preventDefault();
            }}
          >
            <FigureDrawer />
          </SheetContent>
        </Sheet>
      </div>
      {tags.map((t) => (
        <div key={t.key} aria-hidden>
          <span
            className={`mdt-pointer-events-none mdt-absolute mdt-left-0 mdt-border-t mdt-border-dashed mdt-opacity-70 ${LINE}`}
            style={{ top: t.line, width: WIDTH * scale + 16 }}
          />
          <span
            className="mdt-absolute mdt-flex mdt-flex-col mdt-gap-space-050 mdt-font-mono mdt-text-size-body-small mdt-leading-400"
            style={{ top: t.top, left: WIDTH * scale + 20, width: TAGS_W - 20 }}
          >
            <b className={`mdt-font-semibold ${PINK}`}>— {t.name}</b>
            <span className="mdt-text-neutral-90">{t.measure}</span>
          </span>
        </div>
      ))}
    </div>
  );
};

/** The anatomy block: the heading, the four notes on the left, the redlined figure on the right. */
export const Anatomy = () => (
  <div className="mdt-flex mdt-flex-col mdt-gap-space-800 mdt-font-sans">
    <div className="mdt-max-w-3xl">
      <h2 className="mdt-m-space-0 mdt-text-size-display-large mdt-font-semibold mdt-leading-900 mdt-tracking-tight mdt-text-foreground">
        Four sections, top to bottom
      </h2>
      <p className="mdt-mt-space-300 mdt-text-size-heading-small mdt-leading-700 mdt-text-neutral-90">
        The header and the footer are fixed. Everything between them is one scroller: banners, the
        header section, the tab strip and the body. The tab strip sticks to the top of the scroller
        once what is above it has scrolled off.
      </p>
    </div>
    <div className="mdt-grid mdt-gap-space-1000 xl:mdt-grid-cols-[minmax(0,1fr)_760px]">
      <Notes />
      <AnatomyFigure />
    </div>
  </div>
);
