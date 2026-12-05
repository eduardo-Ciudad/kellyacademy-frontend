// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CookieBanner } from './CookieBanner';
import { overlayStore } from '@/components/landing/hooks/overlayStore';

describe('CookieBanner compact actions', () => {
  function mockMatchMedia(isMobile: boolean) {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(max-width: 959px)' ? isMobile : !isMobile,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  }

  beforeEach(() => {
    mockMatchMedia(true);
  });

  afterEach(() => {
    Reflect.deleteProperty(window, 'matchMedia');
  });

  it('keeps accept and refuse wired in the compact presentation', async () => {
    const user = userEvent.setup();
    const onDecision = vi.fn();

    render(
      <CookieBanner
        currentConsent={null}
        openedFromPreferences={false}
        onDecision={onDecision}
        onClosePreferences={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Aceitar' }));
    await user.click(screen.getByRole('button', { name: 'Recusar' }));

    expect(onDecision).toHaveBeenNthCalledWith(1, 'granted');
    expect(onDecision).toHaveBeenNthCalledWith(2, 'denied');
    expect(screen.getByRole('button', { name: 'Ajustar' })).toBeTruthy();
    expect(document.documentElement.style.getPropertyValue('--consent-h')).not.toBe('');
    expect(overlayStore.isAnyOpen()).toBe(true);
  });

  it('uses the desktop customization label on desktop', () => {
    mockMatchMedia(false);

    render(
      <CookieBanner
        currentConsent={null}
        openedFromPreferences={false}
        onDecision={vi.fn()}
        onClosePreferences={vi.fn()}
      />,
    );

    expect(screen.getByRole('button', { name: 'Personalizar' })).toBeTruthy();
  });
});
