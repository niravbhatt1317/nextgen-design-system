/* The stage the Side Drawer stories stand on: a mock page under the scrim with the drawer open
 * inside it at true size, scaled down only when the story column is narrower than it. Story
 * chrome, not library code - it lives beside the stories and ships to nobody. */
import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { Button } from '../../Button';
import { ConfirmDialog } from '../../ConfirmDialog';
import type { ConfirmDialogTone } from '../../ConfirmDialog';
import { Sheet, SheetContent, SHEET_SIZES } from '../Sheet';
import type { SheetInset, SheetSize } from '../Sheet.types';

/** What a drawer on the stage can ask of it. */
export interface StageApi {
  /** Closes the drawer. The stage then offers to open it again. */
  close: () => void;
  /** A quiet line at the foot of the mock page, gone after a moment. */
  toast: (text: string) => void;
  /** An "are you sure" over the drawer - a Dialog over a Sheet, the one legitimate stack. */
  confirm: (ask: StageConfirm) => void;
  /**
   * The drawer's own answer to "can this close?": return false to keep it open and ask first.
   * Pass null to clear it. Only the latest guard counts.
   */
  setGuard: (guard: (() => boolean) | null) => void;
}

export interface StageConfirm {
  title: string;
  text?: string;
  confirmLabel: string;
  tone?: ConfirmDialogTone;
  onConfirm: () => void;
}

const NOOP: StageApi = {
  close: () => undefined,
  toast: () => undefined,
  confirm: () => undefined,
  setGuard: () => undefined,
};

const StageContext = createContext<StageApi>(NOOP);

/** The stage's API from inside a drawer. Outside a stage it does nothing. */
export const useStage = (): StageApi => useContext(StageContext);

/** What a drawer is for, which settles its inset: a record is read, a task is filled in. */
export type DrawerKind = 'record' | 'task';

/**
 * The drawer frame's inset, as the console's drawers set it (read off every drawer of its eleven
 * modules, 2026-11-11): a record - a view, its tabs, its lists - keeps 20 at every width; a task -
 * a form, a stepper, a decision - takes 24, and 20 at 480.
 */
export const insetFor = (size: SheetSize, kind: DrawerKind = 'task'): SheetInset =>
  kind === 'record' || size === 'sm' ? 20 : 24;

/** The three sizes the spec keeps, as the Storybook controls show them. */
export const SIZE_PX: Record<480 | 560 | 720, SheetSize> = { 480: 'sm', 560: 'md', 720: 'lg' };

const PAGE_W = 960; // the mock page's logical width
const PAGE_MIN = 120; // how little of the page may stay beside the drawer before the stage scales
const TOAST_MS = 2600;

interface StageProps {
  /** The drawer's width from the scale. */
  size: SheetSize;
  /** @default a task's: 24, and 20 at sm - pass `insetFor(size, 'record')` for a record */
  inset?: SheetInset;
  /** The stage's logical height. @default 640 */
  height?: number;
  /** A line after the readout. */
  note?: string;
  /** The drawer's content (header, body, footer). Remounted when the drawer is opened again. */
  children: ReactNode;
}

/**
 * DrawerStage - a mock page with the drawer open inside it, at true size. The page gives way
 * first (down to 120px beside the drawer); only then does the whole stage scale, and the readout
 * says by how much.
 */
