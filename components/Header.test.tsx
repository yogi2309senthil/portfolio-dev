import { render, screen, waitForElementToBeRemoved, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('renders the primary navigation links', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/#work');
    expect(screen.getByRole('link', { name: 'Expertise' })).toHaveAttribute('href', '/#expertise');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/#about');
  });

  it('opens and closes the mobile menu on toggle', async () => {
    const user = userEvent.setup();
    render(<Header />);

    const toggle = screen.getByRole('button', { name: /open navigation menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: /mobile navigation/i })).not.toBeInTheDocument();

    await user.click(toggle);
    expect(screen.getByRole('button', { name: /close navigation menu/i })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /close navigation menu/i }));
    expect(screen.getByRole('button', { name: /open navigation menu/i })).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the mobile menu after a nav link is clicked', async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    const mobileNav = screen.getByRole('navigation', { name: /mobile navigation/i });
    await user.click(within(mobileNav).getByRole('link', { name: /projects/i }));

    await waitForElementToBeRemoved(() => screen.queryByRole('navigation', { name: /mobile navigation/i }));
  });
});
