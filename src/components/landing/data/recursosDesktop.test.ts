import { describe, expect, it } from 'vitest';
import { LIMITES_TRANSCRICAO } from './recursosMobile';
import { RECURSOS_DESKTOP } from './recursosDesktop';

describe('RECURSOS_DESKTOP', () => {
  it('centraliza os quatro recursos e os limites da transcrição', () => {
    expect(RECURSOS_DESKTOP).toHaveLength(4);
    expect(RECURSOS_DESKTOP.filter((resource) => resource.pro)).toHaveLength(2);
    expect(
      RECURSOS_DESKTOP.every(
        (resource) => !resource.description.includes('2026'),
      ),
    ).toBe(true);
    expect(RECURSOS_DESKTOP[0].description).toContain(
      `${LIMITES_TRANSCRICAO.gratis} no Grátis`,
    );
    expect(RECURSOS_DESKTOP[0].description).toContain(
      `${LIMITES_TRANSCRICAO.pro} no Pro`,
    );
  });
});
