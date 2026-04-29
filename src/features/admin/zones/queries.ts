import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { floorRepository, zoneRepository } from '@/lib/api/repositories';
import { toast } from 'sonner';
import type { Zone } from '@/types/zone';
import { useMemo } from 'react';
import { useTeamsQuery } from '@/features/teams/queries';

export const useAdminZonesQuery = () => {
  const zonesQuery = useQuery({
    queryKey: queryKeys.zones.allAdmin(),
    queryFn: zoneRepository.getAll,
  });

  const floorsQuery = useQuery({
    queryKey: queryKeys.floors.all(),
    queryFn: floorRepository.getAll,
  });

  const teamsQuery = useTeamsQuery();

  const isLoading = zonesQuery.isLoading || floorsQuery.isLoading || teamsQuery.isLoading;
  const isError = zonesQuery.isError || floorsQuery.isError || teamsQuery.isError;

  const data = useMemo(() => {
    if (isLoading || isError || !zonesQuery.data || !floorsQuery.data || !teamsQuery.data) {
      return [];
    }
    return zonesQuery.data.map(zone => {
      const floor = floorsQuery.data.find(f => f.id === zone.floorId);
      const allowedTeamNames = zone.allowedTeamIds
        .map(teamId => teamsQuery.data.find(t => t.id === teamId)?.name)
        .filter((name): name is string => !!name);
      return {
        ...zone,
        floorName: floor?.name ?? 'N/A',
        allowedTeamNames,
      };
    });
  }, [zonesQuery.data, floorsQuery.data, teamsQuery.data, isLoading, isError]);

  return { data, isLoading, isError };
};


export const useFloorsQuery = () => {
  return useQuery({
    queryKey: queryKeys.floors.all(),
    queryFn: floorRepository.getAll,
  });
};

export const useZonesQuery = () => {
  return useQuery({
    queryKey: queryKeys.zones.all(),
    queryFn: zoneRepository.getAll,
  });
};

export const useCreateZoneMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (zone: Omit<Zone, 'id'>) => zoneRepository.create(zone),
    onSuccess: async () => {
      toast.success('Zone created successfully.');
      await queryClient.invalidateQueries({ queryKey: queryKeys.zones.allAdmin() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create zone.');
    },
  });
};

export const useUpdateZoneMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      zoneId,
      data,
    }: {
      zoneId: string;
      data: Partial<Omit<Zone, 'id' | 'floorId'>>;
    }) => zoneRepository.update(zoneId, data),
    onSuccess: async () => {
      toast.success('Zone updated successfully.');
      await queryClient.invalidateQueries({ queryKey: queryKeys.zones.allAdmin() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update zone.');
    },
  });
};
