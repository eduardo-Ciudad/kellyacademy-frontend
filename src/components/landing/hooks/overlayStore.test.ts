// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { overlayStore, useOverlayLock } from './overlayStore';

describe('overlayStore', () => {
  it('tracks multiple ids and closes independently', () => {
    overlayStore.close('one'); overlayStore.close('two');
    overlayStore.open('one'); overlayStore.open('two');
    expect(overlayStore.isAnyOpen()).toBe(true);
    overlayStore.close('one');
    expect(overlayStore.isAnyOpen()).toBe(true);
    overlayStore.close('two');
    expect(overlayStore.isAnyOpen()).toBe(false);
  });

  it('cleans a lock when the component unmounts', () => {
    const hook = renderHook(({ open }) => useOverlayLock('hook', open), { initialProps: { open: true } });
    expect(overlayStore.isAnyOpen()).toBe(true);
    act(() => hook.unmount());
    expect(overlayStore.isAnyOpen()).toBe(false);
  });
});
