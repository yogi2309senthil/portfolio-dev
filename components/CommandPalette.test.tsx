import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CommandPalette, OPEN_PALETTE } from './CommandPalette';

const push = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));

beforeEach(() => {
  push.mockClear();
  // jsdom does not implement modal dialogs.
  HTMLDialogElement.prototype.showModal = function showModal() { this.open = true; };
  HTMLDialogElement.prototype.close = function close() { this.open = false; };
});

describe('CommandPalette', () => {
  it('finds a case study by technology and opens it', async () => {
    const user = userEvent.setup();
    render(<CommandPalette />);
    act(() => { window.dispatchEvent(new Event(OPEN_PALETTE)); });
    await user.type(screen.getByRole('combobox'), 'fastapi{Enter}');
    expect(push).toHaveBeenCalledWith('/work/api-integrations');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens with the keyboard shortcut and moves with the arrow keys', async () => {
    const user = userEvent.setup();
    render(<CommandPalette />);
    await user.keyboard('{Meta>}k{/Meta}');
    expect(screen.getByRole('option', { name: /home/i })).toHaveAttribute('aria-selected', 'true');
    await user.type(screen.getByRole('combobox'), '{ArrowDown}');
    expect(screen.getByRole('option', { name: /^work/i })).toHaveAttribute('aria-selected', 'true');
  });

  it('says so when nothing matches', async () => {
    const user = userEvent.setup();
    render(<CommandPalette />);
    await user.keyboard('{Control>}k{/Control}');
    await user.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.getByText(/no match for/i)).toBeInTheDocument();
  });
});
