import * as Dialog from '@radix-ui/react-dialog';
import { Check, Timer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import type { PeriodoLimite, RecursoIA } from '@/types/api';
import { useUpsellVisto } from '@/hooks/useUpsellVisto';
import { linkPlanos, rastrear } from '@/lib/eventos';

function formatRemaining(seconds: number) {
  const minutes = Math.max(1, Math.ceil(seconds / 60));
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${minutes} min`;
  return rest ? `${hours}h${rest}min` : `${hours}h`;
}

function formatRenewalDate(value: string) {
  const formatted = new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    timeZone: 'America/Sao_Paulo',
  }).format(new Date(value));
  return formatted.replace(/^1 de /, '1º de ');
}

export function LimiteDiarioDialog({
  open,
  onOpenChange,
  limite,
  retryAfter,
  recurso = 'CORRECAO',
  periodo = 'DIA',
  renovaEm,
  onDigitar,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  limite: number;
  retryAfter: number;
  recurso?: RecursoIA;
  periodo?: PeriodoLimite;
  renovaEm?: string;
  onDigitar?: () => void;
}) {
  const navigate = useNavigate();
  const transcricao = recurso === 'TRANSCRICAO';
  const mensal = periodo === 'MES';
  const origem = transcricao ? 'limite_transcricao' : 'limite_correcao';
  useUpsellVisto(origem, open && mensal);
  const recursoPlural = transcricao ? 'transcrições' : 'correções';
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/65" />
        <Dialog.Content className="bg-surface fixed inset-x-0 bottom-0 z-50 flex max-h-[90dvh] flex-col items-center gap-5 overflow-y-auto overscroll-contain rounded-t-[28px] px-6 pt-3 pb-[calc(32px+env(safe-area-inset-bottom))] outline-none sm:inset-auto sm:top-1/2 sm:left-1/2 sm:max-h-[calc(100dvh-48px)] sm:w-[480px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[28px] sm:p-8">
          <span className="bg-control rounded-pill h-1.5 w-10 sm:hidden" />
          <span className="bg-accent-tint text-accent-text-hover rounded-card mt-2 flex size-16 items-center justify-center">
            <Timer size={30} />
          </span>
          <div className="text-center">
            <Dialog.Title className="text-text text-[22px] font-bold tracking-[-0.015em]">
              Você usou suas {limite} {recursoPlural}{' '}
              {mensal ? 'deste mês' : 'de hoje'}
            </Dialog.Title>
            <Dialog.Description className="text-text-2 mt-2 text-[15px] leading-[1.55]">
              Novas {recursoPlural} liberam{' '}
              {mensal ? (
                renovaEm ? (
                  <>
                    em{' '}
                    <strong className="text-text">
                      dia {formatRenewalDate(renovaEm)}
                    </strong>
                    .
                  </>
                ) : (
                  'no dia 1º.'
                )
              ) : (
                <>
                  em{' '}
                  <strong className="text-text">
                    {formatRemaining(retryAfter)}
                  </strong>
                  , à meia-noite.
                </>
              )}
            </Dialog.Description>
          </div>
          <div className="bg-surface-2 text-text-body flex w-full gap-3 rounded-[16px] px-4 py-3.5 text-sm leading-[1.5]">
            <Check className="text-success mt-0.5 shrink-0" size={18} />
            {transcricao
              ? mensal
                ? 'Suas correções continuam disponíveis: você pode digitar o texto e enviar.'
                : 'Suas correções continuam disponíveis: você pode digitar o texto e enviar hoje mesmo.'
              : mensal
                ? 'Seu rascunho continua salvo. Você pode seguir escrevendo e enviar quando renovar.'
                : 'Seu rascunho continua salvo. Você pode seguir escrevendo e enviar amanhã.'}
          </div>
          <div className="flex w-full flex-col gap-2.5">
            <Button
              className="h-[52px] w-full text-base"
              onClick={() => {
                if (transcricao) onDigitar?.();
                else onOpenChange(false);
              }}
            >
              {transcricao ? 'Digitar a redação' : 'Continuar escrevendo'}
            </Button>
            <Button
              variant="secondary"
              className="h-[52px] w-full text-base"
              onClick={() => {
                if (transcricao) onOpenChange(false);
                else void navigate('/');
              }}
            >
              {transcricao ? 'Fechar' : 'Revisar correções anteriores'}
            </Button>
            {mensal && (
              <Button
                variant="secondary"
                className="h-[52px] w-full text-base"
                onClick={() => {
                  rastrear('upsell_clicado', { origem });
                  void navigate(linkPlanos(origem));
                }}
              >
                Conhecer o Pro
              </Button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