export const DrawerStage = ({
  size,
  inset = insetFor(size),
  height = 640,
  note,
  children,
}: StageProps) => {
  const host = useRef<HTMLDivElement | null>(null);
  const [stageEl, setStageEl] = useState<HTMLDivElement | null>(null);
  const [fit, setFit] = useState({ width: PAGE_W, scale: 1 });
  const [open, setOpen] = useState(true);
  const [generation, setGeneration] = useState(0);
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);
  const [ask, setAsk] = useState<StageConfirm | null>(null);
  const guard = useRef<(() => boolean) | null>(null);
  const drawerW = SHEET_SIZES[size];

  useLayoutEffect(() => {
    const el = host.current;
    if (el === null) return undefined;
    const measure = (): void => {
      const hostW = el.clientWidth - 1;
      const width = Math.max(Math.min(PAGE_W, hostW), drawerW + PAGE_MIN);
      setFit({ width, scale: Math.min(1, hostW / width) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, [drawerW]);

  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, TOAST_MS);
  }, []);

  const api = useMemo<StageApi>(
    () => ({
      close: () => {
        setOpen(false);
      },
      toast,
      confirm: (next) => {
        setAsk(next);
      },
      setGuard: (next) => {
        guard.current = next;
      },
    }),
    [toast]
  );

  /* ✕, Escape: the drawer asks first while its guard says so */
  const onOpenChange = (next: boolean): void => {
    if (next) return;
    if (guard.current !== null && !guard.current()) {
      setAsk({
        title: 'Discard unsaved changes?',
        text: 'What you changed here is not saved yet.',
        confirmLabel: 'Discard',
        tone: 'destructive',
        onConfirm: () => {
          guard.current = null;
          setOpen(false);
        },
      });
      return;
    }
    setOpen(false);
  };

  const reopen = (): void => {
    guard.current = null;
    setGeneration((g) => g + 1);
    setOpen(true);
  };

  const pct = Math.round(fit.scale * 100);

  return (
    <div className="mdt-w-full mdt-font-sans">
      <div ref={host} className="mdt-w-full" style={{ height: height * fit.scale }}>
        <div
          ref={setStageEl}
          data-stage=""
          className="mdt-relative mdt-origin-top-left mdt-overflow-hidden mdt-rounded-lg mdt-border mdt-border-border mdt-bg-neutral-10"
          style={{ width: fit.width, height, transform: `scale(${String(fit.scale)})` }}
        >
          <MockPage />
          {/* the scrim: the ink at 25% (the console's blanket token under every drawer). A press on
           * it closes the drawer, as ✕ and Escape do - through the same guard, so a dirty draft asks */}
          {open && (
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close the drawer"
              data-slot="stage-scrim"
              className="mdt-absolute mdt-inset-0 mdt-cursor-default mdt-border-0 mdt-bg-black/25 mdt-p-space-0"
              onClick={() => {
                onOpenChange(false);
              }}
            />
          )}
          <StageContext.Provider value={api}>
            <Sheet key={generation} open={open} onOpenChange={onOpenChange} modal={false}>
              <SheetContent
                layout="drawer"
                size={size}
                inset={inset}
                container={stageEl}
                closeOnOutsideClick={false}
                aria-describedby={undefined}
                onOpenAutoFocus={(event) => {
                  event.preventDefault();
                }}
                onCloseAutoFocus={(event) => {
                  event.preventDefault();
                }}
              >
                {children}
              </SheetContent>
            </Sheet>
          </StageContext.Provider>
          {!open && (
            <div className="mdt-absolute mdt-inset-0 mdt-flex mdt-items-center mdt-justify-center">
              <Button variant="outline" onClick={reopen}>
                Drawer closed · open it again
              </Button>
            </div>
          )}
          {toasts.map((t, i) => (
            <div
              key={t.id}
              role="status"
              className="mdt-absolute mdt-left-4 mdt-rounded-md mdt-bg-neutral-150 mdt-px-space-300 mdt-py-space-200 mdt-text-size-body mdt-text-background mdt-shadow-md"
              style={{ bottom: 16 + i * 44, zIndex: 60 }}
            >
              {t.text}
            </div>
          ))}
        </div>
      </div>
      <p
        className="mdt-mt-space-200 mdt-text-size-body-small mdt-text-neutral-90"
        aria-live="polite"
      >
        <b className="mdt-font-medium mdt-text-foreground">{drawerW}</b> wide · inset {inset}
        {note !== undefined && <> · {note}</>}
        {fit.scale < 0.995 && (
          <>
            {' '}
            · shown at <b className="mdt-font-medium mdt-text-foreground">{pct} %</b> of true size
          </>
        )}
      </p>
      <ConfirmDialog
        open={ask !== null}
        onOpenChange={(next) => {
          if (!next) setAsk(null);
        }}
        title={ask?.title ?? ''}
        confirmLabel={ask?.confirmLabel ?? 'Confirm'}
        tone={ask?.tone ?? 'default'}
        confirmIcon={null}
        onConfirm={() => {
          ask?.onConfirm();
          setAsk(null);
        }}
      >
        {ask?.text}
      </ConfirmDialog>
    </div>
  );
};

/** The page the drawer attends to: a rail, a title and a few lines of nothing in particular. */
const MockPage = () => (
  <div aria-hidden className="mdt-absolute mdt-inset-0 mdt-flex">
    <div className="mdt-w-14 mdt-shrink-0 mdt-border-r mdt-border-border mdt-bg-background" />
    <div className="mdt-flex mdt-min-w-0 mdt-flex-1 mdt-flex-col mdt-gap-space-300 mdt-p-space-700">
      <i className="mdt-block mdt-h-5 mdt-w-56 mdt-rounded mdt-bg-neutral-30" />
      <i className="mdt-block mdt-h-3 mdt-w-[55%] mdt-rounded mdt-bg-neutral-20" />
      {Array.from({ length: 14 }, (_, i) => (
        <i
          key={i}
          className="mdt-block mdt-h-9 mdt-rounded mdt-border mdt-border-border mdt-bg-background"
        />
      ))}
    </div>
  </div>
);
