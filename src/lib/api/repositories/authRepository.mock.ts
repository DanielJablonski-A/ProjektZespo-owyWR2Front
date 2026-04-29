import type { IAuthRepository, LoginCredentials } from '@/lib/api/contracts/repositories';
import { getFromStorage, saveToStorage, withDelay } from '@/lib/api/mock-db/storage';
import { users } from '@/lib/api/mock-db';
import type { User } from '@/types/user';
import { userRepository } from '@/lib/api/repositories/userRepository.mock';

const AUTH_USER_ID_KEY = 'mock-auth:user-id';

export const authRepository: IAuthRepository = {
  async login({ email }: LoginCredentials): Promise<User> {
    // NOTE: in a real app, you'd also check the password
    const user = users.find(u => u.email === email && u.isActive);
    if (!user) {
      await withDelay(null, 500); // simulate network delay for failure
      throw new Error('Invalid credentials or user is not active.');
    }
    saveToStorage(AUTH_USER_ID_KEY, user.id);
    return withDelay({ ...user });
  },

  async logout(): Promise<void> {
    saveToStorage(AUTH_USER_ID_KEY, null);
    return withDelay(undefined);
  },

  async getMe(): Promise<User | undefined> {
    const userId = getFromStorage<string | null>(AUTH_USER_ID_KEY, null);
    if (!userId) {
      return withDelay(undefined);
    }
    const user = await userRepository.findById(userId);
    return withDelay(user);
  },
};
