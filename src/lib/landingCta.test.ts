import { describe, expect, it, vi } from 'vitest';
import { trackLandingCtaClick } from './landingCta';

const consent = {
  version: 1,
  analytics: 'granted' as const,
  decidedAt: '2026-01-01T00:00:00.000Z',
};

describe('trackLandingCtaClick', () => {
  it('does not send without analytics consent', () => {
    const gtag = vi.fn();
    expect(
      trackLandingCtaClick('hero', { consent: null, gtag, layout: 'mobile' }),
    ).toBe(false);
    expect(gtag).not.toHaveBeenCalled();
  });

  it('sends the GA4 event with the landing position', () => {
    const gtag = vi.fn();
    expect(
      trackLandingCtaClick('secao_correcao', {
        consent,
        gtag,
        layout: 'desktop',
      }),
    ).toBe(true);
    expect(gtag).toHaveBeenCalledWith('event', 'cta_click', {
      posicao: 'secao_correcao',
      layout: 'desktop',
    });
  });

  it('accepts the recursos position with desktop layout', () => {
    const gtag = vi.fn();
    expect(
      trackLandingCtaClick('recursos', { consent, gtag, layout: 'desktop' }),
    ).toBe(true);
    expect(gtag).toHaveBeenCalledWith('event', 'cta_click', {
      posicao: 'recursos',
      layout: 'desktop',
    });
  });
});
