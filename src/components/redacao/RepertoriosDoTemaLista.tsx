import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Search,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { REPERTORIO_TIPO_VISUAL } from '@/components/redacao/repertorioTipoVisual';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  bordasDaRolagem,
  chipsDoTema,
  filtrarPorProblema,
  linkBuscaNoRepertorio,
  linkRepertorio,
  linkVerTodos,
  rotuloDoTipo,
  subtituloVisivel,
} from '@/lib/repertoriosDoTema';
import type { RepertorioResumo, RepertoriosDoTema } from '@/types/api';
import { useUpsellVisto } from '@/hooks/useUpsellVisto';
import { linkPlanos, rastrear } from '@/lib/eventos';

type Props = {
  estado: 'carregando' | 'erro' | 'ok';
  dados?: RepertoriosDoTema;
  temaTitulo: string;
  temaPersonalizado: boolean;
  onTentarDeNovo?: () => void;
};

const novaAba = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function RepertoriosDoTemaLista({
  estado,
  dados,
  temaTitulo,
  temaPersonalizado,
  onTentarDeNovo,
}: Props) {
  const vazio =
    temaPersonalizado ||
    (dados !== undefined &&
      (dados.problemas.length === 0 || dados.repertorios.totalItens === 0));

  return (
    <section className="bg-surface rounded-card flex w-full min-w-0 flex-col gap-4 px-[22px] py-5">
      <Cabecalho />

      {estado === 'carregando' ? (
        <Carregando />
      ) : estado === 'erro' ? (
        <Erro onTentarDeNovo={onTentarDeNovo} />
      ) : vazio || !dados ? (
        <Vazio temaTitulo={temaTitulo} temaPersonalizado={temaPersonalizado} />
      ) : (
        <Conteudo dados={dados} />
      )}
    </section>
  );
}

function Cabecalho() {
  return (
    <header className="flex w-full min-w-0 items-center gap-3">
      <span className="bg-accent-tint text-accent-text flex size-9 shrink-0 items-center justify-center rounded-[12px]">
        <BookOpen size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h2 className="text-text text-base font-semibold">
          Repertórios para usar neste tema
        </h2>
        <p className="text-text-3 mt-0.5 text-[13px] leading-snug">
          Escolhidos pelos problemas sociais do tema. Ajudam na{' '}
          <span className="text-c2 font-semibold">C2</span>.
        </p>
      </div>
    </header>
  );
}

function Carregando() {
  return (
    <div
      role="status"
      aria-label="Carregando repertórios"
      aria-busy="true"
      className="flex flex-col gap-4"
    >
      <div className="flex gap-2 overflow-hidden">
        <Skeleton className="h-11 w-24 shrink-0 rounded-full" />
        <Skeleton className="h-11 w-32 shrink-0 rounded-full" />
        <Skeleton className="h-11 w-28 shrink-0 rounded-full" />
      </div>
      <div className="border-border-subtle rounded-inner overflow-hidden border">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="border-border-subtle flex items-center gap-3 border-t p-3.5 first:border-t-0"
          >
            <Skeleton className="size-9 shrink-0 rounded-[10px]" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Carregando repertórios…</span>
    </div>
  );
}

function Erro({ onTentarDeNovo }: { onTentarDeNovo?: () => void }) {
  return (
    <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-3">
      <p className="text-text-2 text-sm">
        Não foi possível carregar os repertórios agora.
      </p>
      <button
        type="button"
        onClick={onTentarDeNovo}
        className="focus-ring border-control text-text min-h-11 rounded-[12px] border px-3.5 text-[13px] font-semibold"
      >
        Tentar de novo
      </button>
    </div>
  );
}

function Vazio({
  temaTitulo,
  temaPersonalizado,
}: {
  temaTitulo: string;
  temaPersonalizado: boolean;
}) {
  return (
    <div className="border-control rounded-inner flex w-full min-w-0 flex-col items-start gap-3 border border-dashed p-4">
      <p className="text-text-2 text-sm leading-relaxed">
        {temaPersonalizado
          ? 'Temas escritos por você ainda não têm sugestões automáticas. Busque pelo assunto no Repertório.'
          : 'Ainda não temos repertórios ligados a este tema.'}
      </p>
      <a
        href={linkBuscaNoRepertorio(temaTitulo)}
        {...novaAba}
        className="focus-ring bg-accent flex min-h-11 items-center gap-2 rounded-[12px] px-4 text-sm font-semibold text-white"
      >
        <Search size={16} aria-hidden="true" />
        Buscar no Repertório
      </a>
    </div>
  );
}

