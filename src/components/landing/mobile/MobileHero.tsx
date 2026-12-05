import { HeroShaderBg } from '@/components/landing/fx/HeroShaderBg';
import { heroMobile } from '@/components/landing/data/heroMobile';
import { LandingCtaLink } from '@/components/landing/shared/LandingCtaLink';

export function MobileHero() {
  return (
    <section id="topo" className="relative flex min-h-[100svh] scroll-mt-14 flex-col items-center overflow-hidden bg-[#04051a] px-5 pt-20 pb-[calc(32px+var(--consent-h,0px))] text-center min-[360px]:px-6 min-[360px]:pt-[7rem]">
      <HeroShaderBg />
      <div className="relative z-10 flex w-full max-w-[620px] flex-1 flex-col items-center">
        <p className="font-mono text-[12px] tracking-[0.12em] text-white/72">{heroMobile.eyebrow}</p>
        <h1 className="mt-5 font-display text-[34px] leading-[1.04] font-light tracking-[-0.035em] text-white min-[360px]:text-[42px]">{heroMobile.title}</h1>
        <p className="mt-5 text-[15px] leading-[1.45] text-white/82 min-[360px]:text-[17px]">{heroMobile.subtitle}</p>
        <LandingCtaLink posicao="hero" layout="mobile" equivalent id="hero-primary-cta" className="focus-ring mt-7 flex h-[52px] w-full items-center justify-center rounded-full bg-white px-5 text-[15px] font-semibold text-[#0b1b3a] transition-colors hover:bg-white/90 motion-reduce:transition-none min-[360px]:text-[16px]">Corrigir minha redação grátis →</LandingCtaLink>
        <p className="mt-3 text-center font-sans text-[13px] text-white/72">{heroMobile.microcopy}</p>
        <div className="relative mt-10 hidden w-full max-w-[330px] min-[360px]:block" aria-hidden="true">
          <div className="absolute inset-x-4 top-4 h-44 rounded-full bg-[#4169ff]/35 blur-3xl" />
          <div className="relative rotate-[-2deg] rounded-[3px] border-l-[5px] border-[#f2a8c4] bg-white px-5 py-4 text-left text-[#111827] shadow-[0_20px_55px_rgb(23_61_190/0.3)]">
            <p aria-hidden="true" className="font-mono text-[11px] tracking-[0.1em] text-[#667085]">TEMA · ENEM 2019</p>
            <h2 className="mt-2 font-display text-[17px] leading-tight font-semibold">Democratização do acesso ao cinema no Brasil</h2>
            <p className="mt-4 text-[12px] leading-relaxed"><span className="rounded bg-[rgba(79,209,181,0.30)] underline decoration-[#2fae92] underline-offset-2">Além disso, existem outros motivos também.</span></p>
          </div>
          <div className="relative z-10 ml-auto mt-[-8px] w-fit rotate-[1.5deg] rounded-lg bg-[#101426] px-3 py-2 text-left text-white shadow-lg">
            <span className="mr-2 rounded bg-[#1f3a36] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#4fd1b5]">C3</span><span className="text-[12px]">Argumento anunciado, não desenvolvido · −40</span>
          </div>
        </div>
      </div>
    </section>
  );
}
