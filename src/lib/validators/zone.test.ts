import { describe, it, expect } from 'vitest';
import { zoneFormSchema } from './zone';

describe('zoneFormSchema', () => {
  it('should validate a correct zone form', () => {
    const validData = {
      name: 'Test Zone',
      floorId: 'floor-1',
      allowedTeamIds: ['team-1'],
    };
    const result = zoneFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should invalidate if name is empty', () => {
    const invalidData = {
      name: '',
      floorId: 'floor-1',
      allowedTeamIds: [],
    };
    const result = zoneFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.name).toEqual(['Zone name is required.']);
    }
  });

  it('should invalidate if floorId is empty', () => {
    const invalidData = {
      name: 'Test Zone',
      floorId: '',
      allowedTeamIds: [],
    };
    const result = zoneFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.floorId).toEqual(['Floor is required.']);
    }
  });

  it('should accept an empty allowedTeamIds array', () => {
    const validData = {
      name: 'Test Zone',
      floorId: 'floor-1',
      allowedTeamIds: [],
    };
    const result = zoneFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
});
