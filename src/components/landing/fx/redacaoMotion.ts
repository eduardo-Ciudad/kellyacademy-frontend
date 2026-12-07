import { redacaoSteps } from '../data/redacaoScroll';

export const REDACAO_CONTENT_SPAN = 260;
export const REDACAO_COVER_SPAN = 100;
export const REDACAO_DESKTOP_PIN_END = '+=360%';
export const REDACAO_DESKTOP_SCRUB = true;

export const DESKTOP_PAPER_ENTRY = {
  fromYPercent: 35,
  toYPercent: 0,
  fromRotate: -7,
  toRotate: -1.5,
  fromScale: 0.92,
  toScale: 1,
};

export const DESKTOP_PARAGRAPH_ROTATIONS = [-1.5, 1.2, -0.8, 0] as const;
export const DESKTOP_PARAGRAPH_ROTATE_X = [0, 4, -3, 2] as const;
export const DESKTOP_PARAGRAPH_DRIFT_X = [0, 18, -14, 6] as const;
export const DESKTOP_PARAGRAPH_DRIFT_Y = [0, -10, 8, -4] as const;
export const DESKTOP_PAPER_EXIT = { y: '-15vh', rotate: -3 } as const;
export const REDACAO_LARGE_NUMBER_Y = { from: -210, to: -282 } as const;
export const REDACAO_OFF_FOCUS_OPACITY = 0.28;

export const PANEL_REVEAL_STAGGER = 0.06;
export const PANEL_REVEAL_DURATION = 0.2;
export const PANEL_EXIT_Y_PERCENT = -40;

export function scoreAtProgress(progress: number, target = 880) {
  const clamped = Math.min(1, Math.max(0, progress));
  return Math.round((1 - (1 - clamped) ** 3) * target);
}

export function stepScrollTarget(
  start: number,
  end: number,
  index: number,
  total: number,
) {
  if (total <= 0) return start;
  const clampedIndex = Math.min(total - 1, Math.max(0, Math.floor(index)));
  return start + ((end - start) * (clampedIndex + 0.5)) / total;
}

export function stepFromProgress(progress: number, total: number) {
  if (total <= 0) return 0;
  const clamped = Math.min(1, Math.max(0, progress));
  return Math.min(total - 1, Math.floor(clamped * total));
}

export function contentProgress(progress: number) {
  return Math.min(
    1,
    Math.max(
      0,
      (progress * (REDACAO_CONTENT_SPAN + REDACAO_COVER_SPAN)) /
        REDACAO_CONTENT_SPAN,
    ),
  );
}

export function conclusionPhase(progress: number) {
  const clamped = Math.min(1, Math.max(0, progress));
  const iconsProgress = Math.min(1, clamped / 0.35);
  const scoreProgress = Math.min(1, Math.max(0, (clamped - 0.35) / 0.45));
  return {
    iconsProgress,
    scoreProgress,
    ctaVisible: scoreProgress === 1,
  };
}

export function shouldCreateRedacaoTimeline(prefersReducedMotion: boolean) {
  return !prefersReducedMotion && redacaoSteps.length > 0;
}
