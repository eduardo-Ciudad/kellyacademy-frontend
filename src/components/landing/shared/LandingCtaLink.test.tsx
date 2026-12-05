// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

const { track } = vi.hoisted(() => ({ track: vi.fn() }));
vi.mock('@/lib/landingCta', () => ({
  LANDING_CTA_PATH: '/criar-conta',
  trackLandingCtaClick: track,
}));
import { LandingCtaLink } from './LandingCtaLink';

describe('LandingCtaLink', () => {
  it('uses the landing path, equivalent marker and unified tracking', () => {
    render(<MemoryRouter><LandingCtaLink posicao="hero" layout="mobile" equivalent>CTA</LandingCtaLink></MemoryRouter>);
    const link = document.querySelector<HTMLAnchorElement>('a[href="/criar-conta"]');
    if (!link) throw new Error('CTA link not found');
    expect(link.getAttribute('href')).toBe('/criar-conta');
    expect(link.getAttribute('data-cta-equivalent')).toBe('true');
    link.click();
    expect(track).toHaveBeenCalledWith('hero', { layout: 'mobile' });
  });
});
