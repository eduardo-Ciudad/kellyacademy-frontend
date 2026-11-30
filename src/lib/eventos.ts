export type NomeEvento =
  | 'upsell_visto'
  | 'upsell_clicado'
  | 'planos_visto'
  | 'checkout_iniciado'
  | 'assinatura_concluida';

export type OrigemUpsell =
  | 'limite_correcao'
  | 'limite_transcricao'
  | 'julia'
  | 'repertorio'
  | 'temas_possiveis'
  | 'editor'
  | 'conta'
  | 'landing'
  | 'direto';

const origens = new Set<OrigemUpsell>([
  'limite_correcao',
  'limite_transcricao',
  'julia',
  'repertorio',
  'temas_possiveis',
  'editor',
  'conta',
  'landing',
  'direto',
]);

export function rastrear(
  nome: NomeEvento,
  params?: Record<string, string | number>,
) {
  try {
    window.gtag?.('event', nome, params);
  } catch {
    // Analytics must never interrupt the product flow.
  }
}

export function origemDaUrl(searchParams: URLSearchParams): OrigemUpsell {
  const origem = searchParams.get('origem');
  return origem && origens.has(origem as OrigemUpsell)
    ? (origem as OrigemUpsell)
    : 'direto';
}

export function linkPlanos(origem: OrigemUpsell) {
  return `/planos?origem=${origem}`;
}
