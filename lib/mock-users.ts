/**
 * Mock Users for Unibe noPay Development
 * These mock users allow testing different roles and permissions
 */

import { UnibeuserProfile } from "@/services/shared/AuthService";
import { Timestamp } from "firebase/firestore";

// Helper to create timestamp
const now = Timestamp.now();

export const MOCK_USERS: Record<string, UnibeuserProfile> = {
  // ==================== ESTUDIANTES ====================
  student1: {
    id: "student-001",
    email: "juan.perez@unibe.edu.do",
    displayName: "Juan Pérez Díaz",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juan",
    role: "student",
    studentId: "2021-0123",
    department: "Ingeniería",
    career: "Ingeniería en Sistemas",
    semester: 6,
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  student2: {
    id: "student-002",
    email: "ana.martinez@unibe.edu.do",
    displayName: "Ana Martínez López",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
    role: "student",
    studentId: "2022-0456",
    department: "Ciencias de la Salud",
    career: "Medicina",
    semester: 4,
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  student3: {
    id: "student-003",
    email: "carlos.gomez@unibe.edu.do",
    displayName: "Carlos Gómez Santos",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
    role: "student",
    studentId: "2020-0789",
    department: "Administración",
    career: "Administración de Empresas",
    semester: 8,
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  // ==================== DOCENTES ====================
  teacher1: {
    id: "teacher-001",
    email: "maria.garcia@unibe.edu.do",
    displayName: "Dra. María García Fernández",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    role: "teacher",
    employeeId: "DOC-2018-045",
    department: "Ingeniería",
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  teacher2: {
    id: "teacher-002",
    email: "roberto.sanchez@unibe.edu.do",
    displayName: "Dr. Roberto Sánchez Cruz",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto",
    role: "teacher",
    employeeId: "DOC-2015-023",
    department: "Ciencias de la Salud",
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  // ==================== ADMINISTRADORES ====================
  admin1: {
    id: "admin-001",
    email: "carlos.rodriguez@unibe.edu.do",
    displayName: "Carlos Rodríguez Jiménez",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=CarlosR",
    role: "admin",
    employeeId: "ADM-2017-001",
    department: "Administración",
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  admin2: {
    id: "admin-002",
    email: "laura.fernandez@unibe.edu.do",
    displayName: "Laura Fernández Méndez",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Laura",
    role: "admin",
    employeeId: "ADM-2019-003",
    department: "Tecnología",
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  // ==================== PERSONAL (STAFF) ====================
  staff1: {
    id: "staff-001",
    email: "pedro.martinez@unibe.edu.do",
    displayName: "Pedro Martínez Valdez",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
    role: "staff",
    employeeId: "MAN-2020-012",
    department: "Mantenimiento",
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  staff2: {
    id: "staff-002",
    email: "jose.ramirez@unibe.edu.do",
    displayName: "José Ramírez Ortiz",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jose",
    role: "staff",
    employeeId: "MAN-2019-008",
    department: "Mantenimiento",
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },

  staff3: {
    id: "staff-003",
    email: "miguel.lopez@unibe.edu.do",
    displayName: "Miguel López Herrera",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Miguel",
    role: "staff",
    employeeId: "MAN-2021-015",
    department: "Mantenimiento",
    isActive: true,
    emailVerified: true,
    createdAt: now,
    updatedAt: now,
  },
};

// Credenciales mock para testing (todas usan la misma contraseña por simplicidad)
export const MOCK_CREDENTIALS = {
  // Estudiantes
  "juan.perez@unibe.edu.do": {
    password: "student123",
    profile: MOCK_USERS.student1,
  },
  "ana.martinez@unibe.edu.do": {
    password: "student123",
    profile: MOCK_USERS.student2,
  },
  "carlos.gomez@unibe.edu.do": {
    password: "student123",
    profile: MOCK_USERS.student3,
  },

  // Docentes
  "maria.garcia@unibe.edu.do": {
    password: "teacher123",
    profile: MOCK_USERS.teacher1,
  },
  "roberto.sanchez@unibe.edu.do": {
    password: "teacher123",
    profile: MOCK_USERS.teacher2,
  },

  // Administradores
  "carlos.rodriguez@unibe.edu.do": {
    password: "admin123",
    profile: MOCK_USERS.admin1,
  },
  "laura.fernandez@unibe.edu.do": {
    password: "admin123",
    profile: MOCK_USERS.admin2,
  },

  // Personal
  "pedro.martinez@unibe.edu.do": {
    password: "staff123",
    profile: MOCK_USERS.staff1,
  },
  "jose.ramirez@unibe.edu.do": {
    password: "staff123",
    profile: MOCK_USERS.staff2,
  },
  "miguel.lopez@unibe.edu.do": {
    password: "staff123",
    profile: MOCK_USERS.staff3,
  },
};

// Helper function to get mock user by email
export function getMockUserByEmail(email: string): UnibeuserProfile | null {
  const credential = MOCK_CREDENTIALS[email as keyof typeof MOCK_CREDENTIALS];
  return credential ? credential.profile : null;
}

// Helper function to get all users by role
export function getMockUsersByRole(role: string): UnibeuserProfile[] {
  return Object.values(MOCK_USERS).filter((user) => user.role === role);
}

// Export for easy testing
export const MOCK_PASSWORDS = {
  student: "student123",
  teacher: "teacher123",
  admin: "admin123",
  staff: "staff123",
};
