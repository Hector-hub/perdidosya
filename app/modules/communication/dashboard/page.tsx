"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUnibeAuth } from "@/hooks/useUnibeAuth";
import {
  SimpleCommunicationService,
  type SimpleAnnouncement,
  type SimpleEvent,
} from "@/modules/communication/services/SimpleCommunicationService";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Megaphone,
  Calendar,
  Bell,
  Pin,
  Eye,
  Clock,
  MapPin,
  Users,
  Loader2,
} from "lucide-react";

export default function CommunicationDashboard() {
  const router = useRouter();
  const { profile, loading: authLoading, isAuthenticated } = useUnibeAuth();
  const [announcements, setAnnouncements] = useState<SimpleAnnouncement[]>([]);
  const [events, setEvents] = useState<SimpleEvent[]>([]);
  const [stats, setStats] = useState({
    totalAnnouncements: 0,
    totalEvents: 0,
    pinnedAnnouncements: 0,
    upcomingEvents: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    if (!authLoading && profile) {
      loadData();
    }
  }, [authLoading, isAuthenticated, profile, router]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [announcementsData, eventsData, statsData] = await Promise.all([
        SimpleCommunicationService.getAnnouncements(),
        SimpleCommunicationService.getEvents(),
        SimpleCommunicationService.getStats(),
      ]);
      setAnnouncements(announcementsData);
      setEvents(eventsData);
      setStats(statsData);
    } catch (error) {
      console.error("Error loading communication data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (!profile) return null;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgente":
        return "bg-red-100 text-red-800";
      case "alta":
        return "bg-orange-100 text-orange-800";
      case "media":
        return "bg-yellow-100 text-yellow-800";
      case "baja":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityLabel = (priority: string) => {
    const labels: Record<string, string> = {
      urgente: "Urgente",
      alta: "Alta",
      media: "Media",
      baja: "Baja",
    };
    return labels[priority] || priority;
  };

  const canCreateAnnouncements =
    profile.role === "admin" || profile.role === "teacher";

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Dashboard de Comunicación
          </h1>
          <p className="text-gray-600">
            {canCreateAnnouncements
              ? "Publica avisos y gestiona eventos"
              : "Mantente informado con avisos y eventos"}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Avisos Totales
              </CardTitle>
              <Megaphone className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalAnnouncements}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.pinnedAnnouncements} fijados
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Eventos</CardTitle>
              <Calendar className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalEvents}</div>
              <p className="text-xs text-muted-foreground">
                {stats.upcomingEvents} próximos
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Notificaciones
              </CardTitle>
              <Bell className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">2 sin leer</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tu Rol</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">
                {profile.role === "student"
                  ? "Estudiante"
                  : profile.role === "teacher"
                  ? "Docente"
                  : profile.role === "admin"
                  ? "Admin"
                  : "Staff"}
              </div>
              <p className="text-xs text-muted-foreground">
                {canCreateAnnouncements ? "Puede publicar" : "Solo lectura"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="announcements" className="space-y-6">
          <TabsList>
            <TabsTrigger value="announcements">
              <Megaphone className="h-4 w-4 mr-2" />
              Avisos
            </TabsTrigger>
            <TabsTrigger value="events">
              <Calendar className="h-4 w-4 mr-2" />
              Eventos
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 mr-2" />
              Notificaciones
            </TabsTrigger>
          </TabsList>

          {/* Announcements Tab */}
          <TabsContent value="announcements">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Avisos y Anuncios</CardTitle>
                    <CardDescription>
                      Información importante de la universidad
                    </CardDescription>
                  </div>
                  {canCreateAnnouncements && (
                    <Button>
                      <Megaphone className="h-4 w-4 mr-2" />
                      Nuevo Aviso
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {announcements.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No hay avisos disponibles
                    </div>
                  ) : (
                    announcements.map((announcement) => (
                      <div
                        key={announcement.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {announcement.isPinned && (
                                <Pin className="h-4 w-4 text-purple-600" />
                              )}
                              <h3 className="font-semibold text-lg">
                                {announcement.title}
                              </h3>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">
                              {announcement.content}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                {announcement.views} vistas
                              </span>
                              <span>👤 {announcement.authorName}</span>
                              <span>
                                📅{" "}
                                {new Date(
                                  announcement.createdAt.toDate()
                                ).toLocaleDateString("es-DO")}
                              </span>
                              <Badge variant="outline">
                                {announcement.category}
                              </Badge>
                            </div>
                          </div>
                          <Badge
                            className={getPriorityColor(announcement.priority)}
                          >
                            {getPriorityLabel(announcement.priority)}
                          </Badge>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Eventos y Actividades</CardTitle>
                    <CardDescription>
                      Próximos eventos en el campus
                    </CardDescription>
                  </div>
                  {canCreateAnnouncements && (
                    <Button>
                      <Calendar className="h-4 w-4 mr-2" />
                      Nuevo Evento
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {events.length === 0 ? (
                    <div className="col-span-2 text-center py-8 text-gray-500">
                      No hay eventos programados
                    </div>
                  ) : (
                    events.map((event) => (
                      <div
                        key={event.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-lg">
                            {event.title}
                          </h3>
                          <Badge variant="secondary">{event.type}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          {event.description}
                        </p>
                        <div className="space-y-2 text-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {new Date(event.startDate.toDate()).toLocaleString(
                              "es-DO",
                              {
                                dateStyle: "short",
                                timeStyle: "short",
                              }
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                            {event.isVirtual && (
                              <Badge className="bg-blue-100 text-blue-800 text-xs">
                                Virtual
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            {event.registeredCount}
                            {event.maxAttendees &&
                              ` / ${event.maxAttendees}`}{" "}
                            inscritos
                          </div>
                          <div className="text-xs">
                            Organiza: {event.organizerName}
                          </div>
                        </div>
                        <Button className="w-full mt-4" size="sm">
                          Inscribirse
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Notificaciones</CardTitle>
                    <CardDescription>
                      Tus alertas y recordatorios
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    Marcar todas como leídas
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 border rounded-lg bg-blue-50">
                    <Bell className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">
                        Nuevo aviso publicado
                      </h4>
                      <p className="text-xs text-gray-600 mt-1">
                        Se ha publicado un nuevo aviso importante
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Hace 2 horas</p>
                    </div>
                    <Badge className="bg-blue-600 text-white">Nuevo</Badge>
                  </div>

                  <div className="flex items-start gap-3 p-3 border rounded-lg bg-orange-50">
                    <Calendar className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">
                        Recordatorio de evento
                      </h4>
                      <p className="text-xs text-gray-600 mt-1">
                        La Feria de Ciencias es mañana a las 9:00 AM
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Hace 5 horas</p>
                    </div>
                    <Badge className="bg-orange-600 text-white">Nuevo</Badge>
                  </div>

                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <Megaphone className="h-5 w-5 text-gray-600 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">
                        Mantenimiento programado
                      </h4>
                      <p className="text-xs text-gray-600 mt-1">
                        El sistema estará en mantenimiento este sábado
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Hace 1 día</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
