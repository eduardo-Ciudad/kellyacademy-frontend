// @vitest-environment jsdom

import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('./fx/Marquee', () => ({
  Marquee: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

vi.mock('./fx/Reveal', () => ({
  Reveal: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

import { TemasMarquee } from './TemasMarquee';

describe('TemasMarquee', () => {
  it('uses the dark cover section without the old paper gradient', () => {
    const { container } = render(<TemasMarquee />);
    const section = container.querySelector('[data-cover-section]');

    expect(section).not.toBeNull();
    expect(section?.getAttribute('style') ?? '').not.toContain(
      'linear-gradient(to bottom, var(--color-paper-bg)',
    );
  });
});
