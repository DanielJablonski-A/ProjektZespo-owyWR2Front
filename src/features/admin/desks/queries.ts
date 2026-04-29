import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { deskRepository, floorRepository, zoneRepository } from '@/lib/api/repositories';
import { toast } from 'sonner';
import type { Desk } from '@/types/desk';
import { useMemo } from 'react';

export const useAdminDesksQuery = () => {
  const desksQuery = useQuery({
    queryKey: queryKeys.desks.allAdmin(),
    queryFn: deskRepository.getAll,
  });

  const floorsQuery = useQuery({
    queryKey: queryKeys.floors.all(),
    queryFn: floorRepository.getAll,
  });

  const zonesQuery = useQuery({
    queryKey: queryKeys.zones.all(),
    queryFn: zoneRepository.getAll,
  });

  const isLoading = desksQuery.isLoading || floorsQuery.isLoading || zonesQuery.isLoading;
  const isError = desksQuery.isError || floorsQuery.isError || zonesQuery.isError;

  const data = useMemo(() => {
    if (isLoading || isError || !desksQuery.data || !floorsQuery.data || !zonesQuery.data) {
      return [];
    }

    return desksQuery.data.map(desk => {
      const floor = floorsQuery.data.find(f => f.id === desk.floorId);
      const zone = zonesQuery.data.find(z => z.id === desk.zoneId);
      return {
        ...desk,
        floorName: floor?.name ?? 'N/A',
        zoneName: zone?.name ?? 'N/A',
      };
    });
  }, [desksQuery.data, floorsQuery.data, zonesQuery.data, isLoading, isError]);

  return {
    data,
    isLoading,
    isError,
  };
};

export const useUpdateDeskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      deskId,
      data,
    }: {
      deskId: string;
      data: Partial<Omit<Desk, 'id'>>;
    }) => deskRepository.update(deskId, data),
    onSuccess: async () => {
      toast.success('Desk updated successfully.');
      // Invalidate all desk-related queries
      await queryClient.invalidateQueries({ queryKey: queryKeys.desks.all() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update desk.');
    },
  });
};

export const useCreateDeskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (desk: Omit<Desk, 'id' | 'isBlocked' | 'blockedReason'>) =>
      deskRepository.create(desk),
    onSuccess: async () => {
      toast.success('Desk created successfully.');
      await queryClient.invalidateQueries({ queryKey: queryKeys.desks.all() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create desk.');
    },
  });
};

export const useDeleteDeskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (deskId: string) => deskRepository.delete(deskId),
    onSuccess: async () => {
      toast.success('Desk deleted successfully.');
      await queryClient.invalidateQueries({ queryKey: queryKeys.desks.all() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete desk.');
    },
  });
};
