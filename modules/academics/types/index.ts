/**
 * Academic Module Types
 * Types for schedules, grades, academic history, and pensum
 */

import { Timestamp } from "firebase/firestore";

/**
 * Course/Subject information
 */
export interface Course {
  id: string;
  code: string; // e.g., "CSC-101"
  name: string;
  credits: number;
  department: string;
  description?: string;
  prerequisites?: string[]; // Course IDs
}

/**
 * Class schedule
 */
export interface Schedule {
  id: string;
  userId: string;
  semester: string; // e.g., "2025-1"
  courses: ScheduledCourse[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Scheduled course with time and location
 */
export interface ScheduledCourse {
  courseId: string;
  courseCode: string;
  courseName: string;
  section: string;
  professor: string;
  credits: number;
  schedule: ClassTime[];
  classroom?: string;
  color?: string; // For calendar display
}

/**
 * Class time slot
 */
export interface ClassTime {
  day: "Lunes" | "Martes" | "Miércoles" | "Jueves" | "Viernes" | "Sábado";
  startTime: string; // "08:00"
  endTime: string; // "10:00"
  classroom?: string;
}

/**
 * Grade record
 */
export interface Grade {
  id: string;
  userId: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  semester: string;
  credits: number;
  partialGrades: PartialGrade[];
  finalGrade?: number;
  letterGrade?: string; // A, B, C, D, F
  status: "in-progress" | "completed" | "failed" | "withdrawn";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Partial grade (exams, assignments, etc.)
 */
export interface PartialGrade {
  name: string; // "Parcial 1", "Examen Final", etc.
  percentage: number; // 0-100
  score?: number; // 0-100
  date?: Date;
  type: "exam" | "assignment" | "project" | "participation" | "other";
}

/**
 * Academic history record
 */
export interface AcademicHistory {
  userId: string;
  semesters: SemesterRecord[];
  totalCredits: number;
  earnedCredits: number;
  gpa: number; // Grade Point Average
  cumulativeGPA: number;
  academicStanding: "good" | "probation" | "suspension";
  updatedAt: Timestamp;
}

/**
 * Semester record in academic history
 */
export interface SemesterRecord {
  semester: string;
  courses: Grade[];
  semesterGPA: number;
  creditsAttempted: number;
  creditsEarned: number;
  year: number;
  period: "1" | "2" | "3" | "verano";
}

/**
 * Pensum (curriculum) structure
 */
export interface Pensum {
  id: string;
  careerId: string;
  careerName: string;
  version: string;
  totalCredits: number;
  semesters: PensumSemester[];
  electiveGroups?: ElectiveGroup[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Pensum semester
 */
export interface PensumSemester {
  number: number;
  courses: PensumCourse[];
  totalCredits: number;
}

/**
 * Course in pensum with prerequisites
 */
export interface PensumCourse {
  courseId: string;
  courseCode: string;
  courseName: string;
  credits: number;
  isElective: boolean;
  electiveGroup?: string;
  prerequisites: string[]; // Course codes
  status?: "completed" | "in-progress" | "pending" | "failed";
  grade?: number;
}

/**
 * Elective group
 */
export interface ElectiveGroup {
  id: string;
  name: string;
  requiredCredits: number;
  courses: Course[];
}

/**
 * Student academic profile
 */
export interface StudentAcademicProfile {
  userId: string;
  studentId: string;
  career: string;
  careerId: string;
  pensumId: string;
  currentSemester: number;
  admissionDate: Timestamp;
  expectedGraduationDate?: Timestamp;
  academicHistory: AcademicHistory;
  currentSchedule?: Schedule;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
