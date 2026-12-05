import { useEffect, useState } from 'react';
import { shouldShowStickyCta } from './contextualCta';
import { useOverlayOpen } from './overlayStore';

export function useContextualCta() {
  const overlayOpen = useOverlayOpen();
  const [pastHeroCta, setPastHeroCta] = useState(false);
  const [equivalentCtaVisible, setEquivalentCtaVisible] = useState(false);
  const [zoneDominant, setZoneDominant] = useState(false);

  useEffect(() => {
    const observed = new Set<Element>();
    const observe = () => {
      document.querySelectorAll('#hero-primary-cta, [data-cta-equivalent="true"], [data-cta-zone="true"]').forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        observer.observe(element);
      });
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target.id === 'hero-primary-cta') {
          setPastHeroCta(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        } else if (entry.target instanceof HTMLElement) {
          const isZone = entry.target.matches('[data-cta-zone="true"]');
          const isVisible = isZone
            ? Boolean(entry.rootBounds?.height && entry.intersectionRect.height / entry.rootBounds.height >= 0.4)
            : entry.isIntersecting && entry.intersectionRatio >= 0.5;
          entry.target.dataset.ctaVisible = String(isVisible);
          entry.target.dataset.ctaZoneVisible = String(isZone && isVisible);
        }
      }
      setEquivalentCtaVisible([...observed].some((element) => element !== document.querySelector('#hero-primary-cta') && element.getAttribute('data-cta-visible') === 'true'));
      setZoneDominant([...observed].some((element) => element.getAttribute('data-cta-zone-visible') === 'true'));
    }, { threshold: [0, 0.4, 0.5, 1] });
    observe();
    const mutation = new MutationObserver(observe);
    mutation.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true });
    return () => { mutation.disconnect(); observer.disconnect(); };
  }, []);

  return shouldShowStickyCta({ pastHeroCta, equivalentCtaVisible, zoneDominant, overlayOpen });
}
