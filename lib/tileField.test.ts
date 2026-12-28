import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTileField, inInitials, mixPalette } from './tileField';

describe('mixPalette', () => {
  it('returns the end stops and clamps out-of-range values', () => {
    const stops: [number, number, number][] = [[0, 0, 0], [100, 50, 20]];
    expect(mixPalette(stops, -1)).toEqual([0, 0, 0]);
    expect(mixPalette(stops, 0.5)).toEqual([50, 25, 10]);
    expect(mixPalette(stops, 2)).toEqual([100, 50, 20]);
  });
});

describe('inInitials', () => {
  it('fills the letters and leaves the gap between them empty', () => {
    expect(inInitials(0, 6)).toBe(true);
    expect(inInitials(24, 6)).toBe(true);
    for (let row = 0; row < 36; row++) expect(inInitials(17, row)).toBe(false);
  });
});

describe('createTileField', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('returns null when the browser has no 2D canvas', () => {
    const canvas = { getContext: () => null } as unknown as HTMLCanvasElement;
    expect(createTileField(canvas, false)).toBeNull();
  });

  it('draws the finished initials without animating when motion is reduced', () => {
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    const raf = vi.fn();
    vi.stubGlobal('requestAnimationFrame', raf);
    const ctx = { clearRect: vi.fn(), beginPath: vi.fn(), roundRect: vi.fn(), fill: vi.fn(), setTransform: vi.fn(), fillText: vi.fn() };
    const canvas = document.createElement('canvas');
    Object.defineProperties(canvas, {
      clientWidth: { value: 400 },
      clientHeight: { value: 400 },
      getContext: { value: () => ctx },
    });

    const field = createTileField(canvas, true);
    expect(ctx.fill.mock.calls.length).toBeGreaterThan(150);
    expect(raf).not.toHaveBeenCalled();
    field?.destroy();
  });
});
