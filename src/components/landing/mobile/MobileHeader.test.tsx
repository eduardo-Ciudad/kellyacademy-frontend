// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { shouldUseSolidMobileHeader } from './mobileHeaderState';

describe('shouldUseSolidMobileHeader', () => {
  it('keeps the header transparent while the hero base is below the threshold', () => {
    expect(shouldUseSolidMobileHeader(57)).toBe(false);
  });

  it('uses the dark header after the hero base passes the 56px threshold', () => {
    expect(shouldUseSolidMobileHeader(56)).toBe(true);
    expect(shouldUseSolidMobileHeader(40)).toBe(true);
  });
});
