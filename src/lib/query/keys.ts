export const queryKeys = {
  all: ['all'] as const,
  users: {
    all: () => [...queryKeys.all, 'users'] as const,
    detail: (id: string) => [...queryKeys.users.all(), id] as const,
    allAdmin: () => [...queryKeys.users.all(), 'admin-list'] as const,
  },
  teams: {
    all: () => [...queryKeys.all, 'teams'] as const,
    detail: (id: string) => [...queryKeys.teams.all(), id] as const,
    allAdmin: () => [...queryKeys.teams.all(), 'admin-list'] as const,
  },
  floors: {
    all: () => [...queryKeys.all, 'floors'] as const,
    detail: (id: string) => [...queryKeys.floors.all(), id] as const,
  },
  zones: {
    all: () => [...queryKeys.all, 'zones'] as const,
    detail: (id: string) => [...queryKeys.zones.all(), id] as const,
    byFloor: (floorId: string) => [...queryKeys.zones.all(), 'by-floor', floorId] as const,
    allAdmin: () => [...queryKeys.zones.all(), 'admin-list'] as const,
  },
  desks: {
    all: () => [...queryKeys.all, 'desks'] as const,
    detail: (id: string) => [...queryKeys.desks.all(), id] as const,
    byFloor: (floorId: string) => [...queryKeys.desks.all(), 'by-floor', floorId] as const,
    allAdmin: () => [...queryKeys.desks.all(), 'admin-list'] as const,
  },
  reservations: {
    all: () => [...queryKeys.all, 'reservations'] as const,
    detail: (id: string) => [...queryKeys.reservations.all(), id] as const,
    byUser: (userId: string) => [...queryKeys.reservations.all(), 'by-user', userId] as const,
    byDeskAndDate: (deskId: string, date: string) =>
      [...queryKeys.reservations.all(), 'by-desk', deskId, date] as const,
    byFloorAndDate: (floorId: string, date: string) =>
      [...queryKeys.reservations.all(), 'by-floor', floorId, date] as const,
  },
  auth: {
    me: () => [...queryKeys.all, 'auth', 'me'] as const,
  },
  occupancy: {
    all: () => [...queryKeys.all, 'occupancy'] as const,
    byDate: (date: string) => [...queryKeys.occupancy.all(), date] as const,
  },
};
