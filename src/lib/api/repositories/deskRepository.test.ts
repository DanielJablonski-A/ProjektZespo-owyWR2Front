import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { IDeskRepository } from '../contracts/repositories';
import type { Desk } from '@/types/desk';
import { desks as seedDesks } from '@/lib/api/mock-db/desks';

const STORAGE_KEY = 'mock-db:desks';

describe('deskRepository (mock integration)', () => {
  let deskRepository: IDeskRepository;

  beforeEach(async () => {
    vi.resetModules();
    window.localStorage.clear();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedDesks));

    // Dynamically import the repository to re-run its initialization logic
    const module = await import('./deskRepository.mock');
    deskRepository = module.deskRepository;
  });

  it('getAll should return all seed desks initially', async () => {
    const desks = await deskRepository.getAll();
    expect(desks).toHaveLength(seedDesks.length);
    expect(desks).toEqual(seedDesks);
  });

  it('findById should return a desk if found', async () => {
    const desk = await deskRepository.findById('desk-1a01');
    expect(desk).toBeDefined();
    expect(desk?.id).toBe('desk-1a01');
  });

  it('findById should return undefined if desk not found', async () => {
    const desk = await deskRepository.findById('non-existent-desk');
    expect(desk).toBeUndefined();
  });

  it('findByFloorId should return only desks for that floor', async () => {
    const floorId = 'floor-1';
    const floorDesks = await deskRepository.findByFloorId(floorId);
    const expectedCount = seedDesks.filter(d => d.floorId === floorId).length;
    expect(floorDesks).toHaveLength(expectedCount);
    expect(floorDesks.every(d => d.floorId === floorId)).toBe(true);
  });

  it('create should add a new desk and persist it', async () => {
    const newDeskData = {
      code: 'F3-Z-99',
      floorId: 'floor-1',
      zoneId: 'zone-a',
      x: 1,
      y: 2,
      width: 3,
      height: 4,
    };
    const createdDesk = await deskRepository.create(newDeskData);

    expect(createdDesk.code).toBe(newDeskData.code);
    expect(createdDesk.id).toBeDefined();

    const storedDesks = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    expect(storedDesks).toHaveLength(seedDesks.length + 1);
    const deskFromStorage = storedDesks.find((d: Desk) => d.id === createdDesk.id);
    expect(deskFromStorage?.code).toBe(newDeskData.code);
  });

  it('update should modify a desk and persist the change', async () => {
    const deskId = 'desk-1a02';
    const updates = { code: 'UPDATED-CODE', x: 999 };
    const updatedDesk = await deskRepository.update(deskId, updates);

    expect(updatedDesk.code).toBe(updates.code);
    expect(updatedDesk.x).toBe(updates.x);

    const storedDesks = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    const deskFromStorage = storedDesks.find((d: Desk) => d.id === deskId);
    expect(deskFromStorage?.code).toBe(updates.code);
  });

  it('update should clear blockedReason when unblocking', async () => {
    const deskId = 'desk-1a03'; // this one is initially blocked
    const updates = { isBlocked: false };
    const updatedDesk = await deskRepository.update(deskId, updates);

    expect(updatedDesk.isBlocked).toBe(false);
    expect(updatedDesk.blockedReason).toBeUndefined();
  });

  it('update should throw an error if desk not found', async () => {
    await expect(deskRepository.update('non-existent-desk', { x: 1 })).rejects.toThrow(
      'Desk not found.',
    );
  });

  it('delete should remove a desk without future reservations', async () => {
    const deskId = 'desk-1b01'; // No reservations for this one
    await deskRepository.delete(deskId);

    const allDesks = await deskRepository.getAll();
    expect(allDesks.find(d => d.id === deskId)).toBeUndefined();
    expect(allDesks).toHaveLength(seedDesks.length - 1);
  });

  it('delete should throw an error for a desk with future reservations', async () => {
    // desk-1a01 has a reservation on '2026-04-24'. Today is '2026-04-24'.
    const deskId = 'desk-1a01';
    await expect(deskRepository.delete(deskId)).rejects.toThrow(
      'Cannot delete desk with active or future reservations.',
    );
  });

  it('delete should throw an error if desk not found', async () => {
    await expect(deskRepository.delete('non-existent-desk')).rejects.toThrow('Desk not found.');
  });
});
