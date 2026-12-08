import { Link } from 'react-router-dom';
import { BrandWatermark } from '@/components/brand/BrandWatermark';
import { Reveal } from '@/components/landing/fx/Reveal';
import { LineReveal } from '@/components/landing/fx/LineReveal';
import { LANDING_CTA_PATH, trackLandingCtaClick } from '@/lib/landingCta';

export function CtaFinal() {
  return <CtaFinalDesktop />;
}

function CtaFinalDesktop() {
  return (
    <section
      id="comecar"
      data-inline-cta
      className="v5-final-cta landing-section border-surface-2 bg-bg relative scroll-mt-20 overflow-hidden border-t px-6"
    >
      <BrandWatermark className="right-[-120px] bottom-[-140px]" />
      <Reveal className="relative z-10 mx-auto max-w-[1200px] text-center">
        <LineReveal as="h2" className="font-display text-text mx-auto max-w-[880px] text-[clamp(44px,5vw,72px)] leading-[1.03] font-light tracking-[-0.035em] text-balance">
          Sua próxima redação{' '}
          <span className="text-[#8a8d91]">pode ser a melhor.</span>
        </LineReveal>
        <p className="text-text-2 mx-auto mt-[26px] max-w-[480px] text-[18px] leading-relaxed">
          Descubra em minutos o que separa você da nota que quer.
        </p>
        <Link
          to={LANDING_CTA_PATH}
          onClick={() => trackLandingCtaClick('cta_final', { layout: 'desktop' })}
          className="focus-ring bg-accent hover:bg-accent-hover rounded-pill mt-[38px] inline-flex h-14 items-center justify-center px-[30px] text-base font-semibold text-white transition-colors motion-reduce:transition-none"
        >
          Corrigir minha redação grátis →
        </Link>
        <p className="text-text-3 mt-[18px] font-mono text-xs">
          4 correções grátis por mês · sem cartão
        </p>
      </Reveal>
    </section>
  );
}
