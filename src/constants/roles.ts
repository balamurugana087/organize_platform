export enum Role {
  ADMIN = 'ADMIN',
  SEATING_MANAGER = 'SEATING_MANAGER',
  STUDENT = 'STUDENT',
  CLUB_COORDINATOR = 'CLUB_COORDINATOR',
<<<<<<< HEAD
  FACULTY = 'FACULTY',
=======
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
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
<<<<<<< HEAD
  [Role.FACULTY]: 'Faculty',
=======
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
};
