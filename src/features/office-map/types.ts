import type { Desk } from '@/types/desk';
import type { DeskStatus } from '@/types/desk-status';

export type DeskNodeData = {
  desk: Desk;
  status: DeskStatus;
  zoneName: string;
  floorName: string;
  canReserve: boolean;
  canEdit: boolean;
};
