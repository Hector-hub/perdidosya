/**
 * CommunicationService - Mock service for communication module
 * Handles announcements, events, and notifications
 */

import {
  Announcement,
  AnnouncementCategory,
  Event,
  EventType,
  Notification,
} from "../types";
import { Timestamp } from "firebase/firestore";

class CommunicationServiceClass {
  // ==================== MOCK DATA ====================

  private mockAnnouncements: Announcement[] = [
    {
      id: "ANN-001",
      title: "Inicio del Periodo Académico Enero-Mayo 2026",
      content:
        "Les recordamos que el próximo lunes 12 de enero iniciará el periodo académico Enero-Mayo 2026. Por favor, verifiquen sus horarios en el portal estudiantil.",
      category: "academico",
      priority: "high",
      author: {
        id: "admin-001",
        name: "Carlos Rodríguez",
        role: "admin",
      },
      targetAudience: {
        roles: ["student", "teacher"],
      },
      isActive: true,
      isPinned: true,
      views: 1245,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 1)),
      updatedAt: Timestamp.now(),
      expiresAt: Timestamp.fromDate(new Date(2026, 0, 15)),
    },
    {
      id: "ANN-002",
      title: "Mantenimiento del Sistema - Sábado 9 de Noviembre",
      content:
        "El próximo sábado 9 de noviembre realizaremos mantenimiento programado al sistema. El portal estará inaccesible entre 8:00 AM y 12:00 PM.",
      category: "sistema",
      priority: "high",
      author: {
        id: "admin-002",
        name: "Laura Fernández",
        role: "admin",
      },
      targetAudience: {
        roles: ["student", "teacher", "admin", "staff"],
      },
      isActive: true,
      isPinned: true,
      views: 856,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 4)),
      updatedAt: Timestamp.now(),
      expiresAt: Timestamp.fromDate(new Date(2025, 10, 10)),
    },
    {
      id: "ANN-003",
      title: "Convocatoria: Beca de Excelencia Académica 2026",
      content:
        "La universidad abre convocatoria para la Beca de Excelencia Académica. Estudiantes con índice superior a 3.5 pueden aplicar hasta el 30 de noviembre.",
      category: "becas",
      priority: "high",
      author: {
        id: "admin-001",
        name: "Carlos Rodríguez",
        role: "admin",
      },
      targetAudience: {
        roles: ["student"],
      },
      attachments: [
        {
          name: "Formulario_Beca_2026.pdf",
          url: "/documents/beca_2026.pdf",
          type: "application/pdf",
          size: 245600,
        },
      ],
      isActive: true,
      isPinned: false,
      views: 423,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 2)),
      updatedAt: Timestamp.now(),
      expiresAt: Timestamp.fromDate(new Date(2025, 10, 30)),
    },
    {
      id: "ANN-004",
      title: "Taller: Desarrollo Web con React - Inscripciones Abiertas",
      content:
        "El departamento de Ingeniería ofrece un taller gratuito de React. Cupos limitados. Inscripciones abiertas hasta el 15 de noviembre.",
      category: "eventos",
      priority: "medium",
      author: {
        id: "teacher-001",
        name: "Dra. María García",
        role: "teacher",
      },
      targetAudience: {
        roles: ["student"],
        departments: ["Ingeniería"],
      },
      isActive: true,
      isPinned: false,
      views: 267,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 5)),
      updatedAt: Timestamp.now(),
      expiresAt: Timestamp.fromDate(new Date(2025, 10, 20)),
    },
    {
      id: "ANN-005",
      title: "Horario Especial de Biblioteca - Semana de Exámenes",
      content:
        "Durante la semana de exámenes (18-22 nov), la biblioteca extenderá su horario hasta las 10:00 PM de lunes a viernes y hasta las 6:00 PM los sábados.",
      category: "biblioteca",
      priority: "medium",
      author: {
        id: "admin-001",
        name: "Carlos Rodríguez",
        role: "admin",
      },
      targetAudience: {
        roles: ["student", "teacher"],
      },
      isActive: true,
      isPinned: false,
      views: 534,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 10)),
      updatedAt: Timestamp.now(),
      expiresAt: Timestamp.fromDate(new Date(2025, 10, 23)),
    },
  ];

  private mockEvents: Event[] = [
    {
      id: "EVT-001",
      title: "Feria de Ciencias 2025",
      description:
        "Evento anual donde estudiantes presentan proyectos de investigación científica. Premios para los mejores proyectos.",
      type: "conferencia",
      startDate: Timestamp.fromDate(new Date(2025, 10, 20, 9, 0)),
      endDate: Timestamp.fromDate(new Date(2025, 10, 20, 17, 0)),
      location: "Auditorio Principal",
      isVirtual: false,
      organizer: {
        id: "admin-001",
        name: "Carlos Rodríguez",
        department: "Administración",
      },
      maxAttendees: 300,
      registeredCount: 156,
      registrationDeadline: Timestamp.fromDate(new Date(2025, 10, 18)),
      isPublic: true,
      targetRoles: ["student", "teacher"],
      status: "upcoming",
      createdAt: Timestamp.fromDate(new Date(2025, 9, 15)),
      updatedAt: Timestamp.now(),
    },
    {
      id: "EVT-002",
      title: "Webinar: Inteligencia Artificial en la Medicina",
      description:
        "Conferencia virtual sobre las aplicaciones actuales y futuras de la IA en el campo médico.",
      type: "seminario",
      startDate: Timestamp.fromDate(new Date(2025, 10, 15, 14, 0)),
      endDate: Timestamp.fromDate(new Date(2025, 10, 15, 16, 0)),
      isVirtual: true,
      virtualLink: "https://meet.unibe.edu.do/ai-medicina",
      organizer: {
        id: "teacher-002",
        name: "Dr. Roberto Sánchez",
        department: "Ciencias de la Salud",
      },
      maxAttendees: 500,
      registeredCount: 342,
      registrationDeadline: Timestamp.fromDate(new Date(2025, 10, 14)),
      isPublic: true,
      targetRoles: ["student", "teacher"],
      targetDepartments: ["Ciencias de la Salud"],
      status: "upcoming",
      createdAt: Timestamp.fromDate(new Date(2025, 9, 20)),
      updatedAt: Timestamp.now(),
    },
    {
      id: "EVT-003",
      title: "Torneo Deportivo Inter-Facultades",
      description:
        "Competencia deportiva entre las diferentes facultades. Incluye fútbol, baloncesto y volleyball.",
      type: "social",
      startDate: Timestamp.fromDate(new Date(2025, 10, 25, 8, 0)),
      endDate: Timestamp.fromDate(new Date(2025, 10, 27, 18, 0)),
      location: "Complejo Deportivo UNIBE",
      isVirtual: false,
      organizer: {
        id: "staff-001",
        name: "Pedro Martínez",
        department: "Deportes",
      },
      maxAttendees: 1000,
      registeredCount: 487,
      registrationDeadline: Timestamp.fromDate(new Date(2025, 10, 22)),
      isPublic: true,
      targetRoles: ["student"],
      status: "upcoming",
      createdAt: Timestamp.fromDate(new Date(2025, 9, 10)),
      updatedAt: Timestamp.now(),
    },
    {
      id: "EVT-004",
      title: "Reunión de Coordinadores Académicos",
      description:
        "Reunión mensual para coordinación de actividades académicas del periodo.",
      type: "reunion",
      startDate: Timestamp.fromDate(new Date(2025, 10, 12, 10, 0)),
      endDate: Timestamp.fromDate(new Date(2025, 10, 12, 12, 0)),
      location: "Sala de Juntas, Edificio Administrativo",
      isVirtual: false,
      organizer: {
        id: "admin-001",
        name: "Carlos Rodríguez",
        department: "Administración",
      },
      isPublic: false,
      targetRoles: ["admin", "teacher"],
      status: "upcoming",
      createdAt: Timestamp.fromDate(new Date(2025, 10, 1)),
      updatedAt: Timestamp.now(),
    },
  ];

  // ==================== ANNOUNCEMENT METHODS ====================

  async getAnnouncements(
    category?: AnnouncementCategory,
    role?: string
  ): Promise<Announcement[]> {
    await this.simulateDelay();

    let filtered = [...this.mockAnnouncements];

    if (category) {
      filtered = filtered.filter((a) => a.category === category);
    }

    if (role) {
      filtered = filtered.filter(
        (a) =>
          !a.targetAudience.roles ||
          a.targetAudience.roles.includes(role as any)
      );
    }

    // Sort by pinned first, then by date
    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.createdAt.toMillis() - a.createdAt.toMillis();
    });
  }

  async getAnnouncementById(id: string): Promise<Announcement | null> {
    await this.simulateDelay();
    return this.mockAnnouncements.find((a) => a.id === id) || null;
  }

  async createAnnouncement(
    announcement: Omit<Announcement, "id" | "views" | "createdAt" | "updatedAt">
  ): Promise<Announcement> {
    await this.simulateDelay();

    const newAnnouncement: Announcement = {
      ...announcement,
      id: `ANN-${String(this.mockAnnouncements.length + 1).padStart(3, "0")}`,
      views: 0,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    this.mockAnnouncements.unshift(newAnnouncement);
    return newAnnouncement;
  }

  // ==================== EVENT METHODS ====================

  async getEvents(type?: EventType, upcoming?: boolean): Promise<Event[]> {
    await this.simulateDelay();

    let filtered = [...this.mockEvents];

    if (type) {
      filtered = filtered.filter((e) => e.type === type);
    }

    if (upcoming !== undefined) {
      const now = Timestamp.now();
      filtered = filtered.filter((e) =>
        upcoming
          ? e.startDate.toMillis() > now.toMillis()
          : e.startDate.toMillis() <= now.toMillis()
      );
    }

    return filtered.sort(
      (a, b) => a.startDate.toMillis() - b.startDate.toMillis()
    );
  }

  async getEventById(id: string): Promise<Event | null> {
    await this.simulateDelay();
    return this.mockEvents.find((e) => e.id === id) || null;
  }

  async registerForEvent(eventId: string, userId: string): Promise<boolean> {
    await this.simulateDelay();

    const event = this.mockEvents.find((e) => e.id === eventId);
    if (!event) return false;

    if (event.maxAttendees && event.registeredCount >= event.maxAttendees) {
      return false;
    }

    event.registeredCount++;
    event.updatedAt = Timestamp.now();
    return true;
  }

  // ==================== NOTIFICATION METHODS ====================

  async getNotifications(userId: string): Promise<Notification[]> {
    await this.simulateDelay();

    // Generate mock notifications based on user
    const mockNotifications: Notification[] = [
      {
        id: "NOT-001",
        userId,
        type: "announcement",
        title: "Nuevo aviso publicado",
        message: "Se ha publicado un nuevo aviso importante",
        isRead: false,
        priority: "high",
        createdAt: Timestamp.fromDate(new Date(2025, 10, 5, 10, 30)),
        relatedId: "ANN-001",
      },
      {
        id: "NOT-002",
        userId,
        type: "event",
        title: "Recordatorio de evento",
        message: "La Feria de Ciencias es mañana a las 9:00 AM",
        isRead: false,
        priority: "medium",
        createdAt: Timestamp.fromDate(new Date(2025, 10, 19, 8, 0)),
        relatedId: "EVT-001",
      },
      {
        id: "NOT-003",
        userId,
        type: "system",
        title: "Mantenimiento programado",
        message: "El sistema estará en mantenimiento este sábado",
        isRead: true,
        priority: "medium",
        createdAt: Timestamp.fromDate(new Date(2025, 10, 4, 15, 0)),
        relatedId: "ANN-002",
      },
    ];

    return mockNotifications.sort(
      (a, b) => b.createdAt.toMillis() - a.createdAt.toMillis()
    );
  }

  async markAsRead(notificationId: string): Promise<boolean> {
    await this.simulateDelay();
    // In a real app, this would update the database
    return true;
  }

  async markAllAsRead(userId: string): Promise<boolean> {
    await this.simulateDelay();
    // In a real app, this would update all notifications for the user
    return true;
  }

  // ==================== HELPERS ====================

  private simulateDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 300));
  }

  getCategoryLabel(category: AnnouncementCategory): string {
    const labels: Record<AnnouncementCategory, string> = {
      academico: "Académico",
      eventos: "Eventos",
      becas: "Becas y Ayudas",
      deportes: "Deportes",
      biblioteca: "Biblioteca",
      sistema: "Sistema",
      otros: "Otros",
    };
    return labels[category];
  }

  getEventTypeLabel(type: EventType): string {
    const labels: Record<EventType, string> = {
      conferencia: "Conferencia",
      seminario: "Seminario",
      taller: "Taller",
      webinar: "Webinar",
      reunion: "Reunión",
      social: "Evento Social",
      deportivo: "Evento Deportivo",
      otros: "Otros",
    };
    return labels[type];
  }
}

export const CommunicationService = new CommunicationServiceClass();
