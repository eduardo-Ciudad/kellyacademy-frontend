import { describe, expect, it } from 'vitest';
import { redacaoSteps } from '../data/redacaoScroll';
import {
  DESKTOP_PARAGRAPH_ROTATIONS,
  REDACAO_DESKTOP_PIN_END,
  REDACAO_DESKTOP_SCRUB,
  REDACAO_MOBILE_PIN_END,
  REDACAO_MOBILE_SCRUB,
  REDACAO_MOBILE_SNAP,
  shouldCreateRedacaoTimeline,
} from './redacaoMotion';

describe('redacao motion config', () => {
  it('keeps every paragraph rotation within the subtle ±3° range', () => {
    expect(DESKTOP_PARAGRAPH_ROTATIONS).toHaveLength(redacaoSteps.length);
    expect(DESKTOP_PARAGRAPH_ROTATIONS.every((rotation) => Math.abs(rotation) <= 3)).toBe(true);
  });

  it('uses the intended desktop and mobile pin configs', () => {
    expect(REDACAO_DESKTOP_PIN_END).toBe('+=260%');
    expect(REDACAO_DESKTOP_SCRUB).toBe(true);
    expect(REDACAO_MOBILE_PIN_END).toBe('+=240%');
    expect(REDACAO_MOBILE_SCRUB).toBe(true);
    expect(REDACAO_MOBILE_SNAP).toBe(false);
  });

  it('skips timeline creation for reduced motion', () => {
    expect(shouldCreateRedacaoTimeline(true)).toBe(false);
    expect(shouldCreateRedacaoTimeline(false)).toBe(true);
  });
});
