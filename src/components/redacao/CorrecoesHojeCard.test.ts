// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CorrecoesHojeCard } from '@/components/redacao/CorrecoesHojeCard';

const uso = vi.hoisted<{
  usadas: number;
  limite: number;
  periodo: 'DIA' | 'MES' | undefined;
  isLoading: boolean;
  isError: boolean;
}>(() => ({
  usadas: 2,
  limite: 4,
  periodo: 'MES',
  isLoading: false,
  isError: false,
}));

vi.mock('@/hooks/useCorrecoesHoje', () => ({ useCorrecoesHoje: () => uso }));

afterEach(cleanup);

describe('CorrecoesHojeCard', () => {
  it('mostra o saldo mensal', () => {
    uso.periodo = 'MES';
    render(createElement(CorrecoesHojeCard));
    expect(screen.getByText('Correções do mês')).toBeTruthy();
    expect(
      screen.getByLabelText('2 de 4 correções usadas neste mês'),
    ).toBeTruthy();
    expect(screen.getByText('Renova dia 1º')).toBeTruthy();
  });

  it('mantém os textos diários', () => {
    uso.periodo = 'DIA';
    render(createElement(CorrecoesHojeCard));
    expect(screen.getByText('Correções hoje')).toBeTruthy();
    expect(screen.getByLabelText('2 de 4 correções usadas hoje')).toBeTruthy();
    expect(screen.getByText('Renova à meia-noite')).toBeTruthy();
  });
});
