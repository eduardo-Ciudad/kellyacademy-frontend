// @vitest-environment jsdom

import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';

const { loadGoogleIdentity } = vi.hoisted(() => ({
  loadGoogleIdentity: vi.fn(),
}));
vi.mock('@/lib/googleIdentity', () => ({ loadGoogleIdentity }));

import { BotaoGoogle } from '@/components/auth/BotaoGoogle';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

describe('BotaoGoogle', () => {
  let container: HTMLDivElement;
  let root: Root;

  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    loadGoogleIdentity.mockReset();
  });

  it('não renderiza nada sem Client ID', () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', '');
    container = document.createElement('div');
    root = createRoot(container);

    act(() => {
      root.render(
        createElement(BotaoGoogle, {
          context: 'signin',
          onCredential: vi.fn(),
        }),
      );
    });

    expect(container.firstChild).toBeNull();
    expect(loadGoogleIdentity).not.toHaveBeenCalled();
  });

  it('inicializa, renderiza com as opções do contrato e repassa o credential', async () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', 'client-id');
    const initialize = vi.fn();
    const renderButton = vi.fn();
    const credentialHandler = vi.fn();
    loadGoogleIdentity.mockResolvedValue({
      accounts: { id: { initialize, renderButton } },
    });
    container = document.createElement('div');
    root = createRoot(container);

    await act(async () => {
      root.render(
        createElement(BotaoGoogle, {
          context: 'signup',
          onCredential: credentialHandler,
        }),
      );
      await Promise.resolve();
    });

    expect(initialize).toHaveBeenCalledWith(
      expect.objectContaining({
        client_id: 'client-id',
        ux_mode: 'popup',
        context: 'signup',
        auto_select: false,
        cancel_on_tap_outside: true,
      }),
    );
    expect(renderButton).toHaveBeenCalledWith(
      expect.any(HTMLElement),
      expect.objectContaining({
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        logo_alignment: 'left',
        locale: 'pt-BR',
        width: 400,
      }),
    );

    const initializeOptions = initialize.mock.calls[0]?.[0] as unknown as {
      callback: (response: { credential: string }) => void;
    };
    const callback = initializeOptions.callback;
    callback({ credential: 'google-credential' });
    expect(credentialHandler).toHaveBeenCalledWith('google-credential');
  });
});
