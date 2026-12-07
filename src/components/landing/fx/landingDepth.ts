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

export const COVER_RADIUS = 32;
export const COVER_SCALE = 0.96;
export const COVER_DIM = 0.35;
export const COVER_LIFT = -80;
export const COVER_MARQUEE_X = -120;
export const COVER_UNDER_RADIUS = 24;
export const COVER_CONTENT_START = 0.3;
export const COVER_CONTENT_END = 0.7;
export const COVER_CONTENT_OFFSET = 24;

function clampProgress(progress: number) {
  return Math.min(1, Math.max(0, progress));
}

export function coverTransition(progress: number) {
  const clamped = clampProgress(progress);
  return {
    radius: COVER_RADIUS * (1 - clamped),
    scale: 1 - (1 - COVER_SCALE) * clamped,
    dim: clamped > 0 ? COVER_DIM * clamped : 0,
    lift: clamped > 0 ? COVER_LIFT * clamped : 0,
    marqueeX: clamped > 0 ? COVER_MARQUEE_X * clamped : 0,
  };
}

export function coverContentTransition(progress: number) {
  const clamped = clampProgress(progress);
  const normalized = clampProgress(
    (clamped - COVER_CONTENT_START) / (COVER_CONTENT_END - COVER_CONTENT_START),
  );
  return {
    opacity: normalized,
    y: COVER_CONTENT_OFFSET * (1 - normalized),
  };
}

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
