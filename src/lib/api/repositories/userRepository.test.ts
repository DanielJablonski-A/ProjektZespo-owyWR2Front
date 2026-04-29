import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { IUserRepository } from '../contracts/repositories';
import type { User } from '@/types/user';

const STORAGE_KEY = 'mock-db:users';
const { users: seedUsers } = await import('@/lib/api/mock-db/users');

describe('userRepository (mock integration)', () => {
  let userRepository: IUserRepository;

  beforeEach(async () => {
    // Reset modules to get a fresh instance of the repository for each test
    vi.resetModules();
    // Clear localStorage
    window.localStorage.clear();
    // Set initial seed data
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedUsers));

    // Dynamically import the repository to re-run its initialization logic
    const module = await import('./userRepository.mock');
    userRepository = module.userRepository;
  });

  it('getAll should return all seed users initially', async () => {
    const users = await userRepository.getAll();
    expect(users).toHaveLength(seedUsers.length);
    expect(users).toEqual(seedUsers);
  });

  it('findById should return a user if found', async () => {
    const user = await userRepository.findById('user-1');
    expect(user).toBeDefined();
    expect(user?.id).toBe('user-1');
    expect(user?.firstName).toBe('Jan');
  });

  it('findById should return undefined if user not found', async () => {
    const user = await userRepository.findById('non-existent-user');
    expect(user).toBeUndefined();
  });

  it('update should modify a user and persist the change', async () => {
    const userId = 'user-1';
    const updates = { role: 'admin' as const, isActive: false };
    const updatedUser = await userRepository.update(userId, updates);

    expect(updatedUser.role).toBe('admin');
    expect(updatedUser.isActive).toBe(false);

    // Verify persistence in localStorage
    const storedUsers = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    const userFromStorage = storedUsers.find((u: User) => u.id === userId);
    expect(userFromStorage.role).toBe('admin');
    expect(userFromStorage.isActive).toBe(false);

    // Verify that a subsequent getAll reflects the change
    const allUsers = await userRepository.getAll();
    const userFromGetAll = allUsers.find(u => u.id === userId);
    expect(userFromGetAll?.role).toBe('admin');
  });

  it('update should throw an error if user not found', async () => {
    const updates = { role: 'admin' as const };
    await expect(userRepository.update('non-existent-user', updates)).rejects.toThrow(
      'User not found.',
    );
  });
});
