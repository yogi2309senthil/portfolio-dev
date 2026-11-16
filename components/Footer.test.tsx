import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from './Footer';
import { site } from '@/lib/site';

describe('Footer', () => {
  it('links to the projects and about sections', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/#work');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/#about');
  });

  it('links to the email and résumé', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', `mailto:${site.email}`);
    expect(screen.getByRole('link', { name: 'Résumé' })).toHaveAttribute('href', site.resumePath);
  });

  it('shows the current year in the copyright line', () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
  });
});
