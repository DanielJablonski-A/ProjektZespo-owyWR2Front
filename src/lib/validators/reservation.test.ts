import { describe, it, expect } from 'vitest';
import { reservationFormSchema } from './reservation';

describe('reservationFormSchema', () => {
  it('should validate a correct reservation form', () => {
    const validData = {
      startTime: '09:00',
      endTime: '17:00',
    };
    const result = reservationFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should invalidate if end time is before start time', () => {
    const invalidData = {
      startTime: '17:00',
      endTime: '09:00',
    };
    const result = reservationFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.root).toEqual(['End time must be after start time.']);
    }
  });

  it('should invalidate if end time is the same as start time', () => {
    const invalidData = {
      startTime: '10:00',
      endTime: '10:00',
    };
    const result = reservationFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.root).toEqual(['End time must be after start time.']);
    }
  });

  it('should invalidate if start time format is incorrect', () => {
    const invalidData = {
      startTime: '9:00',
      endTime: '17:00',
    };
    const result = reservationFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.startTime).toBeDefined();
    }
  });

  it('should invalidate if end time format is incorrect', () => {
    const invalidData = {
      startTime: '09:00',
      endTime: '17:0',
    };
    const result = reservationFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.endTime).toBeDefined();
    }
  });
});
