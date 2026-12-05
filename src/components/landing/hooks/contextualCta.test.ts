import { describe, expect, it } from 'vitest';
import { shouldShowStickyCta } from './contextualCta';

describe('shouldShowStickyCta', () => {
  it.each([
    [false, false, false, false, false], [false, false, false, true, false],
    [false, false, true, false, false], [false, false, true, true, false],
    [false, true, false, false, false], [false, true, false, true, false],
    [true, false, false, false, true], [true, false, false, true, false],
    [true, false, true, false, false], [true, false, true, true, false],
    [true, true, false, false, false], [true, true, false, true, false],
    [true, true, true, false, false], [true, true, true, true, false],
  ])('returns %s for %s/%s/%s/%s', (pastHeroCta, equivalentCtaVisible, zoneDominant, overlayOpen, expected) => {
    expect(shouldShowStickyCta({ pastHeroCta, equivalentCtaVisible, zoneDominant, overlayOpen })).toBe(expected);
  });
});
