export type UserRole = "employee" | "admin";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  teamIds: string[];
  isActive: boolean;
}
