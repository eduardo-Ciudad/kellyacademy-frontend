// @vitest-environment jsdom

import { cleanup, render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/components/landing/hooks/usePlanoActions', () => ({
  usePlanoActions: () => ({
    proAction: '/criar-conta?plano=pro&origem=landing',
    trackPro: vi.fn(),
    trackGratis: vi.fn(),
  }),
}));

import { MobilePlanos } from './mobile/MobilePlanos';

describe('estrutura dos planos da landing', () => {
  afterEach(cleanup);

  it('mantém apoio e ação alinhados no desktop', () => {
    const source = readFileSync(
      path.resolve(process.cwd(), 'src/components/landing/Planos.tsx'),
      'utf8',
    );

    expect(source).toContain('data-plan-support');
    expect(source).toContain('sem cartão');
    expect(source).toContain('cancele quando quiser');
    expect(source).toContain('data-plan-action');
    expect(source).toContain('mt-auto');
  });

  it('renderiza no mobile um único card Pro e Grátis sem caixa', () => {
    render(createElement(MobilePlanos));

    expect(screen.getAllByRole('article')).toHaveLength(1);
    const proCard = screen.getByRole('article');
    expect(within(proCard).getByRole('link', { name: 'Assinar Pro' })).toBeTruthy();
    expect(within(proCard).getByText(/3 corre/)).toBeTruthy();
    expect(within(proCard).getByText(/Repert/)).toBeTruthy();
    expect(within(proCard).getByText(/Poss/)).toBeTruthy();
    expect(within(proCard).getByText(/Assistente/)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Come/ })).toBeTruthy();
    expect(screen.queryByText(/Tudo do plano/)).toBeNull();
    expect(screen.queryByText(/transcri/i)).toBeNull();
  });
});
