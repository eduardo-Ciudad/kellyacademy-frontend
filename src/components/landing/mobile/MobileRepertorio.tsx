import { useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  EIXOS,
  FICHAS,
  type FichaRepertorio,
} from '@/components/landing/data/repertorioDestaque';
import { LANDING_PROOF_STATS } from '@/components/landing/data/landingProof';
import { useOverlayLock } from '@/components/landing/hooks/overlayStore';
import { MobileReveal } from './MobileReveal';

const SWIPE_THRESHOLD = 45;

function Ficha({ ficha }: { ficha: FichaRepertorio }) {
  const complementary = [
    ['Como usar', ficha.comoUsar],
    ['Exemplo de aplicação', ficha.exemplo],
    ['O que evitar', ficha.evite],
    ['Lembre na prova', ficha.lembre],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <article className="mobile-repertorio-front">
      <div className="mobile-repertorio-ficha-head">
        <span className="mobile-repertorio-type">{ficha.typeLabel}</span>
        <span className="mobile-repertorio-axis">{ficha.eixo}</span>
      </div>
      <h3 className="mobile-repertorio-ficha-title">{ficha.nome}</h3>
      {ficha.subtitulo ? (
        <p className="mobile-repertorio-subtitle">{ficha.subtitulo}</p>
      ) : null}
      <div className="mobile-repertorio-idea">
        <span className="mobile-repertorio-meta">Ideia central</span>
        <p>{ficha.ideiaCentral}</p>
      </div>
      {complementary.length > 0 ? (
        <details className="mobile-repertorio-details">
          <summary>Ver orientações de uso</summary>
          <div className="mobile-repertorio-details-body">
            {complementary.map(([label, value]) => (
              <p key={label}>
                <strong>{label}.</strong> {value}
              </p>
            ))}
          </div>
        </details>
      ) : null}
    </article>
  );
}

export function MobileRepertorio() {
  const [axis, setAxis] = useState('Todos');
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const filteredFichas =
    axis === 'Todos' ? FICHAS : FICHAS.filter((ficha) => ficha.eixo === axis);
  const activeFicha = filteredFichas[activeIndex];

  useOverlayLock('repertorio-sheet', open);

  const selectAxis = (nextAxis: string) => {
    setAxis(nextAxis);
    setActiveIndex(0);
    setOpen(false);
  };

  const changeFicha = (delta: number) => {
    if (filteredFichas.length < 2) return;
    setActiveIndex(
      (current) =>
        (current + delta + filteredFichas.length) % filteredFichas.length,
    );
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || filteredFichas.length < 2) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.4) {
      changeFicha(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="repertorio"
      className="mobile-repertorio-section"
      aria-labelledby="mobile-repertorio-title"
    >
      <MobileReveal>
        <p className="mobile-repertorio-eyebrow">Repertório</p>
        <h2 id="mobile-repertorio-title" className="mobile-repertorio-title">
          Repertório que você sabe usar.
          <br />
          <span>Não só decorar.</span>
        </h2>
        <p className="mobile-repertorio-lead">
          Pensadores, leis, dados e obras, com a ideia central e como usar na
          prova.
        </p>

        <div className="mobile-repertorio-stats" aria-label="Indicadores do acervo">
          {LANDING_PROOF_STATS.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <div
          className="mobile-repertorio-archive"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStart.current = null;
          }}
        >
          <div className="mobile-repertorio-back mobile-repertorio-back-one" aria-hidden="true">
            <span>{LANDING_PROOF_STATS[1].value} / PROBLEMAS</span>
            <strong>Ideias que se conectam.</strong>
          </div>
          <div className="mobile-repertorio-back mobile-repertorio-back-two" aria-hidden="true">
            <span>{LANDING_PROOF_STATS[0].value} / ACERVO</span>
            <strong>Um eixo de cada vez.</strong>
          </div>
          {activeFicha ? (
            <Ficha key={activeFicha.nome} ficha={activeFicha} />
          ) : (
            <div className="mobile-repertorio-empty" role="status">
              <strong>Nenhum repertório neste eixo.</strong>
              <p>Escolha outro eixo ou volte para a visão geral.</p>
              <button type="button" onClick={() => selectAxis('Todos')}>
                Ver todos os eixos
              </button>
            </div>
          )}
        </div>

        <div className="mobile-repertorio-controls" aria-live="polite">
          <button
            type="button"
            className="mobile-repertorio-arrow focus-ring"
            aria-label="Referência anterior"
            onClick={() => changeFicha(-1)}
            disabled={filteredFichas.length < 2}
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <div
            className="mobile-repertorio-indicators"
            role="tablist"
            aria-label="Referências do eixo selecionado"
          >
            {filteredFichas.map((ficha, index) => (
              <button
                key={ficha.nome}
                type="button"
                role="tab"
                aria-label={`Referência ${index + 1}`}
                aria-selected={index === activeIndex}
                tabIndex={index === activeIndex ? 0 : -1}
                className="mobile-repertorio-indicator focus-ring"
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    changeFicha(1);
                  } else if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    changeFicha(-1);
                  } else if (event.key === 'Home') {
                    event.preventDefault();
                    setActiveIndex(0);
                  } else if (event.key === 'End') {
                    event.preventDefault();
                    setActiveIndex(filteredFichas.length - 1);
                  }
                }}
              >
                <i aria-hidden="true" />
              </button>
            ))}
            {filteredFichas.length === 0 ? (
              <span className="mobile-repertorio-count">00 / 00</span>
            ) : (
              <span className="mobile-repertorio-count">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredFichas.length).padStart(2, '0')}
              </span>
            )}
          </div>
          <button
            type="button"
            className="mobile-repertorio-arrow focus-ring"
            aria-label="Próxima referência"
            onClick={() => changeFicha(1)}
            disabled={filteredFichas.length < 2}
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>

        <div className="mobile-repertorio-actions">
          <Link to="/criar-conta" className="mobile-repertorio-cta focus-ring">
            Explorar repertório <ChevronRight size={17} aria-hidden="true" />
          </Link>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button type="button" className="mobile-repertorio-filter focus-ring">
                Filtrar por eixo
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-40 bg-black/65" />
              <Dialog.Content className="mobile-repertorio-sheet fixed inset-x-0 bottom-0 z-50 max-h-[75vh] overflow-y-auto outline-none">
                <div className="mobile-repertorio-sheet-handle" />
                <div className="mobile-repertorio-sheet-head">
                  <Dialog.Title>Filtrar por eixo</Dialog.Title>
                  <Dialog.Close asChild>
                    <button type="button" className="focus-ring">
                      Fechar
                    </button>
                  </Dialog.Close>
                </div>
                <div className="mobile-repertorio-axis-options">
                  <AxisOption axis="Todos" selected={axis === 'Todos'} onSelect={() => selectAxis('Todos')} />
                  {EIXOS.map((item) => (
                    <AxisOption key={item} axis={item} selected={axis === item} onSelect={() => selectAxis(item)} />
                  ))}
                </div>
                <Dialog.Description className="sr-only">
                  Escolha um eixo para atualizar as referências disponíveis.
                </Dialog.Description>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </MobileReveal>
    </section>
  );
}

function AxisOption({
  axis,
  selected,
  onSelect,
}: {
  axis: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button type="button" onClick={onSelect} className="mobile-repertorio-axis-option">
      <span>{axis}</span>
      {selected ? <Check size={18} aria-label="Selecionado" /> : null}
    </button>
  );
}
