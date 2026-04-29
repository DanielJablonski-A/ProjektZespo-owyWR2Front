import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { deskRepository, reservationRepository } from '@/lib/api/repositories';
import { useAuthStore } from '@/features/auth/store';
import { toast } from 'sonner';

export const useUserReservationsQuery = () => {
  const { user } = useAuthStore();
  const userId = user?.id;

  return useQuery({
    queryKey: queryKeys.reservations.byUser(userId!),
    queryFn: async () => {
      const reservations = await reservationRepository.findByUserId(userId!);
      const deskIds = [...new Set(reservations.map(r => r.deskId))];
      const desks = await Promise.all(deskIds.map(id => deskRepository.findById(id)));

      return reservations
        .map(r => {
          const desk = desks.find(d => d?.id === r.deskId);
          return {
            ...r,
            desk,
          };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },
    enabled: !!userId,
  });
};

export const useCancelReservationMutation = () => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  return useMutation({
    mutationFn: (reservationId: string) => reservationRepository.cancel(reservationId),
    onSuccess: () => {
      toast.success('Reservation has been cancelled.');
      return queryClient.invalidateQueries({
        queryKey: queryKeys.reservations.byUser(user!.id),
      });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to cancel reservation.');
    },
  });
};

export const useUpdateReservationMutation = () => {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  return useMutation({
    mutationFn: ({
      reservationId,
      data,
    }: {
      reservationId: string;
      data: Partial<Pick<Reservation, 'startTime' | 'endTime'>>;
    }) => reservationRepository.update(reservationId, data),
    onSuccess: () => {
      toast.success('Reservation has been updated.');
      return queryClient.invalidateQueries({
        queryKey: queryKeys.reservations.byUser(user!.id),
      });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update reservation.');
    },
  });
};
