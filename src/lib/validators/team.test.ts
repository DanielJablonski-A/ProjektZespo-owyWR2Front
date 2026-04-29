import { describe, it, expect } from 'vitest';
import { teamFormSchema } from './team';

describe('teamFormSchema', () => {
  it('should validate a correct team form', () => {
    const validData = {
      name: 'Test Team',
      description: 'A team for testing.',
    };
    const result = teamFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should invalidate if name is empty', () => {
    const invalidData = {
      name: '',
      description: 'A team for testing.',
    };
    const result = teamFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.name).toEqual(['Team name is required.']);
    }
  });

  it('should invalidate if description is empty', () => {
    const invalidData = {
      name: 'Test Team',
      description: '',
    };
    const result = teamFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.description).toEqual(['Description is required.']);
    }
  });
});
