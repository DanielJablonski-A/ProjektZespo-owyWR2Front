import type { IFloorRepository } from '@/lib/api/contracts/repositories';
import { getFromStorage, saveToStorage, withDelay } from '@/lib/api/mock-db/storage';
import { floors as seedFloors } from '@/lib/api/mock-db';
import type { Floor } from '@/types/floor';

const STORAGE_KEY = 'mock-db:floors';

const floors = getFromStorage<Floor[]>(STORAGE_KEY, seedFloors);
if (getFromStorage(STORAGE_KEY, null) === null) {
  saveToStorage(STORAGE_KEY, floors);
}

const findFloor = (id: string) => floors.find(f => f.id === id);

export const floorRepository: IFloorRepository = {
  async getAll() {
    return withDelay([...floors]);
  },
  async findById(id: string) {
    const floor = findFloor(id);
    return withDelay(floor ? { ...floor } : undefined);
  },
};
