import type { IReservationRepository } from '@/lib/api/contracts/repositories';
import { getFromStorage, saveToStorage, withDelay } from '@/lib/api/mock-db/storage';
import { desks, reservations as seedReservations } from '@/lib/api/mock-db';
import type { Reservation, ReservationStatus } from '@/types/reservation';

const STORAGE_KEY = 'mock-db:reservations';

const reservations = getFromStorage<Reservation[]>(STORAGE_KEY, seedReservations);
if (getFromStorage(STORAGE_KEY, null) === null) {
  saveToStorage(STORAGE_KEY, reservations);
}

export const reservationRepository: IReservationRepository = {
  async getAll() {
    return withDelay([...reservations]);
  },
  async findByUserId(userId: string) {
    const userReservations = reservations.filter(r => r.userId === userId);
    return withDelay(userReservations);
  },
  async findByDeskAndDate(deskId: string, date: string) {
    const deskReservations = reservations.filter(r => r.deskId === deskId && r.date === date);
    return withDelay(deskReservations);
  },
  async findByFloorAndDate(floorId: string, date: string) {
    const floorDeskIds = desks.filter(d => d.floorId === floorId).map(d => d.id);
    const floorReservations = reservations.filter(
      r => r.date === date && floorDeskIds.includes(r.deskId),
    );
    return withDelay(floorReservations);
  },
  async create(reservationData) {
    // Check for conflicts
    const deskReservationsOnDate = reservations.filter(
      r =>
        r.deskId === reservationData.deskId &&
        r.date === reservationData.date &&
        r.status === 'confirmed',
    );

    const hasConflict = deskReservationsOnDate.some(
      r => reservationData.startTime < r.endTime && reservationData.endTime > r.startTime,
    );

    if (hasConflict) {
      throw new Error('This time slot is already occupied.');
    }

    const newReservation: Reservation = {
      ...reservationData,
      id: `res-${Date.now()}`,
      status: 'confirmed',
    };
    reservations.push(newReservation);
    saveToStorage(STORAGE_KEY, reservations);
    return withDelay({ ...newReservation });
  },
  async update(reservationId, data) {
    const reservationIndex = reservations.findIndex(r => r.id === reservationId);
    if (reservationIndex === -1) {
      throw new Error('Reservation not found.');
    }

    const originalReservation = reservations[reservationIndex];
    if (originalReservation.status !== 'confirmed') {
      throw new Error('Only confirmed reservations can be edited.');
    }

    const updatedReservation = { ...originalReservation, ...data };

    // Basic time validation
    if (updatedReservation.startTime >= updatedReservation.endTime) {
      throw new Error('End time must be after start time.');
    }

    // Check for conflicts with other reservations for the same desk
    const deskReservationsOnDate = reservations.filter(
      r =>
        r.deskId === updatedReservation.deskId &&
        r.date === updatedReservation.date &&
        r.id !== reservationId && // Exclude the reservation being updated
        r.status === 'confirmed',
    );

    const hasConflict = deskReservationsOnDate.some(
      r => updatedReservation.startTime < r.endTime && updatedReservation.endTime > r.startTime,
    );

    if (hasConflict) {
      throw new Error('The new time conflicts with an existing reservation for this desk.');
    }

    reservations[reservationIndex] = updatedReservation;
    saveToStorage(STORAGE_KEY, reservations);
    return withDelay({ ...updatedReservation });
  },
  async cancel(reservationId: string) {
    const index = reservations.findIndex(r => r.id === reservationId);
    if (index !== -1) {
      if (reservations[index].status === 'confirmed') {
        reservations[index].status = 'cancelled';
        saveToStorage(STORAGE_KEY, reservations);
        return withDelay(undefined);
      } else {
        throw new Error('Reservation cannot be cancelled.');
      }
    }
    throw new Error('Reservation not found.');
  },
};
