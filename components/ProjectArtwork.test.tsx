import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectArtwork } from './ProjectArtwork';

describe('ProjectArtwork', () => {
  it('renders the document illustration for the blue accent', () => {
    render(<ProjectArtwork accent="blue" />);
    expect(screen.getByText('financial_report.pdf')).toBeInTheDocument();
  });

  it('renders the API illustration for the violet accent', () => {
    render(<ProjectArtwork accent="violet" />);
    expect(screen.getByText('/v1/process')).toBeInTheDocument();
  });

  it('renders the pipeline illustration for the lime accent', () => {
    render(<ProjectArtwork accent="lime" />);
    expect(screen.getByText('BUILD / TEST / DEPLOY')).toBeInTheDocument();
  });

  it('applies the compact modifier class when requested', () => {
    const { container } = render(<ProjectArtwork accent="blue" compact />);
    expect(container.firstElementChild).toHaveClass('project-art--compact');
  });

  it('is decorative and hidden from assistive tech', () => {
    const { container } = render(<ProjectArtwork accent="blue" />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });
});
