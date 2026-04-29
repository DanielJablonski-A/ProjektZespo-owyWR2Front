import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import {
  deskRepository,
  floorRepository,
  reservationRepository,
  zoneRepository,
} from '@/lib/api/repositories';
import type { Reservation } from '@/types/reservation';
import { toast } from 'sonner';

export const useFloorsQuery = () => {
  return useQuery({
    queryKey: queryKeys.floors.all(),
    queryFn: () => floorRepository.getAll(),
  });
};

export const useMapDataQuery = (floorId: string, date: string) => {
  const desksQuery = useQuery({
    queryKey: queryKeys.desks.byFloor(floorId),
    queryFn: () => deskRepository.findByFloorId(floorId),
    enabled: !!floorId,
  });

  const zonesQuery = useQuery({
    queryKey: queryKeys.zones.byFloor(floorId),
    queryFn: () => zoneRepository.findByFloorId(floorId),
    enabled: !!floorId,
  });

  const reservationsQuery = useQuery({
    queryKey: queryKeys.reservations.byFloorAndDate(floorId, date),
    queryFn: () => reservationRepository.findByFloorAndDate(floorId, date),
    enabled: !!floorId && !!date,
  });

  return {
    desks: desksQuery.data ?? [],
    zones: zonesQuery.data ?? [],
    reservations: reservationsQuery.data ?? [],
    isLoading: desksQuery.isLoading || zonesQuery.isLoading || reservationsQuery.isLoading,
    isError: desksQuery.isError || zonesQuery.isError || reservationsQuery.isError,
  };
};

export const useCreateReservationMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newReservation: Omit<Reservation, 'id' | 'status'> & { floorId: string }) =>
      reservationRepository.create(newReservation),
    onSuccess: (_, variables) => {
      toast.success('Desk has been reserved successfully.');
      return queryClient.invalidateQueries({
        queryKey: queryKeys.reservations.byFloorAndDate(variables.floorId, variables.date),
      });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to reserve the desk.');
    },
  });
};

export const useUpdateDeskPositionMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ deskId, x, y }: { deskId: string; x: number; y: number }) =>
      deskRepository.update(deskId, { x, y }),
    onSuccess: async updatedDesk => {
      toast.success(`Desk ${updatedDesk.code} position updated.`);
      await queryClient.invalidateQueries({
        queryKey: queryKeys.desks.byFloor(updatedDesk.floorId),
      });
      await queryClient.invalidateQueries({ queryKey: queryKeys.desks.allAdmin() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update desk position.');
    },
  });
};
