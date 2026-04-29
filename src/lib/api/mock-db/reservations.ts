import type { Reservation } from '@/types/reservation';

export const reservations: Reservation[] = [
  {
    id: 'res-1',
    userId: 'user-1',
    deskId: 'desk-1a01',
    date: '2026-04-24',
    startTime: '09:00',
    endTime: '17:00',
    status: 'confirmed',
  },
  {
    id: 'res-2',
    userId: 'user-2',
    deskId: 'desk-2c01',
    date: '2026-04-24',
    startTime: '10:00',
    endTime: '12:00',
    status: 'confirmed',
  },
  {
    id: 'res-3',
    userId: 'user-1',
    deskId: 'desk-1a02',
    date: '2026-04-25',
    startTime: '09:00',
    endTime: '13:00',
    status: 'confirmed',
  },
];
