// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { createElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '@/lib/api';

const mocks = vi.hoisted(() => ({
  login: vi.fn(),
  navigate: vi.fn(),
  mutateAsync: vi.fn(),
  isPending: false,
}));

vi.mock('@/lib/auth', () => ({
  useAuth: () => ({ login: mocks.login }),
}));

vi.mock('@/hooks/useLoginGoogle', () => ({
  useLoginGoogle: () => ({
    isPending: mocks.isPending,
    mutateAsync: mocks.mutateAsync,
  }),
  mensagemErroLoginGoogle: (error: unknown) => {
    if (!(error instanceof ApiError)) return undefined;
    return error.status === 401
      ? 'Não foi possível entrar com o Google. Tente novamente.'
      : error.detail;
  },
}));

vi.mock('@/components/auth/BotaoGoogle', () => ({
  BotaoGoogle: (props: { onCredential: (credential: string) => void }) =>
    createElement(
      'button',
      {
        type: 'button',
        onClick: () => props.onCredential('header.eyJlbWFpbCI6Imp1bGlhQGV4YW1wbGUuY29tIn0.signature'),
      },
      'Continuar com Google',
    ),
  DivisorGoogle: () => createElement('div', null, 'ou'),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>(
    'react-router-dom',
  );
  return { ...actual, useNavigate: () => mocks.navigate };
});

import { Entrar } from '@/pages/Entrar';

function renderPage() {
  return render(
    createElement(
      QueryClientProvider,
      { client: new QueryClient() },
      createElement(
        MemoryRouter,
        { initialEntries: ['/entrar'] },
        createElement(Entrar),
      ),
    ),
  );
}

describe('Entrar com Google', () => {
  afterEach(() => cleanup());

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', 'client-id');
    mocks.isPending = false;
  });

  it('faz login com o email do payload e navega após sucesso', async () => {
    mocks.mutateAsync.mockImplementation(() => {
      mocks.login(
        {
          accessToken: 'access-token',
          expiraEm: '2099-01-01T00:00:00Z',
          email: 'julia@example.com',
        },
        undefined,
      );
      return Promise.resolve({});
    });
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: 'Continuar com Google' }));

    await waitFor(() => expect(mocks.login).toHaveBeenCalled());
    expect(mocks.login).toHaveBeenCalledWith(
      expect.objectContaining({ email: 'julia@example.com' }),
      undefined,
    );
    expect(mocks.navigate).toHaveBeenCalledWith('/', { replace: true });
  });

  it('mostra a mensagem fixa quando o backend responde 401', async () => {
    mocks.mutateAsync.mockRejectedValue(
      new ApiError({
        code: 'HTTP',
        status: 401,
        detail: 'E-mail ou senha inválidos',
      }),
    );
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: 'Continuar com Google' }));

    expect(
      await screen.findByText(
        'Não foi possível entrar com o Google. Tente novamente.',
      ),
    ).toBeTruthy();
    expect(screen.queryByText('E-mail ou senha inválidos')).toBeNull();
  });

  it('desabilita os campos enquanto a requisição está em andamento', () => {
    mocks.isPending = true;
    renderPage();

    expect(document.querySelector('fieldset')?.disabled).toBe(true);
  });
});
