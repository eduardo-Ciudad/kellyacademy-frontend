import type { ProblemaSocial } from '@/types/api';

export function urlRepertoriosDoTema(temaId: string, size = 5): string {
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

export function trechoLembreNaProva(
  texto: string | null,
  max = 140,
): string | null {
  const limpo = texto?.trim();
  if (!limpo) return null;
  if (limpo.length <= max) return limpo;

  const trecho = limpo.slice(0, Math.max(0, max - 1)).trimEnd();
  const ultimoEspaco = trecho.lastIndexOf(' ');
  const corte = ultimoEspaco > 0 ? trecho.slice(0, ultimoEspaco) : trecho;
  return `${corte.trimEnd()}…`;
}
