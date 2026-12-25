import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroVisual } from './HeroVisual';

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

  it('updates the pointer position custom properties on move', () => {
    render(<HeroVisual />);
    const visual = screen.getByRole('img', { name: /illustration of a document ai workflow/i });

    visual.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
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

    expect(visual.style.getPropertyValue('--mx')).toBe('120px');
    expect(visual.style.getPropertyValue('--my')).toBe('80px');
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
