import { describe, it, expect } from 'vitest';
import { validateSkillName } from '../src/utils/validation';

describe('validateSkillName', () => {
  it('accepts good names', () => {
    expect(validateSkillName('my-skill').valid).toBe(true);
    expect(validateSkillName('detection-engineer').valid).toBe(true);
    expect(validateSkillName('m365-ops').valid).toBe(true);
  });

  it('rejects bad names', () => {
    expect(validateSkillName('My-Skill').valid).toBe(false);
    expect(validateSkillName('a').valid).toBe(false);
    expect(validateSkillName('skill!').valid).toBe(false);
    expect(validateSkillName('-starts-bad').valid).toBe(false);
  });
});
