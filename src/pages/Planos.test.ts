// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toast } from 'sonner';
import { abrirPortal, iniciarCheckout } from '@/lib/assinatura';
import { ApiError } from '@/lib/api';
import { rastrear } from '@/lib/eventos';
import { Planos } from '@/pages/Planos';

vi.mock('sonner', () => ({ toast: { error: vi.fn() } }));
vi.mock('@/components/layout/AccountButton', () => ({
  AccountButton: () => null,
}));
const { planoMock } = vi.hoisted(() => ({
  planoMock: {
    plano: 'GRATIS',
    ehPro: false,
    libera: () => false,
    limites: {
      correcoes: { quantidade: 4, periodo: 'MES' },
      transcricoes: { quantidade: 2, periodo: 'MES' },
    },
    assinatura: null,
    origem: null,
    concessao: null,
    isLoading: false,
  },
}));
vi.mock('@/hooks/usePlano', () => ({
  planoQueryKey: ['usuarios', 'me', 'plano'],
  usePlano: () => planoMock,
}));
vi.mock('@/lib/assinatura', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/assinatura')>()),
  pagamentoHabilitado: true,
  abrirPortal: vi.fn(),
  iniciarCheckout: vi.fn(),
}));
vi.mock('@/lib/eventos', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/eventos')>()),
  rastrear: vi.fn(),
}));

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

function normalizeText(value: string | null) {
  return value?.replace(/\s+/g, ' ').trim() ?? '';
}

function button(container: HTMLElement, label: string) {
  return Array.from(container.querySelectorAll('button')).find((item) =>
    normalizeText(item.textContent).includes(label),
  )!;
}

function LocationSearch() {
  const location = useLocation();
  return createElement(
    'output',
    { 'data-location-search': true },
    location.search,
  );
}

