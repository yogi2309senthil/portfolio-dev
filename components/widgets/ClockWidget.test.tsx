import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ClockWidget } from './ClockWidget';

afterEach(() => vi.useRealTimers());

describe('ClockWidget', () => {
  it('shows the time in Erode', () => {
    vi.useFakeTimers({ now: new Date('2026-01-01T06:15:00Z') });
    render(<ClockWidget />);
    expect(screen.getByText('11:45')).toBeInTheDocument();
  });
});
