import { describe, it, expect } from 'vitest';
import { userFormSchema } from './user';

describe('userFormSchema', () => {
  it('should validate a correct user form', () => {
    const validData = {
      teamIds: ['team-1'],
      role: 'employee',
      isActive: true,
    };
    const result = userFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should accept an empty teamIds array', () => {
    const validData = {
      teamIds: [],
      role: 'admin',
      isActive: false,
    };
    const result = userFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should invalidate if role is not one of the enum values', () => {
    const invalidData = {
      teamIds: [],
      role: 'manager', // invalid role
      isActive: true,
    };
    const result = userFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.role).toBeDefined();
    }
  });

  it('should invalidate if isActive is not a boolean', () => {
    const invalidData = {
      teamIds: [],
      role: 'employee',
      isActive: 'true', // not a boolean
    };
    const result = userFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.isActive).toBeDefined();
    }
  });

  it('should invalidate if teamIds is not an array of strings', () => {
    const invalidData = {
      teamIds: [123], // not an array of strings
      role: 'employee',
      isActive: true,
    };
    const result = userFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.teamIds).toBeDefined();
    }
  });
});