describe('página de planos', () => {
  let container: HTMLDivElement;
  let root: Root;
  let queryClient: QueryClient;

  function renderPage(initialEntry = '/planos') {
    act(() => {
      root.render(
        createElement(
          QueryClientProvider,
          { client: queryClient },
          createElement(
            MemoryRouter,
            { initialEntries: [initialEntry] },
            createElement(Planos),
            createElement(LocationSearch),
          ),
        ),
      );
    });
  }

  beforeEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
    Object.assign(planoMock, {
      plano: 'GRATIS',
      ehPro: false,
      assinatura: null,
      origem: null,
      concessao: null,
    });
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    queryClient = new QueryClient({
      defaultOptions: { mutations: { retry: false } },
    });
    renderPage();
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('rastreia a origem, remove a URL e guarda o checkout mensal', () => {
    act(() => {
      root.unmount();
      root = createRoot(container);
      vi.clearAllMocks();
      renderPage('/planos?origem=editor');
    });

    expect(rastrear).toHaveBeenCalledWith('planos_visto', {
      origem: 'editor',
    });
    expect(container.querySelector('[data-location-search]')?.textContent).toBe(
      '',
    );

    act(() => button(container, 'Assinar Pro').click());
    expect(rastrear).toHaveBeenCalledWith('checkout_iniciado', {
      ciclo: 'mensal',
      origem: 'editor',
    });
    expect(
      JSON.parse(sessionStorage.getItem('kelly_checkout_pendente')!),
    ).toMatchObject({
      ciclo: 'mensal',
      origem: 'editor',
    });
  });

  it('mostra o preço mensal e o total anual vindos dos dados da landing', () => {
    expect(normalizeText(container.textContent)).toContain('R$ 30/mês');

    act(() => button(container, 'Anual').click());

    const text = normalizeText(container.textContent);
    expect(text).toContain('R$ 21/mês');
    expect(text).toContain('R$ 252/ano');
    expect(text).toContain('cobrado anualmente');
  });

  it('alinha apoio abaixo do preço e mantém a ação no fim dos dois cards', () => {
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>('[data-plan-card]'),
    );

    expect(cards).toHaveLength(2);
    expect(
      cards.map((card) =>
        normalizeText(
          card.querySelector('[data-plan-support]')?.textContent ?? null,
        ),
      ),
    ).toEqual(['sem cartão', 'cancele quando quiser']);
    cards.forEach((card) => {
      const action = card.querySelector('[data-plan-action]');
      expect(action).not.toBeNull();
      expect(action?.classList.contains('mt-auto')).toBe(true);
    });
  });

  it('troca o botão pela mensagem de assinante quando recebe 409', async () => {
    vi.mocked(iniciarCheckout).mockRejectedValueOnce(
      new ApiError({
        code: 'HTTP',
        status: 409,
        codigo: 'ASSINATURA_EXISTENTE',
        detail: 'Assinatura já existe.',
      }),
    );

    await act(async () => {
      button(container, 'Assinar Pro').click();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(container.textContent).toContain('Você já é assinante Pro.');
    expect(button(container, 'Assinar Pro')).toBeUndefined();
    expect(toast.error).not.toHaveBeenCalled();
  });

  it('mostra em toast o detail retornado no 503', async () => {
    vi.mocked(iniciarCheckout).mockRejectedValueOnce(
      new ApiError({
        code: 'HTTP',
        status: 503,
        codigo: 'PAGAMENTO_INDISPONIVEL',
        detail: 'Pagamentos temporariamente indisponíveis.',
      }),
    );

    await act(async () => {
      button(container, 'Assinar Pro').click();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(toast.error).toHaveBeenCalledWith(
      'Pagamentos temporariamente indisponíveis.',
    );
  });

  it('mostra a validade da concessão e não oferece assinatura', () => {
    Object.assign(planoMock, {
      plano: 'PRO',
      ehPro: true,
      origem: 'CONCESSAO',
      concessao: { fim: '2026-12-15T23:59:59-03:00' },
    });
    act(() => {
      root.unmount();
      root = createRoot(container);
      renderPage();
    });

    expect(normalizeText(container.textContent)).toContain(
      'Pro liberado até 15/12/2026',
    );
    expect(button(container, 'Assinar Pro')).toBeUndefined();
    expect(button(container, 'Gerenciar assinatura')).toBeUndefined();
  });

  it('abre o portal para uma assinatura Pro', async () => {
    Object.assign(planoMock, {
      plano: 'PRO',
      ehPro: true,
      origem: 'ASSINATURA',
      assinatura: {
        cancelarNoFimDoPeriodo: false,
        periodoAtualFim: '2026-12-15T23:59:59-03:00',
      },
    });
    vi.mocked(abrirPortal).mockResolvedValueOnce({
      url: 'https://billing.stripe.com/test',
    });
    act(() => {
      root.unmount();
      root = createRoot(container);
      renderPage();
    });
    const assignMock = vi.fn();
    const windowMock = Object.create(window) as Window;
    Object.defineProperty(windowMock, 'location', {
      value: { ...window.location, assign: assignMock },
    });
    vi.stubGlobal('window', windowMock);

    await act(async () => {
      button(container, 'Gerenciar assinatura').click();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(abrirPortal).toHaveBeenCalledOnce();
    expect(assignMock).toHaveBeenCalledWith('https://billing.stripe.com/test');
  });

  it('mostra o acesso a faturas anteriores apenas para o plano Grátis', () => {
    expect(container.textContent).toContain(
      'Ver faturas de assinaturas anteriores',
    );

    Object.assign(planoMock, { plano: 'PRO', ehPro: true });
    act(() => {
      root.unmount();
      root = createRoot(container);
      renderPage();
    });

    expect(container.textContent).not.toContain(
      'Ver faturas de assinaturas anteriores',
    );
  });

  it('explica quando o aluno nunca teve cliente de pagamento', async () => {
    vi.mocked(abrirPortal).mockRejectedValueOnce(
      new ApiError({
        code: 'HTTP',
        status: 409,
        codigo: 'SEM_CLIENTE_PAGAMENTO',
        detail: 'Você ainda não tem assinatura para gerenciar.',
      }),
    );

    await act(async () => {
      button(container, 'Ver faturas de assinaturas anteriores').click();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(toast.error).toHaveBeenCalledWith(
      'Você ainda não tem assinatura para gerenciar.',
    );
  });

  it('informa quando tentar novamente após limite do portal', async () => {
    vi.mocked(abrirPortal).mockRejectedValueOnce(
      new ApiError({
        code: 'HTTP',
        status: 429,
        detail: 'Muitas tentativas.',
        retryAfter: 90,
      }),
    );

    await act(async () => {
      button(container, 'Ver faturas de assinaturas anteriores').click();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(toast.error).toHaveBeenCalledWith(
      expect.stringContaining('1 min e 30 s'),
    );
  });

  it('atualiza o plano no retorno do portal e remove o parâmetro', () => {
    vi.useFakeTimers();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');
    act(() => {
      root.unmount();
      root = createRoot(container);
      renderPage('/planos?portal=retorno&origem=stripe');
    });

    expect(invalidateSpy).toHaveBeenCalledTimes(1);
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ['usuarios', 'me', 'plano'],
    });
    expect(container.querySelector('[data-location-search]')?.textContent).toBe(
      '',
    );

    act(() => {
      vi.advanceTimersByTime(3_000);
    });
    expect(invalidateSpy).toHaveBeenCalledTimes(2);
    act(() => {
      vi.advanceTimersByTime(5_000);
    });
    expect(invalidateSpy).toHaveBeenCalledTimes(3);
    vi.useRealTimers();
  });
});
