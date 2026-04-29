import type { Desk } from '@/types/desk';
import type { Reservation } from '@/types/reservation';
import type { DeskStatus } from '@/types/desk-status';

export const getDeskStatus = (
  desk: Desk,
  reservations: Reservation[],
  selectedDesk: Desk | null,
): DeskStatus => {
  if (desk.id === selectedDesk?.id) return 'selected';
  if (desk.isBlocked) return 'blocked';
  if (reservations.some(r => r.deskId === desk.id)) return 'occupied';
  return 'available';
};
