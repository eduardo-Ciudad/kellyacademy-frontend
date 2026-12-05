// @vitest-environment jsdom

import { createElement } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { mobile } = vi.hoisted(() => ({ mobile: { value: false } }));

vi.mock('@/components/landing/hooks/useLandingLayout', () => ({
  useLandingLayout: () => (mobile.value ? 'mobile' : 'desktop'),
}));
vi.mock('@/components/landing/fx/useLandingDepth', () => ({
  useLandingDepth: () => undefined,
}));
vi.mock('@/hooks/useLenis', () => ({ useLenis: () => undefined }));
vi.mock('@/lib/usePageMeta', () => ({
  DEFAULT_META_DESCRIPTION: 'description',
  usePageMeta: () => undefined,
}));
vi.mock('@/components/landing/LandingDesktop', () => ({
  LandingDesktop: () => <div data-testid="landing-desktop" />,
  default: () => <div data-testid="landing-desktop" />,
}));
vi.mock('@/components/landing/mobile/LandingMobile', () => ({
  LandingMobile: () => <div data-testid="landing-mobile" />,
  default: () => <div data-testid="landing-mobile" />,
}));

import Landing from './Landing';

describe('Landing responsive tree', () => {
  afterEach(() => cleanup());

  beforeEach(() => {
    mobile.value = false;
  });

  it('renders the desktop tree outside the mobile breakpoint', async () => {
    render(createElement(MemoryRouter, null, createElement(Landing)));
    expect(await screen.findByTestId('landing-desktop')).toBeTruthy();
  });

  it('renders the separate mobile tree at the mobile breakpoint', async () => {
    mobile.value = true;
    render(createElement(MemoryRouter, null, createElement(Landing)));
    expect(await screen.findByTestId('landing-mobile')).toBeTruthy();
  });
});
