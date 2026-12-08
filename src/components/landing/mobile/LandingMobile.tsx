import { MobileHeader } from './MobileHeader';
import { MobileHero } from './MobileHero';
import { MobileCorrecao } from './MobileCorrecao';
import { MobileTemas } from './MobileTemas';
import { MobileCiclo } from './MobileCiclo';
import { MobileRepertorio } from './MobileRepertorio';
import { MobileRecursos } from './MobileRecursos';
import { MobilePlanos } from './MobilePlanos';
import { MobileCompetencias } from './MobileCompetencias';
import { MobileFinal } from './MobileFinal';
import { MobileStickyCta } from '@/components/landing/MobileStickyCta';

export function LandingMobile() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#0b0c12] font-sans text-white">
      <MobileHeader />
      <main className="pb-[calc(64px+env(safe-area-inset-bottom))]">
        <MobileHero />
        <MobileCorrecao />
        <MobileTemas />
        <MobileRepertorio />
        <MobileCiclo />
        <MobileRecursos />
        <MobileCompetencias />
        <MobilePlanos />
        <MobileFinal />
      </main>
      <MobileStickyCta />
    </div>
  );
}

export default LandingMobile;
