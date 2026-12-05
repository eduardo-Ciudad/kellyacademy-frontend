import { useCallback } from 'react';
import { acaoBotaoPro, pagamentoHabilitado } from '@/lib/assinatura';
import { rastrear } from '@/lib/eventos';
import { trackLandingCtaClick, type LandingCtaPosition } from '@/lib/landingCta';
import { useAuth } from '@/lib/auth';

export function usePlanoActions(layout: 'mobile' | 'desktop') {
  const { isAuthenticated } = useAuth();
  const proAction = acaoBotaoPro({
    pagamentoHabilitado,
    logado: isAuthenticated,
  });

  const track = useCallback(
    (position: LandingCtaPosition) => {
      trackLandingCtaClick(position, { layout });
      if (position === 'planos_pro') {
        rastrear('upsell_clicado', { origem: 'landing' });
      }
    },
    [layout],
  );

  return {
    proAction,
    trackPro: () => track('planos_pro'),
    trackGratis: () => track('planos_gratis'),
  };
}
