import { describe, it, expect } from 'vitest';
import { getDeskStatus } from './deskStatus';
import type { Desk } from '@/types/desk';
import type { Reservation } from '@/types/reservation';

const baseDesk: Desk = {
  id: 'desk-1',
  code: 'D-01',
  floorId: 'floor-1',
  zoneId: 'zone-a',
  x: 10,
  y: 10,
  width: 50,
  height: 30,
  isBlocked: false,
};

const reservation: Reservation = {
  id: 'res-1',
  deskId: 'desk-1',
  userId: 'user-1',
  date: '2026-04-24',
  startTime: '09:00',
  endTime: '17:00',
  status: 'confirmed',
};

describe('getDeskStatus', () => {
  it('should return "selected" if the desk is the selected one', () => {
    const status = getDeskStatus(baseDesk, [], baseDesk);
    expect(status).toBe('selected');
  });

  it('should return "blocked" if the desk is blocked', () => {
    const blockedDesk = { ...baseDesk, isBlocked: true };
    const status = getDeskStatus(blockedDesk, [], null);
    expect(status).toBe('blocked');
  });

  it('"selected" status should have priority over "blocked"', () => {
    const blockedDesk = { ...baseDesk, isBlocked: true };
    const status = getDeskStatus(blockedDesk, [], blockedDesk);
    expect(status).toBe('selected');
  });

  it('should return "occupied" if there is a reservation for the desk', () => {
    const status = getDeskStatus(baseDesk, [reservation], null);
    expect(status).toBe('occupied');
  });

  it('"blocked" status should have priority over "occupied"', () => {
    const blockedDesk = { ...baseDesk, isBlocked: true };
    const status = getDeskStatus(blockedDesk, [reservation], null);
    expect(status).toBe('blocked');
  });

  it('should return "available" if no other condition is met', () => {
    const status = getDeskStatus(baseDesk, [], null);
    expect(status).toBe('available');
  });
});
