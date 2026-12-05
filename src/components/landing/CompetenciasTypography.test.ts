import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('tipografia do título da competência', () => {
  it('mantém o título desktop em Inter Tight 300', () => {
    const source = readFileSync(new URL('./Competencias.tsx', import.meta.url), 'utf8');
    const titleClass = source.match(/<h3 className="([^"]+)">\s*\{content\.nomeOficial\}/)?.[1];

    expect(titleClass).toContain('font-display');
    expect(titleClass).toContain('font-light');
    expect(titleClass).toContain('text-[30px]');
    expect(titleClass).not.toContain('font-bold');
  });

  it('mantém o título mobile em Inter Tight 400 de 22px', () => {
    const source = readFileSync(new URL('./mobile/MobileCompetencias.tsx', import.meta.url), 'utf8');
    const titleClass = source.match(/<h3 className="([^"]+)">\s*\{content\.nomeCurto\}/)?.[1];

    expect(titleClass).toContain('font-display');
    expect(titleClass).toContain('font-normal');
    expect(titleClass).toContain('text-[22px]');
    expect(titleClass).not.toContain('font-light');
    expect(titleClass).not.toContain('font-bold');
  });
});
