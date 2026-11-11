import { describe, expect, it } from 'vitest';
import {
  competenciaParaAbrir,
  jaAnimouNota,
  marcarNotaAnimada,
} from '@/lib/resultado';

describe('competenciaParaAbrir', () => {
  it('abre a competência com a pior nota', () => {
    expect(
      competenciaParaAbrir([
        { numero: 1, nota: 160 },
        { numero: 2, nota: 80 },
        { numero: 3, nota: 120 },
      ]),
    ).toBe(2);
  });

  it('mantém a primeira competência em caso de empate', () => {
    expect(
      competenciaParaAbrir([
        { numero: 4, nota: 80 },
        { numero: 2, nota: 80 },
        { numero: 1, nota: 120 },
      ]),
    ).toBe(4);
  });

  it('devolve null para a lista vazia', () => {
    expect(competenciaParaAbrir([])).toBeNull();
  });

  it('abre a primeira quando todas as notas são iguais', () => {
    expect(
      competenciaParaAbrir([
        { numero: 1, nota: 200 },
        { numero: 2, nota: 200 },
        { numero: 3, nota: 200 },
      ]),
    ).toBe(1);
  });
});

describe('controle da animação da nota', () => {
  function createStorage(initial: Record<string, string> = {}) {
    const values = new Map(Object.entries(initial));
    return {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    };
  }

  it('anima quando a chave está ausente e marca após a exibição', () => {
    const storage = createStorage();

    expect(jaAnimouNota('redacao-1', storage)).toBe(false);
    marcarNotaAnimada('redacao-1', storage);
    expect(jaAnimouNota('redacao-1', storage)).toBe(true);
  });

  it('não anima quando a chave já está presente', () => {
    const storage = createStorage({
      'kelly.resultado.nota.redacao-2': 'true',
    });

    expect(jaAnimouNota('redacao-2', storage)).toBe(true);
  });

  it('não anima quando a leitura do storage lança erro', () => {
    const storage = {
      getItem: () => {
        throw new Error('storage indisponível');
      },
      setItem: () => undefined,
    };

    expect(jaAnimouNota('redacao-3', storage)).toBe(true);
  });
});
