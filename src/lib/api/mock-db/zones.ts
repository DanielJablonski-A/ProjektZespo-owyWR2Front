import type { Zone } from '@/types/zone';

export const zones: Zone[] = [
  {
    id: 'zone-a',
    name: 'Zone A',
    floorId: 'floor-1',
    allowedTeamIds: ['team-1'],
  },
  {
    id: 'zone-b',
    name: 'Zone B',
    floorId: 'floor-1',
    allowedTeamIds: ['team-2'],
  },
  {
    id: 'zone-c',
    name: 'Zone C',
    floorId: 'floor-2',
    allowedTeamIds: ['team-1', 'team-2'],
  },
  {
    id: 'zone-d',
    name: 'Zone D (Quiet Zone)',
    floorId: 'floor-2',
    allowedTeamIds: [], // accessible to all
  },
];
