import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTileField, inShape, mixPalette } from './tileField';

describe('mixPalette', () => {
  it('returns the end stops and clamps out-of-range values', () => {
    const stops: [number, number, number][] = [[0, 0, 0], [100, 50, 20]];
    expect(mixPalette(stops, -1)).toEqual([0, 0, 0]);
    expect(mixPalette(stops, 0.5)).toEqual([50, 25, 10]);
    expect(mixPalette(stops, 2)).toEqual([100, 50, 20]);
  });
});

describe('inShape', () => {
  it.each([0, 1, 2])('fills part of the grid for shape %i', (shape) => {
    let filled = 0;
    for (let row = 0; row < 34; row++) for (let col = 0; col < 34; col++) if (inShape(shape, col, row)) filled++;
    expect(filled).toBeGreaterThan(150);
    expect(filled).toBeLessThan(34 * 34);
  });
});

describe('createTileField', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('returns null when the browser has no 2D canvas', () => {
    const canvas = { getContext: () => null } as unknown as HTMLCanvasElement;
    expect(createTileField(canvas, false)).toBeNull();
  });

  it('draws the finished shape without animating when motion is reduced', () => {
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
    const drawn = ctx.fill.mock.calls.length;
    expect(drawn).toBeGreaterThan(150);
    field?.show(2);
    expect(ctx.fill.mock.calls.length).toBeGreaterThan(drawn);
    expect(raf).not.toHaveBeenCalled();
    field?.destroy();
  });
});
