export const HERO_PARALLAX_FACTORS = {
  title: -0.12,
  blue: -0.08,
  violet: -0.14,
  teal: -0.04,
} as const;

export const REPERTORIO_DEPTH_FACTORS = [-6, -12, -3] as const;
export const MOBILE_REPERTORIO_MAX_SHIFT = 24;

export const PLAN_CARD_ENTRY_Y = 80;
export const PLAN_CARD_STAGGER = 0.1;
export const CTA_WATERMARK_SHIFT = -60;

export type LandingViewport = 'desktop' | 'mobile';

export function getLandingViewport(width: number): LandingViewport {
  return width >= 960 ? 'desktop' : 'mobile';
}

export function calculateMarqueeVelocity(
  scrollDelta: number,
  baseDirection: 1 | -1,
): { direction: 1 | -1; multiplier: number } {
  return {
    direction:
      scrollDelta === 0 || scrollDelta > 0
        ? baseDirection
        : baseDirection === 1
          ? -1
          : 1,
    multiplier: 1 + Math.min(Math.abs(scrollDelta) / 120, 0.35),
  };
}

export function resetMarqueeVelocity(baseDirection: 1 | -1) {
  return { direction: baseDirection, multiplier: 1 } as const;
}

export function isMarqueeResting(
  now: number,
  lastScrollAt: number,
  threshold = 120,
): boolean {
  return now - lastScrollAt > threshold;
}
