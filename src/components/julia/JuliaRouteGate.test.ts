// @vitest-environment jsdom
import { createElement, useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { JuliaRouteGate } from '@/components/julia/JuliaRouteGate';
import { RESULTADO_CONTENT_CLASS, RESULTADO_SIDEBAR_CLASS } from '@/lib/julia';
import {
  SheetStateProvider,
  useSheetVisibility,
} from '@/components/layout/SheetState';

afterEach(cleanup);

function renderAt(pathname: string) {
  render(
    createElement(
      MemoryRouter,
      { initialEntries: [pathname] },
      createElement(
        JuliaRouteGate,
        null,
        createElement('button', null, 'Botão da Júlia'),
      ),
    ),
  );
}

describe('visibilidade do botão flutuante da Júlia', () => {
  it('renderiza na rota de correção', () => {
    renderAt('/redacoes/abc-123');
    expect(
      screen.queryByRole('button', { name: 'Botão da Júlia' }),
    ).not.toBeNull();
  });

  it.each(['/temas', '/repertorio', '/evolucao'])(
    'não renderiza em %s',
    (pathname) => {
      renderAt(pathname);
      expect(screen.queryByRole('button')).toBeNull();
    },
  );

  it('reserva 112px no fim do container da correção', () => {
    expect(RESULTADO_CONTENT_CLASS).toContain('pb-28');
    expect(RESULTADO_CONTENT_CLASS).toContain('lg:pb-28');
    expect(RESULTADO_SIDEBAR_CLASS).toContain('pb-24');
  });

  it('some com um painel aberto e volta quando ele fecha', () => {
    function Harness() {
      const [open, setOpen] = useState(false);
      useSheetVisibility('test-sheet', open);
      return createElement(
        'div',
        null,
        createElement(
          'button',
          { onClick: () => setOpen((value) => !value) },
          'Alternar painel',
        ),
        createElement(
          JuliaRouteGate,
          null,
          createElement('button', null, 'Botão da Júlia'),
        ),
      );
    }

    render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/redacoes/abc-123'] },
        createElement(SheetStateProvider, null, createElement(Harness)),
      ),
    );
    const toggle = screen.getByRole('button', { name: 'Alternar painel' });
    expect(
      screen.queryByRole('button', { name: 'Botão da Júlia' }),
    ).not.toBeNull();
    fireEvent.click(toggle);
    expect(screen.queryByRole('button', { name: 'Botão da Júlia' })).toBeNull();
    fireEvent.click(toggle);
    expect(
      screen.queryByRole('button', { name: 'Botão da Júlia' }),
    ).not.toBeNull();
  });
});
