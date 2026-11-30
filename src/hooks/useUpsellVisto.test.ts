// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { createElement, StrictMode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useUpsellVisto } from '@/hooks/useUpsellVisto';
import { rastrear } from '@/lib/eventos';
vi.mock('@/lib/eventos', () => ({ rastrear: vi.fn() }));
function Teste({ ativo = true }: { ativo?: boolean }) {
  useUpsellVisto('julia', ativo);
  return null;
}
describe('useUpsellVisto', () => {
  beforeEach(() => vi.clearAllMocks());
  it('dispara uma vez por montagem, inclusive no StrictMode', () => {
    render(createElement(StrictMode, null, createElement(Teste)));
    expect(rastrear).toHaveBeenCalledOnce();
    expect(rastrear).toHaveBeenCalledWith('upsell_visto', { origem: 'julia' });
  });
  it('não dispara quando inativo', () => {
    render(createElement(Teste, { ativo: false }));
    expect(rastrear).not.toHaveBeenCalled();
  });
  it('dispara novamente depois de ficar inativo', () => {
    const view = render(createElement(Teste));
    view.rerender(createElement(Teste, { ativo: false }));
    view.rerender(createElement(Teste));
    expect(rastrear).toHaveBeenCalledTimes(2);
  });
});
