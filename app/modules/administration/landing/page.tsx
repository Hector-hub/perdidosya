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
  Wrench,
  ClipboardList,
  Package,
  FileText,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Clock,
  Users,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useUnibeAuth } from "@/hooks/useUnibeAuth";

export default function AdministrationLanding() {
  const { isAuthenticated, profile } = useUnibeAuth();

  const features = [
    {
      icon: AlertCircle,
      title: "Reportes de Mantenimiento",
      description:
        "Reporta incidencias y problemas de infraestructura con seguimiento en tiempo real.",
      color: "text-orange-600",
      bg: "bg-orange-100 dark:bg-orange-950",
    },
    {
      icon: Package,
      title: "Gestión de Inventario",
      description:
        "Control y seguimiento del inventario institucional con historial completo.",
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950",
    },
    {
      icon: FileText,
      title: "Solicitudes Administrativas",
      description:
        "Envía y da seguimiento a solicitudes administrativas de manera digital.",
      color: "text-purple-600",
      bg: "bg-purple-100 dark:bg-purple-950",
    },
    {
      icon: ClipboardList,
      title: "Reportes y Estadísticas",
      description:
        "Visualiza reportes detallados y métricas del funcionamiento administrativo.",
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-950",
    },
  ];

  const benefits = [
    "Sistema de tickets con seguimiento en tiempo real",
    "Historial completo de todas las solicitudes",
    "Notificaciones automáticas de cambios de estado",
    "Panel de control con métricas clave",
    "Gestión documental digitalizada",
    "Acceso rápido para personal autorizado",
  ];

  const stats = [
    { label: "Tickets Resueltos", value: "850+", icon: CheckCircle },
    { label: "Tiempo Promedio", value: "24h", icon: Clock },
    { label: "Personal Activo", value: "45+", icon: Users },
    { label: "Tasa de Éxito", value: "98%", icon: TrendingUp },
  ];

  // Check if user has access
  const hasAccess =
    profile && (profile.role === "admin" || profile.role === "staff");

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
              Módulo Administrativo
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
              Gestión Administrativa Eficiente
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Centraliza todos los procesos administrativos de UNIBE. Reportes
              de mantenimiento, inventario, solicitudes y más en una sola
              plataforma.
            </p>

            {!hasAccess && isAuthenticated && (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-yellow-800 dark:text-yellow-300">
                      Acceso Restringido
                    </p>
                    <p className="text-sm text-yellow-700 dark:text-yellow-400">
                      Este módulo está disponible únicamente para personal
                      administrativo y staff de UNIBE.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              {isAuthenticated ? (
                hasAccess ? (
                  <Link href="/modules/administration/dashboard">
                    <Button size="lg" className="w-full sm:w-auto">
                      <Wrench className="mr-2 h-5 w-5" />
                      Ir al Dashboard Administrativo
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                ) : (
                  <Link href="/dashboard">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      Volver al Dashboard Principal
                    </Button>
                  </Link>
                )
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
              <div className="bg-gradient-to-br from-orange-500 to-blue-600 p-8 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Wrench className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Centro de Control</p>
                    <p className="font-semibold">Administrativo</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs opacity-75">Tickets Pendientes</p>
                      <Badge variant="secondary" className="bg-white/20">
                        12
                      </Badge>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-3/4"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs opacity-75 mb-1">Resueltos Hoy</p>
                      <p className="text-xl font-bold">8</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs opacity-75 mb-1">En Progreso</p>
                      <p className="text-xl font-bold">15</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-10 -right-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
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
                  <Icon className="h-8 w-8 mx-auto mb-2 text-orange-600" />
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
            Funcionalidades del Módulo Administrativo
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Herramientas poderosas para optimizar la gestión administrativa de
            UNIBE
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
              ¿Por qué usar el Módulo Administrativo?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Optimiza todos los procesos administrativos con un sistema
              centralizado, eficiente y fácil de usar para todo el personal.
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

          <Card className="bg-gradient-to-br from-orange-50 to-blue-50 dark:from-orange-950 dark:to-blue-950 border-none">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">¿Cómo funciona?</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Acceso Autorizado</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Ingresa con tus credenciales de personal administrativo
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Gestiona Solicitudes</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Crea tickets, gestiona inventario y procesa solicitudes
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">
                      Seguimiento y Reportes
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Monitorea el progreso y genera reportes detallados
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
        <Card className="bg-gradient-to-r from-orange-600 to-blue-600 text-white border-none">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {hasAccess ? "¿Listo para comenzar?" : "Únete al equipo"}
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {hasAccess
                ? "Accede al módulo administrativo y gestiona operaciones"
                : "Contacta con el departamento de TI para obtener acceso"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                hasAccess ? (
                  <Link href="/modules/administration/dashboard">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="w-full sm:w-auto"
                    >
                      <Wrench className="mr-2 h-5 w-5" />
                      Ir al Dashboard Administrativo
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                ) : (
                  <Link href="/dashboard">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="w-full sm:w-auto"
                    >
                      Volver al Dashboard
                    </Button>
                  </Link>
                )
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
