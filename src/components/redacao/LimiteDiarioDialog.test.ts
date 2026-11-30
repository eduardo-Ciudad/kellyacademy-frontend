// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { LimiteDiarioDialog } from '@/components/redacao/LimiteDiarioDialog';

afterEach(cleanup);

function renderDialog(periodo: 'DIA' | 'MES') {
  render(
    createElement(
      MemoryRouter,
      null,
      createElement(
        Routes,
        null,
        createElement(Route, {
          path: '*',
          element: createElement(LimiteDiarioDialog, {
            open: true,
            onOpenChange: () => undefined,
            limite: periodo === 'MES' ? 4 : 3,
            retryAfter: 7200,
            periodo,
            renovaEm: '2026-12-01T03:00:00Z',
          }),
        }),
        createElement(Route, {
          path: '/planos',
          element: createElement('p', null, 'Página de planos'),
        }),
      ),
    ),
  );
}

describe('LimiteDiarioDialog', () => {
  it('explica a renovação mensal e leva aos planos sem mostrar horas', () => {
    renderDialog('MES');
    expect(
      screen.getByText('Você usou suas 4 correções deste mês'),
    ).toBeTruthy();
    expect(screen.getByText(/dia 1º de dezembro/)).toBeTruthy();
    expect(screen.queryByText(/2h/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Conhecer o Pro' }));
    expect(screen.getByText('Página de planos')).toBeTruthy();
  });

  it('continua mostrando as horas no período diário', () => {
    renderDialog('DIA');
    expect(screen.getByText('2h')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Conhecer o Pro' })).toBeNull();
  });
});
