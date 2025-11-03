"use client";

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
  Calendar,
  BookOpen,
  TrendingUp,
  Clock,
  Award,
  FileText,
  CheckCircle,
  ArrowRight,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { useUnibeAuth } from "@/hooks/useUnibeAuth";
import { useRouter } from "next/navigation";

export default function AcademicsLanding() {
  const { isAuthenticated, profile } = useUnibeAuth();
  const router = useRouter();

  const features = [
    {
      icon: Calendar,
      title: "Horario de Clases",
      description:
        "Visualiza tu horario semanal con todos los detalles de tus materias, profesores y aulas.",
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950",
    },
    {
      icon: TrendingUp,
      title: "Calificaciones",
      description:
        "Consulta tus calificaciones parciales y finales, mantén seguimiento de tu rendimiento académico.",
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-950",
    },
    {
      icon: BookOpen,
      title: "Historial Académico",
      description:
        "Accede a tu historial completo, índice acumulado y récord de materias cursadas.",
      color: "text-purple-600",
      bg: "bg-purple-100 dark:bg-purple-950",
    },
    {
      icon: FileText,
      title: "Pensum",
      description:
        "Revisa el pensum de tu carrera y planifica las materias que cursarás en próximos semestres.",
      color: "text-orange-600",
      bg: "bg-orange-100 dark:bg-orange-950",
    },
  ];

  const benefits = [
    "Acceso 24/7 a tu información académica",
    "Notificaciones de nuevas calificaciones",
    "Descarga de certificados y constancias",
    "Planificación de tu carga académica",
    "Seguimiento de tu progreso en tiempo real",
    "Información actualizada automáticamente",
  ];

  const stats = [
    { label: "Estudiantes", value: "12,000+", icon: Users },
    { label: "Materias", value: "500+", icon: BookOpen },
    { label: "Profesores", value: "800+", icon: GraduationCap },
    { label: "Programas", value: "45+", icon: Award },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
              Módulo Académico
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Gestiona tu Vida Académica
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Accede a toda tu información académica en un solo lugar. Horarios,
              calificaciones, historial y más, disponibles cuando lo necesites.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {isAuthenticated ? (
                <Link href="/modules/academics/dashboard">
                  <Button size="lg" className="w-full sm:w-auto">
                    <GraduationCap className="mr-2 h-5 w-5" />
                    Ir al Dashboard Académico
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/auth/login">
                    <Button size="lg" className="w-full sm:w-auto">
                      Iniciar Sesión
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/about">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      Conocer Más
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Bienvenido</p>
                    <p className="font-semibold">Panel Académico</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <p className="text-xs opacity-75 mb-1">Índice Acumulado</p>
                    <p className="text-2xl font-bold">3.85</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs opacity-75 mb-1">Semestre</p>
                      <p className="text-xl font-bold">6to</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs opacity-75 mb-1">Créditos</p>
                      <p className="text-xl font-bold">142</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-10 -right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <Icon className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Funcionalidades del Módulo Académico
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Todo lo que necesitas para gestionar tu vida académica de manera
            eficiente
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <CardHeader>
                  <div
                    className={`w-16 h-16 ${feature.bg} rounded-2xl flex items-center justify-center mb-4`}
                  >
                    <Icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Por qué usar el Módulo Académico?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              El módulo académico te permite gestionar toda tu información
              estudiantil de manera centralizada y accesible desde cualquier
              dispositivo.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <p className="text-gray-700 dark:text-gray-300">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-none">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">¿Cómo funciona?</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Inicia Sesión</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Accede con tu correo institucional @unibe.edu.do
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Explora tus Datos</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Navega por horarios, calificaciones e historial
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Mantente Actualizado</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Recibe notificaciones de cambios importantes
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-none">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Listo para comenzar?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Accede al módulo académico y gestiona tu vida universitaria
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <Link href="/modules/academics/dashboard">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full sm:w-auto"
                  >
                    <GraduationCap className="mr-2 h-5 w-5" />
                    Ir al Dashboard Académico
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/auth/login">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="w-full sm:w-auto"
                    >
                      Iniciar Sesión
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/20"
                    >
                      Volver al Inicio
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
