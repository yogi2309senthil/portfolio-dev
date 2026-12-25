import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ClockWidget } from './ClockWidget';
import { PipelineWidget } from './PipelineWidget';
import { StackWidget } from './StackWidget';

afterEach(() => vi.useRealTimers());

describe('ClockWidget', () => {
  it('shows the time in Erode', () => {
    vi.useFakeTimers({ now: new Date('2026-01-01T06:15:00Z') });
    render(<ClockWidget />);
    expect(screen.getByText('11:45')).toBeInTheDocument();
  });
});

describe('PipelineWidget', () => {
  it('runs through every step and then offers to run again', () => {
    vi.useFakeTimers();
    render(<PipelineWidget />);
    fireEvent.click(screen.getByRole('button', { name: 'Run' }));
    for (let i = 0; i < 6; i++) act(() => { vi.advanceTimersByTime(1100); });
    expect(screen.getByRole('button', { name: 'Store' })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByRole('button', { name: 'Run again' })).toBeInTheDocument();
  });

  it('switches system and jumps to a chosen step', () => {
    render(<PipelineWidget />);
    fireEvent.click(screen.getByRole('button', { name: 'Delivery' }));
    fireEvent.click(screen.getByRole('button', { name: 'Release' }));
    expect(screen.getByText('Production deployment stage')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /case study/i })).toHaveAttribute('href', '/work/azure-delivery');
  });
});

describe('StackWidget', () => {
  it('switches discipline', () => {
    render(<StackWidget />);
    fireEvent.click(screen.getByRole('button', { name: 'Cloud' }));
    expect(screen.getByText('Docker')).toBeInTheDocument();
  });
});
