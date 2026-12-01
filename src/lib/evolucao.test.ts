import { describe, expect, it } from 'vitest';
import {
  calcularMediaGeral,
  decidirInteracaoPonto,
  montarConteudoTooltip,
  resumoMediaGeral,
  rotulosMediaRecente,
  textoComparativoMedia,
} from '@/lib/evolucao';

describe('interação com ponto do gráfico', () => {
  it('navega no clique com mouse', () => {
    expect(decidirInteracaoPonto('mouse', null, 'redacao-1')).toBe('navegar');
  });

  it('mostra o tooltip no primeiro toque', () => {
    expect(decidirInteracaoPonto('touch', null, 'redacao-1')).toBe(
      'mostrar-tooltip',
    );
  });

  it('navega no segundo toque no mesmo ponto', () => {
    expect(decidirInteracaoPonto('touch', 'redacao-1', 'redacao-1')).toBe(
      'navegar',
    );
  });

  it('troca o tooltip ao tocar em outro ponto', () => {
    expect(decidirInteracaoPonto('pen', 'redacao-1', 'redacao-2')).toBe(
      'mostrar-tooltip',
    );
  });
});

describe('texto comparativo da média recente', () => {
  it('indica quando está acima da média geral', () => {
    expect(textoComparativoMedia(760, 700)).toBe('+60 sobre a média geral');
  });

  it('indica quando está abaixo da média geral', () => {
    expect(textoComparativoMedia(640, 700)).toBe('−60 abaixo da média geral');
  });

  it('indica quando é igual à média geral', () => {
    expect(textoComparativoMedia(700, 700)).toBe('igual à média geral');
  });

  it('mantém o texto de recorte quando a média geral não está disponível', () => {
    expect(textoComparativoMedia(700, null)).toBe(
      'das suas 3 últimas redações',
    );
  });
});

describe('rótulos da média recente', () => {
  it.each([
    [0, 'Média recente', 'Média recente', 'Seu foco geral'],
    [
      1,
      'Nota da última redação',
      'Última nota',
      'Seu foco geral · última redação',
    ],
    [
      2,
      'Média das últimas 2',
      'Média últimas 2',
      'Seu foco geral · últimas 2 redações',
    ],
    [
      3,
      'Média das últimas 3',
      'Média últimas 3',
      'Seu foco geral · últimas 3 redações',
    ],
    [
      8,
      'Média das últimas 3',
      'Média últimas 3',
      'Seu foco geral · últimas 3 redações',
    ],
  ])(
    'usa o recorte correto para %i redações',
    (count, desktop, mobile, focus) => {
      expect(rotulosMediaRecente(count)).toEqual({ desktop, mobile, focus });
    },
  );
});

describe('base da média geral', () => {
  it('exclui redações anuladas e sem nota nas duas telas', () => {
    const dados = [
      { notaTotal: 800, anulada: false },
      { notaTotal: 0, anulada: true },
      { notaTotal: null, anulada: false },
      { notaTotal: 600, anulada: false },
    ];
    expect(resumoMediaGeral(dados)).toEqual({ media: 700, quantidade: 2 });
    expect(calcularMediaGeral(dados)).toBe(resumoMediaGeral(dados).media);
  });
});

describe('conteúdo do tooltip da evolução', () => {
  const base = {
    orderLabel: '6ª',
    dateLabel: '19 out',
    tipo: 'PRATICA' as const,
    temaTitulo: 'Desafios da educação brasileira',
    anulada: false,
  };

  it('monta uma redação normal', () => {
    expect(montarConteudoTooltip(base, 840)).toEqual({
      meta: '6ª redação · 19 out · Prática',
      tema: 'Desafios da educação brasileira',
      destaque: 840,
    });
  });

  it('identifica uma redação anulada', () => {
    expect(
      montarConteudoTooltip({ ...base, anulada: true }, null).destaque,
    ).toBe('Anulada');
  });

  it('funciona sem tema disponível', () => {
    expect(
      montarConteudoTooltip({ ...base, temaTitulo: null }, 720).tema,
    ).toBeNull();
  });
});
