import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HeroVisual } from './HeroVisual';

const point = vi.hoisted(() => vi.fn());
vi.mock('@/lib/tileField', () => ({
  createTileField: () => ({ point, destroy: vi.fn() }),
}));

describe('HeroVisual', () => {
  it('describes the artwork for assistive tech', () => {
    render(<HeroVisual />);
    expect(screen.getByRole('img', { name: /initials YS/i })).toBeInTheDocument();
  });

  it('passes the pointer position to the tiles, relative to the stage', () => {
    render(<HeroVisual />);
    const visual = screen.getByRole('img', { name: /initials YS/i });
    visual.getBoundingClientRect = () => new DOMRect(20, 30, 400, 300);
    visual.dispatchEvent(new PointerEvent('pointermove', { clientX: 120, clientY: 80, bubbles: true }));
    expect(point).toHaveBeenCalledWith(100, 50);
  });
});
