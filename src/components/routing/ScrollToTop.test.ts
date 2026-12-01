import { describe, expect, it } from 'vitest';
import { shouldResetScroll } from '@/lib/scroll';

describe('ScrollToTop', () => {
  it('reseta ao trocar de pathname', () => {
    expect(shouldResetScroll('/temas', '/planos')).toBe(true);
  });

  it('não reseta quando apenas query string ou hash mudam', () => {
    expect(shouldResetScroll('/temas', '/temas')).toBe(false);
  });

  it('não reseta ao abrir o detalhe do repertório', () => {
    expect(shouldResetScroll('/repertorio', '/repertorio/paulo-freire')).toBe(
      false,
    );
  });

  it('não reseta ao fechar o detalhe do repertório', () => {
    expect(shouldResetScroll('/repertorio/REP-055', '/repertorio')).toBe(false);
  });

  it('não reseta ao trocar de um detalhe para outro', () => {
    expect(
      shouldResetScroll('/repertorio/REP-055', '/repertorio/REP-010'),
    ).toBe(false);
  });

  it('reseta ao sair de um detalhe para outra página', () => {
    expect(shouldResetScroll('/repertorio/REP-055', '/temas')).toBe(true);
  });
});
