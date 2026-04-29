import { describe, it, expect } from 'vitest';
import { deskFormSchema } from './desk';

describe('deskFormSchema', () => {
  it('should validate a correct desk form', () => {
    const validData = {
      code: 'D-01',
      floorId: 'floor-1',
      zoneId: 'zone-a',
    };
    const result = deskFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should invalidate if code is empty', () => {
    const invalidData = {
      code: '',
      floorId: 'floor-1',
      zoneId: 'zone-a',
    };
    const result = deskFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.code).toEqual(['Desk code is required.']);
    }
  });

  it('should invalidate if floorId is empty', () => {
    const invalidData = {
      code: 'D-01',
      floorId: '',
      zoneId: 'zone-a',
    };
    const result = deskFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.floorId).toEqual(['Floor is required.']);
    }
  });

  it('should invalidate if zoneId is empty', () => {
    const invalidData = {
      code: 'D-01',
      floorId: 'floor-1',
      zoneId: '',
    };
    const result = deskFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.zoneId).toEqual(['Zone is required.']);
    }
  });
});
