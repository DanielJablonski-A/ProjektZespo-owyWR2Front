import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { ITeamRepository } from '../contracts/repositories';
import type { Team } from '@/types/team';

const STORAGE_KEY = 'mock-db:teams';
const { teams: seedTeams } = await import('@/lib/api/mock-db/teams');

describe('teamRepository (mock integration)', () => {
  let teamRepository: ITeamRepository;

  beforeEach(async () => {
    // Reset modules to get a fresh instance
    vi.resetModules();
    // Clear localStorage
    window.localStorage.clear();
    // Set initial seed data
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTeams));

    // Dynamically import the repository to re-run its initialization logic
    const module = await import('./teamRepository.mock');
    teamRepository = module.teamRepository;
  });

  it('getAll should return all seed teams initially', async () => {
    const teams = await teamRepository.getAll();
    expect(teams).toHaveLength(seedTeams.length);
    expect(teams).toEqual(seedTeams);
  });

  it('findById should return a team if found', async () => {
    const team = await teamRepository.findById('team-1');
    expect(team).toBeDefined();
    expect(team?.id).toBe('team-1');
    expect(team?.name).toBe('Frontend Developers');
  });

  it('findById should return undefined if team not found', async () => {
    const team = await teamRepository.findById('non-existent-team');
    expect(team).toBeUndefined();
  });

  it('create should add a new team and persist it', async () => {
    const newTeamData = { name: 'New Team', description: 'A new test team.' };
    const createdTeam = await teamRepository.create(newTeamData);

    expect(createdTeam.name).toBe(newTeamData.name);
    expect(createdTeam.description).toBe(newTeamData.description);
    expect(createdTeam.id).toBeDefined();

    // Verify persistence
    const storedTeams = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    expect(storedTeams).toHaveLength(seedTeams.length + 1);
    const teamFromStorage = storedTeams.find((t: Team) => t.id === createdTeam.id);
    expect(teamFromStorage?.name).toBe(newTeamData.name);

    // Verify subsequent getAll reflects the change
    const allTeams = await teamRepository.getAll();
    expect(allTeams).toHaveLength(seedTeams.length + 1);
  });

  it('update should modify a team and persist the change', async () => {
    const teamId = 'team-2';
    const updates = { name: 'Backend Engineers', description: 'Updated description' };
    const updatedTeam = await teamRepository.update(teamId, updates);

    expect(updatedTeam.name).toBe(updates.name);
    expect(updatedTeam.description).toBe(updates.description);

    // Verify persistence
    const storedTeams = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    const teamFromStorage = storedTeams.find((t: Team) => t.id === teamId);
    expect(teamFromStorage?.name).toBe(updates.name);

    // Verify subsequent findById reflects the change
    const teamFromFind = await teamRepository.findById(teamId);
    expect(teamFromFind?.name).toBe(updates.name);
  });

  it('update should throw an error if team not found', async () => {
    await expect(teamRepository.update('non-existent-team', { name: 'Fail' })).rejects.toThrow(
      'Team not found.',
    );
  });
});
