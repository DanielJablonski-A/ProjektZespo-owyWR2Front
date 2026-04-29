import type { ReservationStatus } from './reservation-status';

export interface Reservation {
  id: string;
  userId: string;
  deskId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: ReservationStatus;
}
