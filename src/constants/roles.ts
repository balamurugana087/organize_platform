export enum Role {
  ADMIN = 'ADMIN',
  SEATING_MANAGER = 'SEATING_MANAGER',
  STUDENT = 'STUDENT',
  CLUB_COORDINATOR = 'CLUB_COORDINATOR',
  FACULTY = 'FACULTY',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
}

export const ROLES = {
  [Role.ADMIN]: 'Admin',
  [Role.SEATING_MANAGER]: 'Seating Manager',
  [Role.STUDENT]: 'Student',
  [Role.CLUB_COORDINATOR]: 'Club Coordinator',
  [Role.FACULTY]: 'Faculty',
};
