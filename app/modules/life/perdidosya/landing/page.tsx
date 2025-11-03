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
  Heart,
  Search,
  MapPin,
  Camera,
  Shield,
  Users,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Package,
  Bell,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { useUnibeAuth } from "@/hooks/useUnibeAuth";

export default function PerdidosYaLanding() {
  const { isAuthenticated } = useUnibeAuth();

  const features = [
    {
      icon: Search,
      title: "Buscar Objetos Perdidos",
      description:
        "Explora el catálogo de objetos encontrados con filtros avanzados por categoría, fecha y ubicación.",
      color: "text-pink-600",
      bg: "bg-pink-100 dark:bg-pink-950",
    },
    {
      icon: Camera,
      title: "Reportar Objetos",
      description:
        "Publica objetos perdidos o encontrados con fotos, descripción detallada y ubicación.",
      color: "text-purple-600",
      bg: "bg-purple-100 dark:bg-purple-950",
    },
    {
      icon: Bell,
      title: "Notificaciones",
      description:
        "Recibe alertas cuando se encuentre un objeto que coincida con tu búsqueda.",
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950",
    },
    {
      icon: Shield,
      title: "Verificación Segura",
      description:
        "Sistema de verificación para asegurar que los objetos lleguen a sus dueños legítimos.",
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-950",
    },
  ];

  const benefits = [
    "Sistema de reportes con fotos y descripción",
    "Filtrado por categorías: electrónicos, documentos, ropa, etc.",
    "Geolocalización del lugar donde se encontró",
    "Historial de objetos reportados",
    "Chat directo entre usuarios (próximamente)",
    "Moderación de contenido para seguridad",
  ];

  const stats = [
    { label: "Objetos Recuperados", value: "450+", icon: Package },
    { label: "Usuarios Activos", value: "3,200+", icon: Users },
    { label: "Tasa de Éxito", value: "78%", icon: TrendingUp },
    { label: "Reportes Mensuales", value: "120+", icon: Search },
  ];

  const categories = [
    { name: "Electrónicos", icon: "📱", count: 45 },
    { name: "Documentos", icon: "📄", count: 32 },
    { name: "Ropa", icon: "👕", count: 28 },
    { name: "Accesorios", icon: "⌚", count: 51 },
    { name: "Libros", icon: "📚", count: 19 },
    { name: "Otros", icon: "📦", count: 67 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300">
              PerdidosYa! - Vida Estudiantil
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Encuentra lo que Perdiste
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              La plataforma de objetos perdidos y encontrados de UNIBE. Reporta,
              busca y recupera tus pertenencias de manera fácil y segura.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {isAuthenticated ? (
                <>
                  <Link href="/catalogo">
                    <Button size="lg" className="w-full sm:w-auto">
                      <Search className="mr-2 h-5 w-5" />
                      Ver Catálogo
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/post">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      <Camera className="mr-2 h-5 w-5" />
                      Reportar Objeto
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/auth/login">
                    <Button size="lg" className="w-full sm:w-auto">
                      Iniciar Sesión
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/catalogo">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      <Search className="mr-2 h-5 w-5" />
                      Ver Catálogo
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-8 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Heart className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Centro de</p>
                    <p className="font-semibold">Objetos Perdidos</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <MapPin className="h-5 w-5" />
                      <p className="text-sm font-semibold">iPhone 13 Pro</p>
                    </div>
                    <p className="text-xs opacity-75">
                      Encontrado en Biblioteca
                    </p>
                    <Badge className="mt-2 bg-white/20">Electrónicos</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs opacity-75 mb-1">Reportes Hoy</p>
                      <p className="text-xl font-bold">12</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-xs opacity-75 mb-1">Recuperados</p>
                      <p className="text-xl font-bold">8</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-10 -right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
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
                  <Icon className="h-8 w-8 mx-auto mb-2 text-pink-600" />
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

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Categorías Populares
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Explora los objetos por categoría
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-all cursor-pointer"
            >
              <CardContent className="pt-6 pb-4">
                <div className="text-4xl mb-2">{category.icon}</div>
                <p className="font-semibold mb-1">{category.name}</p>
                <Badge variant="secondary">{category.count} objetos</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Funcionalidades de PerdidosYa!
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Todo lo que necesitas para recuperar tus objetos perdidos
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
              ¿Por qué usar PerdidosYa!?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              La forma más fácil y efectiva de recuperar objetos perdidos en el
              campus de UNIBE. Con miles de usuarios activos ayudándose
              mutuamente cada día.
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

          <Card className="bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-950 dark:to-purple-950 border-none">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">¿Cómo funciona?</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Reporta o Busca</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Publica un objeto perdido o encontrado con fotos
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Conecta</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      La plataforma notifica a usuarios con coincidencias
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Recupera</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Coordina la entrega de manera segura en el campus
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
        <Card className="bg-gradient-to-r from-pink-600 to-purple-600 text-white border-none">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Perdiste algo? ¿Encontraste algo?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Únete a la comunidad de PerdidosYa! y recupera tus pertenencias
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/catalogo">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  <Search className="mr-2 h-5 w-5" />
                  Ver Catálogo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              {isAuthenticated ? (
                <Link href="/post">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/20"
                  >
                    <Camera className="mr-2 h-5 w-5" />
                    Reportar Objeto
                  </Button>
                </Link>
              ) : (
                <Link href="/auth/login">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/20"
                  >
                    Iniciar Sesión para Reportar
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
