import { redacaoSteps } from '../data/redacaoScroll';

export const REDACAO_DESKTOP_PIN_END = '+=260%';
export const REDACAO_MOBILE_PIN_END = '+=240%';
export const REDACAO_DESKTOP_SCRUB = true;
export const REDACAO_MOBILE_SCRUB = true;
export const REDACAO_MOBILE_SNAP = false;

export const DESKTOP_PAPER_ENTRY = {
  fromYPercent: 35,
  toYPercent: 0,
  fromRotate: -7,
  toRotate: -1.5,
  fromScale: 0.92,
  toScale: 1,
};

export const DESKTOP_PARAGRAPH_ROTATIONS = [-1.5, 1.2, -0.8, 0] as const;
export const DESKTOP_PARAGRAPH_ROTATE_X = [0, 4, -3, 0] as const;
export const DESKTOP_PAPER_EXIT = { y: '-15vh', rotate: -3 } as const;

export const PANEL_REVEAL_STAGGER = 0.06;
export const PANEL_REVEAL_DURATION = 0.2;
export const PANEL_EXIT_Y_PERCENT = -40;

export const MOBILE_CARD_ENTRY = { fromRotate: -4, toRotate: 0 } as const;
export const MOBILE_CARD_EXIT = { y: -56, rotate: -2 } as const;
export const MOBILE_CARD_ENTER = { y: 56, fromRotate: 2, toRotate: 0 } as const;

export function shouldCreateRedacaoTimeline(prefersReducedMotion: boolean) {
  return !prefersReducedMotion && redacaoSteps.length > 0;
}
