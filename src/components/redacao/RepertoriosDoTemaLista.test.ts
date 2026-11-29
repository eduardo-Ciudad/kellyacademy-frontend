// @vitest-environment jsdom
import { createElement } from 'react';
import type { ComponentProps } from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { RepertoriosDoTemaLista } from '@/components/redacao/RepertoriosDoTemaLista';
import type { RepertorioResumo, RepertoriosDoTema } from '@/types/api';

afterEach(cleanup);

const item = (codigo: string, nome: string): RepertorioResumo => ({
  codigo,
  nome,
  subtitulo: 'Livro',
  tipo: 'CULTURAL_WORK',
  tipoDescricao: 'Obra cultural',
  lembreNaProva: 'Uma ideia útil para lembrar na prova.',
  saturacao: null,
  riscoUso: null,
  problemas: [],
});

function dados(
  opcoes: {
    totalItens?: number;
    limitadoAoPlano?: boolean;
    vazio?: boolean;
  } = {},
): RepertoriosDoTema {
  const itens = opcoes.vazio
    ? []
    : [item('primeiro', 'Primeiro repertório'), item('segundo', 'Segundo')];
  return {
    problemas: opcoes.vazio
      ? []
      : [
          { slug: 'saude-mental', nome: 'Saúde mental', macroeixo: 'saude' },
          { slug: 'educacao', nome: 'Educação', macroeixo: 'educacao' },
        ],
    repertorios: {
      itens,
      pagina: 0,
      tamanho: 5,
      totalItens: opcoes.totalItens ?? itens.length,
      totalPaginas: 1,
      temProxima: false,
      limitadoAoPlano: opcoes.limitadoAoPlano ?? false,
    },
  };
}

function arvore(props: ComponentProps<typeof RepertoriosDoTemaLista>) {
  return createElement(
    MemoryRouter,
    null,
    createElement(RepertoriosDoTemaLista, props),
  );
}

function renderLista(props: ComponentProps<typeof RepertoriosDoTemaLista>) {
  return render(arvore(props));
}

describe('RepertoriosDoTemaLista', () => {
  it('renderiza os chips na ordem recebida', () => {
    renderLista({ estado: 'ok', dados: dados() });
    const chips = screen
      .getAllByRole('link')
      .filter((link) =>
        link.getAttribute('href')?.startsWith('/repertorio?problema='),
      );
    expect(chips.map((chip) => chip.textContent)).toEqual([
      'Saúde mental',
      'Educação',
    ]);
  });

  it('abre itens na nova aba com o primeiro problema no link', () => {
    renderLista({ estado: 'ok', dados: dados() });
    const link = screen.getByRole('link', { name: /Primeiro repertório/ });
    expect(link.getAttribute('href')).toBe(
      '/repertorio/primeiro?problema=saude-mental',
    );
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('mostra ver todos apenas quando o total supera os itens', () => {
    const { rerender } = renderLista({
      estado: 'ok',
      dados: dados({ totalItens: 12 }),
    });
    const link = screen.getByRole('link', {
      name: 'Ver todos os 12 no Repertório',
    });
    expect(link.getAttribute('href')).toBe('/repertorio');
    rerender(arvore({ estado: 'ok', dados: dados() }));
    expect(screen.queryByText(/Ver todos os/)).toBeNull();
  });

  it('mostra o aviso do plano Grátis somente quando limitado', () => {
    const { rerender } = renderLista({
      estado: 'ok',
      dados: dados({ limitadoAoPlano: true }),
    });
    const aviso = screen.getByText(/No plano Grátis/).closest('div');
    expect(aviso).not.toBeNull();
    expect(
      within(aviso!)
        .getByRole('link', { name: 'Liberar todos com o Pro' })
        .getAttribute('href'),
    ).toBe('/planos');
    rerender(arvore({ estado: 'ok', dados: dados() }));
    expect(screen.queryByText(/No plano Grátis/)).toBeNull();
  });

  it('renderiza o estado vazio com link para o repertório completo', () => {
    renderLista({ estado: 'ok', dados: dados({ vazio: true }) });
    const link = screen.getByRole('link', {
      name: 'Explore o Repertório completo.',
    });
    expect(link.getAttribute('href')).toBe('/repertorio');
    expect(link.getAttribute('target')).toBe('_blank');
  });

  it('renderiza o estado de carregamento', () => {
    renderLista({ estado: 'carregando' });
    expect(
      screen.getByRole('status', { name: 'Carregando repertórios' }),
    ).not.toBeNull();
  });

  it('renderiza o estado de erro sem ocultar o título', () => {
    renderLista({ estado: 'erro' });
    expect(
      screen.getByText('Não foi possível carregar os repertórios agora.'),
    ).not.toBeNull();
    expect(
      screen.getByRole('heading', { name: 'Repertórios para este tema' }),
    ).not.toBeNull();
  });
});
