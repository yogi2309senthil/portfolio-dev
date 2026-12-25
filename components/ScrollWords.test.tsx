import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ScrollWords } from './ScrollWords';

describe('ScrollWords', () => {
  it('keeps the sentence readable as one heading', () => {
    render(<ScrollWords id="approach" text="Beyond the demo." />);
    const heading = screen.getByRole('heading', { level: 2, name: 'Beyond the demo.' });
    expect(heading).toHaveAttribute('id', 'approach');
  });
});
