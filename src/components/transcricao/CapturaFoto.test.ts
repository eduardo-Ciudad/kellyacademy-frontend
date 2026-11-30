// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { createElement, type ComponentProps } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CapturaFoto } from '@/components/transcricao/CapturaFoto';

afterEach(cleanup);

function renderCaptura(overrides: Partial<ComponentProps<typeof CapturaFoto>>) {
  const props: ComponentProps<typeof CapturaFoto> = {
    fotos: [],
    preparando: false,
    restantes: 2,
    atingido: false,
    periodo: 'DIA',
    linkEditor: '/editor',
    onAdicionar: vi.fn(),
    onTrocar: vi.fn(),
    onRemover: vi.fn(),
    onLer: vi.fn(),
    ...overrides,
  };
  render(createElement(MemoryRouter, null, createElement(CapturaFoto, props)));
}

describe('CapturaFoto', () => {
  it('mostra o saldo mensal', () => {
    renderCaptura({ periodo: 'MES' });
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === 'SPAN' &&
          element.textContent === '2 transcrições restantes neste mês',
      ),
    ).toBeTruthy();
  });

  it('mantém o saldo diário', () => {
    renderCaptura({ periodo: 'DIA' });
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === 'SPAN' &&
          element.textContent === '2 transcrições restantes hoje',
      ),
    ).toBeTruthy();
  });
});
