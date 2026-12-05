// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { MobileCorrecao } from './MobileCorrecao';

function renderSection() {
  return render(<MemoryRouter><MobileCorrecao /></MemoryRouter>);
}

describe('MobileCorrecao', () => {
  afterEach(cleanup);

  it('abre em Desenvolvimento 2 com o apontamento C3 de 40 pontos', () => {
    renderSection();
    expect(screen.getByRole('tab', { name: 'Desenv. 2' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByText('−40 em C3')).toBeTruthy();
    expect(screen.getByRole('tabpanel').getAttribute('aria-labelledby')).toBe('tab-desenvolvimento-2');
  });

  it('troca abas por clique e setas, voltando ao primeiro apontamento', () => {
    renderSection();
    const activeTab = screen.getByRole('tab', { name: 'Desenv. 2' });
    fireEvent.keyDown(activeTab, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Conclusão' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByText('Proposta incompleta: agente vago, sem ação concreta, meio e detalhamento')).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'Desenv. 2' }));
    expect(screen.getByText('−40 em C3')).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Desenv. 2' }).getAttribute('tabindex')).toBe('0');
  });

  it('alterna o apontamento e expõe o CTA equivalente', () => {
    renderSection();
    fireEvent.click(screen.getByRole('button', { name: /Ver o apontamento/ }));
    expect(screen.getByText('−20 em C4')).toBeTruthy();
    const cta = screen.getByRole('link', { name: /Ver onde a minha perde pontos/ });
    expect(cta.getAttribute('href')).toBe('/criar-conta');
    expect(cta.getAttribute('data-cta-equivalent')).toBe('true');
  });
});
