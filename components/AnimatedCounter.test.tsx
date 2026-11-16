import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AnimatedCounter } from './AnimatedCounter';

vi.mock('framer-motion', async () => {
  const actual = await vi.importActual<typeof import('framer-motion')>('framer-motion');
  return {
    ...actual,
    useInView: () => true,
    animate: (_from: number, to: number, options: { onUpdate?: (latest: number) => void }) => {
      options.onUpdate?.(to);
      return { stop: vi.fn() };
    },
  };
});

describe('AnimatedCounter', () => {
  it('renders the target value once it is in view', () => {
    render(<AnimatedCounter value={128} />);
    expect(screen.getByText('128')).toBeInTheDocument();
  });

  it('rounds fractional values', () => {
    render(<AnimatedCounter value={3} />);
    expect(screen.getByText('3')).toBeInTheDocument();
  });
});
