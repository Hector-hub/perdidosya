/**
 * AdministrationService - Mock service for administrative module
 * Handles tickets, inventory, and administrative requests
 */

import {
  Ticket,
  TicketStatus,
  TicketPriority,
  TicketCategory,
  TicketStats,
  InventoryItem,
  InventoryStats,
  InventoryCategory,
  StaffMember,
  TicketFilters,
} from "../types";
import { Timestamp } from "firebase/firestore";
import { MOCK_USERS } from "@/lib/mock-users";

class AdministrationServiceClass {
  // ==================== MOCK DATA ====================

  private mockTickets: Ticket[] = [
    {
      id: "TKT-001",
      title: "Aire acondicionado no funciona en aula 301",
      description:
        "El aire acondicionado del aula 301 no enciende. Los estudiantes reportan mucho calor durante las clases.",
      category: "aire_acondicionado",
      priority: "alta",
      status: "en_progreso",
      location: "Edificio A, Aula 301",
      floor: "3er piso",
      reportedBy: "student-001",
      reporterName: "Juan Pérez Díaz",
      reporterEmail: "juan.perez@unibe.edu.do",
      assignedTo: "staff-003",
      assigneeName: "Miguel López Herrera",
      photos: [],
      comments: [
        {
          id: "cmt-001",
          userId: "staff-003",
          userName: "Miguel López",
          comment:
            "Ya identifiqué el problema. Es el compresor. Necesito ordenar el repuesto.",
          createdAt: Timestamp.now(),
        },
      ],
      createdAt: Timestamp.fromDate(new Date(2025, 9, 28)),
      updatedAt: Timestamp.now(),
      assignedAt: Timestamp.fromDate(new Date(2025, 9, 28)),
      startedAt: Timestamp.fromDate(new Date(2025, 9, 29)),
      estimatedCompletion: Timestamp.fromDate(new Date(2025, 10, 2)),
    },
    {
      id: "TKT-002",
      title: "Fuga de agua en baño del 2do piso",
      description:
        "Hay una fuga considerable en el baño de hombres del segundo piso. El piso está mojado.",
      category: "plomeria",
      priority: "urgente",
      status: "asignado",
      location: "Edificio B, Baño Hombres",
      floor: "2do piso",
      reportedBy: "teacher-001",
      reporterName: "Dra. María García",
      reporterEmail: "maria.garcia@unibe.edu.do",
      assignedTo: "staff-002",
      assigneeName: "José Ramírez Ortiz",
      photos: [],
      comments: [],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      assignedAt: Timestamp.now(),
    },
    {
      id: "TKT-003",
      title: "Luces del estacionamiento no funcionan",
      description:
        "Varias luces del estacionamiento principal están apagadas. Es peligroso por las noches.",
      category: "electricidad",
      priority: "media",
      status: "completado",
      location: "Estacionamiento Principal",
      reportedBy: "staff-001",
      reporterName: "Pedro Martínez",
      reporterEmail: "pedro.martinez@unibe.edu.do",
      assignedTo: "staff-001",
      assigneeName: "Pedro Martínez Valdez",
      photos: [],
      comments: [
        {
          id: "cmt-002",
          userId: "staff-001",
          userName: "Pedro Martínez",
          comment: "Reemplacé 8 bombillos. Todo funcionando correctamente.",
          createdAt: Timestamp.now(),
        },
      ],
      createdAt: Timestamp.fromDate(new Date(2025, 9, 25)),
      updatedAt: Timestamp.now(),
      assignedAt: Timestamp.fromDate(new Date(2025, 9, 25)),
      startedAt: Timestamp.fromDate(new Date(2025, 9, 26)),
      completedAt: Timestamp.fromDate(new Date(2025, 9, 27)),
    },
    {
      id: "TKT-004",
      title: "Sillas rotas en cafetería",
      description:
        "Hay 5 sillas con las patas rotas en la cafetería. Necesitan reparación o reemplazo.",
      category: "mobiliario",
      priority: "baja",
      status: "pendiente",
      location: "Cafetería Principal",
      floor: "1er piso",
      reportedBy: "student-002",
      reporterName: "Ana Martínez",
      reporterEmail: "ana.martinez@unibe.edu.do",
      photos: [],
      comments: [],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    },
    {
      id: "TKT-005",
      title: "Proyector no funciona en sala de conferencias",
      description:
        "El proyector de la sala de conferencias no enciende. Hay un evento importante mañana.",
      category: "tecnologia",
      priority: "urgente",
      status: "en_progreso",
      location: "Sala de Conferencias Principal",
      floor: "1er piso",
      reportedBy: "admin-001",
      reporterName: "Carlos Rodríguez",
      reporterEmail: "carlos.rodriguez@unibe.edu.do",
      assignedTo: "staff-001",
      assigneeName: "Pedro Martínez Valdez",
      photos: [],
      comments: [
        {
          id: "cmt-003",
          userId: "staff-001",
          userName: "Pedro Martínez",
          comment:
            "Revisando el cableado y las conexiones. Posible problema con la fuente de poder.",
          createdAt: Timestamp.now(),
        },
      ],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      assignedAt: Timestamp.now(),
      startedAt: Timestamp.now(),
    },
    {
      id: "TKT-006",
      title: "Puerta de laboratorio no cierra bien",
      description:
        "La puerta del laboratorio de química no cierra correctamente. Problema de seguridad.",
      category: "infraestructura",
      priority: "media",
      status: "asignado",
      location: "Edificio C, Laboratorio Química",
      floor: "2do piso",
      reportedBy: "teacher-002",
      reporterName: "Dr. Roberto Sánchez",
      reporterEmail: "roberto.sanchez@unibe.edu.do",
      assignedTo: "staff-002",
      assigneeName: "José Ramírez Ortiz",
      photos: [],
      comments: [],
      createdAt: Timestamp.fromDate(new Date(2025, 9, 29)),
      updatedAt: Timestamp.fromDate(new Date(2025, 9, 29)),
      assignedAt: Timestamp.fromDate(new Date(2025, 9, 29)),
    },
    {
      id: "TKT-007",
      title: "Limpieza necesaria en área de jardines",
      description:
        "Los jardines del edificio principal necesitan mantenimiento urgente.",
      category: "limpieza",
      priority: "baja",
      status: "pendiente",
      location: "Jardines Edificio Principal",
      reportedBy: "admin-002",
      reporterName: "Laura Fernández",
      reporterEmail: "laura.fernandez@unibe.edu.do",
      photos: [],
      comments: [],
      createdAt: Timestamp.fromDate(new Date(2025, 9, 30)),
      updatedAt: Timestamp.fromDate(new Date(2025, 9, 30)),
    },
  ];

