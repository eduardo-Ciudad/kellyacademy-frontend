import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  EIXOS,
  FICHAS,
  type FichaRepertorio,
} from '@/components/landing/data/repertorioDestaque';
import { LANDING_PROOF_STATS } from '@/components/landing/data/landingProof';
import { useOverlayLock } from '@/components/landing/hooks/overlayStore';
import { MobileReveal } from './MobileReveal';

function Ficha({ ficha }: { ficha: FichaRepertorio }) {
  return (
    <article className="-rotate-[1.5deg] rounded-[10px] bg-[#fbfaf6] p-6 px-[22px] text-[#1c1e21] shadow-[0_16px_35px_rgb(0_0_0_/_0.22)]">
      <div className="flex items-center gap-2 text-[13px]">
        <span className="font-semibold text-[#1f5fbf]">{ficha.typeLabel}</span>
        <span className="text-[#5b5f66]">{ficha.eixo}</span>
      </div>
      <h3 className="font-display mt-5 text-[28px] leading-none font-normal tracking-[-0.03em]">
        {ficha.nome}
      </h3>
      {ficha.subtitulo ? (
        <p className="mt-2 text-[15px] text-[#5b5f66]">{ficha.subtitulo}</p>
      ) : null}
      <p className="mt-5 max-h-[72px] overflow-hidden text-[15px] leading-[1.6]">
        {ficha.ideiaCentral}
      </p>
      {ficha.lembre ? (
        <div className="mt-5 border-t border-[#e6e4dc] pt-4 text-[15px] leading-[1.55]">
          <strong>Lembre na prova:</strong> {ficha.lembre}
        </div>
      ) : null}
    </article>
  );
}

export function MobileRepertorio() {
  const [axis, setAxis] = useState('Todos');
  const [open, setOpen] = useState(false);
  const selected =
    axis === 'Todos' ? FICHAS[0] : FICHAS.find((ficha) => ficha.eixo === axis);
  useOverlayLock('repertorio-sheet', open);
  return (
    <section
      id="repertorio"
      className="relative overflow-hidden bg-[#0b0c12] px-6 py-24 max-[359px]:px-5"
    >
      <MobileReveal>
        <h2 className="font-display text-[32px] leading-[1.08] font-light tracking-[-0.035em]">
          Repertório que você sabe usar.
          <br />
          <span className="text-[#8b8fa3]">Não só decorar.</span>
        </h2>
        <p className="mt-3.5 text-base leading-[1.55] text-[#b4b8c8]">
          Pensadores, leis, dados e obras, com a ideia central e como usar na
          prova.
        </p>
        <p className="mt-3 text-[14px] text-[#8b8fa3]">
          <span className="font-semibold text-[#e6e8ef]">
            {LANDING_PROOF_STATS[0].value}
          </span>{' '}
          repertórios em{' '}
          <span className="font-semibold text-[#e6e8ef]">{EIXOS.length}</span>{' '}
          eixos e{' '}
          <strong className="text-[#e6e8ef]">
            {LANDING_PROOF_STATS[1].value}
          </strong>{' '}
          problemas sociais
        </p>
        <div className="mt-8 px-2">
          {selected ? (
            <Ficha ficha={selected} />
          ) : (
            <p className="rounded-[10px] bg-[#12131b] p-5 text-[15px] leading-[1.55] text-[#b4b8c8]">
              Nenhuma ficha em destaque deste eixo.{' '}
              <Link
                className="text-[#7f9bff] underline underline-offset-4"
                to="/criar-conta"
              >
                Explore todos os repertórios.
              </Link>
            </p>
          )}
        </div>
        <div className="mt-9 flex flex-col items-start gap-1">
          <Link
            to="/criar-conta"
            className="inline-flex min-h-12 items-center text-[16px] font-semibold text-[#7f9bff]"
          >
            Explorar os 113 repertórios →
          </Link>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="min-h-11 text-[15px] text-[#b4b8c8] underline underline-offset-4"
              >
                Filtrar por eixo
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-40 bg-black/65" />
              <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 max-h-[75vh] overflow-y-auto rounded-t-[20px] bg-[#12131b] px-5 pt-3 pb-[calc(20px+env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgb(0_0_0_/_0.3)] outline-none data-[state=open]:animate-[sheet-in_300ms_ease-out] motion-reduce:data-[state=open]:animate-none">
                <div className="mx-auto h-1 w-10 rounded-full bg-[#3a3d4c]" />
                <div className="mt-4 flex items-center justify-between">
                  <Dialog.Title className="text-[20px] font-semibold">
                    Filtrar por eixo
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="min-h-11 px-2 text-[15px] text-[#7f9bff]"
                    >
                      Fechar
                    </button>
                  </Dialog.Close>
                </div>
                <div className="mt-3">
                  <AxisOption
                    axis="Todos"
                    selected={axis === 'Todos'}
                    onSelect={() => {
                      setAxis('Todos');
                      setOpen(false);
                    }}
                  />
                  {EIXOS.map((item) => (
                    <AxisOption
                      key={item}
                      axis={item}
                      selected={axis === item}
                      onSelect={() => {
                        setAxis(item);
                        setOpen(false);
                      }}
                    />
                  ))}
                </div>
                <Dialog.Description className="sr-only">
                  Escolha um eixo para ver a primeira ficha em destaque.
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
    <button
      type="button"
      onClick={onSelect}
      className="flex min-h-[48px] w-full items-center justify-between border-b border-[#2c2f42] text-left text-[15px] text-[#e6e8ef]"
    >
      <span>{axis}</span>
      {selected ? (
        <Check size={18} className="text-[#a9b8ff]" aria-label="Selecionado" />
      ) : null}
    </button>
  );
}
