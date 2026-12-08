// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { MobileCiclo } from './MobileCiclo';
import { MobileRecursos } from './MobileRecursos';
import { MobileRepertorio } from './MobileRepertorio';
import { MobileTemas } from './MobileTemas';
import { MobileCompetencias } from './MobileCompetencias';
import { MobilePlanos } from './MobilePlanos';
import { MobileFinal } from './MobileFinal';
import { overlayStore } from '@/components/landing/hooks/overlayStore';
import { AuthProvider } from '@/lib/auth';

describe('mobile landing sections', () => {
  afterEach(cleanup);

  it('renders the four cycle items', () => {
    render(<MobileCiclo />);
    expect(document.querySelectorAll('#ciclo ol > li')).toHaveLength(4);
    expect(screen.getAllByText('Diagnóstico').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Nova avaliação').length).toBeGreaterThan(0);
  });

  it('selects one cycle step at a time and moves focus with the keyboard', () => {
    render(<MobileCiclo />);
    const tabs = screen.getAllByRole('tab');
    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[1]);
    expect(screen.getByRole('tabpanel').textContent).toContain('Estudo');
  });

  it('renders the compact ENEM themes band from the real dataset', () => {
    render(<MobileTemas />);
    expect(screen.getByText('Temas ENEM para praticar')).toBeTruthy();
    expect(screen.getByText('2024')).toBeTruthy();
  });

  it('opens and closes the repertory filter sheet', () => {
    render(<MemoryRouter><MobileRepertorio /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Filtrar por eixo' }));
    expect(overlayStore.isAnyOpen()).toBe(true);
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Fechar' }));
    expect(overlayStore.isAnyOpen()).toBe(false);
  });

  it('navigates fichas, exposes progressive guidance, and handles an empty axis', () => {
    render(<MemoryRouter><MobileRepertorio /></MemoryRouter>);

    fireEvent.click(screen.getByRole('tab', { name: 'Referência 2' }));
    expect(screen.getByText('Axel Honneth')).toBeTruthy();
    fireEvent.click(screen.getByText('Ver orientações de uso'));
    expect(screen.getByText(/Como usar\./)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Explorar repertório/ }).getAttribute('href')).toBe(
      '/criar-conta',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Filtrar por eixo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Saúde' }));
    expect(screen.getByRole('status').textContent).toContain('Nenhum repertório');
    fireEvent.click(screen.getByRole('button', { name: 'Ver todos os eixos' }));
    expect(screen.getByText('Paulo Freire')).toBeTruthy();
  });

  it('renders one highlight and two pro resources', () => {
    render(<MobileRecursos />);
    expect(screen.getByText(/Foto da redação/)).toBeTruthy();
    expect(screen.getAllByText('PRO')).toHaveLength(2);
    expect(document.body.textContent?.includes('Evolução')).toBe(true);
    expect(screen.getByText(/Revisão antes/)).toBeTruthy();
  });

  it('renders the five-dimensional competency sculpture and accessible score', () => {
    render(<MobileCompetencias />);
    expect(screen.getByText('A matriz do ENEM')).toBeTruthy();
    expect(screen.getByText('Até 1000 pontos na matriz ENEM. Cada competência vale até 200 pontos.')).toBeTruthy();
    expect(screen.getAllByRole('tab')).toHaveLength(5);
    expect(screen.getAllByText('200')).toHaveLength(5);
    expect(screen.getByRole('tab', { name: 'C1' }).getAttribute('aria-selected')).toBe('true');
  });

  it('updates the competency panel and focus through keyboard tabs', () => {
    render(<MobileCompetencias />);
    const tabs = screen.getAllByRole('tab');
    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[1]);
    expect(screen.getByRole('tabpanel').textContent).toContain('Compreender');

    fireEvent.click(tabs[4]);
    expect(tabs[4].getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').textContent).toContain('interven');
  });

  it('renders free before pro and updates the real annual price', () => {
    render(<MemoryRouter><AuthProvider><MobilePlanos /></AuthProvider></MemoryRouter>);
    const cards = screen.getAllByRole('article');
    expect(cards[0].textContent).toContain('Grátis');
    expect(cards[1].textContent).toContain('Pro');
    fireEvent.click(screen.getByRole('radio', { name: /Anual/ }));
    expect(screen.getByText(/R\$\s*21/)).toBeTruthy();
    expect(screen.getByText(/R\$\s*252 por ano/)).toBeTruthy();
    fireEvent.click(screen.getAllByText('Ver benefícios')[0]);
    expect(screen.getAllByText(/4 correções por mês/).length).toBeGreaterThan(0);
  });

  it('preserves FAQ disclosure, final conversion destination, and legal links', () => {
    render(<MemoryRouter><MobileFinal /></MemoryRouter>);
    const firstQuestion = screen.getAllByRole('button')[0];
    expect(firstQuestion.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(firstQuestion);
    expect(firstQuestion.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText(/A Kelly é um treino/)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Corrigir minha redação grátis/ }).getAttribute('href')).toBe('/criar-conta');
    expect(screen.getByRole('link', { name: 'Privacidade' }).getAttribute('href')).toBe('/privacidade');
    expect(screen.getByRole('link', { name: 'Termos' }).getAttribute('href')).toBe('/termos');
  });
});