  private mockInventory: InventoryItem[] = [
    {
      id: "INV-001",
      name: "Proyector Epson PowerLite",
      description: "Proyector de alta resolución para aulas",
      category: "equipo_electronico",
      status: "en_uso",
      quantity: 1,
      location: "Aula 205",
      building: "Edificio A",
      room: "205",
      serialNumber: "EP-2024-001",
      brand: "Epson",
      model: "PowerLite 2250U",
      purchaseDate: Timestamp.fromDate(new Date(2024, 0, 15)),
      purchasePrice: 85000,
      condition: "bueno",
      lastMaintenanceDate: Timestamp.fromDate(new Date(2025, 8, 1)),
      nextMaintenanceDate: Timestamp.fromDate(new Date(2026, 2, 1)),
      assignedTo: "Departamento de Ingeniería",
      photos: [],
      notes: "Uso regular en clases de programación",
      createdAt: Timestamp.fromDate(new Date(2024, 0, 15)),
      updatedAt: Timestamp.now(),
      createdBy: "admin-001",
    },
    {
      id: "INV-002",
      name: "Pizarra Interactiva Smart Board",
      description: "Pizarra digital interactiva",
      category: "equipo_electronico",
      status: "disponible",
      quantity: 1,
      location: "Almacén TI",
      building: "Edificio Administrativo",
      serialNumber: "SB-2024-002",
      brand: "Smart",
      model: "Board MX275",
      purchaseDate: Timestamp.fromDate(new Date(2024, 5, 10)),
      purchasePrice: 120000,
      condition: "excelente",
      photos: [],
      createdAt: Timestamp.fromDate(new Date(2024, 5, 10)),
      updatedAt: Timestamp.now(),
      createdBy: "admin-001",
    },
    {
      id: "INV-003",
      name: "Aire Acondicionado Split 24000 BTU",
      description: "Unidad de aire acondicionado para aulas grandes",
      category: "equipo_electronico",
      status: "mantenimiento",
      quantity: 1,
      location: "Aula 301",
      building: "Edificio A",
      room: "301",
      serialNumber: "AC-2023-015",
      brand: "LG",
      model: "Dual Inverter",
      purchaseDate: Timestamp.fromDate(new Date(2023, 1, 20)),
      purchasePrice: 45000,
      condition: "regular",
      lastMaintenanceDate: Timestamp.fromDate(new Date(2025, 9, 15)),
      notes: "Compresor dañado, en espera de repuesto",
      createdAt: Timestamp.fromDate(new Date(2023, 1, 20)),
      updatedAt: Timestamp.now(),
      createdBy: "admin-001",
    },
    {
      id: "INV-004",
      name: "Escritorio de Oficina",
      description: "Escritorio ejecutivo de madera",
      category: "mobiliario",
      status: "en_uso",
      quantity: 15,
      location: "Oficinas Administrativas",
      building: "Edificio Administrativo",
      brand: "Ikea",
      purchaseDate: Timestamp.fromDate(new Date(2022, 8, 10)),
      purchasePrice: 180000,
      condition: "bueno",
      assignedTo: "Departamento Administrativo",
      createdAt: Timestamp.fromDate(new Date(2022, 8, 10)),
      updatedAt: Timestamp.now(),
      createdBy: "admin-001",
    },
    {
      id: "INV-005",
      name: "Computadora Dell OptiPlex",
      description: "PC de escritorio para laboratorios",
      category: "equipo_electronico",
      status: "en_uso",
      quantity: 30,
      location: "Laboratorio de Computación",
      building: "Edificio C",
      serialNumber: "DELL-2024-LAB",
      brand: "Dell",
      model: "OptiPlex 7090",
      purchaseDate: Timestamp.fromDate(new Date(2024, 2, 1)),
      purchasePrice: 900000,
      condition: "excelente",
      assignedTo: "Laboratorio de Computación",
      photos: [],
      createdAt: Timestamp.fromDate(new Date(2024, 2, 1)),
      updatedAt: Timestamp.now(),
      createdBy: "admin-001",
    },
  ];

