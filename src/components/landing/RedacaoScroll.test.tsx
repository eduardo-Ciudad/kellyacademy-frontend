// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setLenis } from '@/hooks/lenisInstance';
import {
  REDACAO_CONTENT_SPAN,
  REDACAO_COVER_SPAN,
  REDACAO_DESKTOP_PIN_END,
  stepScrollTarget,
} from './fx/redacaoMotion';

const { track } = vi.hoisted(() => ({ track: vi.fn() }));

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

vi.mock('@/lib/landingCta', () => ({
  LANDING_CTA_PATH: '/criar-conta',
  trackLandingCtaClick: track,
}));
vi.mock('@gsap/react', () => ({ useGSAP: () => undefined }));

import { RedacaoScroll } from './RedacaoScroll';
import { redacaoSteps } from './data/redacaoScroll';

describe('RedacaoScroll', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    track.mockClear();
    setLenis(null);
    vi.spyOn(ScrollTrigger, 'getById').mockReturnValue({
      start: 100,
      end: 820,
    } as ScrollTrigger);
  });

  it('renders the desktop rail, panel score, and large-number opacity wrapper', () => {
    const { container } = render(
      <MemoryRouter>
        <RedacaoScroll />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('navigation', { name: 'Etapas da correção' }),
    ).toBeTruthy();
    expect(screen.getAllByRole('button')).toHaveLength(redacaoSteps.length);
    expect(screen.getAllByText(/Nota estimada:/).length).toBeGreaterThan(0);
    const numberWrapper = container.querySelector('.redacao-stage-number');
    expect(numberWrapper?.className.includes('opacity-[0.045]')).toBe(true);
    expect(
      numberWrapper?.querySelector('.redacao-stage-number-inner'),
    ).toBeTruthy();
  });

  it('uses the Lenis instance and the middle of the clicked step', () => {
    const scrollTo = vi.fn();
    setLenis({ scrollTo } as never);
    render(
      <MemoryRouter>
        <RedacaoScroll />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getAllByRole('button')[2]);

    expect(scrollTo).toHaveBeenCalledWith(
      stepScrollTarget(
        100,
        100 +
          ((820 - 100) * REDACAO_CONTENT_SPAN) /
            (REDACAO_CONTENT_SPAN + REDACAO_COVER_SPAN),
        2,
        redacaoSteps.length,
      ),
      { duration: 0.8 },
    );
  });

  it('keeps the extended desktop pin and content-only rail span', () => {
    expect(REDACAO_DESKTOP_PIN_END).toBe('+=360%');
    const contentEnd = 100 + ((820 - 100) * REDACAO_CONTENT_SPAN) / 360;
    expect(stepScrollTarget(100, contentEnd, 0, 4)).toBe(165);
    expect(stepScrollTarget(100, contentEnd, 1, 4)).toBe(295);
    expect(stepScrollTarget(100, contentEnd, 2, 4)).toBe(425);
    expect(stepScrollTarget(100, contentEnd, 3, 4)).toBe(555);
  });

  it('keeps the CTA link and tracking contract', () => {
    render(
      <MemoryRouter>
        <RedacaoScroll />
      </MemoryRouter>,
    );
    const cta = screen.getAllByRole('link', {
      name: 'Ver onde a minha perde pontos →',
    })[0];
    expect(cta.getAttribute('href')).toBe('/criar-conta');
    fireEvent.click(cta);
    expect(track).toHaveBeenCalledWith('secao_correcao', {
      layout: 'desktop',
    });
  });
});
