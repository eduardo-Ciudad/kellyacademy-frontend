// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { scrollTo, getById, trackLandingCtaClick } = vi.hoisted(() => ({
  scrollTo: vi.fn(),
  getById: vi.fn(() => ({ start: 100, end: 700 })),
  trackLandingCtaClick: vi.fn(),
}));

vi.mock('@gsap/react', () => ({ useGSAP: vi.fn() }));
vi.mock('gsap', () => ({
  default: {
    registerPlugin: vi.fn(),
    matchMedia: vi.fn(),
    set: vi.fn(),
    utils: { toArray: vi.fn(() => []) },
  },
}));
vi.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: { create: vi.fn(), getById },
}));
vi.mock('motion/react', () => ({ useReducedMotion: () => false }));
vi.mock('@/hooks/lenisInstance', () => ({ getLenis: () => ({ scrollTo }) }));
vi.mock('@/lib/landingCta', () => ({
  LANDING_CTA_PATH: '/criar-conta',
  trackLandingCtaClick,
}));

import { Recursos } from './Recursos';
import { stepScrollTarget } from './fx/redacaoMotion';

describe('Recursos desktop', () => {
  beforeEach(() => {
    scrollTo.mockClear();
    getById.mockClear();
    trackLandingCtaClick.mockClear();
  });

  function renderRecursos() {
    return render(
      <MemoryRouter>
        <Recursos />
      </MemoryRouter>,
    );
  }

  it('renderiza tabs, painel, cena ativa e CTA', () => {
    renderRecursos();
    expect(screen.getByRole('tablist', { name: 'Recursos' })).toBeTruthy();
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(4);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(
      tabs
        .slice(1)
        .every((tab) => tab.getAttribute('aria-selected') === 'false'),
    ).toBe(true);
    expect(
      screen.getByText(/Escreveu à mão\? Tire uma foto e a Kelly transcreve\./),
    ).toBeTruthy();
    expect(
      screen.queryByText(
        'Uma lista pesquisada de temas prováveis para o próximo ENEM, com mini-análise e sugestão de argumentos.',
      ),
    ).toBeNull();
    expect(screen.getByRole('tabpanel').getAttribute('aria-labelledby')).toBe(
      tabs[0].id,
    );
    expect(
      screen
        .getAllByTestId('resource-scene')
        .filter((scene) => scene.getAttribute('aria-hidden') === 'true'),
    ).toHaveLength(3);
    expect(
      screen
        .getByRole('link', { name: 'Corrigir minha redação grátis →' })
        .getAttribute('href'),
    ).toBe('/criar-conta');
    expect(
      screen
        .getByRole('link', { name: 'Comparar planos' })
        .getAttribute('href'),
    ).toBe('#planos');
  });

  it('rola para o meio da etapa clicada e rastreia o CTA', () => {
    renderRecursos();
    fireEvent.click(screen.getAllByRole('tab')[2]);
    expect(scrollTo).toHaveBeenCalledWith(stepScrollTarget(100, 700, 2, 4), {
      duration: 0.8,
    });
    fireEvent.click(
      screen.getByRole('link', { name: 'Corrigir minha redação grátis →' }),
    );
    expect(trackLandingCtaClick).toHaveBeenCalledWith('recursos', {
      layout: 'desktop',
    });
  });

  it('move o foco com a seta para baixo', () => {
    renderRecursos();
    const tabs = screen.getAllByRole('tab');
    tabs[0].focus();
    fireEvent.keyDown(tabs[0], { key: 'ArrowDown' });
    expect(document.activeElement).toBe(tabs[1]);
  });

  it('mantém os pontinhos antes da resposta da Júlia', () => {
    vi.useFakeTimers();
    try {
      renderRecursos();
      fireEvent.click(screen.getAllByRole('tab')[2]);
      expect(screen.getByTestId('julia-typing')).toBeTruthy();
      expect(screen.queryByTestId('julia-response')).toBeNull();
      vi.advanceTimersByTime(1199);
      expect(screen.queryByTestId('julia-response')).toBeNull();
      vi.advanceTimersByTime(1);
      expect(screen.getByTestId('julia-response')).toBeTruthy();
      expect(screen.queryByTestId('julia-typing')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('usa o CTA claro sem a classe text-bg', () => {
    renderRecursos();
    const cta = screen.getByRole('link', {
      name: /Corrigir minha redação grátis/,
    });
    expect(cta.className).not.toContain('text-bg');
  });
});