  private mockStaff: StaffMember[] = [
    {
      id: "staff-001",
      name: "Pedro Martínez Valdez",
      email: "pedro.martinez@unibe.edu.do",
      specialization: "Electricidad",
      activeTickets: 2,
      completedTickets: 15,
      averageResolutionTime: 18, // hours
      photoURL: MOCK_USERS.staff1.photoURL,
    },
    {
      id: "staff-002",
      name: "José Ramírez Ortiz",
      email: "jose.ramirez@unibe.edu.do",
      specialization: "Plomería",
      activeTickets: 2,
      completedTickets: 12,
      averageResolutionTime: 24,
      photoURL: MOCK_USERS.staff2.photoURL,
    },
    {
      id: "staff-003",
      name: "Miguel López Herrera",
      email: "miguel.lopez@unibe.edu.do",
      specialization: "Aire Acondicionado",
      activeTickets: 1,
      completedTickets: 10,
      averageResolutionTime: 36,
      photoURL: MOCK_USERS.staff3.photoURL,
    },
  ];

  // ==================== TICKET METHODS ====================

  async getTickets(filters?: TicketFilters): Promise<Ticket[]> {
    await this.simulateDelay();

    let filtered = [...this.mockTickets];

    if (filters?.status) {
      filtered = filtered.filter((t) => filters.status!.includes(t.status));
    }

    if (filters?.category) {
      filtered = filtered.filter((t) => filters.category!.includes(t.category));
    }

    if (filters?.priority) {
      filtered = filtered.filter((t) => filters.priority!.includes(t.priority));
    }

    if (filters?.assignedTo) {
      filtered = filtered.filter((t) => t.assignedTo === filters.assignedTo);
    }

    if (filters?.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(term) ||
          t.description.toLowerCase().includes(term) ||
          t.location.toLowerCase().includes(term)
      );
    }

    // Sort by date (newest first) and by priority
    filtered.sort((a, b) => {
      const priorityOrder = { urgente: 0, alta: 1, media: 2, baja: 3 };
      const priorityDiff =
        priorityOrder[a.priority] - priorityOrder[b.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return b.createdAt.toMillis() - a.createdAt.toMillis();
    });

    return filtered;
  }

