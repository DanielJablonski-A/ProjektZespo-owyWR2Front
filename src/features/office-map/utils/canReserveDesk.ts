import type { DeskStatus } from '@/types/desk-status';
import type { User } from '@/types/user';

export function canReserveDesk(
  status: DeskStatus,
  user: User | null,
  isEditMode: boolean,
): boolean {
  if (!user) {
    return false;
  }
  const isAdmin = user.role === 'admin';
  return status === 'available' && !(isAdmin && isEditMode);
}
