// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ConvitePro } from '@/components/planos/ConvitePro';
import { rastrear } from '@/lib/eventos';
vi.mock('@/lib/eventos', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/eventos')>()),
  rastrear: vi.fn(),
}));
describe('ConvitePro', () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });
  it.each([
    ['JULIA', 'julia'],
    ['TEMAS_POSSIVEIS', 'temas_possiveis'],
    ['REPERTORIO_COMPLETO', 'repertorio'],
  ] as const)('rastreia e aponta %s para sua origem', (recurso, origem) => {
    render(
      createElement(MemoryRouter, null, createElement(ConvitePro, { recurso })),
    );
    const link = screen.getByRole('link', { name: 'Ver o plano Pro' });
    expect(link.getAttribute('href')).toBe(`/planos?origem=${origem}`);
    fireEvent.click(link);
    expect(rastrear).toHaveBeenCalledWith('upsell_clicado', { origem });
  });
});
