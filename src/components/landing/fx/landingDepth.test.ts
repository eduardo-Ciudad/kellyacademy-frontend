import { describe, expect, it } from 'vitest';
import {
  HERO_PARALLAX_FACTORS,
  REPERTORIO_DEPTH_FACTORS,
  calculateMarqueeVelocity,
  getLandingViewport,
  isMarqueeResting,
  resetMarqueeVelocity,
} from './landingDepth';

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
    expect(calculateMarqueeVelocity(60, 1)).toEqual({ direction: 1, multiplier: 1.35 });
    expect(calculateMarqueeVelocity(-60, 1)).toEqual({ direction: -1, multiplier: 1.35 });
    expect(calculateMarqueeVelocity(60, -1)).toEqual({ direction: -1, multiplier: 1.35 });
    expect(calculateMarqueeVelocity(-60, -1)).toEqual({ direction: 1, multiplier: 1.35 });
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
});
