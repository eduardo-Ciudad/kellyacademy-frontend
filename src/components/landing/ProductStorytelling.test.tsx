// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

vi.hoisted(() => {
  if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }),
    });
  }
});

vi.mock('@gsap/react', () => ({ useGSAP: () => undefined }));
vi.mock('@/lib/landingCta', () => ({
  LANDING_CTA_PATH: '/criar-conta',
  trackLandingCtaClick: vi.fn(),
}));

import { ProductStorytelling } from './ProductStorytelling';

describe('ProductStorytelling', () => {
  it('apresenta uma narrativa única com etapas acessíveis e dados demonstrativos', () => {
    render(
      <MemoryRouter>
        <ProductStorytelling />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /veja onde/i })).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'Etapas da correção' })).toBeTruthy();
    expect(screen.getAllByRole('button')).toHaveLength(6);
    expect(screen.getAllByRole('button')[0].getAttribute('aria-current')).toBe('step');
    expect(screen.getByText(/Nota demonstrativa: 880 \/ 1000/)).toBeTruthy();
    expect(screen.getByRole('link', { name: /ver onde a minha perde pontos/i }).getAttribute('href')).toBe('/criar-conta');
  });
});
