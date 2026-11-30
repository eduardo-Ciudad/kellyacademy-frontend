// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ApiError,
  api,
  JULIA_TIMEOUT_MS,
  recursoProDoErro,
  timeoutPara,
} from '@/lib/api';

afterEach(() => vi.unstubAllGlobals());

describe('api', () => {
  it('copia periodo e renovaEm do ProblemDetail para ApiError', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            detail: 'Limite atingido.',
            periodo: 'MES',
            renovaEm: '2026-12-01T03:00:00Z',
          }),
          {
            status: 429,
            headers: { 'Content-Type': 'application/problem+json' },
          },
        ),
      ),
    );

    await expect(api('/usuarios/me/correcoes-hoje')).rejects.toMatchObject({
      periodo: 'MES',
      renovaEm: '2026-12-01T03:00:00Z',
    });
  });
});

describe('timeoutPara', () => {
  it('usa 75 segundos no envio da Júlia', () => {
    expect(timeoutPara('POST', '/redacoes/abc/julia/mensagens')).toBe(
      JULIA_TIMEOUT_MS,
    );
    expect(timeoutPara('post', '/redacoes/abc/julia/mensagens/')).toBe(
      JULIA_TIMEOUT_MS,
    );
  });

  it('preserva os demais timeouts', () => {
    expect(timeoutPara('POST', '/redacoes')).toBe(180_000);
    expect(timeoutPara('POST', '/transcricoes')).toBe(180_000);
    expect(timeoutPara('GET', '/redacoes/abc/julia')).toBe(20_000);
    expect(timeoutPara('POST', '/qualquer')).toBe(20_000);
  });
});

describe('recursoProDoErro', () => {
  it('lê o recurso do 403 de plano Pro', () => {
    const erro = new ApiError({
      code: 'HTTP',
      status: 403,
      detail: '',
      codigo: 'PLANO_PRO_NECESSARIO',
      recurso: 'JULIA',
    });
    expect(recursoProDoErro(erro)).toBe('JULIA');
  });

  it('ignora outros 403 e outros status', () => {
    expect(
      recursoProDoErro(
        new ApiError({
          code: 'HTTP',
          status: 403,
          detail: '',
          codigo: 'EMAIL_NAO_VERIFICADO',
        }),
      ),
    ).toBeNull();
    expect(
      recursoProDoErro(
        new ApiError({
          code: 'HTTP',
          status: 409,
          detail: '',
          codigo: 'PLANO_PRO_NECESSARIO',
          recurso: 'JULIA',
        }),
      ),
    ).toBeNull();
  });
});
