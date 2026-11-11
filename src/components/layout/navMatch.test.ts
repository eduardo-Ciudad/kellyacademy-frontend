import { describe, expect, it } from 'vitest';
import { activeTabFromPath } from '@/components/layout/navMatch';

describe('activeTabFromPath', () => {
  it.each([
    ['/', 0],
    ['/temas', 1],
    ['/repertorio', 2],
    ['/evolucao', 3],
  ])('mapeia a rota principal %s', (pathname, expected) => {
    expect(activeTabFromPath(pathname)).toBe(expected);
  });

  it.each([
    ['/redacoes/123', 0],
    ['/temas/possiveis', 1],
    ['/repertorio/codigo-exemplo', 2],
    ['/evolucao/detalhes', 3],
  ])('mantém a aba da seção para %s', (pathname, expected) => {
    expect(activeTabFromPath(pathname)).toBe(expected);
  });

  it('não marca aba para uma rota desconhecida', () => {
    expect(activeTabFromPath('/planos')).toBeNull();
  });
});
