import { describe, expect, it } from 'vitest';
import { fadeUp, stagger, viewportOnce } from './motion';

describe('stagger', () => {
  it('returns the base delay for index 0', () => {
    expect(stagger(0)).toBe(0);
  });

  it('multiplies the step by the index', () => {
    expect(stagger(2, 0.1)).toBeCloseTo(0.2);
  });

  it('adds the base offset on top of the stepped delay', () => {
    expect(stagger(2, 0.1, 0.5)).toBeCloseTo(0.7);
  });
});

describe('fadeUp variants', () => {
  it('starts hidden below and faded out', () => {
    expect(fadeUp.hidden).toEqual({ opacity: 0, y: 28 });
  });

  it('ends fully visible in place', () => {
    expect(fadeUp.visible).toEqual({ opacity: 1, y: 0 });
  });
});

describe('viewportOnce', () => {
  it('only triggers once', () => {
    expect(viewportOnce.once).toBe(true);
  });
});
