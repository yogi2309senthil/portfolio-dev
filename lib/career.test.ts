import { describe, expect, it } from 'vitest';
import { careerSpans, placeSpan } from './career';

const now = new Date(2026, 11, 25);

describe('placeSpan', () => {
  it('runs the current role to the end of the chart', () => {
    const { left, width } = placeSpan(careerSpans[2], now);
    expect(left + width).toBeCloseTo(100);
  });

  it('sizes finished spans by their months', () => {
    // Oct 2022 to Jul 2023 is 10 of the 96 months from Jan 2019 to Dec 2026.
    expect(placeSpan(careerSpans[1], now).width).toBeCloseTo((10 / 96) * 100);
  });
});
