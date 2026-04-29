import type { User } from '@/types/user';
import type { Team } from '@/types/team';
import type { Floor } from '@/types/floor';
import type { Zone } from '@/types/zone';
import type { Desk } from '@/types/desk';
import type { Reservation } from '@/types/reservation';

export interface IUserRepository {
  getAll(): Promise<User[]>;
  findById(id: string): Promise<User | undefined>;
  update(userId: string, data: Partial<Pick<User, 'role' | 'teamIds' | 'isActive'>>): Promise<User>;
}

export interface ITeamRepository {
  getAll(): Promise<Team[]>;
  findById(id: string): Promise<Team | undefined>;
  create(team: Omit<Team, 'id'>): Promise<Team>;
  update(teamId: string, data: Partial<Omit<Team, 'id'>>): Promise<Team>;
}

export interface IFloorRepository {
  getAll(): Promise<Floor[]>;
  findById(id: string): Promise<Floor | undefined>;
}

export interface IZoneRepository {
  getAll(): Promise<Zone[]>;
  findById(id: string): Promise<Zone | undefined>;
  findByFloorId(floorId: string): Promise<Zone[]>;
  create(zone: Omit<Zone, 'id'>): Promise<Zone>;
  update(zoneId: string, data: Partial<Omit<Zone, 'id' | 'floorId'>>): Promise<Zone>;
}

export interface IDeskRepository {
  getAll(): Promise<Desk[]>;
  findById(id: string): Promise<Desk | undefined>;
  findByFloorId(floorId: string): Promise<Desk[]>;
  create(desk: Omit<Desk, 'id' | 'isBlocked' | 'blockedReason'>): Promise<Desk>;
  update(deskId: string, data: Partial<Omit<Desk, 'id'>>): Promise<Desk>;
  delete(deskId: string): Promise<void>;
}

export interface IReservationRepository {
  getAll(): Promise<Reservation[]>;
  findByUserId(userId: string): Promise<Reservation[]>;
  findByDeskAndDate(deskId: string, date: string): Promise<Reservation[]>;
  findByFloorAndDate(floorId: string, date: string): Promise<Reservation[]>;
  create(reservation: Omit<Reservation, 'id' | 'status'>): Promise<Reservation>;
  update(
    reservationId: string,
    data: Partial<Pick<Reservation, 'startTime' | 'endTime'>>,
  ): Promise<Reservation>;
  cancel(reservationId: string): Promise<void>;
}

export interface LoginCredentials {
  email: string;
  password?: string; // Mock will ignore password
}

export interface IAuthRepository {
  login(credentials: LoginCredentials): Promise<User>;
  logout(): Promise<void>;
  getMe(): Promise<User | undefined>;
}
