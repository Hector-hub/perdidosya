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
  Wrench,
  Megaphone,
  Heart,
  ArrowRight,
  CheckCircle2,
  Users,
  Smartphone,
  Shield,
} from "lucide-react";
import Image from "next/image";

export default function LandingPage() {
  const features = [
    {
      icon: GraduationCap,
      title: "Módulo Académico",
      description:
        "Consulta horarios, calificaciones, historial académico y pensum interactivo",
      href: "/modules/academics/landing",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Wrench,
      title: "Módulo Administrativo",
      description:
        "Reporta mantenimiento, consulta inventario y gestiona solicitudes",
      href: "/modules/administration/landing",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Megaphone,
      title: "Módulo de Comunicación",
      description:
        "Mantente al día con avisos, eventos y notificaciones institucionales",
      href: "/modules/communication/landing",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Heart,
      title: "Vida Estudiantil",
      description:
        "Accede a servicios estudiantiles incluyendo PerdidosYa! para objetos perdidos",
      href: "/modules/life/perdidosya/landing",
      color: "from-pink-500 to-pink-600",
    },
  ];

  const benefits = [
    "Acceso unificado a todos los servicios universitarios",
    "Notificaciones en tiempo real",
    "Interfaz moderna y fácil de usar",
    "Disponible en web y móvil",
    "Seguro y confiable",
    "Soporte institucional",
  ];

  return (
    <div className="container mx-auto px-4">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="flex justify-center mb-6">
          <Image
            src="/images/logo-no-bg.png"
            alt="Unibe noPay Logo"
            width={120}
            height={120}
          />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Unibe noPay
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          Tu plataforma universitaria integral
        </p>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
          Centraliza servicios académicos, administrativos, de comunicación y
          vida estudiantil en una sola aplicación
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/auth/login">
            <Button size="lg" className="gap-2">
              Iniciar Sesión
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="#features">
            <Button size="lg" variant="outline">
              Conocer más
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Módulos Principales</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Todo lo que necesitas en un solo lugar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.title} href={feature.href}>
                <Card className="h-full text-center hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {feature.description}
                    </CardDescription>
                    <div className="flex items-center justify-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:gap-2 transition-all">
                      Explorar
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-16 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Acceso Rápido a Módulos</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Explora cada módulo y descubre todas sus funcionalidades
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/modules/academics/landing">
            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group border-l-4 border-l-blue-500">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="flex items-center justify-between">
                      Módulo Académico
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Horarios • Calificaciones • Historial • Pensum
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/modules/administration/landing">
            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group border-l-4 border-l-orange-500">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Wrench className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="flex items-center justify-between">
                      Módulo Administrativo
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Mantenimiento • Inventario • Solicitudes • Reportes
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/modules/communication/landing">
            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group border-l-4 border-l-purple-500">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Megaphone className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="flex items-center justify-between">
                      Módulo de Comunicación
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Avisos • Eventos • Notificaciones • Anuncios
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/modules/life/perdidosya/landing">
            <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group border-l-4 border-l-pink-500">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="flex items-center justify-between">
                      Vida Estudiantil - PerdidosYa!
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition-all" />
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Buscar • Reportar • Recuperar • Comunidad
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-3xl my-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">¿Por qué Unibe noPay?</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Una solución completa para mejorar tu experiencia universitaria
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 dark:text-gray-300">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who is it for Section */}
      <section className="py-16 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">¿Para quién es?</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Diseñado para toda la comunidad universitaria
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <div className="flex justify-center mb-4">
                <Users className="h-12 w-12 text-blue-600" />
              </div>
              <CardTitle className="text-center">Estudiantes</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• Consulta horarios y calificaciones</li>
                <li>• Recibe notificaciones importantes</li>
                <li>• Reporta y encuentra objetos perdidos</li>
                <li>• Mantente al día con eventos</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex justify-center mb-4">
                <GraduationCap className="h-12 w-12 text-purple-600" />
              </div>
              <CardTitle className="text-center">Docentes</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• Acceso a información académica</li>
                <li>• Recibe avisos institucionales</li>
                <li>• Gestiona comunicaciones</li>
                <li>• Participa en la comunidad</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-orange-600" />
              </div>
              <CardTitle className="text-center">Administración</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• Gestiona reportes de mantenimiento</li>
                <li>• Envía avisos institucionales</li>
                <li>• Administra solicitudes</li>
                <li>• Monitorea actividades</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Tecnología Moderna</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Construido con las mejores herramientas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Smartphone className="h-16 w-16 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2">Multiplataforma</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Funciona en web, iOS y Android
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Shield className="h-16 w-16 text-green-600" />
            </div>
            <h3 className="font-semibold mb-2">Seguro</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Cumple con Ley 172-13 de protección de datos
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="h-16 w-16 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">Confiable</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Respaldado por Firebase y servicios cloud
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl my-16 text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Listo para empezar?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Únete a la comunidad universitaria digital de UNIBE
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/login">
              <Button size="lg" variant="secondary" className="gap-2">
                Iniciar Sesión
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
              >
                Explorar Módulos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-8 text-center text-sm text-gray-500">
        <p>
          Desarrollado con ❤️ para la comunidad de la Universidad Iberoamericana
          (UNIBE)
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <Link
            href="/politicas-privacidad"
            className="hover:text-blue-600 transition-colors"
          >
            Privacidad
          </Link>
          <Link
            href="/terminos-condiciones"
            className="hover:text-blue-600 transition-colors"
          >
            Términos
          </Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">
            Acerca de
          </Link>
        </div>
      </section>
    </div>
  );
}
