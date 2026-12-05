import { describe, expect, it } from 'vitest';
import { destinoAposLogin } from '@/lib/authDestination';

describe('destinoAposLogin', () => {
  it('leva ao plano Pro preservando a origem', () => {
    expect(
      destinoAposLogin({ planoProSolicitado: true, origem: 'landing' }),
    ).toBe('/planos?origem=landing');
  });

  it('leva ao destino original com pathname, search e hash', () => {
    expect(
      destinoAposLogin({
        planoProSolicitado: false,
        origem: 'direto',
        from: { pathname: '/redacao', search: '?id=1', hash: '#resultado' },
      }),
    ).toBe('/redacao?id=1#resultado');
  });

  it('leva à home sem plano ou destino original', () => {
    expect(
      destinoAposLogin({ planoProSolicitado: false, origem: 'direto' }),
    ).toBe('/');
  });
});