  async getTicketById(id: string): Promise<Ticket | null> {
    await this.simulateDelay();
    return this.mockTickets.find((t) => t.id === id) || null;
  }

  async getTicketsByStaff(staffId: string): Promise<Ticket[]> {
    await this.simulateDelay();
    return this.mockTickets.filter(
      (t) => t.assignedTo === staffId && t.status !== "completado"
    );
  }

  async getTicketStats(): Promise<TicketStats> {
    await this.simulateDelay();

    const stats: TicketStats = {
      total: this.mockTickets.length,
      pendiente: 0,
      asignado: 0,
      en_progreso: 0,
      completado: 0,
      cancelado: 0,
      averageResolutionTime: 24,
      highPriorityOpen: 0,
    };

    this.mockTickets.forEach((ticket) => {
      stats[ticket.status]++;
      if (
        (ticket.priority === "alta" || ticket.priority === "urgente") &&
        ticket.status !== "completado" &&
        ticket.status !== "cancelado"
      ) {
        stats.highPriorityOpen++;
      }
    });

    return stats;
  }

  async updateTicketStatus(
    ticketId: string,
    status: TicketStatus,
    comment?: string
  ): Promise<Ticket> {
    await this.simulateDelay();

    const ticket = this.mockTickets.find((t) => t.id === ticketId);
    if (!ticket) throw new Error("Ticket not found");

    ticket.status = status;
    ticket.updatedAt = Timestamp.now();

    if (status === "en_progreso" && !ticket.startedAt) {
      ticket.startedAt = Timestamp.now();
    }

    if (status === "completado") {
      ticket.completedAt = Timestamp.now();
    }

    if (comment) {
      ticket.comments.push({
        id: `cmt-${Date.now()}`,
        userId: "current-user",
        userName: "Usuario Actual",
        comment,
        createdAt: Timestamp.now(),
      });
    }

    return ticket;
  }

  // ==================== INVENTORY METHODS ====================

  async getInventory(): Promise<InventoryItem[]> {
    await this.simulateDelay();
    return [...this.mockInventory];
  }

  async getInventoryStats(): Promise<InventoryStats> {
    await this.simulateDelay();

    const stats: InventoryStats = {
      totalItems: this.mockInventory.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
      disponible: 0,
      en_uso: 0,
      mantenimiento: 0,
      baja: 0,
      totalValue: this.mockInventory.reduce(
        (sum, item) => sum + (item.purchasePrice || 0) * item.quantity,
        0
      ),
      byCategory: {
        equipo_electronico: 0,
        mobiliario: 0,
        herramientas: 0,
        suministros: 0,
        material_oficina: 0,
        equipos_laboratorio: 0,
        otros: 0,
      },
    };

    this.mockInventory.forEach((item) => {
      stats[item.status] += item.quantity;
      stats.byCategory[item.category] += item.quantity;
    });

    return stats;
  }

  // ==================== STAFF METHODS ====================

  async getStaffMembers(): Promise<StaffMember[]> {
    await this.simulateDelay();
    return [...this.mockStaff];
  }

  async getAvailableStaff(): Promise<StaffMember[]> {
    await this.simulateDelay();
    return this.mockStaff.filter((s) => s.activeTickets < 5); // Max 5 tickets per staff
  }

  // ==================== HELPERS ====================

  private simulateDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 300));
  }

  getCategoryLabel(category: TicketCategory): string {
    const labels: Record<TicketCategory, string> = {
      electricidad: "Electricidad",
      plomeria: "Plomería",
      aire_acondicionado: "Aire Acondicionado",
      mobiliario: "Mobiliario",
      limpieza: "Limpieza",
      tecnologia: "Tecnología",
      infraestructura: "Infraestructura",
      otros: "Otros",
    };
    return labels[category];
  }

  getStatusLabel(status: TicketStatus): string {
    const labels: Record<TicketStatus, string> = {
      pendiente: "Pendiente",
      asignado: "Asignado",
      en_progreso: "En Progreso",
      completado: "Completado",
      cancelado: "Cancelado",
    };
    return labels[status];
  }

  getPriorityLabel(priority: TicketPriority): string {
    const labels: Record<TicketPriority, string> = {
      baja: "Baja",
      media: "Media",
      alta: "Alta",
      urgente: "Urgente",
    };
    return labels[priority];
  }
}

export const AdministrationService = new AdministrationServiceClass();
