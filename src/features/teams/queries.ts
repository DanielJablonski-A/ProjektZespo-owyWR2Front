import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { teamRepository } from '@/lib/api/repositories';

export const useTeamsQuery = () => {
  return useQuery({
    queryKey: queryKeys.teams.all(),
    queryFn: teamRepository.getAll,
  });
};
