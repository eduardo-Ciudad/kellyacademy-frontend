// @vitest-environment jsdom

import { createElement, forwardRef, type ElementType, type ReactNode } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { mockTrack, mockMobile } = vi.hoisted(() => ({
  mockTrack: vi.fn(),
  mockMobile: { value: false },
}));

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
  trackLandingCtaClick: mockTrack,
}));

vi.mock('@/components/landing/fx/useIsMobileLanding', () => ({
  useIsMobileLanding: () => mockMobile.value,
}));

vi.mock('@gsap/react', () => ({ useGSAP: () => undefined }));
vi.mock('@/components/landing/fx/HeroShaderBg', () => ({ HeroShaderBg: () => null }));

vi.mock('motion/react', async () => {
  const React = await import('react');
  const passthrough = (tag: ElementType) =>
    forwardRef<HTMLElement, Record<string, unknown>>((props, ref) => {
      const filtered = { ...props };
      delete filtered.initial;
      delete filtered.animate;
      delete filtered.variants;
      delete filtered.transition;
      delete filtered.layoutId;
      return React.createElement(tag, { ...filtered, ref });
    });

  return {
    AnimatePresence: ({ children }: { children: ReactNode }) => children,
    motion: new Proxy({}, { get: (_target, tag: string) => passthrough(tag as ElementType) }),
    useMotionValueEvent: () => undefined,
    useReducedMotion: () => false,
    useScroll: () => ({ scrollY: { get: () => 0 } }),
  };
});

import { CtaFinal } from '@/components/landing/CtaFinal';
import { Hero } from '@/components/landing/Hero';
import { LandingNav } from '@/components/landing/LandingNav';
import { MobileStickyCta } from '@/components/landing/MobileStickyCta';
import { RedacaoScroll } from '@/components/landing/RedacaoScroll';

class TestIntersectionObserver {
  private readonly callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }

  observe(target: Element) {
    this.callback(
        [{ target, isIntersecting: false, intersectionRatio: 0, boundingClientRect: { top: -100 } as DOMRect } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }

  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

function renderLanding(...children: ReactNode[]) {
  return render(createElement(MemoryRouter, null, createElement('div', null, ...children)));
}

describe('landing conversion CTAs', () => {
  beforeEach(() => {
    mockTrack.mockClear();
    mockMobile.value = false;
    window.IntersectionObserver = TestIntersectionObserver as unknown as typeof IntersectionObserver;
  });

  afterEach(() => cleanup());

  it('renders conversion links on /criar-conta and tracks their positions', () => {
    const { container } = renderLanding(
      createElement(LandingNav),
      createElement(Hero),
      createElement(CtaFinal),
      createElement(RedacaoScroll),
    );

    const ctaLinks = Array.from(container.querySelectorAll<HTMLAnchorElement>('a')).filter(
      (link) => link.getAttribute('href') === '/criar-conta',
    );
    expect(ctaLinks.length).toBeGreaterThanOrEqual(4);
    ctaLinks.forEach((link) => fireEvent.click(link));

    expect(mockTrack).toHaveBeenCalledTimes(ctaLinks.length);
    expect(mockTrack).toHaveBeenCalledWith('nav', { layout: 'desktop' });
    expect(mockTrack).toHaveBeenCalledWith('hero', { layout: 'desktop' });
    expect(mockTrack).toHaveBeenCalledWith('cta_final', { layout: 'desktop' });
    expect(mockTrack).toHaveBeenCalledWith('secao_correcao', { layout: 'desktop' });
  });

  it('renders the mobile sticky CTA and tracks sticky_mobile', async () => {
    mockMobile.value = true;
    const { container } = renderLanding(
      createElement(Hero),
      createElement(CtaFinal),
      createElement(MobileStickyCta),
    );

    const sticky = await waitFor(() => {
      const link = container.querySelector<HTMLAnchorElement>('aside a');
      expect(link).not.toBeNull();
      expect(link?.closest('aside')?.getAttribute('aria-hidden')).toBe('false');
      return link!;
    });
    expect(sticky.getAttribute('href')).toBe('/criar-conta');
    fireEvent.click(sticky);
    expect(mockTrack).toHaveBeenCalledWith('sticky_mobile', { layout: 'mobile' });
    expect(screen.getByText('Corrigir grátis')).toBeTruthy();
  });
});
