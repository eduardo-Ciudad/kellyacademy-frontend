import { Check, Crown } from 'lucide-react';
import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { AccountButton } from '@/components/layout/AccountButton';
import {
  PRECO_PRO_ANUAL,
  PRECO_PRO_MENSAL,
  formatarPreco,
  planos,
  textosPlanos,
  type Ciclo,
} from '@/components/landing/data/planos';
import { Button } from '@/components/ui/Button';
import { useAbrirPortal } from '@/hooks/useAbrirPortal';
import { useIniciarCheckout } from '@/hooks/useIniciarCheckout';
import { planoQueryKey, usePlano } from '@/hooks/usePlano';
import {
  CHECKOUT_PENDENTE_KEY,
  useRastrearAssinaturaConcluida,
} from '@/hooks/useRastrearAssinaturaConcluida';
import { cicloParaCheckout, pagamentoHabilitado } from '@/lib/assinatura';
import { origemDaUrl, rastrear } from '@/lib/eventos';
import { usePageMeta } from '@/lib/usePageMeta';

export function Planos() {
  const [ciclo, setCiclo] = useState<Ciclo>('mensal');
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearchParams = useRef(searchParams);
  const origem = useRef(origemDaUrl(searchParams)).current;
  const queryClient = useQueryClient();
  const initialQueryClient = useRef(queryClient);
  const initialSetSearchParams = useRef(setSearchParams);
  const checkout = useIniciarCheckout();
  const portal = useAbrirPortal();
  const plano = usePlano();
  useRastrearAssinaturaConcluida(plano.plano === 'PRO');
  const anual = ciclo === 'anual';
  const precoMensal = anual
    ? PRECO_PRO_ANUAL.mensalComDesconto
    : PRECO_PRO_MENSAL;

  usePageMeta({ title: 'Planos — Kelly Academy', noindex: true });

  useEffect(() => {
    const mountedSearchParams = initialSearchParams.current;
    rastrear('planos_visto', { origem });

    const nextSearchParams = new URLSearchParams(mountedSearchParams);
    nextSearchParams.delete('origem');
    const retornoDoPortal = mountedSearchParams.get('portal') === 'retorno';
    if (retornoDoPortal) nextSearchParams.delete('portal');
    if (nextSearchParams.toString() !== mountedSearchParams.toString()) {
      initialSetSearchParams.current(nextSearchParams, { replace: true });
    }

    if (!retornoDoPortal) return;

    const mountedQueryClient = initialQueryClient.current;
    void mountedQueryClient.invalidateQueries({ queryKey: planoQueryKey });
    const timeout3s = window.setTimeout(() => {
      void mountedQueryClient.invalidateQueries({ queryKey: planoQueryKey });
    }, 3_000);
    const timeout8s = window.setTimeout(() => {
      void mountedQueryClient.invalidateQueries({ queryKey: planoQueryKey });
    }, 8_000);

    return () => {
      window.clearTimeout(timeout3s);
      window.clearTimeout(timeout8s);
    };
  }, [origem]);

  function iniciarAssinatura() {
    rastrear('checkout_iniciado', { ciclo, origem });
    try {
      sessionStorage.setItem(
        CHECKOUT_PENDENTE_KEY,
        JSON.stringify({ ciclo, origem, em: Date.now() }),
      );
    } catch {
      // Storage may be unavailable; checkout must continue.
    }
    checkout.mutate(cicloParaCheckout(ciclo));
  }

  return (
    <div className="px-5 pt-5 pb-8 lg:px-0 lg:pt-0">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-accent-text text-xs font-bold tracking-[0.12em] uppercase">
            Planos
          </p>
          <h1 className="text-text mt-2 text-[28px] leading-tight font-normal tracking-[-0.025em] lg:text-[36px]">
            Escolha como você quer evoluir
          </h1>
          <p className="text-text-2 mt-2 max-w-2xl text-sm leading-6 lg:text-[15px]">
            {textosPlanos.descricao}
          </p>
        </div>
        <AccountButton className="shrink-0" />
      </header>

      <div
        className="bg-surface border-control mx-auto mt-7 flex w-fit rounded-full border p-1"
        aria-label={textosPlanos.seletor.rotulo}
      >
        {(['mensal', 'anual'] as const).map((opcao) => (
          <button
            key={opcao}
            type="button"
            aria-pressed={ciclo === opcao}
            onClick={() => setCiclo(opcao)}
            className={`focus-ring rounded-pill min-h-10 px-5 text-sm font-semibold transition-colors ${
              ciclo === opcao
                ? 'bg-control text-text'
                : 'text-text-2 hover:text-text'
            }`}
          >
            {opcao === 'mensal'
              ? textosPlanos.seletor.mensal
              : textosPlanos.seletor.anual}
            {opcao === 'anual' ? (
              <span className="bg-success-bg text-success ml-2 rounded-full px-2 py-0.5 text-[11px] font-bold">
                {textosPlanos.seletor.desconto}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-6 grid max-w-[900px] items-stretch gap-4 lg:grid-cols-2">
        <PlanCard
          name={planos.gratis.nome}
          description={planos.gratis.descricao}
          items={planos.gratis.itens}
          price={
            <div className="mt-6">
              <strong className="text-text tabular font-display text-4xl font-semibold">
                {formatarPreco(planos.gratis.preco)}
              </strong>
              <span className="text-text-3 ml-1 text-sm">
                {planos.gratis.sufixo}
              </span>
              <p
                data-plan-support
                className="text-text-3 mt-2 h-5 text-xs leading-5"
              >
                sem cartão
              </p>
            </div>
          }
          action={
            plano.isLoading ? null : plano.ehPro ? null : (
              <div className="bg-control text-text-2 rounded-pill flex min-h-11 items-center justify-center text-sm font-semibold">
                Seu plano atual
              </div>
            )
          }
        />

        <PlanCard
          featured
          name={planos.pro.nome}
          description={planos.pro.descricao}
          items={planos.pro.itens}
          price={
            <div className="mt-6">
              <div className="flex items-end gap-1">
                <strong className="text-text tabular font-display text-4xl font-semibold">
                  {formatarPreco(precoMensal)}
                </strong>
                <span className="text-text-3 pb-1 text-sm">/mês</span>
              </div>
              <p
                data-plan-support
                className="text-text-3 mt-2 h-5 text-xs leading-5"
              >
                cancele quando quiser
                {anual ? (
                  <span className="sr-only">
                    {' '}
                    {formatarPreco(PRECO_PRO_ANUAL.totalAnual)}/ano ·{' '}
                    {planos.pro.detalheAnual}
                  </span>
                ) : null}
              </p>
            </div>
          }
          action={
            plano.isLoading ? null : plano.ehPro ? (
              <div className="text-center">
                <div className="bg-control text-text-2 rounded-pill flex min-h-11 items-center justify-center text-sm font-semibold">
                  Seu plano atual
                </div>
                {plano.origem === 'CONCESSAO' && plano.concessao ? (
                  <p className="text-text-3 mt-2.5 text-xs leading-5">
                    Pro liberado até{' '}
                    {format(new Date(plano.concessao.fim), 'dd/MM/yyyy')}
                  </p>
                ) : plano.origem === 'ASSINATURA' && plano.assinatura ? (
                  <>
                    <p className="text-text-3 mt-2.5 text-xs leading-5">
                      {plano.assinatura.cancelarNoFimDoPeriodo
                        ? 'Acesso Pro até'
                        : 'Renova em'}{' '}
                      {format(
                        new Date(plano.assinatura.periodoAtualFim),
                        'dd/MM/yyyy',
                      )}
                    </p>
                    <Button
                      variant="secondary"
                      className="mt-3 w-full"
                      loading={portal.isLoading}
                      onClick={() => portal.mutate()}
                    >
                      Gerenciar assinatura
                    </Button>
                    <p className="text-text-3 mt-2.5 text-xs leading-5">
                      Cancele, troque o cartão ou veja suas faturas.
                    </p>
                  </>
                ) : null}
              </div>
            ) : !pagamentoHabilitado ? (
              <div className="bg-control text-text-2 rounded-pill flex min-h-11 items-center justify-center px-4 text-center text-sm font-semibold">
                Assinatura disponível em breve
              </div>
            ) : checkout.jaAssinante ? (
              <div
                role="status"
                className="bg-success-subtle border-success-subtle-border text-success-subtle-text rounded-inner border px-4 py-3 text-center text-sm font-semibold"
              >
                Você já é assinante Pro.
              </div>
            ) : (
              <>
                <Button
                  className="w-full"
                  loading={checkout.isLoading}
                  onClick={iniciarAssinatura}
                >
                  <Crown size={17} aria-hidden="true" /> Assinar Pro
                </Button>
                <p className="text-text-3 mt-2.5 text-center text-xs leading-5">
                  Pagamento seguro pelo Stripe. Cancele quando quiser em
                  Gerenciar assinatura.
                </p>
              </>
            )
          }
        />
      </div>
      {!plano.isLoading && !plano.ehPro && pagamentoHabilitado ? (
        <div className="mt-4 text-center">
          <button
            type="button"
            className="focus-ring text-text-2 hover:text-text rounded-sm text-xs transition-colors"
            onClick={() => portal.mutate()}
          >
            Ver faturas de assinaturas anteriores
          </button>
        </div>
      ) : null}
    </div>
  );
}

function PlanCard({
  name,
  description,
  items,
  featured = false,
  price,
  action,
}: {
  name: string;
  description: string;
  items: readonly string[];
  featured?: boolean;
  price: React.ReactNode;
  action: React.ReactNode;
}) {
  return (
    <section
      data-plan-card={featured ? 'pro' : 'gratis'}
      className={`rounded-card shadow-soft flex h-full flex-col border p-6 lg:p-7 ${
        featured
          ? 'bg-surface border-accent-outline'
          : 'bg-surface border-control'
      }`}
    >
      <div className="flex h-7 items-center justify-between gap-3">
        <h2 className="text-text text-2xl font-semibold tracking-[-0.02em]">
          {name}
        </h2>
        {featured ? (
          <span className="bg-accent-tint text-accent-text-hover rounded-pill px-3 py-1 text-xs font-bold">
            Mais recursos
          </span>
        ) : null}
      </div>
      <p className="text-text-2 mt-2 min-h-12 text-sm leading-6">
        {description}
      </p>
      {price}
      <ul className="border-control mt-6 space-y-3 border-t pt-6">
        {items.map((item) => (
          <li
            key={item}
            className="text-text-body flex gap-3 text-sm leading-5"
          >
            <Check
              className={`${featured ? 'text-accent-text' : 'text-text-3'} mt-0.5 shrink-0`}
              size={16}
              strokeWidth={2.5}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
      <div data-plan-action className="mt-auto pt-6">
        {action}
      </div>
    </section>
  );
}
