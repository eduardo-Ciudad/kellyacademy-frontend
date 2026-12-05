import { describe, expect, it } from 'vitest';
import { ApiError } from '@/lib/api';
import { decodePayload, mensagemErroLoginGoogle } from '@/hooks/useLoginGoogle';

function credentialFor(payload: Record<string, string>) {
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/u, '');
  return `header.${encoded}.signature`;
}

describe('useLoginGoogle', () => {
  it('decodifica email e name do payload JWT em base64url preservando acentos', () => {
    expect(
      decodePayload(
        credentialFor({ email: 'julia@example.com', name: 'Júlia Conceição' }),
      ),
    ).toEqual({ email: 'julia@example.com', name: 'Júlia Conceição' });
  });

  it('retorna um objeto vazio para token malformado', () => {
    expect(decodePayload('not-a-jwt')).toEqual({});
    expect(decodePayload('header.%%%%.signature')).toEqual({});
  });
});

describe('mensagemErroLoginGoogle', () => {
  it('usa a mensagem fixa no 401', () => {
    const message = mensagemErroLoginGoogle(
      new ApiError({
        code: 'HTTP',
        status: 401,
        detail: 'E-mail ou senha inválidos',
      }),
    );
    expect(message).toBe('Não foi possível entrar com o Google. Tente novamente.');
    expect(message).not.toContain('E-mail ou senha inválidos');
  });

  it.each([403, 429, 503])('preserva o detail no status %s', (status) => {
    expect(
      mensagemErroLoginGoogle(
        new ApiError({ code: 'HTTP', status, detail: 'Mensagem do backend.' }),
      ),
    ).toBe('Mensagem do backend.');
  });

  it('retorna undefined para erros que não são ApiError', () => {
    expect(mensagemErroLoginGoogle(new Error('falha'))).toBeUndefined();
  });
});
