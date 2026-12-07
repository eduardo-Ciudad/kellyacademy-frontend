import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getLenis, setLenis } from './lenisInstance';

describe('lenisInstance', () => {
  beforeEach(() => setLenis(null));

  it('stores and returns the active Lenis instance', () => {
    const instance = { scrollTo: vi.fn() };
    setLenis(instance as never);
    expect(getLenis()).toBe(instance);
  });

  it('clears the instance on teardown', () => {
    setLenis({ scrollTo: vi.fn() } as never);
    setLenis(null);
    expect(getLenis()).toBe(null);
  });
});
