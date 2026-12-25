import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Terminal } from './Terminal';

describe('Terminal', () => {
  it('introduces the site owner before anything is typed', () => {
    render(<Terminal />);
    expect(screen.getByText('Yogeshwaran Senthilkumar')).toBeInTheDocument();
  });

  it('runs typed commands and links to the case studies', async () => {
    const user = userEvent.setup();
    render(<Terminal />);
    await user.type(screen.getByRole('textbox', { name: /type a command/i }), 'work{Enter}');
    expect(screen.getByRole('link', { name: 'Azure Delivery Pipelines' })).toHaveAttribute('href', '/work/azure-delivery');
  });

  it('runs suggested commands and clears the screen', async () => {
    const user = userEvent.setup();
    render(<Terminal />);
    await user.click(screen.getByRole('button', { name: 'contact' }));
    expect(screen.getByRole('link', { name: /résumé/i })).toBeInTheDocument();
    await user.type(screen.getByRole('textbox'), 'clear{Enter}');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('recalls the last command with the up arrow', async () => {
    const user = userEvent.setup();
    render(<Terminal />);
    const input = screen.getByRole('textbox');
    await user.type(input, 'stack{Enter}');
    await user.type(input, '{ArrowUp}');
    expect(input).toHaveValue('stack');
  });
});
