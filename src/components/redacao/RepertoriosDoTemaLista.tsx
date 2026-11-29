import { Link } from 'react-router-dom';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  linkProblemaNoRepertorio,
  linkRepertorio,
  linkVerTodos,
  trechoLembreNaProva,
} from '@/lib/repertoriosDoTema';
import type { RepertoriosDoTema } from '@/types/api';

type Props = {
  estado: 'carregando' | 'erro' | 'ok';
  dados?: RepertoriosDoTema;
};

const novaAba = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function RepertoriosDoTemaLista({ estado, dados }: Props) {
  const vazio =
    dados !== undefined &&
    (dados.problemas.length === 0 || dados.repertorios.totalItens === 0);

  return (
    <section className="bg-surface rounded-card px-[22px] py-5">
      <h2 className="text-text text-[15px] font-normal">
        Repertórios para este tema
      </h2>

      {estado === 'carregando' ? (
        <div
          className="mt-4 flex flex-col gap-3"
          role="status"
          aria-label="Carregando repertórios"
        >
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-[92%]" />
          <Skeleton className="h-11 w-[84%]" />
          <span className="sr-only">Carregando repertórios…</span>
        </div>
      ) : estado === 'erro' ? (
        <p className="text-text-3 mt-3.5 text-sm leading-5">
          Não foi possível carregar os repertórios agora.
        </p>
      ) : vazio || !dados ? (
        <p className="text-text-3 mt-3.5 text-sm leading-6">
          Ainda não temos repertórios ligados a este tema.{' '}
          <a
            href="/repertorio"
            {...novaAba}
            className="focus-ring text-accent-text rounded-sm font-semibold"
          >
            Explore o Repertório completo.
          </a>
        </p>
      ) : (
        <Conteudo dados={dados} />
      )}
    </section>
  );
}

function Conteudo({ dados }: { dados: RepertoriosDoTema }) {
  const { problemas, repertorios } = dados;
  const primeiroProblema = problemas[0]?.slug;
  const itens = repertorios.itens.slice(0, 5);

  return (
    <>
      <div className="mt-3 flex flex-wrap gap-2">
        {problemas.map((problema) => (
          <a
            key={problema.slug}
            href={linkProblemaNoRepertorio(problema.slug)}
            {...novaAba}
            className="focus-ring bg-surface-2 text-text-3 rounded-pill flex min-h-11 items-center px-3 text-xs font-semibold"
          >
            {problema.nome}
          </a>
        ))}
      </div>

      <div className="mt-3 flex flex-col">
        {itens.map((repertorio) => {
          const trecho = trechoLembreNaProva(repertorio.lembreNaProva);
          return (
            <a
              key={repertorio.codigo}
              href={linkRepertorio(repertorio.codigo, primeiroProblema)}
              {...novaAba}
              className="focus-ring border-control hover:bg-surface-2 rounded-inner -mx-2 flex min-h-11 flex-col justify-center border-t px-2 py-3 first:border-t-0"
            >
              <span className="text-text text-sm leading-5 font-semibold">
                {repertorio.nome}
              </span>
              {(repertorio.subtitulo || repertorio.tipoDescricao) && (
                <span className="text-text-3 mt-0.5 text-xs leading-4">
                  {repertorio.subtitulo || repertorio.tipoDescricao}
                </span>
              )}
              {trecho && (
                <span className="text-text-body mt-1.5 text-[13px] leading-5">
                  {trecho}
                </span>
              )}
            </a>
          );
        })}
      </div>

      {repertorios.totalItens > repertorios.itens.length && (
        <a
          href={linkVerTodos(problemas)}
          {...novaAba}
          className="focus-ring text-accent-text mt-1 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold"
        >
          Ver todos os {repertorios.totalItens} no Repertório
        </a>
      )}

      {repertorios.limitadoAoPlano && (
        <div className="bg-accent-tint border-accent-outline text-text-body rounded-inner mt-3 border px-4 py-3 text-sm leading-6">
          No plano Grátis você vê um repertório por problema social.{' '}
          <Link
            to="/planos"
            className="focus-ring text-accent-text rounded-sm font-semibold"
          >
            Liberar todos com o Pro
          </Link>
        </div>
      )}
    </>
  );
}
