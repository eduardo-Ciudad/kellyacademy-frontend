import { describe, expect, it } from 'vitest';
import {
  canSubmitEssay,
  countWords,
  minimumWordsError,
} from '@/lib/editorValidation';

describe('validação da escrita', () => {
  it('não mostra erro com o editor vazio antes da tentativa de envio', () => {
    expect(minimumWordsError(countWords(''), false)).toBeNull();
  });

  it('mostra o erro somente depois da tentativa de envio', () => {
    expect(minimumWordsError(0, false)).toBeNull();
    expect(minimumWordsError(0, true)).toBe(
      'Escreva pelo menos 80 palavras antes de enviar.',
    );
  });

  it('mantém o envio desabilitado abaixo de 80 palavras', () => {
    expect(
      canSubmitEssay({ words: 79, characters: 500, hasIllegibleText: false }),
    ).toBe(false);
  });

  it('remove o erro e libera o envio ao atingir 80 palavras', () => {
    expect(minimumWordsError(80, true)).toBeNull();
    expect(
      canSubmitEssay({ words: 80, characters: 500, hasIllegibleText: false }),
    ).toBe(true);
  });
});
