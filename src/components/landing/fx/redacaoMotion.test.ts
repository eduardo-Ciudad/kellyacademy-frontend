import { describe, expect, it } from 'vitest';
import { redacaoSteps } from '../data/redacaoScroll';
import {
  DESKTOP_PARAGRAPH_DRIFT_X,
  DESKTOP_PARAGRAPH_DRIFT_Y,
  DESKTOP_PARAGRAPH_ROTATE_X,
  DESKTOP_PARAGRAPH_ROTATIONS,
  REDACAO_DESKTOP_PIN_END,
  REDACAO_DESKTOP_SCRUB,
  REDACAO_LARGE_NUMBER_Y,
  REDACAO_OFF_FOCUS_OPACITY,
  conclusionPhase,
  scoreAtProgress,
  shouldCreateRedacaoTimeline,
  stepFromProgress,
  stepScrollTarget,
} from './redacaoMotion';

describe('redacao motion config', () => {
  it('keeps all stage arrays aligned and within their visual limits', () => {
    expect(DESKTOP_PARAGRAPH_ROTATIONS).toHaveLength(redacaoSteps.length);
    expect(DESKTOP_PARAGRAPH_ROTATE_X).toHaveLength(redacaoSteps.length);
    expect(DESKTOP_PARAGRAPH_DRIFT_X).toHaveLength(redacaoSteps.length);
    expect(DESKTOP_PARAGRAPH_DRIFT_Y).toHaveLength(redacaoSteps.length);
    expect(
      DESKTOP_PARAGRAPH_ROTATIONS.every((value) => Math.abs(value) <= 3),
    ).toBe(true);
    expect(
      DESKTOP_PARAGRAPH_ROTATE_X.every((value) => Math.abs(value) <= 4),
    ).toBe(true);
    expect(
      DESKTOP_PARAGRAPH_DRIFT_X.every((value) => Math.abs(value) <= 20),
    ).toBe(true);
    expect(
      DESKTOP_PARAGRAPH_DRIFT_Y.every((value) => Math.abs(value) <= 20),
    ).toBe(true);
    expect(REDACAO_LARGE_NUMBER_Y).toEqual({ from: -210, to: -282 });
    expect(REDACAO_OFF_FOCUS_OPACITY).toBe(0.28);
  });

  it('calculates an integer cubic ease-out score with clamping', () => {
    expect(scoreAtProgress(0)).toBe(0);
    expect(scoreAtProgress(1)).toBe(880);
    expect(scoreAtProgress(-1)).toBe(0);
    expect(scoreAtProgress(2)).toBe(880);
    expect(scoreAtProgress(0.25)).toBeLessThan(scoreAtProgress(0.5));
    expect(scoreAtProgress(0.5)).toBeLessThan(scoreAtProgress(0.75));
  });

  it('targets the middle of each step and clamps invalid indexes', () => {
    expect(stepScrollTarget(100, 500, 0, 4)).toBe(150);
    expect(stepScrollTarget(100, 500, 1, 4)).toBe(250);
    expect(stepScrollTarget(100, 500, 2, 4)).toBe(350);
    expect(stepScrollTarget(100, 500, 3, 4)).toBe(450);
    expect(stepScrollTarget(100, 500, -1, 4)).toBe(150);
    expect(stepScrollTarget(100, 500, 99, 4)).toBe(450);
  });

  it('maps progress to the active step at both boundaries', () => {
    expect(stepFromProgress(0, 4)).toBe(0);
    expect(stepFromProgress(0.25, 4)).toBe(1);
    expect(stepFromProgress(0.999, 4)).toBe(3);
    expect(stepFromProgress(1, 4)).toBe(3);
  });

  it('keeps the desktop timeline configuration', () => {
    expect(REDACAO_DESKTOP_PIN_END).toBe('+=360%');
    expect(REDACAO_DESKTOP_SCRUB).toBe(true);
    expect(shouldCreateRedacaoTimeline(true)).toBe(false);
    expect(shouldCreateRedacaoTimeline(false)).toBe(true);
  });

  it('sequences conclusion icons, score, and CTA in order', () => {
    expect(conclusionPhase(0)).toEqual({
      iconsProgress: 0,
      scoreProgress: 0,
      ctaVisible: false,
    });
    expect(conclusionPhase(0.35).scoreProgress).toBe(0);
    expect(conclusionPhase(0.5).iconsProgress).toBe(1);
    expect(conclusionPhase(0.5).ctaVisible).toBe(false);
    expect(conclusionPhase(1)).toEqual({
      iconsProgress: 1,
      scoreProgress: 1,
      ctaVisible: true,
    });
  });
});
