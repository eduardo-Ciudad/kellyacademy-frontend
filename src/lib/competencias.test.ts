import { describe, expect, it } from 'vitest';
import { competencias } from '@/lib/competencias';

describe('competencias', () => {
  it('preserva os nomes curtos compartilhados pelas telas', () => {
    expect(competencias.map((competencia) => competencia.nomeCurto)).toEqual([
      'Domínio da norma culta',
      'Tema e repertório',
      'Argumentação',
      'Coesão',
      'Proposta de intervenção',
    ]);
  });

  it('mantém rótulos específicos para os chips do TemaInfo', () => {
    expect(competencias.map((competencia) => competencia.rotuloChip)).toEqual([
      'Norma culta',
      'Tema e repertório',
      'Argumentos',
      'Coesão',
      'Intervenção',
    ]);
  });
});
