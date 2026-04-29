import { describe, it, expect } from 'vitest';
import { canReserveDesk } from './canReserveDesk';
import type { User } from '@/types/user';

const employeeUser: User = {
  id: 'user-1',
  firstName: 'Test',
  lastName: 'User',
  email: 'test@test.com',
  role: 'employee',
  teamIds: [],
  isActive: true,
};

const adminUser: User = {
  ...employeeUser,
  id: 'user-admin',
  role: 'admin',
};

describe('canReserveDesk', () => {
  it('should return true for an available desk for an employee', () => {
    expect(canReserveDesk('available', employeeUser, false)).toBe(true);
  });

  it('should return false for a non-available desk for an employee', () => {
    expect(canReserveDesk('occupied', employeeUser, false)).toBe(false);
    expect(canReserveDesk('blocked', employeeUser, false)).toBe(false);
    expect(canReserveDesk('selected', employeeUser, false)).toBe(false);
  });

  it('should return true for an available desk for an admin not in edit mode', () => {
    expect(canReserveDesk('available', adminUser, false)).toBe(true);
  });

  it('should return false for an available desk for an admin in edit mode', () => {
    expect(canReserveDesk('available', adminUser, true)).toBe(false);
  });

  it('should return false for a non-available desk for an admin in edit mode', () => {
    expect(canReserveDesk('occupied', adminUser, true)).toBe(false);
    expect(canReserveDesk('blocked', adminUser, true)).toBe(false);
    expect(canReserveDesk('selected', adminUser, true)).toBe(false);
  });

  it('should return false if user is null', () => {
    expect(canReserveDesk('available', null, false)).toBe(false);
  });
});
