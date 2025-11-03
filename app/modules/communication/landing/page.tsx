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
  Megaphone,
  Bell,
  Calendar,
  MessageSquare,
  Users,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Newspaper,
  Mail,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useUnibeAuth } from "@/hooks/useUnibeAuth";

export default function CommunicationLanding() {
  const { isAuthenticated } = useUnibeAuth();

  const features = [
    {
      icon: Megaphone,
      title: "Avisos Institucionales",
      description:
        "Recibe avisos importantes de la universidad en tiempo real con priorización.",
      color: "text-purple-600",
      bg: "bg-purple-100 dark:bg-purple-950",
    },
    {
      icon: Calendar,
      title: "Calendario de Eventos",
      description:
        "Mantente al día con todos los eventos, conferencias y actividades universitarias.",
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950",
    },
    {
      icon: Bell,
      title: "Notificaciones Push",
      description:
        "Notificaciones personalizadas según tu perfil: estudiante, docente o administrativo.",
      color: "text-orange-600",
      bg: "bg-orange-100 dark:bg-orange-950",
    },
    {
      icon: MessageSquare,
      title: "Anuncios por Categoría",
      description:
        "Filtra anuncios por categorías: académicos, administrativos, deportivos, culturales.",
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-950",
    },
  ];

  const benefits = [
    "Notificaciones segmentadas por rol y carrera",
    "Historial completo de comunicaciones",
    "Búsqueda avanzada de anuncios anteriores",
    "Recordatorios automáticos de eventos",
    "Integración con calendario personal",
    "Suscripciones personalizadas por tema",
  ];

  const stats = [
    { label: "Avisos Mensuales", value: "200+", icon: Megaphone },
    { label: "Eventos Activos", value: "45", icon: Calendar },
    { label: "Usuarios Activos", value: "12K+", icon: Users },
    { label: "Tasa de Lectura", value: "94%", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
              Módulo de Comunicación
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Mantente Siempre Informado
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Recibe avisos, eventos y notificaciones importantes de UNIBE en
              tiempo real. Toda la información que necesitas en un solo lugar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {isAuthenticated ? (
                <Link href="/modules/communication/dashboard">
                  <Button size="lg" className="w-full sm:w-auto">
                    <Megaphone className="mr-2 h-5 w-5" />
                    Ir a Comunicación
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
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-8 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Bell className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Centro de</p>
                    <p className="font-semibold">Notificaciones</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Newspaper className="h-5 w-5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm">
                          Nuevo Aviso Académico
                        </p>
                        <p className="text-xs opacity-75">
                          Cambio de horario - Hace 2h
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm">Evento Próximo</p>
                        <p className="text-xs opacity-75">
                          Feria Tecnológica - Mañana
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm">
                          Comunicado General
                        </p>
                        <p className="text-xs opacity-75">
                          Protocolo COVID - Hace 1d
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-10 -right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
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
                  <Icon className="h-8 w-8 mx-auto mb-2 text-purple-600" />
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
            Funcionalidades del Módulo de Comunicación
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Mantente conectado con toda la comunidad universitaria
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
              ¿Por qué usar el Módulo de Comunicación?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              No te pierdas ningún aviso importante. Mantente al día con toda la
              información relevante de UNIBE personalizada según tus intereses.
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

          <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-none">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">¿Cómo funciona?</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Accede al Módulo</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Inicia sesión para ver avisos personalizados
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">
                      Configura Preferencias
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Personaliza qué notificaciones quieres recibir
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Mantente Informado</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Recibe avisos importantes en tiempo real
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
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Listo para estar siempre informado?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Accede al módulo de comunicación y no te pierdas nada
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <Link href="/modules/communication/dashboard">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full sm:w-auto"
                  >
                    <Megaphone className="mr-2 h-5 w-5" />
                    Ir a Comunicación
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
