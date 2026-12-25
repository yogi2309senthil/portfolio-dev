import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WorkIndex } from './WorkIndex';

describe('WorkIndex', () => {
  it('shows where a technology was used, and resets on a second press', () => {
    render(<WorkIndex />);
    expect(screen.getByRole('status')).toHaveTextContent('3 projects');
    fireEvent.click(screen.getByRole('button', { name: 'Python' }));
    expect(screen.getByRole('status')).toHaveTextContent('Python: 2 of 3 projects');
    fireEvent.click(screen.getByRole('button', { name: 'Python' }));
    expect(screen.getByRole('status')).toHaveTextContent('3 projects');
  });
});
