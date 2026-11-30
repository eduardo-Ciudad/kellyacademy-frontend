// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { createElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CHECKOUT_PENDENTE_KEY,
  useRastrearAssinaturaConcluida,
} from '@/hooks/useRastrearAssinaturaConcluida';
import { rastrear } from '@/lib/eventos';
vi.mock('@/lib/eventos', () => ({ rastrear: vi.fn() }));
function Teste({ confirmado }: { confirmado: boolean }) {
  useRastrearAssinaturaConcluida(confirmado);
  return null;
}
describe('useRastrearAssinaturaConcluida', () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.clearAllMocks();
  });
  it('dispara para PRO com checkout válido e remove a chave', () => {
    sessionStorage.setItem(
      CHECKOUT_PENDENTE_KEY,
      JSON.stringify({ ciclo: 'anual', origem: 'landing', em: Date.now() }),
    );
    render(createElement(Teste, { confirmado: true }));
    expect(rastrear).toHaveBeenCalledWith('assinatura_concluida', {
      ciclo: 'anual',
      origem: 'landing',
    });
    expect(sessionStorage.getItem(CHECKOUT_PENDENTE_KEY)).toBeNull();
  });
  it('não dispara sem confirmação', () => {
    sessionStorage.setItem(
      CHECKOUT_PENDENTE_KEY,
      JSON.stringify({ ciclo: 'mensal', origem: 'direto', em: Date.now() }),
    );
    render(createElement(Teste, { confirmado: false }));
    expect(rastrear).not.toHaveBeenCalled();
    expect(sessionStorage.getItem(CHECKOUT_PENDENTE_KEY)).not.toBeNull();
  });
  it('remove uma chave vencida sem disparar', () => {
    sessionStorage.setItem(
      CHECKOUT_PENDENTE_KEY,
      JSON.stringify({
        ciclo: 'mensal',
        origem: 'direto',
        em: Date.now() - 2 * 60 * 60 * 1000,
      }),
    );
    render(createElement(Teste, { confirmado: true }));
    expect(rastrear).not.toHaveBeenCalled();
    expect(sessionStorage.getItem(CHECKOUT_PENDENTE_KEY)).toBeNull();
  });
});
