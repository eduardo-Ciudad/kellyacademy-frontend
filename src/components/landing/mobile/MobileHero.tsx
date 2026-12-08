import { HeroShaderBg } from '@/components/landing/fx/HeroShaderBg';
import { heroMobile } from '@/components/landing/data/heroMobile';
import { LandingCtaLink } from '@/components/landing/shared/LandingCtaLink';

export function MobileHero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex-col items-center justify-center overflow-hidden bg-[#04051a] px-5 pt-[calc(4rem+env(safe-area-inset-top))] pb-[calc(3.5rem+var(--consent-h,0px)+env(safe-area-inset-bottom))] text-center min-[360px]:px-6"
    >
      <HeroShaderBg />
      <div className="relative z-10 flex w-full max-w-[620px] flex-col items-center">
        <p className="font-mono text-[12px] tracking-[0.12em] text-white/72">{heroMobile.eyebrow}</p>
        <h1 className="mt-5 max-w-[365px] font-display text-[36px] leading-[1.08] font-light tracking-[-0.045em] text-white min-[360px]:text-[42px]">{heroMobile.title}</h1>
        <p className="mt-5 max-w-[320px] text-[15px] leading-[1.6] text-[#cbd0e6]">{heroMobile.subtitle}</p>
        <LandingCtaLink posicao="hero" layout="mobile" equivalent id="hero-primary-cta" className="focus-ring mt-7 flex min-h-[52px] w-full items-center justify-center rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-[#0b1b3a] transition-colors hover:bg-white/90 motion-reduce:transition-none min-[360px]:text-[16px]">Corrigir minha redação grátis →</LandingCtaLink>
        <p className="mt-3 text-center font-sans text-[11px] leading-[1.5] text-[#a3a8bb]">{heroMobile.microcopy}</p>
        <a href="#correcao" aria-label="Ver demonstração" className="focus-ring mt-6 inline-flex min-h-11 items-center justify-center px-4 text-[21px] text-[#b3bddd] motion-reduce:transition-none">↓</a>
      </div>
    </section>
  );
}
