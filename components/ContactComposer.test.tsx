import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ContactComposer } from './ContactComposer';

describe('ContactComposer', () => {
  it('puts the topic and message into the email draft', () => {
    render(<ContactComposer />);
    fireEvent.click(screen.getByRole('radio', { name: 'Document workflow' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Your message' }), { target: { value: 'Costs & timing?' } });
    const href = screen.getByRole('link', { name: /email app/i }).getAttribute('href') ?? '';
    expect(href).toContain('subject=Document%20workflow');
    expect(href).toContain('body=Costs%20%26%20timing%3F');
  });
});
