// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  document.querySelectorAll('script').forEach((script) => script.remove());
  delete window.google;
  vi.resetModules();
});

describe('loadGoogleIdentity', () => {
  it('carrega o script uma única vez para chamadas concorrentes', async () => {
    const { loadGoogleIdentity } = await import('@/lib/googleIdentity');
    const first = loadGoogleIdentity();
    const second = loadGoogleIdentity();
    const script = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]',
    );

    expect(first).toBe(second);
    expect(document.querySelectorAll('script')).toHaveLength(1);
    expect(script?.async).toBe(true);
    expect(script?.defer).toBe(true);

    Object.assign(window, { google: { accounts: { id: {} } } });
    script?.dispatchEvent(new Event('load'));
    await expect(first).resolves.toBe(window.google);
  });

  it('rejeita quando o script falha', async () => {
    const { loadGoogleIdentity } = await import('@/lib/googleIdentity');
    const promise = loadGoogleIdentity();
    const script = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]',
    );

    script?.dispatchEvent(new Event('error'));
    await expect(promise).rejects.toThrow('carregar o Google');
  });
});
