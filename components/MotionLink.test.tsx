import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MotionLink } from './MotionLink';

describe('MotionLink', () => {
  it('renders an anchor with the given href and content', () => {
    render(
      <MotionLink href="/work/document-intelligence" className="project-card">
        View project
      </MotionLink>,
    );

    const link = screen.getByRole('link', { name: 'View project' });
    expect(link).toHaveAttribute('href', '/work/document-intelligence');
    expect(link).toHaveClass('project-card');
  });
});
