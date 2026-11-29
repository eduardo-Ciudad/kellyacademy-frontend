import { describe, expect, it } from 'vitest';
import {
  bordasDaRolagem,
  chipsDoTema,
  filtrarPorProblema,
  linkBuscaNoRepertorio,
  linkProblemaNoRepertorio,
  linkRepertorio,
  linkVerTodos,
  rotuloDoTipo,
  subtituloVisivel,
  urlRepertoriosDoTema,
} from '@/lib/repertoriosDoTema';
import type { ProblemaSocial, RepertorioResumo } from '@/types/api';

const problemas: ProblemaSocial[] = [
  { slug: 'saude-mental', nome: 'Saúde mental', macroeixo: 'saude' },
  { slug: 'educacao', nome: 'Educação', macroeixo: 'educacao' },
  { slug: 'trabalho', nome: 'Trabalho', macroeixo: 'economia' },
];

function item(
  codigo: string,
  slugs: string[],
  tipoDescricao: string | null = 'LEI FEDERAL',
): RepertorioResumo {
  return {
    codigo,
    nome: codigo,
    subtitulo: null,
    tipo: 'LEGAL_SOURCE',
    tipoDescricao,
    lembreNaProva: null,
    saturacao: null,
    riscoUso: null,
    problemas: problemas.filter((problema) => slugs.includes(problema.slug)),
  };
}

const itens = [
  item('primeiro', ['educacao']),
  item('segundo', ['saude-mental', 'educacao']),
  item('terceiro', ['saude-mental']),
];

describe('repertoriosDoTema', () => {
  it('monta a URL da API com tamanho 20 por padrão e codifica o tema', () => {
    expect(urlRepertoriosDoTema('tema/ação?')).toBe(
      '/temas/tema%2Fa%C3%A7%C3%A3o%3F/repertorios?page=0&size=20',
    );
    expect(urlRepertoriosDoTema('tema', 10)).toBe(
      '/temas/tema/repertorios?page=0&size=10',
    );
  });

  it('filtra por problema sem alterar a ordem e mantém todos', () => {
    expect(filtrarPorProblema(itens, 'todos')).toEqual(itens);
    expect(
      filtrarPorProblema(itens, 'saude-mental').map((item) => item.codigo),
    ).toEqual(['segundo', 'terceiro']);
  });

  it('cria chips na ordem dos problemas, com totais, omitindo os vazios', () => {
    expect(chipsDoTema(problemas, itens)).toEqual([
      { slug: 'todos', nome: 'Todos', total: 3 },
      { slug: 'saude-mental', nome: 'Saúde mental', total: 2 },
      { slug: 'educacao', nome: 'Educação', total: 2 },
    ]);
  });

  it('converte a descrição do tipo para sentence case', () => {
    expect(rotuloDoTipo(item('lei', [], 'LEI FEDERAL'))).toBe('Lei federal');
    expect(rotuloDoTipo(item('pessoa', [], 'PESQUISADORA / EDUCADORA'))).toBe(
      'Pesquisadora / educadora',
    );
    expect(rotuloDoTipo(item('filme', [], 'FILME / ANIMAÇÃO'))).toBe(
      'Filme / animação',
    );
  });

  it('usa o rótulo padrão do tipo quando não há descrição', () => {
    expect(rotuloDoTipo(item('lei', [], null))).toBe('Lei ou norma');
  });

  it('oculta subtítulo vazio, contido ou com números redundantes', () => {
    expect(subtituloVisivel('Nome', null)).toBeNull();
    expect(subtituloVisivel('Nome', '   ')).toBeNull();
    expect(subtituloVisivel('Paulo Freire, educador', 'Paulo Freire')).toBeNull();
    expect(
      subtituloVisivel('Lei 12.764/2012 - TEA', 'Lei nº 12.764/2012'),
    ).toBeNull();
  });

  it('mantém subtítulo que acrescenta informação', () => {
    expect(
      subtituloVisivel(
        'Lei Brasileira de Inclusão',
        'Lei nº 13.146/2015',
      ),
    ).toBe('Lei nº 13.146/2015');
  });

  it('monta a busca codificada e limita o título a 100 caracteres', () => {
    expect(linkBuscaNoRepertorio('Saúde & educação')).toBe(
      '/repertorio?q=Sa%C3%BAde%20%26%20educa%C3%A7%C3%A3o',
    );
    expect(linkBuscaNoRepertorio(`${'a'.repeat(100)}fim`)).toBe(
      `/repertorio?q=${'a'.repeat(100)}`,
    );
  });

  it('mantém os links de problema, repertório e ver todos', () => {
    expect(linkProblemaNoRepertorio('acesso à educação')).toBe(
      '/repertorio?problema=acesso%20%C3%A0%20educa%C3%A7%C3%A3o',
    );
    expect(linkRepertorio('obra/ação', 'saúde mental')).toBe(
      '/repertorio/obra%2Fa%C3%A7%C3%A3o?problema=sa%C3%BAde%20mental',
    );
    expect(linkVerTodos([])).toBe('/repertorio');
    expect(linkVerTodos([problemas[0]])).toBe(
      '/repertorio?problema=saude-mental',
    );
    expect(linkVerTodos(problemas)).toBe('/repertorio');
  });

  it('detecta as bordas disponíveis da rolagem horizontal', () => {
    expect(bordasDaRolagem(0, 300, 600)).toEqual({
      inicio: false,
      fim: true,
    });
    expect(bordasDaRolagem(150, 300, 600)).toEqual({
      inicio: true,
      fim: true,
    });
    expect(bordasDaRolagem(300, 300, 600)).toEqual({
      inicio: true,
      fim: false,
    });
    expect(bordasDaRolagem(0, 300, 300)).toEqual({
      inicio: false,
      fim: false,
    });
  });
});
