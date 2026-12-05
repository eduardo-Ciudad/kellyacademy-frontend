// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { MobileCiclo } from './MobileCiclo';
import { MobileRecursos } from './MobileRecursos';
import { MobileRepertorio } from './MobileRepertorio';
import { overlayStore } from '@/components/landing/hooks/overlayStore';

describe('mobile landing sections', () => {
  it('renders the four cycle items', () => {
    render(<MobileCiclo />);
    expect(document.querySelectorAll('#ciclo ol > li')).toHaveLength(4);
    expect(screen.getByText('Diagnóstico')).toBeTruthy();
    expect(screen.getByText('Nova avaliação')).toBeTruthy();
  });

  it('opens and closes the repertory filter sheet', () => {
    render(<MemoryRouter><MobileRepertorio /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Filtrar por eixo' }));
    expect(overlayStore.isAnyOpen()).toBe(true);
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Fechar' }));
    expect(overlayStore.isAnyOpen()).toBe(false);
  });

  it('renders one highlight and two pro resources', () => {
    render(<MobileRecursos />);
    expect(screen.getByText('Foto da redação')).toBeTruthy();
    expect(screen.getAllByText('PRO')).toHaveLength(2);
    expect(document.body.textContent?.includes('Evolução')).toBe(false);
  });
});
