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

  it('starts on the illustrative submission scene', () => {
    renderSection();
    expect(screen.getByRole('tab', { name: /01 \/ Envio/ }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByText('Seu texto começa aqui.')).toBeTruthy();
    expect(screen.getByText('Demonstração ilustrativa · nota de exemplo, não previsão.')).toBeTruthy();
  });

  it('navigates scenes by buttons and keyboard', () => {
    renderSection();
    fireEvent.click(screen.getByRole('button', { name: 'Próxima etapa' }));
    expect(screen.getByRole('tab', { name: /02 \/ Apontamento/ }).getAttribute('aria-selected')).toBe('true');
    fireEvent.keyDown(screen.getByRole('tab', { name: /02 \/ Apontamento/ }), { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: /03 \/ Diagnóstico/ }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByText('880')).toBeTruthy();
  });

  it('navigates scenes with a horizontal swipe without changing the CTA contract', () => {
    renderSection();
    const stage = document.querySelector('.mobile-product-stage');
    if (!stage) throw new Error('product stage not found');
    fireEvent.pointerDown(stage, { clientX: 220, clientY: 180, pointerType: 'touch' });
    fireEvent.pointerUp(stage, { clientX: 140, clientY: 188, pointerType: 'touch' });
    expect(screen.getByRole('tab', { name: /02 \/ Apontamento/ }).getAttribute('aria-selected')).toBe('true');
    const cta = screen.getByRole('link', { name: /Ver onde a minha perde pontos/ });
    expect(cta.getAttribute('href')).toBe('/criar-conta');
    expect(cta.getAttribute('data-cta-equivalent')).toBe('true');
  });

  it('keeps the existing pedagogical explanation available progressively', () => {
    renderSection();
    fireEvent.click(screen.getByText('Ver o apontamento pedagógico'));
    expect(screen.getAllByText(/Desvio de concord/).length).toBeGreaterThan(0);
  });
});
