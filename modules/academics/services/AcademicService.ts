/**
 * Academic Service - Mock implementation
 * Provides academic data until real APIs are integrated
 */

import { Timestamp } from "firebase/firestore";
import type {
  Schedule,
  Grade,
  AcademicHistory,
  Pensum,
  StudentAcademicProfile,
  ScheduledCourse,
} from "../types";

class AcademicServiceClass {
  private static instance: AcademicServiceClass;

  private constructor() {}

  static getInstance(): AcademicServiceClass {
    if (!AcademicServiceClass.instance) {
      AcademicServiceClass.instance = new AcademicServiceClass();
    }
    return AcademicServiceClass.instance;
  }

  /**
   * Get student schedule (MOCK DATA)
   */
  async getSchedule(userId: string, semester: string): Promise<Schedule> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      id: "schedule-1",
      userId,
      semester,
      courses: [
        {
          courseId: "csc-101",
          courseCode: "CSC-101",
          courseName: "Programación I",
          section: "A1",
          professor: "Dr. Juan Pérez",
          credits: 3,
          color: "#3b82f6",
          schedule: [
            {
              day: "Lunes",
              startTime: "08:00",
              endTime: "10:00",
              classroom: "Lab 201",
            },
            {
              day: "Miércoles",
              startTime: "08:00",
              endTime: "10:00",
              classroom: "Lab 201",
            },
          ],
        },
        {
          courseId: "mat-201",
          courseCode: "MAT-201",
          courseName: "Cálculo Diferencial",
          section: "B2",
          professor: "Dra. María López",
          credits: 4,
          color: "#10b981",
          schedule: [
            {
              day: "Martes",
              startTime: "10:00",
              endTime: "12:00",
              classroom: "Aula 305",
            },
            {
              day: "Jueves",
              startTime: "10:00",
              endTime: "12:00",
              classroom: "Aula 305",
            },
          ],
        },
        {
          courseId: "ing-102",
          courseCode: "ING-102",
          courseName: "Inglés II",
          section: "C1",
          professor: "Prof. Robert Smith",
          credits: 3,
          color: "#8b5cf6",
          schedule: [
            {
              day: "Lunes",
              startTime: "14:00",
              endTime: "16:00",
              classroom: "Aula 102",
            },
            {
              day: "Miércoles",
              startTime: "14:00",
              endTime: "16:00",
              classroom: "Aula 102",
            },
          ],
        },
        {
          courseId: "fil-201",
          courseCode: "FIL-201",
          courseName: "Filosofía General",
          section: "D1",
          professor: "Dr. Carlos Martínez",
          credits: 2,
          color: "#f59e0b",
          schedule: [
            {
              day: "Viernes",
              startTime: "08:00",
              endTime: "10:00",
              classroom: "Aula 201",
            },
          ],
        },
        {
          courseId: "fis-101",
          courseCode: "FIS-101",
          courseName: "Física I",
          section: "E1",
          professor: "Dra. Ana Rodríguez",
          credits: 4,
          color: "#ef4444",
          schedule: [
            {
              day: "Martes",
              startTime: "14:00",
              endTime: "16:00",
              classroom: "Lab 401",
            },
            {
              day: "Jueves",
              startTime: "14:00",
              endTime: "16:00",
              classroom: "Lab 401",
            },
          ],
        },
      ],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
  }

  /**
   * Get student grades (MOCK DATA)
   */
  async getGrades(userId: string, semester?: string): Promise<Grade[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return [
      {
        id: "grade-1",
        userId,
        courseId: "csc-101",
        courseCode: "CSC-101",
        courseName: "Programación I",
        semester: "2025-1",
        credits: 3,
        partialGrades: [
          {
            name: "Parcial 1",
            percentage: 25,
            score: 88,
            type: "exam",
            date: new Date("2025-09-15"),
          },
          {
            name: "Parcial 2",
            percentage: 25,
            score: 92,
            type: "exam",
            date: new Date("2025-10-20"),
          },
          {
            name: "Proyecto Final",
            percentage: 30,
            score: 95,
            type: "project",
          },
          {
            name: "Participación",
            percentage: 20,
            score: 90,
            type: "participation",
          },
        ],
        finalGrade: 91,
        letterGrade: "A",
        status: "in-progress",
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      },
      {
        id: "grade-2",
        userId,
        courseId: "mat-201",
        courseCode: "MAT-201",
        courseName: "Cálculo Diferencial",
        semester: "2025-1",
        credits: 4,
        partialGrades: [
          {
            name: "Parcial 1",
            percentage: 30,
            score: 85,
            type: "exam",
            date: new Date("2025-09-18"),
          },
          {
            name: "Parcial 2",
            percentage: 30,
            score: 78,
            type: "exam",
            date: new Date("2025-10-23"),
          },
          {
            name: "Examen Final",
            percentage: 40,
            score: undefined,
            type: "exam",
          },
        ],
        finalGrade: undefined,
        letterGrade: undefined,
        status: "in-progress",
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      },
      {
        id: "grade-3",
        userId,
        courseId: "ing-102",
        courseCode: "ING-102",
        courseName: "Inglés II",
        semester: "2025-1",
        credits: 3,
        partialGrades: [
          {
            name: "Oral Presentation",
            percentage: 25,
            score: 90,
            type: "assignment",
          },
          { name: "Written Exam", percentage: 35, score: 86, type: "exam" },
          {
            name: "Participación",
            percentage: 20,
            score: 95,
            type: "participation",
          },
          { name: "Proyecto", percentage: 20, score: 88, type: "project" },
        ],
        finalGrade: 89,
        letterGrade: "B+",
        status: "in-progress",
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      },
    ];
  }

  /**
   * Get academic history (MOCK DATA)
   */
  async getAcademicHistory(userId: string): Promise<AcademicHistory> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      userId,
      semesters: [
        {
          semester: "2024-1",
          year: 2024,
          period: "1",
          semesterGPA: 3.75,
          creditsAttempted: 18,
          creditsEarned: 18,
          courses: [], // Simplified for mock
        },
        {
          semester: "2024-2",
          year: 2024,
          period: "2",
          semesterGPA: 3.82,
          creditsAttempted: 16,
          creditsEarned: 16,
          courses: [],
        },
      ],
      totalCredits: 34,
      earnedCredits: 34,
      gpa: 3.85,
      cumulativeGPA: 3.79,
      academicStanding: "good",
      updatedAt: Timestamp.now(),
    };
  }

  /**
   * Get pensum (MOCK DATA)
   */
  async getPensum(careerId: string): Promise<Pensum> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      id: "pensum-1",
      careerId,
      careerName: "Ingeniería en Sistemas",
      version: "2023",
      totalCredits: 180,
      semesters: [
        {
          number: 1,
          totalCredits: 18,
          courses: [
            {
              courseId: "mat-101",
              courseCode: "MAT-101",
              courseName: "Matemática Básica",
              credits: 4,
              isElective: false,
              prerequisites: [],
              status: "completed",
              grade: 92,
            },
            {
              courseId: "csc-100",
              courseCode: "CSC-100",
              courseName: "Introducción a la Programación",
              credits: 3,
              isElective: false,
              prerequisites: [],
              status: "completed",
              grade: 88,
            },
          ],
        },
        {
          number: 2,
          totalCredits: 16,
          courses: [
            {
              courseId: "csc-101",
              courseCode: "CSC-101",
              courseName: "Programación I",
              credits: 3,
              isElective: false,
              prerequisites: ["CSC-100"],
              status: "in-progress",
            },
            {
              courseId: "mat-201",
              courseCode: "MAT-201",
              courseName: "Cálculo Diferencial",
              credits: 4,
              isElective: false,
              prerequisites: ["MAT-101"],
              status: "in-progress",
            },
          ],
        },
      ],
      electiveGroups: [],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
  }

  /**
   * Get student academic profile (MOCK DATA)
   */
  async getStudentProfile(userId: string): Promise<StudentAcademicProfile> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const academicHistory = await this.getAcademicHistory(userId);

    return {
      userId,
      studentId: "2021-0123",
      career: "Ingeniería en Sistemas",
      careerId: "ing-sistemas",
      pensumId: "pensum-1",
      currentSemester: 3,
      admissionDate: Timestamp.fromDate(new Date("2021-08-15")),
      expectedGraduationDate: Timestamp.fromDate(new Date("2025-12-15")),
      academicHistory,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
  }

  /**
   * Calculate current GPA from grades
   */
  calculateGPA(grades: Grade[]): number {
    const completedGrades = grades.filter(
      (g) => g.finalGrade !== undefined && g.status === "completed"
    );

    if (completedGrades.length === 0) return 0;

    const totalPoints = completedGrades.reduce((sum, grade) => {
      const gradePoint = this.getGradePoint(grade.finalGrade!);
      return sum + gradePoint * grade.credits;
    }, 0);

    const totalCredits = completedGrades.reduce(
      (sum, grade) => sum + grade.credits,
      0
    );

    return totalCredits > 0 ? totalPoints / totalCredits : 0;
  }

  /**
   * Convert numerical grade to grade point
   */
  private getGradePoint(grade: number): number {
    if (grade >= 90) return 4.0; // A
    if (grade >= 85) return 3.7; // A-
    if (grade >= 80) return 3.3; // B+
    if (grade >= 75) return 3.0; // B
    if (grade >= 70) return 2.7; // B-
    if (grade >= 65) return 2.3; // C+
    if (grade >= 60) return 2.0; // C
    return 0.0; // F
  }

  /**
   * Get letter grade from numerical grade
   */
  getLetterGrade(grade: number): string {
    if (grade >= 90) return "A";
    if (grade >= 85) return "A-";
    if (grade >= 80) return "B+";
    if (grade >= 75) return "B";
    if (grade >= 70) return "B-";
    if (grade >= 65) return "C+";
    if (grade >= 60) return "C";
    if (grade >= 50) return "D";
    return "F";
  }
}

export const AcademicService = AcademicServiceClass.getInstance();
