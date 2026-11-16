import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ScrollProgress } from './ScrollProgress';

describe('ScrollProgress', () => {
  it('renders a decorative progress bar', () => {
    const { container } = render(<ScrollProgress />);
    const bar = container.querySelector('.scroll-progress');
    expect(bar).toBeInTheDocument();
    expect(bar).toHaveAttribute('aria-hidden', 'true');
  });
});
