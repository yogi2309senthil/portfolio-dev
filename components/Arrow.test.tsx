import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Arrow } from './Arrow';

describe('Arrow', () => {
  it('renders a straight arrow by default', () => {
    render(<Arrow />);
    expect(screen.getByText('→')).toBeInTheDocument();
  });

  it('renders a diagonal arrow when requested', () => {
    render(<Arrow diagonal />);
    expect(screen.getByText('↗')).toBeInTheDocument();
  });

  it('hides the glyph from assistive tech', () => {
    render(<Arrow />);
    expect(screen.getByText('→')).toHaveAttribute('aria-hidden', 'true');
  });
});
