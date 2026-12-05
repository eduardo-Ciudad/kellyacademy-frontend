import { useContextualCta } from '@/components/landing/hooks/useContextualCta';
import { LandingCtaLink } from '@/components/landing/shared/LandingCtaLink';
import { useIsMobileLanding } from '@/components/landing/fx/useIsMobileLanding';

export function MobileStickyCta() {
  const isMobile = useIsMobileLanding();
  const visible = useContextualCta();
  const hidden = !isMobile || !visible;
  return (
    <aside aria-label="Começar correção grátis" aria-hidden={hidden} inert={hidden ? true : undefined} className={`fixed right-0 bottom-0 left-0 z-30 flex h-16 items-center gap-3 border-t border-[#1f2130] bg-[#0b0c12]/96 px-4 pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-200 motion-reduce:transition-none ${hidden ? 'pointer-events-none translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
      <p className="min-w-0 flex-1 whitespace-nowrap text-left text-[14px] font-semibold"><span className="max-[359px]:hidden">4 correções grátis por mês</span><span className="hidden max-[359px]:inline">4 grátis por mês</span></p>
      <LandingCtaLink posicao="sticky_mobile" layout="mobile" className="focus-ring inline-flex min-h-11 shrink-0 items-center rounded-full bg-[#2f5bff] px-4 text-[14px] font-semibold text-white max-[359px]:px-3">Corrigir grátis</LandingCtaLink>
    </aside>
  );
}
