import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CTA_WATERMARK_SHIFT,
  HERO_PARALLAX_FACTORS,
  MOBILE_REPERTORIO_MAX_SHIFT,
  PLAN_CARD_ENTRY_Y,
  PLAN_CARD_STAGGER,
  REPERTORIO_DEPTH_FACTORS,
} from './landingDepth';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useLandingDepth(scope: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      const setupShared = (mobile: boolean) => {
        const lineTargets = gsap.utils.toArray<HTMLElement>(
          '[data-line-reveal]',
          root,
        );
        gsap.set(lineTargets, { yPercent: 100, force3D: true });
        ScrollTrigger.batch(lineTargets, {
          start: 'top 86%',
          once: true,
          onEnter: (elements) =>
            gsap.to(elements, {
              yPercent: 0,
              duration: mobile ? 0.55 : 0.7,
              stagger: 0.08,
              ease: 'power3.out',
              overwrite: true,
              force3D: true,
            }),
        });

        const planCards = gsap.utils.toArray<HTMLElement>(
          '[data-plan-card]',
          root,
        );
        gsap.set(planCards, { y: PLAN_CARD_ENTRY_Y, force3D: true });
        ScrollTrigger.batch(planCards, {
          start: 'top 88%',
          once: true,
          onEnter: (elements) =>
            gsap.to(elements, {
              y: 0,
              duration: mobile ? 0.55 : 0.7,
              stagger: PLAN_CARD_STAGGER,
              ease: 'power3.out',
              force3D: true,
            }),
        });

        const watermark = root.querySelector<HTMLElement>('[data-cta-watermark]');
        if (watermark) {
          gsap.to(watermark, {
            y: mobile ? CTA_WATERMARK_SHIFT * 0.6 : CTA_WATERMARK_SHIFT,
            ease: 'none',
            scrollTrigger: {
              trigger: watermark.closest('section'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        const mobileRepertorio = root.querySelector<HTMLElement>(
          '[data-repertorio-mobile-depth]',
        );
        if (mobile && mobileRepertorio) {
          gsap.to(mobileRepertorio, {
            y: -MOBILE_REPERTORIO_MAX_SHIFT,
            ease: 'none',
            scrollTrigger: {
              trigger: mobileRepertorio,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        return () => undefined;
      };

      mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
        const hero = root.querySelector<HTMLElement>('#topo');
        const heroContent = hero?.querySelector<HTMLElement>('[data-hero-content]');
        if (hero && heroContent) {
          gsap.to(heroContent, {
            y: `${HERO_PARALLAX_FACTORS.title * 100}vh`,
            opacity: 0.2,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
          });
        }
        const blobOffsets = {
          blue: HERO_PARALLAX_FACTORS.blue * 100,
          violet: HERO_PARALLAX_FACTORS.violet * 100,
          teal: HERO_PARALLAX_FACTORS.teal * 100,
        };
        Object.entries(blobOffsets).forEach(([name, offset]) => {
          const blob = root.querySelector<HTMLElement>(`.hero-shader-blob-${name}`);
          if (!blob || !hero) return;
          gsap.to(blob, {
            y: `${offset}vh`,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
          });
        });

        const redacao = root.querySelector<HTMLElement>('.redacao-scroll-section');
        if (redacao) {
          gsap.fromTo(redacao, { borderTopLeftRadius: 28, borderTopRightRadius: 28 }, {
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            ease: 'none',
            scrollTrigger: { trigger: redacao, start: 'top bottom', end: 'top top', scrub: true },
          });
        }

        gsap.utils.toArray<HTMLElement>('[data-repertorio-depth]', root).forEach((element, index) => {
          gsap.to(element, {
            yPercent: REPERTORIO_DEPTH_FACTORS[index % REPERTORIO_DEPTH_FACTORS.length],
            ease: 'none',
            scrollTrigger: { trigger: element.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
        return setupShared(false);
      });

      mm.add('(max-width: 959px) and (prefers-reduced-motion: no-preference)', () => setupShared(true));
      return () => mm.revert();
    },
    { scope },
  );
}
