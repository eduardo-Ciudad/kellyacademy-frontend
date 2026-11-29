// @vitest-environment jsdom
import { createElement } from 'react';
import type { ComponentProps } from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { RepertoriosDoTemaLista } from '@/components/redacao/RepertoriosDoTemaLista';
import type {
  ProblemaSocial,
  RepertorioResumo,
  RepertoriosDoTema,
} from '@/types/api';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const problemas: ProblemaSocial[] = [
  { slug: 'saude-mental', nome: 'Saúde mental', macroeixo: 'saude' },
  { slug: 'educacao', nome: 'Educação', macroeixo: 'educacao' },
];

function item(
  codigo: string,
  nome: string,
  slugs: string[],
): RepertorioResumo {
  return {
    codigo,
    nome,
    subtitulo: `${nome} complementar`,
    tipo: 'CULTURAL_WORK',
    tipoDescricao: 'FILME / ANIMAÇÃO',
    lembreNaProva: `Texto completo para lembrar sobre ${nome}.`,
    saturacao: null,
    riscoUso: null,
    problemas: problemas.filter((problema) => slugs.includes(problema.slug)),
  };
}

function dados(
  opcoes: {
    limitadoAoPlano?: boolean;
    vazio?: boolean;
  } = {},
): RepertoriosDoTema {
  const itens = opcoes.vazio
    ? []
    : [
        item('primeiro', 'Primeiro repertório', ['saude-mental']),
        item('segundo', 'Segundo repertório', ['educacao']),
        item('terceiro', 'Terceiro repertório', ['saude-mental']),
        item('quarto', 'Quarto repertório', ['educacao']),
        item('quinto', 'Quinto repertório', ['saude-mental']),
      ];
  return {
    problemas: opcoes.vazio ? [] : problemas,
    repertorios: {
      itens,
      pagina: 0,
      tamanho: 20,
      totalItens: itens.length,
      totalPaginas: 1,
      temProxima: false,
      limitadoAoPlano: opcoes.limitadoAoPlano ?? false,
    },
  };
}

const propsBase = {
  estado: 'ok' as const,
  temaTitulo: 'Saúde & educação',
  temaPersonalizado: false,
};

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

function botaoItem(nome: string) {
  return screen.getByRole('button', { name: new RegExp(nome) });
}

