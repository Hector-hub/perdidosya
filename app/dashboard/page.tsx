"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  GraduationCap,
  Wrench,
  Megaphone,
  Heart,
  Search,
  Calendar,
  BookOpen,
  ClipboardList,
  Bell,
  TrendingUp,
  Users,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AuthService, type UnibeuserProfile } from "@/services/shared";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Dashboard() {
  const [profile, setProfile] = useState<UnibeuserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = AuthService.initializeAuthListener((state) => {
      if (!state.user) {
        router.push("/auth/login");
      } else {
        setProfile(state.profile);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  const modules = [
    {
      id: "academics",
      title: "Académico",
      description: "Horarios, calificaciones e historial académico",
      icon: GraduationCap,
      color: "from-blue-500 to-blue-600",
      href: "/modules/academics",
      features: ["Horarios", "Calificaciones", "Pensum", "Historial"],
      roles: ["student", "teacher", "admin"],
    },
    {
      id: "administration",
      title: "Administrativo",
      description: "Reportes, inventario y solicitudes",
      icon: Wrench,
      color: "from-orange-500 to-orange-600",
      href: "/modules/administration",
      features: ["Mantenimiento", "Inventario", "Solicitudes", "Reportes"],
      roles: ["admin", "staff"],
    },
    {
      id: "communication",
      title: "Comunicación",
      description: "Avisos, eventos y notificaciones",
      icon: Megaphone,
      color: "from-purple-500 to-purple-600",
      href: "/modules/communication",
      features: ["Avisos", "Eventos", "Notificaciones", "Anuncios"],
      roles: ["student", "teacher", "admin", "staff"],
    },
    {
      id: "life",
      title: "Vida Estudiantil",
      description: "PerdidosYa! y servicios estudiantiles",
      icon: Heart,
      color: "from-pink-500 to-pink-600",
      href: "/modules/life/perdidosya",
      features: ["PerdidosYa!", "Comunidad", "Actividades", "Apoyo"],
      roles: ["student", "teacher", "admin", "staff"],
    },
  ];

  // Filter modules by user role
  const availableModules = modules.filter((module) =>
    module.roles.includes(profile.role)
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Unibe noPay
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Tu plataforma universitaria integral
            </p>
          </div>
          <Image
            src="/images/logo-no-bg.png"
            alt="Unibe Logo"
            width={80}
            height={80}
          />
        </div>

        {/* Welcome Card */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold mb-2">
                  ¡Bienvenido, {profile.displayName}!
                </h2>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="capitalize">
                    {profile.role === "student"
                      ? "Estudiante"
                      : profile.role === "teacher"
                      ? "Docente"
                      : profile.role === "admin"
                      ? "Administrador"
                      : "Personal"}
                  </Badge>
                  {profile.studentId && (
                    <Badge variant="outline">Mat: {profile.studentId}</Badge>
                  )}
                  {profile.department && (
                    <Badge variant="outline">{profile.department}</Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Bell className="h-4 w-4 mr-2" />
                  Notificaciones
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      {profile.role === "student" && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Semestre
                  </p>
                  <p className="text-2xl font-bold">
                    {profile.semester || "-"}
                  </p>
                </div>
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Índice
                  </p>
                  <p className="text-2xl font-bold">3.85</p>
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
                    Materias
                  </p>
                  <p className="text-2xl font-bold">6</p>
                </div>
                <ClipboardList className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Eventos
                  </p>
                  <p className="text-2xl font-bold">3</p>
                </div>
                <Calendar className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Modules */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Módulos Principales</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {availableModules.map((module) => {
            const Icon = module.icon;
            return (
              <Link key={module.id} href={module.href}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group">
                  <CardHeader>
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${module.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle>{module.title}</CardTitle>
                    <CardDescription>{module.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {module.features.map((feature) => (
                        <Badge
                          key={feature}
                          variant="secondary"
                          className="text-xs"
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Access */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>
              Tus últimas acciones en la plataforma
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Consulta de calificaciones
                  </p>
                  <p className="text-xs text-gray-500">Hace 2 horas</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Nuevo aviso institucional
                  </p>
                  <p className="text-xs text-gray-500">Hace 5 horas</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Reporte de objeto perdido
                  </p>
                  <p className="text-xs text-gray-500">Hace 1 día</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>Próximos Eventos</CardTitle>
            <CardDescription>Eventos y actividades pendientes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-blue-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Feria Tecnológica UNIBE</p>
                  <p className="text-xs text-gray-500">15 de Noviembre, 2025</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-orange-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Exámenes Finales</p>
                  <p className="text-xs text-gray-500">
                    20-25 de Diciembre, 2025
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-purple-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    Conferencia de Innovación
                  </p>
                  <p className="text-xs text-gray-500">10 de Enero, 2026</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