function classeMascara({
  inicio,
  fim,
}: {
  inicio: boolean;
  fim: boolean;
}): string {
  if (inicio && fim) {
    return '[mask-image:linear-gradient(to_right,transparent_0,#000_24px,#000_calc(100%_-_24px),transparent_100%)]';
  }
  if (inicio) {
    return '[mask-image:linear-gradient(to_right,transparent_0,#000_24px)]';
  }
  if (fim) {
    return '[mask-image:linear-gradient(to_right,#000_calc(100%_-_24px),transparent_100%)]';
  }
  return '[mask-image:none]';
}

function Conteudo({ dados }: { dados: RepertoriosDoTema }) {
  const { problemas, repertorios } = dados;
  useUpsellVisto('editor', repertorios.limitadoAoPlano);
  const [problemaSelecionado, setProblemaSelecionado] = useState('todos');
  const [mostrarTodos, setMostrarTodos] = useState(false);
  const [codigoAberto, setCodigoAberto] = useState<string | null>(null);
  const [codigoCopiado, setCodigoCopiado] = useState<string | null>(null);
  const timeoutCopia = useRef<number | undefined>(undefined);
  const faixaChips = useRef<HTMLDivElement | null>(null);
  const [bordasRolagem, setBordasRolagem] = useState({
    inicio: false,
    fim: false,
  });
  const chips = chipsDoTema(problemas, repertorios.itens);
  const itensFiltrados = filtrarPorProblema(
    repertorios.itens,
    problemaSelecionado,
  );
  const itensVisiveis = mostrarTodos
    ? itensFiltrados
    : itensFiltrados.slice(0, 3);
  const restantes = itensFiltrados.length - itensVisiveis.length;
  const problemaDoLink =
    problemaSelecionado === 'todos' ? problemas[0]?.slug : problemaSelecionado;

  useEffect(
    () => () => {
      if (timeoutCopia.current !== undefined) {
        window.clearTimeout(timeoutCopia.current);
      }
    },
    [],
  );

  useEffect(() => {
    const elemento = faixaChips.current;
    if (!elemento) return;

    const atualizar = () => {
      setBordasRolagem(
        bordasDaRolagem(
          elemento.scrollLeft,
          elemento.clientWidth,
          elemento.scrollWidth,
        ),
      );
    };
    atualizar();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(atualizar);
    observer.observe(elemento);
    return () => observer.disconnect();
  }, [chips.length]);

  function selecionarProblema(slug: string, elemento: HTMLButtonElement) {
    setProblemaSelecionado(slug);
    setMostrarTodos(false);
    setCodigoAberto(null);
    const movimentoReduzido =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    elemento.scrollIntoView?.({
      inline: 'nearest',
      block: 'nearest',
      behavior: movimentoReduzido ? 'auto' : 'smooth',
    });
  }

  async function copiarNome(item: RepertorioResumo) {
    try {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(item.nome);
      setCodigoCopiado(item.codigo);
      if (timeoutCopia.current !== undefined) {
        window.clearTimeout(timeoutCopia.current);
      }
      timeoutCopia.current = window.setTimeout(
        () => setCodigoCopiado(null),
        2000,
      );
    } catch {
      // A cópia é um auxílio; a ausência da API não interrompe a leitura.
    }
  }

  return (
    <>
      {repertorios.limitadoAoPlano && (
        <div className="bg-accent-tint border-accent-subtle-border text-accent-subtle-text flex w-full min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[12px] border px-3 py-2 text-[13px]">
          <span className="min-w-0 break-words">
            Grátis: 1 repertório por problema
          </span>
          <Link
            to={linkPlanos('editor')}
            onClick={() => rastrear('upsell_clicado', { origem: 'editor' })}
            className="focus-ring text-accent-text rounded-sm font-semibold"
          >
            Liberar todos com o Pro
          </Link>
        </div>
      )}

      <div
        ref={faixaChips}
        role="group"
        aria-label="Filtrar por problema social"
        onScroll={(event) =>
          setBordasRolagem(
            bordasDaRolagem(
              event.currentTarget.scrollLeft,
              event.currentTarget.clientWidth,
              event.currentTarget.scrollWidth,
            ),
          )
        }
        className={`flex w-full min-w-0 snap-x snap-proximity [scrollbar-width:none] gap-2 overflow-x-auto overscroll-x-contain lg:snap-none lg:flex-wrap lg:overflow-visible lg:[mask-image:none] [&::-webkit-scrollbar]:hidden ${classeMascara(bordasRolagem)}`}
      >
        {chips.map((chip) => {
          const selecionado = chip.slug === problemaSelecionado;
          return (
            <button
              key={chip.slug}
              type="button"
              aria-pressed={selecionado}
              aria-label={`${chip.nome}, ${chip.total} repertórios`}
              onClick={(event) =>
                selecionarProblema(chip.slug, event.currentTarget)
              }
              className={`focus-ring rounded-pill flex min-h-11 shrink-0 snap-start items-center gap-1.5 border px-3.5 text-[13px] whitespace-nowrap lg:snap-none ${
                selecionado
                  ? 'border-accent bg-nav-active text-accent-outline-text font-semibold'
                  : 'border-control text-text-2 hover:border-border-hover bg-transparent'
              }`}
            >
              {selecionado && <Check size={14} aria-hidden="true" />}
              <span>{chip.nome}</span>
              <span
                aria-hidden="true"
                className={selecionado ? 'text-accent-text' : 'text-text-3'}
              >
                {chip.total}
              </span>
            </button>
          );
        })}
        <span aria-hidden="true" className="w-1 shrink-0 lg:hidden" />
      </div>

      <div className="border-border-subtle rounded-inner w-full min-w-0 overflow-hidden border">
        {itensVisiveis.map((item) => (
          <RepertorioItem
            key={item.codigo}
            item={item}
            aberto={codigoAberto === item.codigo}
            copiado={codigoCopiado === item.codigo}
            problemaSlug={problemaDoLink}
            onAlternar={() =>
              setCodigoAberto((atual) =>
                atual === item.codigo ? null : item.codigo,
              )
            }
            onCopiar={() => void copiarNome(item)}
          />
        ))}
      </div>

      <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-2">
        {restantes > 0 ? (
          <button
            type="button"
            onClick={() => setMostrarTodos(true)}
            className="focus-ring border-control text-text min-h-11 rounded-[12px] border px-3.5 text-[13px] font-semibold"
          >
            Mostrar mais {restantes}
          </button>
        ) : (
          <span />
        )}
        <a
          href={linkVerTodos(problemas)}
          {...novaAba}
          className="focus-ring text-accent-text flex min-h-11 min-w-0 items-center gap-1.5 rounded-sm text-[13px] font-semibold break-words"
        >
          Ver todos no Repertório
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </>
  );
}

