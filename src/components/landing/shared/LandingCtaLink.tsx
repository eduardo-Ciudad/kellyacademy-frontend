import { Link, type LinkProps } from 'react-router-dom';
import { LANDING_CTA_PATH, trackLandingCtaClick, type LandingCtaPosition } from '@/lib/landingCta';

type LandingCtaLinkProps = Omit<LinkProps, 'to'> & {
  posicao: LandingCtaPosition;
  layout: 'mobile' | 'desktop';
  equivalent?: boolean;
};

export function LandingCtaLink({ posicao, layout, equivalent, onClick, ...props }: LandingCtaLinkProps) {
  return (
    <Link
      {...props}
      to={LANDING_CTA_PATH}
      data-cta-equivalent={equivalent ? 'true' : undefined}
      onClick={(event) => {
        trackLandingCtaClick(posicao, { layout });
        onClick?.(event);
      }}
    />
  );
}
