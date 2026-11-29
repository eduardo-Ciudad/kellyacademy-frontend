import { TIPO_ENTIDADE_LABELS } from '@/lib/repertorio';
import type { ProblemaSocial, RepertorioResumo } from '@/types/api';

export function urlRepertoriosDoTema(temaId: string, size = 20): string {
  return `/temas/${encodeURIComponent(temaId)}/repertorios?page=0&size=${size}`;
}

export function linkProblemaNoRepertorio(slug: string): string {
  return `/repertorio?problema=${encodeURIComponent(slug)}`;
}

export function linkRepertorio(
  codigo: string,
  problemaSlug?: string,
): string {
  const caminho = `/repertorio/${encodeURIComponent(codigo)}`;
  return problemaSlug
    ? `${caminho}?problema=${encodeURIComponent(problemaSlug)}`
    : caminho;
}

export function linkVerTodos(problemas: ProblemaSocial[]): string {
  return problemas.length === 1
    ? linkProblemaNoRepertorio(problemas[0].slug)
    : '/repertorio';
}

export function filtrarPorProblema(
  itens: RepertorioResumo[],
  slug: string,
): RepertorioResumo[] {
  if (slug === 'todos') return itens;
  return itens.filter((item) =>
    item.problemas.some((problema) => problema.slug === slug),
  );
}

export type ChipDoTema = { slug: string; nome: string; total: number };

export function chipsDoTema(
  problemas: ProblemaSocial[],
  itens: RepertorioResumo[],
): ChipDoTema[] {
  const chips = problemas.flatMap((problema) => {
    const total = filtrarPorProblema(itens, problema.slug).length;
    return total > 0
      ? [{ slug: problema.slug, nome: problema.nome, total }]
      : [];
  });
  return [{ slug: 'todos', nome: 'Todos', total: itens.length }, ...chips];
}

export function rotuloDoTipo(item: RepertorioResumo): string {
  const descricao = item.tipoDescricao?.trim();
  if (!descricao) return TIPO_ENTIDADE_LABELS[item.tipo];
  const minusculo = descricao.toLocaleLowerCase('pt-BR');
  return minusculo.charAt(0).toLocaleUpperCase('pt-BR') + minusculo.slice(1);
}

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/\s+/g, ' ')
    .trim();
}

export function subtituloVisivel(
  nome: string,
  subtitulo: string | null,
): string | null {
  const limpo = subtitulo?.trim();
  if (!limpo) return null;

  const nomeNormalizado = normalizar(nome);
  const subtituloNormalizado = normalizar(limpo);
  const numeros = limpo.match(/\d[\d./-]*/g) ?? [];
  const numerosRedundantes =
    numeros.length > 0 && numeros.every((numero) => nome.includes(numero));
  if (numerosRedundantes || nomeNormalizado.includes(subtituloNormalizado)) {
    return null;
  }
  return limpo;
}

export function linkBuscaNoRepertorio(titulo: string): string {
  return `/repertorio?q=${encodeURIComponent(titulo.slice(0, 100))}`;
}

export function bordasDaRolagem(
  scrollLeft: number,
  clientWidth: number,
  scrollWidth: number,
): { inicio: boolean; fim: boolean } {
  return {
    inicio: scrollLeft > 1,
    fim: scrollLeft + clientWidth < scrollWidth - 1,
  };
}