function RepertorioItem({
  item,
  aberto,
  copiado,
  problemaSlug,
  onAlternar,
  onCopiar,
}: {
  item: RepertorioResumo;
  aberto: boolean;
  copiado: boolean;
  problemaSlug?: string;
  onAlternar: () => void;
  onCopiar: () => void;
}) {
  const visual = REPERTORIO_TIPO_VISUAL[item.tipo];
  const Icone = visual.icone;
  const subtitulo = subtituloVisivel(item.nome, item.subtitulo);
  const painelId = `repertorio-tema-${item.codigo}`;

  return (
    <article className="border-border-subtle min-w-0 border-t first:border-t-0">
      <button
        type="button"
        aria-expanded={aberto}
        aria-controls={painelId}
        onClick={onAlternar}
        className="focus-ring flex min-h-11 w-full min-w-0 gap-3 p-3.5 text-left hover:bg-[#171925]"
      >
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-[10px] ${visual.classeTile}`}
        >
          <Icone size={17} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block text-[11px] font-semibold ${visual.classeRotulo}`}
          >
            {rotuloDoTipo(item)}
          </span>
          <span className="text-text mt-0.5 block text-[15px] leading-snug font-semibold">
            {item.nome}
          </span>
          {subtitulo && (
            <span className="text-text-3 mt-0.5 block text-xs">
              {subtitulo}
            </span>
          )}
          {!aberto && item.lembreNaProva && (
            <span className="text-text-body mt-1.5 line-clamp-2 block text-[13px] leading-normal">
              {item.lembreNaProva}
            </span>
          )}
        </span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`text-text-3 mt-2 shrink-0 transition-transform motion-reduce:transition-none ${
            aberto ? 'rotate-180' : ''
          }`}
        />
      </button>

      {aberto && (
        <div
          id={painelId}
          className="min-w-0 pr-3.5 pb-4 pl-[62px] break-words"
        >
          {item.lembreNaProva && (
            <div>
              <p className="text-text-3 text-[11px] font-semibold">
                Lembre na prova
              </p>
              <p className="text-text-body mt-1 text-sm leading-relaxed">
                {item.lembreNaProva}
              </p>
            </div>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onCopiar}
              className="focus-ring border-control bg-surface-2 text-text flex min-h-10 items-center gap-2 rounded-[10px] border px-3 text-[13px] font-semibold"
            >
              <Copy size={14} aria-hidden="true" />
              {copiado ? 'Copiado' : 'Copiar nome'}
            </button>
            <a
              href={linkRepertorio(item.codigo, problemaSlug)}
              {...novaAba}
              className="focus-ring text-accent-text flex min-h-10 items-center gap-1.5 rounded-[10px] px-2 text-[13px] font-semibold"
            >
              Ver ficha completa
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </article>
  );
}
