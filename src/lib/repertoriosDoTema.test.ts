import { describe, expect, it } from 'vitest';
import {
  linkProblemaNoRepertorio,
  linkRepertorio,
  linkVerTodos,
  trechoLembreNaProva,
  urlRepertoriosDoTema,
} from '@/lib/repertoriosDoTema';
import type { ProblemaSocial } from '@/types/api';

const problemas: ProblemaSocial[] = [
  { slug: 'saude-mental', nome: 'Saúde mental', macroeixo: 'saude' },
  { slug: 'acesso-à-educação', nome: 'Educação', macroeixo: 'educacao' },
];

describe('repertoriosDoTema', () => {
  it('monta a URL da API com o tamanho padrão e codifica o tema', () => {
    expect(urlRepertoriosDoTema('tema/ação?')).toBe(
      '/temas/tema%2Fa%C3%A7%C3%A3o%3F/repertorios?page=0&size=5',
    );
    expect(urlRepertoriosDoTema('tema', 10)).toBe(
      '/temas/tema/repertorios?page=0&size=10',
    );
  });

  it('monta o link de um problema codificando caracteres especiais', () => {
    expect(linkProblemaNoRepertorio('acesso à educação')).toBe(
      '/repertorio?problema=acesso%20%C3%A0%20educa%C3%A7%C3%A3o',
    );
  });

  it('monta links de repertório com e sem problema', () => {
    expect(linkRepertorio('obra/ação')).toBe('/repertorio/obra%2Fa%C3%A7%C3%A3o');
    expect(linkRepertorio('obra/ação', 'saúde mental')).toBe(
      '/repertorio/obra%2Fa%C3%A7%C3%A3o?problema=sa%C3%BAde%20mental',
    );
  });

  it('define o link de ver todos para zero, um e dois problemas', () => {
    expect(linkVerTodos([])).toBe('/repertorio');
    expect(linkVerTodos([problemas[0]])).toBe(
      '/repertorio?problema=saude-mental',
    );
    expect(linkVerTodos(problemas)).toBe('/repertorio');
  });

  it('mantém um trecho curto sem cortar', () => {
    expect(trechoLembreNaProva('  Um trecho curto.  ')).toBe(
      'Um trecho curto.',
    );
  });

  it('corta um trecho longo em palavra inteira e adiciona reticências', () => {
    expect(trechoLembreNaProva('Uma frase longa para a prova', 20)).toBe(
      'Uma frase longa…',
    );
  });

  it('retorna null para texto nulo ou apenas com espaços', () => {
    expect(trechoLembreNaProva(null)).toBeNull();
    expect(trechoLembreNaProva('   ')).toBeNull();
  });
});
