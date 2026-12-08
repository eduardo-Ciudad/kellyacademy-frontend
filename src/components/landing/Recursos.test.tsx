// @vitest-environment jsdom

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { scrollTo, trackLandingCtaClick } = vi.hoisted(() => ({
  scrollTo: vi.fn(),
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
  ScrollTrigger: { create: vi.fn() },
}));
vi.mock('motion/react', () => ({ useReducedMotion: () => false }));
vi.mock('@/hooks/lenisInstance', () => ({ getLenis: () => ({ scrollTo }) }));
vi.mock('@/lib/landingCta', () => ({
  LANDING_CTA_PATH: '/criar-conta',
  trackLandingCtaClick,
}));

import { Recursos } from './Recursos';
describe('Recursos desktop', () => {
  beforeEach(() => {
    scrollTo.mockClear();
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
    expect(tabs).toHaveLength(3);
    expect(tabs.every((tab) => tab.getAttribute('aria-selected') === 'false')).toBe(true);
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
    ).toBeTruthy();
    expect(screen.getByRole('tabpanel').getAttribute('aria-label')).toBe(
      'Demonstração: Foto da redação',
    );
    expect(
      screen
        .getAllByTestId('resource-scene')
    ).toHaveLength(1);
    expect(
      screen
        .getAllByRole('link', { name: 'Corrigir minha redação grátis →' })[0]
        .getAttribute('href'),
    ).toBe('/criar-conta');
    expect(
      screen
        .getByRole('link', { name: 'Comparar planos' })
        .getAttribute('href'),
    ).toBe('#planos');
  });

  it('seleciona a etapa sem reposicionar o scroll e rastreia o CTA', () => {
    renderRecursos();
    fireEvent.click(screen.getAllByRole('tab')[1]);
    expect(screen.getAllByRole('tab')[1].getAttribute('aria-selected')).toBe('true');
    expect(scrollTo).not.toHaveBeenCalled();
    fireEvent.click(
      screen.getAllByRole('link', { name: 'Corrigir minha redação grátis →' })[0],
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

  it('mantém os pontinhos antes da resposta da Júlia', async () => {
    renderRecursos();
    fireEvent.click(screen.getAllByRole('tab')[1]);
    expect(screen.getByTestId('julia-typing')).toBeTruthy();
    expect(screen.queryByTestId('julia-response')).toBeNull();
    await waitFor(
      () => {
        expect(screen.getByTestId('julia-response')).toBeTruthy();
        expect(screen.queryByTestId('julia-typing')).toBeNull();
      },
      { timeout: 1500 },
    );
  });

  it('usa o CTA claro sem a classe text-bg', () => {
    renderRecursos();
    const cta = screen.getAllByRole('link', {
      name: /Corrigir minha redação grátis/,
    })[0];
    expect(cta.className).not.toContain('text-bg');
  });
});
