// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TemaCard, Temas } from './Temas';
import type { ResumoRedacao, Tema } from '@/types/api';

vi.mock('@/components/layout/AccountButton', () => ({
  AccountButton: () => null,
}));

vi.mock('@/hooks/usePlano', () => ({
  usePlano: () => ({ isLoading: false, libera: () => true }),
}));

vi.mock('@/hooks/useTemas', () => ({
  useTemas: () => ({
    data: [],
    isLoading: false,
    isError: false,
    refetch: vi.fn(),
  }),
}));

vi.mock('@/hooks/useRedacoes', () => ({
  useRedacoes: () => ({
    data: [],
    isLoading: false,
    isError: false,
    refetch: vi.fn(),
  }),
}));

afterEach(cleanup);

describe('Temas — filtros', () => {
  it('renderiza os filtros na ordem esperada com Todos ativo', () => {
    render(createElement(MemoryRouter, null, createElement(Temas)));

    const filtros = [
      screen.getByRole('button', { name: 'Todos' }),
      screen.getByRole('button', { name: 'Seus temas' }),
      screen.getByRole('button', { name: 'Não praticados' }),
      screen.getByRole('button', { name: /Já praticados/ }),
    ];

    for (let index = 0; index < filtros.length - 1; index += 1) {
      expect(
        filtros[index].compareDocumentPosition(filtros[index + 1]) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }
    expect(filtros[0].className).toContain('border-accent');
    expect(filtros[0].className).toContain('bg-nav-active');
    expect(
      filtros
        .slice(1)
        .every((filtro) => !filtro.className.includes('bg-nav-active')),
    ).toBe(true);
  });
});

const tema: Tema = {
  id: 'tema-1',
  titulo: 'Desafios da educação brasileira',
  textosMotivadores: null,
  origem: 'ENEM_OFICIAL',
  ano: 2024,
};

function tentativa(
  id: string,
  notaTotal: number | null,
  enviadaEm: string,
): ResumoRedacao {
  return {
    id,
    temaId: tema.id,
    temaTitulo: tema.titulo,
    tipo: 'PRATICA',
    origem: 'DIGITADO',
    status: 'AVALIADA',
    enviadaEm,
    notaTotal,
  };
}

describe('card de tema', () => {
  it('mostra tentativas, melhor, última nota e a ação de repetir', () => {
    render(
      createElement(
        MemoryRouter,
        null,
        createElement(TemaCard, {
          tema,
          attempts: [
            tentativa('1', 800, '2026-10-01T12:00:00Z'),
            tentativa('2', 720, '2026-11-01T12:00:00Z'),
          ],
        }),
      ),
    );

    const card = screen.getByRole('link', { name: /Desafios da educação/ });
    expect(card.textContent).toContain('Tentativas2');
    expect(card.textContent).toContain('Melhor800');
    expect(card.textContent).toContain('Última720');
    expect(card.textContent).toContain('Praticar de novo');
  });

  it('omite a última nota quando ela não está disponível', () => {
    render(
      createElement(
        MemoryRouter,
        null,
        createElement(TemaCard, {
          tema,
          attempts: [tentativa('1', null, '2026-10-01T12:00:00Z')],
        }),
      ),
    );

    expect(screen.getByText('Tentativas')).toBeTruthy();
    expect(screen.getByText('Melhor')).toBeTruthy();
    expect(screen.queryByText('Última')).toBeNull();
    expect(screen.getByText('Praticar de novo')).toBeTruthy();
  });

  it('mantém o formato de tema ainda não praticado', () => {
    render(
      createElement(
        MemoryRouter,
        null,
        createElement(TemaCard, { tema, attempts: [] }),
      ),
    );

    expect(screen.getByText('Ainda não praticado')).toBeTruthy();
    expect(screen.getByText('Começar')).toBeTruthy();
    expect(screen.queryByText('Tentativas')).toBeNull();
  });
});
