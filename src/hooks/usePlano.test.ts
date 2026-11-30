import { describe, expect, it } from 'vitest';
import { planoLibera } from '@/hooks/usePlano';
import type { PlanoUsuario, RecursoPro } from '@/types/api';

const recursos: RecursoPro[] = [
  'JULIA',
  'TEMAS_POSSIVEIS',
  'REPERTORIO_COMPLETO',
];

describe('planoLibera', () => {
  it('não libera recursos no Grátis', () => {
    const plano: PlanoUsuario = {
      plano: 'GRATIS',
      origem: null,
      concessao: null,
      limites: {
        correcoes: { quantidade: 4, periodo: 'MES' },
        transcricoes: { quantidade: 2, periodo: 'MES' },
      },
      recursos: [],
      assinatura: null,
    };
    expect(recursos.map((recurso) => planoLibera(plano, recurso))).toEqual([
      false,
      false,
      false,
    ]);
  });

  it('libera os três recursos no Pro', () => {
    const plano: PlanoUsuario = {
      plano: 'PRO',
      origem: 'ASSINATURA',
      concessao: null,
      limites: {
        correcoes: { quantidade: 3, periodo: 'DIA' },
        transcricoes: { quantidade: 3, periodo: 'DIA' },
      },
      recursos,
      assinatura: null,
    };
    expect(recursos.map((recurso) => planoLibera(plano, recurso))).toEqual([
      true,
      true,
      true,
    ]);
  });
});
