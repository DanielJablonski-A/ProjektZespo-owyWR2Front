import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { userRepository } from '@/lib/api/repositories';
import { toast } from 'sonner';
import type { User } from '@/types/user';
import { useMemo } from 'react';
import { useTeamsQuery } from '@/features/teams/queries';

export const useAdminUsersQuery = () => {
  const usersQuery = useQuery({
    queryKey: queryKeys.users.allAdmin(),
    queryFn: userRepository.getAll,
  });

  const teamsQuery = useTeamsQuery();

  const isLoading = usersQuery.isLoading || teamsQuery.isLoading;
  const isError = usersQuery.isError || teamsQuery.isError;

  const data = useMemo(() => {
    if (isLoading || isError || !usersQuery.data || !teamsQuery.data) {
      return [];
    }

    return usersQuery.data.map(user => {
      const teams = user.teamIds
        .map(teamId => teamsQuery.data.find(t => t.id === teamId)?.name)
        .filter(Boolean) as string[];
      return {
        ...user,
        teams,
      };
    });
  }, [usersQuery.data, teamsQuery.data, isLoading, isError]);

  return { data, isLoading, isError };
};

export const useUpdateUserMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: string;
      data: Partial<Pick<User, 'role' | 'teamIds' | 'isActive'>>;
    }) => userRepository.update(userId, data),
    onSuccess: async () => {
      toast.success('User updated successfully.');
      await queryClient.invalidateQueries({ queryKey: queryKeys.users.allAdmin() });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update user.');
    },
  });
};

