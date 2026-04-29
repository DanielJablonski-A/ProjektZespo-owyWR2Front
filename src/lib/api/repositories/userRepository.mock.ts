import type { IUserRepository } from '@/lib/api/contracts/repositories';
import { getFromStorage, saveToStorage, withDelay } from '@/lib/api/mock-db/storage';
import { users as seedUsers } from '@/lib/api/mock-db';
import type { User } from '@/types/user';

const STORAGE_KEY = 'mock-db:users';

const users = getFromStorage<User[]>(STORAGE_KEY, seedUsers);
if (getFromStorage(STORAGE_KEY, null) === null) {
  saveToStorage(STORAGE_KEY, users);
}

const findUser = (id: string) => users.find(u => u.id === id);

export const userRepository: IUserRepository = {
  async getAll() {
    return withDelay([...users]);
  },
  async findById(id) {
    const user = findUser(id);
    return withDelay(user ? { ...user } : undefined);
  },
  async update(userId, data) {
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new Error('User not found.');
    }
    const updatedUser = { ...users[userIndex], ...data };
    users[userIndex] = updatedUser;
    saveToStorage(STORAGE_KEY, users);
    return withDelay({ ...updatedUser });
  },
};
