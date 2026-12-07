import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const sections = [
  'ComoFunciona.tsx',
  'Competencias.tsx',
  'CtaFinal.tsx',
  'Faq.tsx',
  'Planos.tsx',
  'Recursos.tsx',
  'RepertorioSection.tsx',
  'TemasMarquee.tsx',
] as const;

describe('espaçamento das seções da landing', () => {
  it.each(sections)('%s usa o token landing-section', (file) => {
    const source = readFileSync(new URL(`./${file}`, import.meta.url), 'utf8');
    expect(source).toContain('landing-section');
  });

  it('define 96px no mobile e 160px a partir de 640px', () => {
    const styles = readFileSync(
      new URL('../../index.css', import.meta.url),
      'utf8',
    );

    expect(styles).toMatch(/\.landing-section\s*{\s*padding-block:\s*6rem;/);
    expect(styles).toMatch(
      /@media \(min-width:\s*40rem\)[\s\S]*?\.landing-section\s*{\s*padding-block:\s*10rem;/,
    );
  });

  it('mantém a transição de cobertura entre redação e temas sem degradê', () => {
    const temas = readFileSync(
      new URL('./TemasMarquee.tsx', import.meta.url),
      'utf8',
    );
    const redacao = readFileSync(
      new URL('./RedacaoScroll.tsx', import.meta.url),
      'utf8',
    );
    const desktop = readFileSync(
      new URL('./LandingDesktop.tsx', import.meta.url),
      'utf8',
    );

    expect(temas).toContain('data-cover-section');
    expect(temas).not.toContain(
      'linear-gradient(to bottom, var(--color-paper-bg)',
    );
    expect(desktop).toContain('data-cover-under');
    expect(redacao).toContain('data-cover-under-overlay');
    expect(redacao).toContain('aria-hidden="true"');
  });
});
