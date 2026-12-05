// @vitest-environment jsdom

import { createElement } from 'react';
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useMediaQuery } from './useMediaQuery';

function Harness() {
  const matches = useMediaQuery('(min-width: 768px)');
  return createElement('output', { 'data-testid': 'matches' }, String(matches));
}

describe('useMediaQuery', () => {
  afterEach(() => {
    Reflect.deleteProperty(window, 'matchMedia');
  });

  it('returns false when matchMedia is unavailable', () => {
    Reflect.deleteProperty(window, 'matchMedia');

    render(createElement(Harness));

    expect(screen.getByTestId('matches').textContent).toBe('false');
  });
});
