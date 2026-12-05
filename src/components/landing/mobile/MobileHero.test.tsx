// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { MobileHero } from './MobileHero';

describe('MobileHero', () => {
  it('renders the mobile copy and primary CTA', () => {
    render(<MemoryRouter><MobileHero /></MemoryRouter>);
    expect(screen.getByText('Descubra onde sua redação perde pontos.')).toBeTruthy();
    expect(screen.getByText('CORREÇÃO DE REDAÇÃO DO ENEM')).toBeTruthy();
    const cta = document.querySelector<HTMLAnchorElement>('#hero-primary-cta');
    if (!cta) throw new Error('primary CTA not found');
    expect(cta.getAttribute('href')).toBe('/criar-conta');
    expect(cta.getAttribute('id')).toBe('hero-primary-cta');
  });
});
