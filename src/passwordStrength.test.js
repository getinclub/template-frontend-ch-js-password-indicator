import { describe, it, expect } from 'vitest';
import { classifyPassword } from './passwordStrength.js';

describe('classifyPassword', () => {
  it('weak for short simple password', () => {
    expect(classifyPassword('abc')).toBe('Weak');
  });
  it('medium when length ok but no digit', () => {
    expect(classifyPassword('longpassword')).toBe('Medium');
  });
  it('strong when length and digit', () => {
    expect(classifyPassword('longpass1')).toBe('Strong');
  });
});
