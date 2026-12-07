import { describe, expect, it } from 'vitest';
import {
  HERO_PARALLAX_FACTORS,
  coverTransition,
  COVER_DIM,
  COVER_LIFT,
  COVER_MARQUEE_X,
  COVER_RADIUS,
  COVER_SCALE,
  COVER_UNDER_RADIUS,
  coverContentTransition,
  REPERTORIO_DEPTH_FACTORS,
  calculateMarqueeVelocity,
  getLandingViewport,
  isMarqueeResting,
  resetMarqueeVelocity,
} from './landingDepth';
import { contentProgress } from './redacaoMotion';

describe('landing depth motion helpers', () => {
  it('keeps the requested parallax factors by layer', () => {
    expect(HERO_PARALLAX_FACTORS).toMatchObject({
      blue: -0.08,
      violet: -0.14,
      teal: -0.04,
    });
    expect(REPERTORIO_DEPTH_FACTORS).toEqual([-6, -12, -3]);
  });

  it('keeps base direction down and reverses it up for either base direction', () => {
    expect(calculateMarqueeVelocity(60, 1)).toEqual({
      direction: 1,
      multiplier: 1.35,
    });
    expect(calculateMarqueeVelocity(-60, 1)).toEqual({
      direction: -1,
      multiplier: 1.35,
    });
    expect(calculateMarqueeVelocity(60, -1)).toEqual({
      direction: -1,
      multiplier: 1.35,
    });
    expect(calculateMarqueeVelocity(-60, -1)).toEqual({
      direction: 1,
      multiplier: 1.35,
    });
    expect(calculateMarqueeVelocity(500, 1).multiplier).toBe(1.35);
  });

  it('resets direction and multiplier after scrolling stops', () => {
    expect(resetMarqueeVelocity(1)).toEqual({ direction: 1, multiplier: 1 });
    expect(resetMarqueeVelocity(-1)).toEqual({ direction: -1, multiplier: 1 });
  });

  it('detects when the marquee has been idle past the threshold', () => {
    expect(isMarqueeResting(10_119, 10_000)).toBe(false);
    expect(isMarqueeResting(10_121, 10_000)).toBe(true);
    expect(isMarqueeResting(20_121, 20_000)).toBe(true);
  });

  it('decides between desktop and mobile', () => {
    expect(getLandingViewport(960)).toBe('desktop');
    expect(getLandingViewport(959)).toBe('mobile');
  });

  it('interpolates the section cover transition and clamps progress', () => {
    expect(coverTransition(0)).toEqual({
      radius: COVER_RADIUS,
      scale: 1,
      dim: 0,
      lift: 0,
      marqueeX: 0,
    });
    expect(coverTransition(0.5)).toEqual({
      radius: COVER_RADIUS / 2,
      scale: (1 + COVER_SCALE) / 2,
      dim: COVER_DIM / 2,
      lift: COVER_LIFT / 2,
      marqueeX: COVER_MARQUEE_X / 2,
    });
    expect(coverTransition(1)).toEqual({
      radius: 0,
      scale: COVER_SCALE,
      dim: COVER_DIM,
      lift: COVER_LIFT,
      marqueeX: COVER_MARQUEE_X,
    });
    expect(coverTransition(-1)).toEqual(coverTransition(0));
    expect(coverTransition(2)).toEqual(coverTransition(1));
    expect(COVER_UNDER_RADIUS).toBe(24);
  });

  it('maps the extended pin back to the original content span', () => {
    expect(contentProgress(0)).toBe(0);
    expect(contentProgress(260 / 360)).toBe(1);
    expect(contentProgress(1)).toBe(1);
    expect(contentProgress(0.5)).toBe(0.6923076923076923);
    expect(contentProgress(-1)).toBe(0);
    expect(contentProgress(2)).toBe(1);
  });

  it('reveals cover content between the requested transition bounds', () => {
    expect(coverContentTransition(0)).toEqual({ opacity: 0, y: 24 });
    expect(coverContentTransition(0.3)).toEqual({ opacity: 0, y: 24 });
    expect(coverContentTransition(0.5).opacity).toBeCloseTo(0.5);
    expect(coverContentTransition(0.5).y).toBeCloseTo(12);
    expect(coverContentTransition(0.7)).toEqual({ opacity: 1, y: 0 });
    expect(coverContentTransition(1)).toEqual({ opacity: 1, y: 0 });
  });
});
