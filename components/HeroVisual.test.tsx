import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HeroVisual } from './HeroVisual';

const point = vi.hoisted(() => vi.fn());
vi.mock('@/lib/tileField', () => ({
  createTileField: () => ({ show: vi.fn(), point, destroy: vi.fn() }),
}));

describe('HeroVisual', () => {
  it('exposes a labelled image role for assistive tech', () => {
    render(<HeroVisual />);
    expect(
      screen.getByRole('img', { name: /illustration of a document ai workflow/i }),
    ).toBeInTheDocument();
  });

  it('renders the conceptual-system disclaimer', () => {
    render(<HeroVisual />);
    expect(screen.getByText(/not a live client dashboard/i)).toBeInTheDocument();
  });

  it('passes the pointer position to the tiles, relative to the stage', () => {
    render(<HeroVisual />);
    const visual = screen.getByRole('img', { name: /illustration of a document ai workflow/i });

    visual.getBoundingClientRect = () => ({
      left: 20,
      top: 30,
      right: 400,
      bottom: 300,
      width: 400,
      height: 300,
      x: 0,
      y: 0,
      toJSON: () => {},
    });

    visual.dispatchEvent(
      new PointerEvent('pointermove', { clientX: 120, clientY: 80, bubbles: true }),
    );

    expect(point).toHaveBeenCalledWith(100, 50);
  });

  it('switches the illustration and stops cycling when a shape is chosen', () => {
    render(<HeroVisual />);
    expect(screen.getByRole('button', { name: 'Documents' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Delivery' }));

    expect(screen.getByRole('button', { name: 'Delivery' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Documents' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Play illustration' })).toBeInTheDocument();
  });

  it('can be paused', () => {
    render(<HeroVisual />);
    fireEvent.click(screen.getByRole('button', { name: 'Pause illustration' }));
    expect(screen.getByRole('button', { name: 'Play illustration' })).toBeInTheDocument();
  });
});
