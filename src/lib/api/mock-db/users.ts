import type { User } from '@/types/user';

export const users: User[] = [
  {
    id: 'user-1',
    firstName: 'Jan',
    lastName: 'Kowalski',
    email: 'jan.kowalski@example.com',
    role: 'employee',
    teamIds: ['team-1'],
    isActive: true,
  },
  {
    id: 'user-2',
    firstName: 'Anna',
    lastName: 'Nowak',
    email: 'anna.nowak@example.com',
    role: 'admin',
    teamIds: ['team-1', 'team-2'],
    isActive: true,
  },
  {
    id: 'user-3',
    firstName: 'Piotr',
    lastName: 'Wiśniewski',
    email: 'piotr.wisniewski@example.com',
    role: 'employee',
    teamIds: ['team-2'],
    isActive: false,
  },
];
