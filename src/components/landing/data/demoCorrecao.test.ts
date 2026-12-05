import { describe, expect, it } from 'vitest';
import { notaEstimada, partes, perdasPorCompetencia } from './demoCorrecao';

describe('demo de correção', () => {
  it('mantém os apontamentos ancorados no texto de cada parte', () => {
    partes.forEach((parte) => {
      const texto = parte.segmentos.map((segmento) => segmento.texto).join('');
      expect(parte.apontamentos.every(({ trecho }) => texto.includes(trecho))).toBe(true);
      expect(parte.segmentos.filter(({ marca }) => marca === 1)).toHaveLength(1);
      expect(parte.segmentos.filter(({ marca }) => marca === 2)).toHaveLength(1);
      expect(texto).not.toContain('2026');
    });
  });

  it('calcula nota e perdas por competência', () => {
    expect(notaEstimada(partes)).toBe(880);
    expect(perdasPorCompetencia(partes)).toEqual({ C1: 20, C2: 0, C3: 40, C4: 20, C5: 40 });
  });
});
