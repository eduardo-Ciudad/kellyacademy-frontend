import { readConsent, type Consent } from '@/lib/consent';

export type LandingCtaPosition =
  | 'nav'
  | 'hero'
  | 'secao_correcao'
  | 'sticky_mobile'
  | 'planos_gratis'
  | 'planos_pro'
  | 'recursos'
  | 'cta_final';

export const LANDING_CTA_PATH = '/criar-conta';
export const LANDING_CTA_POSITIONS: readonly LandingCtaPosition[] = [
  'nav',
  'hero',
  'secao_correcao',
  'sticky_mobile',
  'planos_gratis',
  'planos_pro',
  'recursos',
  'cta_final',
];

type Gtag = (...args: unknown[]) => void;

export function trackLandingCtaClick(
  position: LandingCtaPosition,
  options: {
    layout: 'mobile' | 'desktop';
    consent?: Consent | null;
    gtag?: Gtag;
    storage?: Pick<Storage, 'getItem'>;
  },
) {
  const consent =
    options.consent ??
    (typeof window !== 'undefined'
      ? readConsent(options.storage ?? window.localStorage)
      : null);
  const gtag =
    options.gtag ?? (typeof window !== 'undefined' ? window.gtag : undefined);

  if (consent?.analytics !== 'granted' || typeof gtag !== 'function')
    return false;

  gtag('event', 'cta_click', { posicao: position, layout: options.layout });
  return true;
}
