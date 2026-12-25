import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectArtwork } from './ProjectArtwork';

describe('ProjectArtwork', () => {
  it('renders the document illustration for the cobalt accent', () => {
    render(<ProjectArtwork accent="cobalt" />);
    expect(screen.getByText('financial_report.pdf')).toBeInTheDocument();
  });

  it('renders the API illustration for the orchid accent', () => {
    render(<ProjectArtwork accent="orchid" />);
    expect(screen.getByText('/v1/process')).toBeInTheDocument();
  });

  it('renders the pipeline illustration for the sunset accent', () => {
    render(<ProjectArtwork accent="sunset" />);
    expect(screen.getByText('BUILD / TEST / DEPLOY')).toBeInTheDocument();
  });

  it('applies the compact modifier class when requested', () => {
    const { container } = render(<ProjectArtwork accent="cobalt" compact />);
    expect(container.firstElementChild).toHaveClass('project-art--compact');
  });

  it('is decorative and hidden from assistive tech', () => {
    const { container } = render(<ProjectArtwork accent="cobalt" />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });
});
