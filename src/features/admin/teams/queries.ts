import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { teamRepository } from '@/lib/api/repositories';
import { toast } from 'sonner';
import type { Team } from '@/types/team';

export const useAdminTeamsQuery = () => {
  return useQuery({
    queryKey: queryKeys.teams.allAdmin(),
    queryFn: teamRepository.getAll,
  });
};

export const useCreateTeamMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (team: Omit<Team, 'id'>) => teamRepository.create(team),
    onSuccess: async () => {
      toast.success('Team created successfully.');
      await queryClient.invalidateQueries({ queryKey: queryKeys.teams.allAdmin() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create team.');
    },
  });
};

export const useUpdateTeamMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      teamId,
      data,
    }: {
      teamId: string;
      data: Partial<Omit<Team, 'id'>>;
    }) => teamRepository.update(teamId, data),
    onSuccess: async () => {
      toast.success('Team updated successfully.');
      await queryClient.invalidateQueries({ queryKey: queryKeys.teams.allAdmin() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update team.');
    },
  });
};
