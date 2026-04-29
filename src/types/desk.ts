export interface Desk {
  id: string;
  code: string;
  floorId: string;
  zoneId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  isBlocked: boolean;
  blockedReason?: string;
}
