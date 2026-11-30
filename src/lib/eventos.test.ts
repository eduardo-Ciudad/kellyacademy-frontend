// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { linkPlanos, origemDaUrl, rastrear } from '@/lib/eventos';

describe('eventos', () => {
  afterEach(() => {
    delete window.gtag;
  });
  it('ignora eventos sem gtag e nunca lança erro', () => {
    expect(() => rastrear('upsell_visto', { origem: 'direto' })).not.toThrow();
  });
  it('envia o evento e os parâmetros ao gtag', () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    rastrear('upsell_clicado', { origem: 'editor' });
    expect(gtag).toHaveBeenCalledWith('event', 'upsell_clicado', {
      origem: 'editor',
    });
  });
  it.each([
    'limite_correcao',
    'limite_transcricao',
    'julia',
    'repertorio',
    'temas_possiveis',
    'editor',
    'conta',
    'landing',
    'direto',
  ] as const)('aceita a origem %s', (origem) => {
    expect(origemDaUrl(new URLSearchParams({ origem }))).toBe(origem);
  });
  it.each(['', 'desconhecida'])(
    'usa direto para a origem inválida %s',
    (origem) => {
      expect(origemDaUrl(new URLSearchParams({ origem }))).toBe('direto');
    },
  );
  it('usa direto quando a origem está ausente', () => {
    expect(origemDaUrl(new URLSearchParams())).toBe('direto');
  });
  it('monta o link dos planos', () => {
    expect(linkPlanos('julia')).toBe('/planos?origem=julia');
  });
});
