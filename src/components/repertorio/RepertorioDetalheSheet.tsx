import * as Dialog from '@radix-ui/react-dialog';
import { RotateCcw, X } from 'lucide-react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from 'motion/react';
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { RepertorioDetalhe } from '@/components/repertorio/RepertorioDetalhe';
import { ConvitePro } from '@/components/planos/ConvitePro';
import { Button } from '@/components/ui/Button';
import { useSheetVisibility } from '@/components/layout/SheetState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useRepertorio } from '@/hooks/useRepertorios';
import { ApiError, recursoProDoErro } from '@/lib/api';
import {
  caminhoListaRepertorio,
  detalheRepertorioAberto,
  progressoDoSheet,
} from '@/lib/repertorioDialog';
import {
  recentVelocity,
  reducedMotionFade,
  rubberband,
  shouldDismissSheet,
  springMove,
  springSnap,
  type PositionSample,
} from '@/lib/motion';

export function RepertorioDetalheSheet({
  codigo,
  query,
  openerRef,
}: {
  codigo: string | undefined;
  query: string;
  openerRef: RefObject<HTMLElement | null>;
}) {
  const navigate = useNavigate();
  const detalhe = useRepertorio(codigo);
  const [dismissal, setDismissal] = useState({ codigo, closing: false });
  const closing = dismissal.codigo === codigo && dismissal.closing;
  const open = detalheRepertorioAberto(codigo);
  useSheetVisibility('repertorio-detail', open);
  const fechar = useCallback(() => {
    void navigate(caminhoListaRepertorio(query), {
      preventScrollReset: true,
    });
  }, [navigate, query]);
  const notFound =
    detalhe.error instanceof ApiError && detalhe.error.status === 404;
  const bloqueado = recursoProDoErro(detalhe.error) === 'REPERTORIO_COMPLETO';
  const conteudo = detalhe.isLoading ? (
    <DetalheSkeleton />
  ) : bloqueado ? (
    <ConvitePro recurso="REPERTORIO_COMPLETO" variante="sheet" />
  ) : detalhe.isError ? (
    <EstadoErro
      notFound={notFound}
      onBack={fechar}
      onRetry={() => void detalhe.refetch()}
    />
  ) : detalhe.data ? (
    <RepertorioDetalhe repertorio={detalhe.data} />
  ) : null;

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(open) => !open && setDismissal({ codigo, closing: true })}
    >
      <Dialog.Portal>
        <RepertorioDialogFrame
          title={detalhe.data?.nome ?? 'Detalhes do repertório'}
          openerRef={openerRef}
          closing={closing}
          onExitComplete={fechar}
        >
          {conteudo}
        </RepertorioDialogFrame>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function RepertorioDialogFrame({
  title,
  openerRef,
  children,
  closing = false,
  onExitComplete,
}: {
  title: string;
  openerRef: RefObject<HTMLElement | null>;
  children?: ReactNode;
  closing?: boolean;
  onExitComplete?: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationPlaybackControls | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startY: number;
    startOffset: number;
    fromContent: boolean;
    active: boolean;
    samples: PositionSample[];
  } | null>(null);
  const reduceMotion = useReducedMotion();
  const [desktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 641,
  );
  const [moving, setMoving] = useState(true);
  const y = useMotionValue(0);
  const scrimOpacity = useTransform(
    y,
    (offset) =>
      0.6 * (1 - progressoDoSheet(offset, panelRef.current?.offsetHeight ?? 1)),
  );

  const finishMovement = useCallback(() => {
    animationRef.current = null;
    setMoving(false);
  }, []);

  const animateMobile = useCallback(
    (
      target: number,
      transition: typeof springMove | typeof springSnap,
      velocity = 0,
      onComplete?: () => void,
    ) => {
      animationRef.current?.stop();
      setMoving(true);
      animationRef.current = animate(y, target, {
        ...transition,
        velocity,
        onComplete: () => {
          finishMovement();
          onComplete?.();
        },
      });
    },
    [finishMovement, y],
  );

  useLayoutEffect(() => {
    if (desktop) return;
    const height = panelRef.current?.offsetHeight ?? window.innerHeight;

    if (closing) {
      if (reduceMotion) {
        y.set(0);
        setMoving(false);
        return;
      }
      animateMobile(height + 24, springMove, 0, onExitComplete);
      return () => animationRef.current?.stop();
    }

    if (reduceMotion) {
      y.set(0);
      setMoving(false);
      return;
    }

    y.set(height);
    animateMobile(0, springMove);
    return () => animationRef.current?.stop();
  }, [animateMobile, closing, desktop, onExitComplete, reduceMotion, y]);

  function beginDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (desktop || event.button !== 0 || closing) return;
    const target = event.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select')) return;

    const fromHeader = Boolean(target.closest('[data-sheet-drag-header]'));
    const fromContent = Boolean(scrollRef.current?.contains(target));
    if (!fromHeader && !fromContent) return;
    if (fromContent && (scrollRef.current?.scrollTop ?? 0) > 0) return;

    animationRef.current?.stop();
    setMoving(true);
    const now = performance.now();
    dragRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startOffset: y.get(),
      fromContent,
      active: fromHeader,
      samples: [{ position: y.get(), time: now }],
    };
    if (fromHeader) event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const delta = event.clientY - drag.startY;

    if (!drag.active) {
      if (drag.fromContent && delta <= 3) return;
      if ((scrollRef.current?.scrollTop ?? 0) > 0) {
        dragRef.current = null;
        finishMovement();
        return;
      }
      drag.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    event.preventDefault();
    const height = panelRef.current?.offsetHeight ?? 0;
    const rawOffset = drag.startOffset + delta;
    const offset =
      rawOffset < 0
        ? reduceMotion
          ? 0
          : rubberband(rawOffset, height)
        : rawOffset;
    y.set(offset);
    drag.samples.push({ position: offset, time: performance.now() });
    if (drag.samples.length > 8) drag.samples.shift();
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (!drag.active) {
      finishMovement();
      return;
    }

    const height = panelRef.current?.offsetHeight ?? 0;
    const offset = y.get();
    const velocity = recentVelocity(drag.samples, performance.now());
    const dismiss = shouldDismissSheet(offset, velocity, height);

    if (reduceMotion) {
      y.set(dismiss ? height : 0);
      finishMovement();
      if (dismiss) onExitComplete?.();
      return;
    }

    if (dismiss) {
      animateMobile(height + 24, springMove, velocity, onExitComplete);
    } else {
      animateMobile(0, springSnap, velocity);
    }
  }

  return (
    <>
      <Dialog.Overlay asChild>
        <motion.div
          data-testid="repertorio-overlay"
          className="fixed inset-0 z-40 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: closing ? 0 : desktop ? 0.6 : undefined }}
          style={desktop ? undefined : { opacity: scrimOpacity }}
          transition={reduceMotion ? reducedMotionFade : { duration: 0.18 }}
        />
      </Dialog.Overlay>
      <Dialog.Content
        asChild
        aria-modal="true"
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          if (!openerRef.current) return;
          event.preventDefault();
          openerRef.current.focus({ preventScroll: true });
        }}
      >
        <motion.div
          ref={panelRef}
          onPointerDown={beginDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          initial={
            desktop
              ? reduceMotion
                ? { opacity: 0 }
                : { x: '100%' }
              : reduceMotion
                ? { opacity: 0 }
                : false
          }
          animate={
            desktop
              ? reduceMotion
                ? { opacity: closing ? 0 : 1 }
                : { x: closing ? '100%' : 0 }
              : reduceMotion
                ? { opacity: closing ? 0 : 1 }
                : { opacity: 1 }
          }
          transition={reduceMotion ? reducedMotionFade : springMove}
          onAnimationComplete={() => {
            if (desktop) {
              setMoving(false);
              if (closing) onExitComplete?.();
            } else if (reduceMotion && closing) {
              onExitComplete?.();
            }
          }}
          className={`repertorio-panel border-control fixed inset-x-0 bottom-0 z-50 flex max-h-[min(88dvh,760px)] w-full flex-col overflow-hidden rounded-t-[28px] border-t outline-none min-[641px]:inset-y-0 min-[641px]:right-0 min-[641px]:bottom-auto min-[641px]:left-auto min-[641px]:max-h-none min-[641px]:w-[460px] min-[641px]:rounded-none min-[641px]:border-t-0 min-[641px]:border-l ${moving ? 'bg-[rgb(18_19_27_/_0.96)]' : 'glass-strong'}`}
          style={desktop ? undefined : { y }}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <div
            data-sheet-drag-header
            className="relative flex shrink-0 touch-none justify-end px-5 pt-4 pb-2 min-[641px]:px-8 min-[641px]:pt-7 min-[641px]:pb-4"
          >
            <span
              aria-hidden="true"
              className="bg-text-3/60 absolute top-2 left-1/2 h-[5px] w-10 -translate-x-1/2 rounded-full min-[641px]:hidden"
            />
            <Dialog.Close
              className="focus-ring bg-control text-text-2 hover:text-text flex size-11 shrink-0 items-center justify-center rounded-full transition-colors"
              aria-label="Fechar"
            >
              <X size={19} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div
            ref={scrollRef}
            className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-5 pb-[calc(24px+env(safe-area-inset-bottom))] min-[641px]:px-8 min-[641px]:pb-7"
          >
            {children}
          </div>
        </motion.div>
      </Dialog.Content>
    </>
  );
}

function EstadoErro({
  notFound,
  onBack,
  onRetry,
}: {
  notFound: boolean;
  onBack: () => void;
  onRetry: () => void;
}) {
  return (
    <div className="py-10 text-center">
      <h2 className="text-text text-lg font-normal">
        {notFound
          ? 'Repertório não encontrado.'
          : 'Não foi possível carregar o repertório.'}
      </h2>
      <Button
        className="mt-5"
        variant="secondary"
        onClick={notFound ? onBack : onRetry}
      >
        {notFound ? (
          'Voltar ao repertório'
        ) : (
          <>
            <RotateCcw size={16} aria-hidden="true" /> Tentar novamente
          </>
        )}
      </Button>
    </div>
  );
}

function DetalheSkeleton() {
  return (
    <div role="status" aria-label="Carregando repertório" className="space-y-4">
      <Skeleton className="h-4 w-36" />
      <Skeleton className="h-8 w-4/5" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-24 w-full" />
      <span className="sr-only">Carregando repertório…</span>
    </div>
  );
}
