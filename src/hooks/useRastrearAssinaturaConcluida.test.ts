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
function Teste({ plano }: { plano: string }) {
  useRastrearAssinaturaConcluida(plano);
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
    render(createElement(Teste, { plano: 'PRO' }));
    expect(rastrear).toHaveBeenCalledWith('assinatura_concluida', {
      ciclo: 'anual',
      origem: 'landing',
    });
    expect(sessionStorage.getItem(CHECKOUT_PENDENTE_KEY)).toBeNull();
  });
  it('não dispara para plano Grátis', () => {
    sessionStorage.setItem(
      CHECKOUT_PENDENTE_KEY,
      JSON.stringify({ ciclo: 'mensal', origem: 'direto', em: Date.now() }),
    );
    render(createElement(Teste, { plano: 'GRATIS' }));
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
    render(createElement(Teste, { plano: 'PRO' }));
    expect(rastrear).not.toHaveBeenCalled();
    expect(sessionStorage.getItem(CHECKOUT_PENDENTE_KEY)).toBeNull();
  });
});
