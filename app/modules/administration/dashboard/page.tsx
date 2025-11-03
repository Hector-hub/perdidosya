"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUnibeAuth } from "@/hooks/useUnibeAuth";
import { AdministrationService } from "@/modules/administration/services/AdministrationService";
import type {
  Ticket,
  InventoryItem,
  StaffMember,
  TicketStatus,
} from "@/modules/administration/types";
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
  Wrench,
  Package,
  Users,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  DollarSign,
  Loader2,
} from "lucide-react";

export default function AdministrationDashboard() {
  const router = useRouter();
  const { profile, loading: authLoading, isAuthenticated } = useUnibeAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [ticketStats, setTicketStats] = useState<{
    total: number;
    open: number;
    inProgress: number;
    urgent: number;
  }>({ total: 0, open: 0, inProgress: 0, urgent: 0 });
  const [inventoryStats, setInventoryStats] = useState<{
    totalItems: number;
    available: number;
    totalValue: number;
    maintenance: number;
  }>({ totalItems: 0, available: 0, totalValue: 0, maintenance: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    if (!authLoading && profile) {
      // Check role access
      if (profile.role === "student" || profile.role === "teacher") {
        router.push("/dashboard");
        return;
      }
      loadData();
    }
  }, [authLoading, isAuthenticated, profile, router]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [
        ticketsData,
        inventoryData,
        staffData,
        ticketStatsData,
        inventoryStatsData,
      ] = await Promise.all([
        AdministrationService.getTickets(),
        AdministrationService.getInventory(),
        AdministrationService.getStaffMembers(),
        AdministrationService.getTicketStats(),
        AdministrationService.getInventoryStats(),
      ]);
      setTickets(ticketsData);
      setInventory(inventoryData);
      setStaff(staffData);

      // Transform stats to simplified format
      setTicketStats({
        total: ticketStatsData.total,
        open: ticketStatsData.pendiente + ticketStatsData.asignado,
        inProgress: ticketStatsData.en_progreso,
        urgent: ticketStatsData.highPriorityOpen,
      });

      setInventoryStats({
        totalItems: inventoryStatsData.totalItems,
        available: inventoryStatsData.disponible,
        totalValue: inventoryStatsData.totalValue,
        maintenance: inventoryStatsData.mantenimiento,
      });
    } catch (error) {
      console.error("Error loading administration data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
      </div>
    );
  }

  if (!profile) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-blue-100 text-blue-800";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "closed":
        return "bg-gray-100 text-gray-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800";
      case "high":
        return "bg-orange-100 text-orange-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      open: "Abierto",
      "in-progress": "En Progreso",
      completed: "Completado",
      closed: "Cerrado",
      cancelled: "Cancelado",
    };
    return labels[status] || status;
  };

  const getPriorityLabel = (priority: string) => {
    const labels: Record<string, string> = {
      urgent: "Urgente",
      high: "Alta",
      medium: "Media",
      low: "Baja",
    };
    return labels[priority] || priority;
  };

  const isStaff = profile.role === "staff";
  const myTickets = isStaff
    ? tickets.filter((t) => t.assignedTo === profile.id)
    : tickets;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Dashboard Administrativo
          </h1>
          <p className="text-gray-600">
            {isStaff
              ? "Gestiona tus tickets asignados"
              : "Gestión de tickets, inventario y personal"}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Tickets Totales
              </CardTitle>
              <Wrench className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{ticketStats.total}</div>
              <p className="text-xs text-muted-foreground">
                {ticketStats.open} abiertos
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En Progreso</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{ticketStats.inProgress}</div>
              <p className="text-xs text-muted-foreground">
                {ticketStats.urgent} urgentes
              </p>
            </CardContent>
          </Card>

          {!isStaff && (
            <>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Inventario
                  </CardTitle>
                  <Package className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {inventoryStats.totalItems}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {inventoryStats.available} disponibles
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Valor Total
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ${inventoryStats.totalValue.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {inventoryStats.maintenance} en mantenimiento
                  </p>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="tickets" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tickets">
              <Wrench className="h-4 w-4 mr-2" />
              Tickets
            </TabsTrigger>
            {!isStaff && (
              <>
                <TabsTrigger value="inventory">
                  <Package className="h-4 w-4 mr-2" />
                  Inventario
                </TabsTrigger>
                <TabsTrigger value="staff">
                  <Users className="h-4 w-4 mr-2" />
                  Personal
                </TabsTrigger>
              </>
            )}
          </TabsList>

          {/* Tickets Tab */}
          <TabsContent value="tickets">
            <Card>
              <CardHeader>
                <CardTitle>
                  {isStaff ? "Mis Tickets" : "Todos los Tickets"}
                </CardTitle>
                <CardDescription>
                  {isStaff
                    ? "Tickets asignados a ti"
                    : "Gestión de solicitudes de mantenimiento"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myTickets.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No hay tickets disponibles
                    </div>
                  ) : (
                    myTickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{ticket.title}</h3>
                              <Badge className={getStatusColor(ticket.status)}>
                                {getStatusLabel(ticket.status)}
                              </Badge>
                              <Badge
                                className={getPriorityColor(ticket.priority)}
                              >
                                {getPriorityLabel(ticket.priority)}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">
                              {ticket.description}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>📍 {ticket.location}</span>
                              <span>🏷️ {ticket.category}</span>
                              <span>
                                📅{" "}
                                {new Date(
                                  ticket.createdAt.toDate()
                                ).toLocaleDateString("es-DO")}
                              </span>
                            </div>
                          </div>
                          {ticket.status !== "completado" &&
                            ticket.status !== "cancelado" && (
                              <Button
                                size="sm"
                                onClick={() => {
                                  // Update ticket status
                                  const newStatus: TicketStatus =
                                    ticket.status === "pendiente" ||
                                    ticket.status === "asignado"
                                      ? "en_progreso"
                                      : "completado";
                                  AdministrationService.updateTicketStatus(
                                    ticket.id,
                                    newStatus,
                                    `Actualizado por ${profile.displayName}`
                                  ).then(loadData);
                                }}
                              >
                                {ticket.status === "pendiente" ||
                                ticket.status === "asignado"
                                  ? "Iniciar"
                                  : "Completar"}
                              </Button>
                            )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inventory Tab */}
          {!isStaff && (
            <TabsContent value="inventory">
              <Card>
                <CardHeader>
                  <CardTitle>Inventario</CardTitle>
                  <CardDescription>
                    Control de equipos y recursos
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {inventory.map((item) => (
                      <div
                        key={item.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold">{item.name}</h3>
                          <Badge
                            className={
                              item.status === "disponible"
                                ? "bg-green-100 text-green-800"
                                : item.status === "en_uso"
                                ? "bg-blue-100 text-blue-800"
                                : item.status === "mantenimiento"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                            }
                          >
                            {item.status === "disponible"
                              ? "Disponible"
                              : item.status === "en_uso"
                              ? "En Uso"
                              : item.status === "mantenimiento"
                              ? "Mantenimiento"
                              : "Dañado"}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          {item.description}
                        </p>
                        <div className="space-y-1 text-xs text-gray-500">
                          <div>🏷️ {item.category}</div>
                          <div>📍 {item.location}</div>
                          <div>🔢 Cantidad: {item.quantity}</div>
                          <div className="font-semibold text-gray-700">
                            💰 $
                            {(
                              (item.purchasePrice || 0) * item.quantity
                            ).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}

          {/* Staff Tab */}
          {!isStaff && (
            <TabsContent value="staff">
              <Card>
                <CardHeader>
                  <CardTitle>Personal de Mantenimiento</CardTitle>
                  <CardDescription>
                    Equipo y asignaciones actuales
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {staff.map((member) => (
                      <div
                        key={member.id}
                        className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                              <span className="text-lg font-bold text-orange-600">
                                {member.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <h3 className="font-semibold">{member.name}</h3>
                              <p className="text-sm text-gray-600">
                                {member.email}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary">
                                  {member.specialization}
                                </Badge>
                                {member.activeTickets < 3 ? (
                                  <Badge className="bg-green-100 text-green-800">
                                    Disponible
                                  </Badge>
                                ) : (
                                  <Badge className="bg-red-100 text-red-800">
                                    Ocupado
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-orange-600">
                              {member.activeTickets}
                            </div>
                            <div className="text-xs text-gray-500">
                              tickets activos
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                              {member.completedTickets} completados
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}
