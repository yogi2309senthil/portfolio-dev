import { describe, expect, it } from 'vitest';
import { describeOffset, homeTime } from './time';

describe('homeTime', () => {
  it('converts to Indian time, across midnight', () => {
    expect(homeTime(new Date('2026-01-01T06:15:00Z'))).toEqual({ hour: 11, minute: 45 });
    expect(homeTime(new Date('2026-01-01T18:30:00Z'))).toEqual({ hour: 0, minute: 0 });
  });
});

describe('describeOffset', () => {
  it('compares the visitor with Erode', () => {
    expect(describeOffset(-330)).toBe('Same time as you');
    expect(describeOffset(0)).toBe('5h 30m ahead of you');
    expect(describeOffset(-540)).toBe('3h 30m behind you');
  });
});
