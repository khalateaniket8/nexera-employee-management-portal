export type Role = "admin" | "employee";

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  department: string;
  status: "Active" | "Away";
  avatar: string;
  joinedAt: string;
  phone: string;
  location: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  progress: number;
  due: string;
  color: string;
  members: string[];
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  user: Employee;
}