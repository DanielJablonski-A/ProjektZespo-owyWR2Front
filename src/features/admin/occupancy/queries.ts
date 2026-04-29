import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import {
  deskRepository,
  floorRepository,
  reservationRepository,
  zoneRepository,
} from '@/lib/api/repositories';
import { useMemo } from 'react';
import { format } from 'date-fns';

export const useOccupancyStatsQuery = (date: Date) => {
  const dateString = format(date, 'yyyy-MM-dd');

  return useQuery({
    queryKey: queryKeys.occupancy.byDate(dateString),
    queryFn: async () => {
      const [desks, allReservations, floors, zones] = await Promise.all([
        deskRepository.getAll(),
        reservationRepository.getAll(),
        floorRepository.getAll(),
        zoneRepository.getAll(),
      ]);

      const reservationsForDate = allReservations.filter(
        r => r.date === dateString && r.status === 'confirmed',
      );

      const totalDesks = desks.length;
      const blockedDesks = desks.filter(d => d.isBlocked).length;
      const occupiedDeskIds = new Set(reservationsForDate.map(r => r.deskId));
      const occupiedDesks = occupiedDeskIds.size;
      const availableDesks = totalDesks - blockedDesks - occupiedDesks;

      const statsByFloor = floors.map(floor => {
        const floorDesks = desks.filter(d => d.floorId === floor.id);
        const floorReservations = reservationsForDate.filter(r =>
          floorDesks.some(d => d.id === r.deskId),
        );
        return {
          id: floor.id,
          name: floor.name,
          totalDesks: floorDesks.length,
          reservations: floorReservations.length,
        };
      });

      const statsByZone = zones.map(zone => {
        const zoneDesks = desks.filter(d => d.zoneId === zone.id);
        const zoneReservations = reservationsForDate.filter(r =>
          zoneDesks.some(d => d.id === r.deskId),
        );
        return {
          id: zone.id,
          name: zone.name,
          totalDesks: zoneDesks.length,
          reservations: zoneReservations.length,
        };
      });

      return {
        general: {
          totalDesks,
          availableDesks,
          occupiedDesks,
          blockedDesks,
        },
        byFloor: statsByFloor,
        byZone: statsByZone,
      };
    },
  });
};
