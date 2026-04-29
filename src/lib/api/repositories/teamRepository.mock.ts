import type { ITeamRepository } from '@/lib/api/contracts/repositories';
import { getFromStorage, saveToStorage, withDelay } from '@/lib/api/mock-db/storage';
import { teams as seedTeams } from '@/lib/api/mock-db';
import type { Team } from '@/types/team';

const STORAGE_KEY = 'mock-db:teams';

const teams = getFromStorage<Team[]>(STORAGE_KEY, seedTeams);
if (getFromStorage(STORAGE_KEY, null) === null) {
  saveToStorage(STORAGE_KEY, teams);
}

const findTeam = (id: string) => teams.find(t => t.id === id);

export const teamRepository: ITeamRepository = {
  async getAll() {
    return withDelay([...teams]);
  },
  async findById(id: string) {
    const team = findTeam(id);
    return withDelay(team ? { ...team } : undefined);
  },
  async create(teamData) {
    const newTeam: Team = {
      ...teamData,
      id: `team-${Date.now()}`,
    };
    teams.push(newTeam);
    saveToStorage(STORAGE_KEY, teams);
    return withDelay({ ...newTeam });
  },
  async update(teamId, data) {
    const teamIndex = teams.findIndex(t => t.id === teamId);
    if (teamIndex === -1) {
      throw new Error('Team not found.');
    }
    const updatedTeam = { ...teams[teamIndex], ...data };
    teams[teamIndex] = updatedTeam;
    saveToStorage(STORAGE_KEY, teams);
    return withDelay({ ...updatedTeam });
  },
};
