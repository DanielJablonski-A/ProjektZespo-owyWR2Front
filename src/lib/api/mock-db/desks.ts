import type { Desk } from '@/types/desk';

export const desks: Desk[] = [
  // Floor 1, Zone A (Team 1)
  { id: 'desk-1a01', code: 'F1-A-01', floorId: 'floor-1', zoneId: 'zone-a', x: 10, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-1a02', code: 'F1-A-02', floorId: 'floor-1', zoneId: 'zone-a', x: 70, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-1a03', code: 'F1-A-03', floorId: 'floor-1', zoneId: 'zone-a', x: 130, y: 10, width: 50, height: 30, rotation: 0, isBlocked: true, blockedReason: 'Monitor broken' },
  { id: 'desk-1a04', code: 'F1-A-04', floorId: 'floor-1', zoneId: 'zone-a', x: 10, y: 50, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-1a05', code: 'F1-A-05', floorId: 'floor-1', zoneId: 'zone-a', x: 70, y: 50, width: 50, height: 30, rotation: 90, isBlocked: false },
  
  // Floor 1, Zone B (Team 2)
  { id: 'desk-1b01', code: 'F1-B-01', floorId: 'floor-1', zoneId: 'zone-b', x: 200, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-1b02', code: 'F1-B-02', floorId: 'floor-1', zoneId: 'zone-b', x: 260, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-1b03', code: 'F1-B-03', floorId: 'floor-1', zoneId: 'zone-b', x: 200, y: 50, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-1b04', code: 'F1-B-04', floorId: 'floor-1', zoneId: 'zone-b', x: 260, y: 50, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-1b05', code: 'F1-B-05', floorId: 'floor-1', zoneId: 'zone-b', x: 320, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },

  // Floor 2, Zone C (Team 1 & 2)
  { id: 'desk-2c01', code: 'F2-C-01', floorId: 'floor-2', zoneId: 'zone-c', x: 10, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-2c02', code: 'F2-C-02', floorId: 'floor-2', zoneId: 'zone-c', x: 70, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-2c03', code: 'F2-C-03', floorId: 'floor-2', zoneId: 'zone-c', x: 130, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-2c04', code: 'F2-C-04', floorId: 'floor-2', zoneId: 'zone-c', x: 190, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-2c05', code: 'F2-C-05', floorId: 'floor-2', zoneId: 'zone-c', x: 10, y: 50, width: 50, height: 30, rotation: 0, isBlocked: false },

  // Floor 2, Zone D (Quiet Zone)
  { id: 'desk-2d01', code: 'F2-D-01', floorId: 'floor-2', zoneId: 'zone-d', x: 300, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-2d02', code: 'F2-D-02', floorId: 'floor-2', zoneId: 'zone-d', x: 360, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-2d03', code: 'F2-D-03', floorId: 'floor-2', zoneId: 'zone-d', x: 300, y: 50, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-2d04', code: 'F2-D-04', floorId: 'floor-2', zoneId: 'zone-d', x: 360, y: 50, width: 50, height: 30, rotation: 0, isBlocked: false },
  { id: 'desk-2d05', code: 'F2-D-05', floorId: 'floor-2', zoneId: 'zone-d', x: 420, y: 10, width: 50, height: 30, rotation: 0, isBlocked: false },
];
