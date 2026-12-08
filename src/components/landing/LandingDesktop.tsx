import { useRef } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { useLandingDepth } from '@/components/landing/fx/useLandingDepth';
import { ComoFunciona } from '@/components/landing/ComoFunciona';
import { Competencias } from '@/components/landing/Competencias';
import { CtaFinal } from '@/components/landing/CtaFinal';
import { Faq } from '@/components/landing/Faq';
import { Hero } from '@/components/landing/Hero';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { LandingNav } from '@/components/landing/LandingNav';
import { Planos } from '@/components/landing/Planos';
import { RepertorioSection } from '@/components/landing/RepertorioSection';
import { Recursos } from '@/components/landing/Recursos';
import { ProductStorytelling } from '@/components/landing/ProductStorytelling';
import { TemasMarquee } from '@/components/landing/TemasMarquee';

export function LandingDesktop() {
  const landingRef = useRef<HTMLDivElement>(null);
  useLenis();
  useLandingDepth(landingRef);
  return (
    <div
      ref={landingRef}
      className="bg-bg text-text min-h-screen overflow-x-clip font-sans"
    >
      <LandingNav />
      <main className="desk:pb-0 pb-[calc(78px+env(safe-area-inset-bottom))]">
        <Hero />
        <div data-cover-under className="relative z-0">
          <ProductStorytelling />
        </div>
        <TemasMarquee />
        <div className="bg-bg relative z-[2]">
          <RepertorioSection />
          <ComoFunciona />
          <Recursos />
          <Competencias />
          <Planos />
          <Faq />
          <CtaFinal />
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}

export default LandingDesktop;
