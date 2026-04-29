import type { IDeskRepository } from '@/lib/api/contracts/repositories';
import { getFromStorage, saveToStorage, withDelay } from '@/lib/api/mock-db/storage';
import { desks as seedDesks, reservations } from '@/lib/api/mock-db';
import type { Desk } from '@/types/desk';

const STORAGE_KEY = 'mock-db:desks';

const desks = getFromStorage<Desk[]>(STORAGE_KEY, seedDesks);
if (getFromStorage(STORAGE_KEY, null) === null) {
  saveToStorage(STORAGE_KEY, desks);
}

const findDesk = (id: string) => desks.find(d => d.id === id);

export const deskRepository: IDeskRepository = {
  async getAll() {
    return withDelay([...desks]);
  },
  async findById(id: string) {
    const desk = findDesk(id);
    return withDelay(desk ? { ...desk } : undefined);
  },
  async findByFloorId(floorId: string) {
    const floorDesks = desks.filter(d => d.floorId === floorId);
    return withDelay(floorDesks);
  },
  async update(deskId, data: Partial<Omit<Desk, 'id'>>) {
    const deskIndex = desks.findIndex(d => d.id === deskId);
    if (deskIndex === -1) {
      throw new Error('Desk not found.');
    }

    const updatedDesk = { ...desks[deskIndex], ...data };
    if (!updatedDesk.isBlocked) {
      updatedDesk.blockedReason = undefined; // Clear reason if unblocked
    }

    desks[deskIndex] = updatedDesk;
    saveToStorage(STORAGE_KEY, desks);
    return withDelay({ ...updatedDesk });
  },
  async create(deskData) {
    const newDesk: Desk = {
      ...deskData,
      id: `desk-${Date.now()}`,
      isBlocked: false,
      rotation: deskData.rotation ?? 0,
    };
    desks.push(newDesk);
    saveToStorage(STORAGE_KEY, desks);
    return withDelay({ ...newDesk });
  },
  async delete(deskId) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const hasFutureReservations = reservations.some(
      r =>
        r.deskId === deskId &&
        r.status === 'confirmed' &&
        new Date(r.date).getTime() >= today.getTime(),
    );

    if (hasFutureReservations) {
      throw new Error('Cannot delete desk with active or future reservations.');
    }

    const index = desks.findIndex(d => d.id === deskId);
    if (index === -1) {
      throw new Error('Desk not found.');
    }
    desks.splice(index, 1);
    saveToStorage(STORAGE_KEY, desks);
    return withDelay(undefined);
  },
};
