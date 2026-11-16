import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CopyEmail } from './CopyEmail';
import { site } from '@/lib/site';

function stubClipboard(writeText: ReturnType<typeof vi.fn>) {
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText },
    configurable: true,
    writable: true,
  });
}

describe('CopyEmail', () => {
  const originalLocation = window.location;

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'location', { value: originalLocation, configurable: true, writable: true });
  });

  it('copies the email address and shows confirmation, then reverts', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    stubClipboard(writeText);

    render(<CopyEmail />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /copy email/i }));
    });

    expect(writeText).toHaveBeenCalledWith(site.email);
    expect(await screen.findByRole('button', { name: /^copied$/i })).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: /copy email/i }, { timeout: 3000 })).toBeInTheDocument();
  }, 10000);

  it('falls back to a mailto link when the clipboard API fails', async () => {
    stubClipboard(vi.fn().mockRejectedValue(new Error('denied')));
    const hrefSetter = vi.fn();
    Object.defineProperty(window, 'location', {
      value: { get href() { return ''; }, set href(value: string) { hrefSetter(value); } },
      configurable: true,
      writable: true,
    });

    render(<CopyEmail />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /copy email/i }));
    });

    await vi.waitFor(() => expect(hrefSetter).toHaveBeenCalledWith(`mailto:${site.email}`));
  });
});
