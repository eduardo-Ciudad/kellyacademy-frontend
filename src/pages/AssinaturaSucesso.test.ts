// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, render } from '@testing-library/react';
import { createElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CHECKOUT_PENDENTE_KEY } from '@/hooks/useRastrearAssinaturaConcluida';
import { rastrear } from '@/lib/eventos';
import { AssinaturaSucesso } from '@/pages/AssinaturaSucesso';

vi.mock('@/lib/eventos', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/eventos')>()),
  rastrear: vi.fn(),
}));

function renderPage(entry: string) {
  const queryClient = new QueryClient();
  return render(
    createElement(
      QueryClientProvider,
      { client: queryClient },
      createElement(
        MemoryRouter,
        { initialEntries: [entry] },
        createElement(AssinaturaSucesso),
      ),
    ),
  );
}

function salvarCheckout() {
  sessionStorage.setItem(
    CHECKOUT_PENDENTE_KEY,
    JSON.stringify({ ciclo: 'mensal', origem: 'editor', em: Date.now() }),
  );
}

describe('AssinaturaSucesso', () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.clearAllMocks();
  });
  afterEach(cleanup);

  it('rastreia com session_id e remove o checkout pendente', () => {
    salvarCheckout();
    renderPage('/assinatura/sucesso?session_id=cs_test_123');
    expect(rastrear).toHaveBeenCalledWith('assinatura_concluida', {
      ciclo: 'mensal',
      origem: 'editor',
    });
    expect(sessionStorage.getItem(CHECKOUT_PENDENTE_KEY)).toBeNull();
  });

  it('não rastreia sem session_id', () => {
    salvarCheckout();
    renderPage('/assinatura/sucesso');
    expect(rastrear).not.toHaveBeenCalled();
    expect(sessionStorage.getItem(CHECKOUT_PENDENTE_KEY)).not.toBeNull();
  });

  it('não rastreia novamente sem a chave', () => {
    salvarCheckout();
    const first = renderPage('/assinatura/sucesso?session_id=cs_test_123');
    first.unmount();
    renderPage('/assinatura/sucesso?session_id=cs_test_123');
    expect(rastrear).toHaveBeenCalledTimes(1);
  });
});
