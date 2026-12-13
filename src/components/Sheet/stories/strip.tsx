/* One section of the drawer on its own - the title row, or the footer - at drawer width, drawn
 * by the real Sheet in a frame just tall enough for it. Story material, not library code. */
import { useLayoutEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Sheet, SheetContent } from '../Sheet';

const WIDTH = 560; // md
const BORDERS = 2; // the frame's own edge, above and below

export type StripPart = 'sheet-header' | 'sheet-footer';

/** The frame: a bare drawer (no page, no scrim) clipped to the one part it shows. */
export const Strip = ({ part, children }: { part: StripPart; children: ReactNode }) => {
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const [height, setHeight] = useState(60 + BORDERS);

  /* the frame follows the part's own height - 60 for the title row, the footer's padding and verbs */
  useLayoutEffect(() => {
    if (frame === null) return undefined;
    const ro = new ResizeObserver(() => {
      const el = frame.querySelector<HTMLElement>(`[data-slot="${part}"]`);
      if (el !== null) setHeight(el.offsetHeight + BORDERS);
    });
    ro.observe(frame);
    const el = frame.querySelector<HTMLElement>(`[data-slot="${part}"]`);
    if (el !== null) {
      setHeight(el.offsetHeight + BORDERS);
      ro.observe(el);
    }
    const late = setTimeout(() => {
      const found = frame.querySelector<HTMLElement>(`[data-slot="${part}"]`);
      if (found !== null) {
        setHeight(found.offsetHeight + BORDERS);
        ro.observe(found);
      }
    }, 300); // the portal mounts after the frame
    return () => {
      ro.disconnect();
      clearTimeout(late);
    };
  }, [frame, part]);

  return (
    <div
      ref={setFrame}
      data-strip={part}
      className="mdt-relative mdt-max-w-full mdt-overflow-hidden mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background"
      style={{ width: WIDTH, height, transform: 'translateZ(0)' }}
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
          {children}
        </SheetContent>
      </Sheet>
    </div>
  );
};
