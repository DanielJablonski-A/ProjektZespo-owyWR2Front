import type { IZoneRepository } from '@/lib/api/contracts/repositories';
import { getFromStorage, saveToStorage, withDelay } from '@/lib/api/mock-db/storage';
import { zones as seedZones } from '@/lib/api/mock-db';
import type { Zone } from '@/types/zone';

const STORAGE_KEY = 'mock-db:zones';

const zones = getFromStorage<Zone[]>(STORAGE_KEY, seedZones);
if (getFromStorage(STORAGE_KEY, null) === null) {
  saveToStorage(STORAGE_KEY, zones);
}

const findZone = (id: string) => zones.find(z => z.id === id);

export const zoneRepository: IZoneRepository = {
  async getAll() {
    return withDelay([...zones]);
  },
  async findById(id: string) {
    const zone = findZone(id);
    return withDelay(zone ? { ...zone } : undefined);
  },
  async findByFloorId(floorId: string) {
    const floorZones = zones.filter(z => z.floorId === floorId);
    return withDelay(floorZones);
  },
  async create(zoneData) {
    const newZone: Zone = {
      ...zoneData,
      id: `zone-${Date.now()}`,
    };
    zones.push(newZone);
    saveToStorage(STORAGE_KEY, zones);
    return withDelay({ ...newZone });
  },
  async update(zoneId, data) {
    const zoneIndex = zones.findIndex(z => z.id === zoneId);
    if (zoneIndex === -1) {
      throw new Error('Zone not found.');
    }
    const updatedZone = { ...zones[zoneIndex], ...data };
    zones[zoneIndex] = updatedZone;
    saveToStorage(STORAGE_KEY, zones);
    return withDelay({ ...updatedZone });
  },
};
