import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Reveal } from './Reveal';

describe('Reveal', () => {
  it('renders a div by default with its children', () => {
    const { container } = render(<Reveal className="example">hello</Reveal>);
    expect(screen.getByText('hello')).toBeInTheDocument();
    expect(container.firstElementChild?.tagName).toBe('DIV');
    expect(container.firstElementChild).toHaveClass('example');
  });

  it('renders the requested tag', () => {
    const { container } = render(<Reveal as="article">content</Reveal>);
    expect(container.firstElementChild?.tagName).toBe('ARTICLE');
  });

  it('forwards id and aria attributes', () => {
    render(
      <Reveal as="h1" id="hero-title" aria-label="hero">
        Heading
      </Reveal>,
    );
    const heading = screen.getByText('Heading');
    expect(heading).toHaveAttribute('id', 'hero-title');
    expect(heading).toHaveAttribute('aria-label', 'hero');
  });
});
