import type { TipoRedacao } from '@/types/api';

export type AcaoInteracaoPonto = 'mostrar-tooltip' | 'navegar';

export function decidirInteracaoPonto(
  pointerType: string,
  pontoAtivo: string | null,
  pontoTocado: string,
): AcaoInteracaoPonto {
  if (pointerType === 'mouse') return 'navegar';
  return pontoAtivo === pontoTocado ? 'navegar' : 'mostrar-tooltip';
}

type RedacaoComNota = {
  notaTotal: number | null;
  anulada?: boolean;
};

export function resumoMediaGeral(redacoes: readonly RedacaoComNota[]) {
  const notas = redacoes.flatMap((redacao) =>
    redacao.anulada !== true && redacao.notaTotal !== null
      ? [redacao.notaTotal]
      : [],
  );
  return {
    media: notas.length
      ? Math.round(
          notas.reduce((total, nota) => total + nota, 0) / notas.length,
        )
      : null,
    quantidade: notas.length,
  };
}

export function calcularMediaGeral(redacoes: readonly RedacaoComNota[]) {
  return resumoMediaGeral(redacoes).media;
}

export function rotulosMediaRecente(recentCount: number) {
  if (recentCount <= 0) {
    return {
      desktop: 'Média recente',
      mobile: 'Média recente',
      focus: 'Seu foco geral',
    };
  }
  if (recentCount === 1) {
    return {
      desktop: 'Nota da última redação',
      mobile: 'Última nota',
      focus: 'Seu foco geral · última redação',
    };
  }
  const quantidade = Math.min(recentCount, 3);
  return {
    desktop: `Média das últimas ${quantidade}`,
    mobile: `Média últimas ${quantidade}`,
    focus: `Seu foco geral · últimas ${quantidade} redações`,
  };
}

export function textoComparativoMedia(
  mediaRecente: number | null,
  mediaGeral: number | null,
  recentCount = 3,
) {
  if (mediaRecente === null || mediaGeral === null) {
    if (recentCount === 1) return 'da sua última redação';
    return `das suas ${Math.min(Math.max(recentCount, 0), 3)} últimas redações`;
  }
  const diferenca = Math.round(mediaRecente - mediaGeral);
  if (diferenca > 0) return `+${diferenca} sobre a média geral`;
  if (diferenca < 0) return `−${Math.abs(diferenca)} abaixo da média geral`;
  return 'igual à média geral';
}

export type TooltipEvolucaoInput = {
  orderLabel: string;
  dateLabel: string;
  tipo?: TipoRedacao;
  temaTitulo?: string | null;
  anulada: boolean;
};

export function montarConteudoTooltip(
  redacao: TooltipEvolucaoInput,
  valor: number | null,
) {
  const tipo =
    redacao.tipo === 'PRATICA'
      ? 'Prática'
      : redacao.tipo === 'DIAGNOSTICA'
        ? 'Diagnóstica'
        : null;
  return {
    meta: [`${redacao.orderLabel} redação`, redacao.dateLabel || null, tipo]
      .filter(Boolean)
      .join(' · '),
    tema: redacao.temaTitulo?.trim() || null,
    destaque: redacao.anulada ? 'Anulada' : (valor ?? '—'),
  };
}
