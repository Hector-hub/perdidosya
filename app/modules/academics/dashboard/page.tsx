"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Calendar,
  Award,
  BookOpen,
  TrendingUp,
  Clock,
  GraduationCap,
  FileText,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUnibeAuth } from "@/hooks/useUnibeAuth";
import { AcademicService } from "@/modules/academics/services/AcademicService";
import type {
  Schedule,
  Grade,
  AcademicHistory,
} from "@/modules/academics/types";

export default function AcademicsModule() {
  const { profile, loading } = useUnibeAuth();
  const router = useRouter();
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [grades, setGrades] = useState<Grade[]>([]);
  const [academicHistory, setAcademicHistory] =
    useState<AcademicHistory | null>(null);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && !profile) {
      router.push("/auth/login");
    }
  }, [loading, profile, router]);

  useEffect(() => {
    if (profile) {
      loadAcademicData();
    }
  }, [profile]);

  const loadAcademicData = async () => {
    if (!profile) return;

    try {
      setDataLoading(true);
      const [scheduleData, gradesData, historyData] = await Promise.all([
        AcademicService.getSchedule(profile.id, "2025-1"),
        AcademicService.getGrades(profile.id, "2025-1"),
        AcademicService.getAcademicHistory(profile.id),
      ]);

      setSchedule(scheduleData);
      setGrades(gradesData);
      setAcademicHistory(historyData);
    } catch (error) {
      console.error("Error loading academic data:", error);
    } finally {
      setDataLoading(false);
    }
  };

  if (loading || dataLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  const currentGPA = academicHistory?.gpa || 0;
  const totalCredits = academicHistory?.totalCredits || 0;
  const currentSemesterCredits =
    schedule?.courses.reduce((sum, course) => sum + course.credits, 0) || 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Módulo Académico</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Consulta tu información académica y rendimiento
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Índice General
                </p>
                <p className="text-3xl font-bold">{currentGPA.toFixed(2)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Créditos Totales
                </p>
                <p className="text-3xl font-bold">{totalCredits}</p>
              </div>
              <Award className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Semestre Actual
                </p>
                <p className="text-3xl font-bold">{profile.semester || "-"}</p>
              </div>
              <BookOpen className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Materias Actuales
                </p>
                <p className="text-3xl font-bold">
                  {schedule?.courses.length || 0}
                </p>
              </div>
              <GraduationCap className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="schedule" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="schedule">Horario</TabsTrigger>
          <TabsTrigger value="grades">Calificaciones</TabsTrigger>
          <TabsTrigger value="history">Historial</TabsTrigger>
          <TabsTrigger value="pensum">Pensum</TabsTrigger>
        </TabsList>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Horario Semestre 2025-1</CardTitle>
              <CardDescription>
                Tu horario de clases para el semestre actual
              </CardDescription>
            </CardHeader>
            <CardContent>
              {schedule ? (
                <div className="space-y-4">
                  {schedule.courses.map((course) => (
                    <div
                      key={course.courseId}
                      className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                      style={{
                        borderLeftWidth: "4px",
                        borderLeftColor: course.color,
                      }}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {course.courseName}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {course.courseCode} - Sección {course.section}
                          </p>
                          <p className="text-sm text-gray-500">
                            {course.professor}
                          </p>
                        </div>
                        <Badge variant="secondary">
                          {course.credits} créditos
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        {course.schedule.map((time, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                          >
                            <Clock className="h-4 w-4" />
                            <span>
                              {time.day}: {time.startTime} - {time.endTime}
                            </span>
                            {time.classroom && (
                              <span className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                                {time.classroom}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">
                  No hay horario disponible
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Grades Tab */}
        <TabsContent value="grades" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Calificaciones Parciales</CardTitle>
              <CardDescription>
                Tus calificaciones del semestre actual
              </CardDescription>
            </CardHeader>
            <CardContent>
              {grades.length > 0 ? (
                <div className="space-y-6">
                  {grades.map((grade) => (
                    <div key={grade.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {grade.courseName}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {grade.courseCode} - {grade.credits} créditos
                          </p>
                        </div>
                        {grade.finalGrade !== undefined ? (
                          <div className="text-right">
                            <p className="text-3xl font-bold">
                              {grade.finalGrade}
                            </p>
                            <Badge variant="secondary">
                              {grade.letterGrade}
                            </Badge>
                          </div>
                        ) : (
                          <Badge variant="outline">En progreso</Badge>
                        )}
                      </div>
                      <div className="space-y-2">
                        {grade.partialGrades.map((partial, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between text-sm"
                          >
                            <span className="text-gray-600 dark:text-gray-400">
                              {partial.name} ({partial.percentage}%)
                            </span>
                            <span className="font-medium">
                              {partial.score !== undefined
                                ? `${partial.score}/100`
                                : "Pendiente"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">
                  No hay calificaciones disponibles
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historial Académico</CardTitle>
              <CardDescription>
                Resumen de tu rendimiento académico
              </CardDescription>
            </CardHeader>
            <CardContent>
              {academicHistory ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Índice Actual
                      </p>
                      <p className="text-2xl font-bold">
                        {academicHistory.gpa.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Índice Acumulado
                      </p>
                      <p className="text-2xl font-bold">
                        {academicHistory.cumulativeGPA.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Créditos Obtenidos
                      </p>
                      <p className="text-2xl font-bold">
                        {academicHistory.earnedCredits}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Situación Académica
                      </p>
                      <Badge variant="secondary" className="mt-1">
                        {academicHistory.academicStanding === "good"
                          ? "Buena"
                          : "Probatoria"}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Semestres Cursados</h4>
                    {academicHistory.semesters.map((semester) => (
                      <div
                        key={semester.semester}
                        className="border rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h5 className="font-medium">{semester.semester}</h5>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {semester.creditsEarned} créditos
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold">
                              {semester.semesterGPA.toFixed(2)}
                            </p>
                            <p className="text-xs text-gray-500">Índice</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">
                  No hay historial disponible
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pensum Tab */}
        <TabsContent value="pensum" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pensum Académico</CardTitle>
              <CardDescription>
                Visualiza tu progreso en el plan de estudios
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Visualización de pensum próximamente
                </p>
                <Badge variant="secondary">En desarrollo</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
