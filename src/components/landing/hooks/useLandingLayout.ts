import { useIsMobileLanding } from '@/components/landing/fx/useIsMobileLanding';

export type LandingLayout = 'mobile' | 'desktop';

export function useLandingLayout(): LandingLayout {
  return useIsMobileLanding() ? 'mobile' : 'desktop';
}