describe('RepertoriosDoTemaLista', () => {
  it('começa com Todos selecionado e filtra ao clicar em um problema', async () => {
    const user = userEvent.setup();
    const scrollIntoView = vi.fn();
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: scrollIntoView,
    });
    renderLista({ ...propsBase, dados: dados() });
    const todos = screen.getByRole('button', {
      name: 'Todos, 5 repertórios',
    });
    const saude = screen.getByRole('button', {
      name: 'Saúde mental, 3 repertórios',
    });
    expect(todos.getAttribute('aria-pressed')).toBe('true');
    expect(saude.getAttribute('aria-pressed')).toBe('false');

    await user.click(saude);

    expect(todos.getAttribute('aria-pressed')).toBe('false');
    expect(saude.getAttribute('aria-pressed')).toBe('true');
    expect(scrollIntoView).toHaveBeenCalledWith(
      expect.objectContaining({ inline: 'nearest', block: 'nearest' }),
    );
    expect(screen.queryByText('Segundo repertório')).toBeNull();
    expect(screen.getByText('Quinto repertório')).not.toBeNull();
  });

  it('mantém a faixa de chips dentro da largura do card', () => {
    renderLista({ ...propsBase, dados: dados() });
    const grupo = screen.getByRole('group', {
      name: 'Filtrar por problema social',
    });
    expect(grupo.classList.contains('-mx-[22px]')).toBe(false);
    expect(grupo.classList.contains('px-[22px]')).toBe(false);
    expect(grupo.classList.contains('min-w-0')).toBe(true);
    expect(grupo.classList.contains('w-full')).toBe(true);
  });

  it('mostra três itens e revela o restante', async () => {
    const user = userEvent.setup();
    renderLista({ ...propsBase, dados: dados() });
    expect(screen.getAllByRole('button', { expanded: false })).toHaveLength(3);
    expect(screen.queryByText('Quarto repertório')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Mostrar mais 2' }));

    expect(screen.getAllByRole('button', { expanded: false })).toHaveLength(5);
    expect(screen.getByText('Quinto repertório')).not.toBeNull();
  });

  it('expande um item com texto completo e link em nova aba', async () => {
    const user = userEvent.setup();
    renderLista({ ...propsBase, dados: dados() });
    const primeiro = botaoItem('Primeiro repertório');
    expect(primeiro.getAttribute('aria-expanded')).toBe('false');

    await user.click(primeiro);

    expect(primeiro.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('Lembre na prova')).not.toBeNull();
    expect(
      screen.getByText('Texto completo para lembrar sobre Primeiro repertório.'),
    ).not.toBeNull();
    const link = screen.getByRole('link', { name: /Ver ficha completa/ });
    expect(link.getAttribute('href')).toBe(
      '/repertorio/primeiro?problema=saude-mental',
    );
    expect(link.getAttribute('target')).toBe('_blank');
  });

  it('fecha o item anterior ao abrir outro', async () => {
    const user = userEvent.setup();
    renderLista({ ...propsBase, dados: dados() });
    const primeiro = botaoItem('Primeiro repertório');
    const segundo = botaoItem('Segundo repertório');
    await user.click(primeiro);
    await user.click(segundo);
    expect(primeiro.getAttribute('aria-expanded')).toBe('false');
    expect(segundo.getAttribute('aria-expanded')).toBe('true');
  });

  it('copia o nome e mostra a confirmação', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    renderLista({ ...propsBase, dados: dados() });
    await user.click(botaoItem('Primeiro repertório'));
    await user.click(screen.getByRole('button', { name: 'Copiar nome' }));
    expect(writeText).toHaveBeenCalledWith('Primeiro repertório');
    expect(screen.getByRole('button', { name: 'Copiado' })).not.toBeNull();
  });

  it('mostra a faixa Grátis antes dos chips somente quando limitado', () => {
    const { rerender } = renderLista({
      ...propsBase,
      dados: dados({ limitadoAoPlano: true }),
    });
    const faixa = screen.getByText('Grátis: 1 repertório por problema').closest(
      'div',
    );
    const grupo = screen.getByRole('group', {
      name: 'Filtrar por problema social',
    });
    expect(faixa).not.toBeNull();
    expect(
      faixa!.compareDocumentPosition(grupo) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).not.toBe(0);
    expect(
      within(faixa!).getByRole('link', { name: 'Liberar todos com o Pro' }),
    ).not.toBeNull();

    rerender(arvore({ ...propsBase, dados: dados() }));
    expect(screen.queryByText('Grátis: 1 repertório por problema')).toBeNull();
  });

  it('mostra o vazio personalizado com busca pelo título', () => {
    renderLista({
      ...propsBase,
      dados: dados({ vazio: true }),
      temaPersonalizado: true,
    });
    expect(screen.getByText(/Temas escritos por você/)).not.toBeNull();
    const link = screen.getByRole('link', { name: /Buscar no Repertório/ });
    expect(link.getAttribute('href')).toBe(
      '/repertorio?q=Sa%C3%BAde%20%26%20educa%C3%A7%C3%A3o',
    );
    expect(link.getAttribute('target')).toBe('_blank');
  });

  it('expõe aria-busy durante o carregamento', () => {
    renderLista({
      ...propsBase,
      estado: 'carregando',
    });
    expect(
      screen
        .getByRole('status', { name: 'Carregando repertórios' })
        .getAttribute('aria-busy'),
    ).toBe('true');
  });

  it('tenta novamente após erro', async () => {
    const user = userEvent.setup();
    const onTentarDeNovo = vi.fn();
    renderLista({
      ...propsBase,
      estado: 'erro',
      onTentarDeNovo,
    });
    await user.click(screen.getByRole('button', { name: 'Tentar de novo' }));
    expect(onTentarDeNovo).toHaveBeenCalledOnce();
  });
});
