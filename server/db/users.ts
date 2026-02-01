// Real user database with roles (admin/client)
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string; // In production: use bcrypt
  phone: string;
  role: "admin" | "client";
  createdAt: Date;
  lastLogin?: Date;
  isActive: boolean;
}

// Initialize with one admin user for testing
export const usersDB: User[] = [
  {
    id: "admin-001",
    firstName: "Admin",
    lastName: "LuxeDrive",
    email: "admin@luxedrive.com",
    password: "admin123", // Demo password - use bcrypt in production
    phone: "+1 (800) 555-1234",
    role: "admin",
    createdAt: new Date("2024-01-01"),
    lastLogin: new Date(),
    isActive: true,
  },
];

export function findUserByEmail(email: string): User | undefined {
  return usersDB.find((u) => u.email === email);
}

export function findUserById(id: string): User | undefined {
  return usersDB.find((u) => u.id === id);
}

export function createUser(
  userData: Omit<User, "id" | "createdAt" | "lastLogin" | "isActive">,
): User {
  const newUser: User = {
    ...userData,
    id: `user-${Date.now()}`,
    createdAt: new Date(),
    isActive: true,
  };
  usersDB.push(newUser);
  return newUser;
}

export function getUserPublicData(user: User) {
  const { password, ...publicData } = user;
  return publicData;
}
