import { describe, expect, it } from 'vitest';
import { CICLO_STEPS } from './ciclo';
import { LIMITES_TRANSCRICAO, RECURSOS_MOBILE } from './recursosMobile';

describe('mobile landing content', () => {
  it('keeps the cycle in order and has four steps', () => {
    expect(CICLO_STEPS).toHaveLength(4);
    expect(CICLO_STEPS.map((step) => step.titulo)).toEqual(['Diagnóstico', 'Estudo', 'Prática', 'Nova avaliação']);
  });

  it('derives coherent transcription limits from the plans', () => {
    expect(LIMITES_TRANSCRICAO.gratis).toBe('2 por mês');
    expect(LIMITES_TRANSCRICAO.pro).toBe('3 por dia');
    expect(JSON.stringify(RECURSOS_MOBILE)).not.toContain('2026');
  });
});
