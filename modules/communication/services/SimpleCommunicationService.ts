/**
 * Simplified CommunicationService for quick dashboard implementation
 */

import { Timestamp } from "firebase/firestore";

export interface SimpleAnnouncement {
  id: string;
  title: string;
  content: string;
  category: string;
  priority: "baja" | "media" | "alta" | "urgente";
  authorName: string;
  isPinned: boolean;
  views: number;
  createdAt: Timestamp;
  expiresAt?: Timestamp;
}

export interface SimpleEvent {
  id: string;
  title: string;
  description: string;
  type: string;
  startDate: Timestamp;
  endDate: Timestamp;
  location: string;
  isVirtual: boolean;
  organizerName: string;
  maxAttendees?: number;
  registeredCount: number;
}

class SimpleCommunicationServiceClass {
  private mockAnnouncements: SimpleAnnouncement[] = [
    {
      id: "ANN-001",
      title: "Inicio del Periodo Académico Enero-Mayo 2026",
      content:
        "Les recordamos que el próximo lunes 12 de enero iniciará el periodo académico. Por favor, verifiquen sus horarios.",
      category: "Académico",
      priority: "alta",
      authorName: "Carlos Rodríguez",
      isPinned: true,
      views: 1245,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 1)),
      expiresAt: Timestamp.fromDate(new Date(2026, 0, 15)),
    },
    {
      id: "ANN-002",
      title: "Mantenimiento del Sistema - Sábado 9 de Noviembre",
      content:
        "El próximo sábado realizaremos mantenimiento programado. El portal estará inaccesible entre 8:00 AM y 12:00 PM.",
      category: "Sistema",
      priority: "alta",
      authorName: "Laura Fernández",
      isPinned: true,
      views: 856,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 4)),
      expiresAt: Timestamp.fromDate(new Date(2025, 10, 10)),
    },
    {
      id: "ANN-003",
      title: "Convocatoria: Beca de Excelencia Académica 2026",
      content:
        "La universidad abre convocatoria para la Beca de Excelencia Académica. Estudiantes con índice superior a 3.5 pueden aplicar.",
      category: "Becas",
      priority: "alta",
      authorName: "Carlos Rodríguez",
      isPinned: false,
      views: 423,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 2)),
      expiresAt: Timestamp.fromDate(new Date(2025, 10, 30)),
    },
    {
      id: "ANN-004",
      title: "Taller: Desarrollo Web con React - Inscripciones Abiertas",
      content:
        "El departamento de Ingeniería ofrece un taller gratuito de React. Cupos limitados.",
      category: "Eventos",
      priority: "media",
      authorName: "Dra. María García",
      isPinned: false,
      views: 267,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 5)),
      expiresAt: Timestamp.fromDate(new Date(2025, 10, 20)),
    },
    {
      id: "ANN-005",
      title: "Horario Especial de Biblioteca - Semana de Exámenes",
      content:
        "Durante la semana de exámenes, la biblioteca extenderá su horario hasta las 10:00 PM.",
      category: "General",
      priority: "media",
      authorName: "Carlos Rodríguez",
      isPinned: false,
      views: 534,
      createdAt: Timestamp.fromDate(new Date(2025, 10, 10)),
      expiresAt: Timestamp.fromDate(new Date(2025, 10, 23)),
    },
  ];

  private mockEvents: SimpleEvent[] = [
    {
      id: "EVT-001",
      title: "Feria de Ciencias 2025",
      description:
        "Evento anual donde estudiantes presentan proyectos de investigación científica.",
      type: "Conferencia",
      startDate: Timestamp.fromDate(new Date(2025, 10, 20, 9, 0)),
      endDate: Timestamp.fromDate(new Date(2025, 10, 20, 17, 0)),
      location: "Auditorio Principal",
      isVirtual: false,
      organizerName: "Carlos Rodríguez",
      maxAttendees: 300,
      registeredCount: 156,
    },
    {
      id: "EVT-002",
      title: "Webinar: Inteligencia Artificial en la Medicina",
      description:
        "Conferencia virtual sobre las aplicaciones actuales y futuras de la IA en el campo médico.",
      type: "Webinar",
      startDate: Timestamp.fromDate(new Date(2025, 10, 15, 14, 0)),
      endDate: Timestamp.fromDate(new Date(2025, 10, 15, 16, 0)),
      location: "Virtual - meet.unibe.edu.do",
      isVirtual: true,
      organizerName: "Dr. Roberto Sánchez",
      maxAttendees: 500,
      registeredCount: 342,
    },
    {
      id: "EVT-003",
      title: "Torneo Deportivo Inter-Facultades",
      description:
        "Competencia deportiva entre las diferentes facultades. Incluye fútbol, baloncesto y volleyball.",
      type: "Deportivo",
      startDate: Timestamp.fromDate(new Date(2025, 10, 25, 8, 0)),
      endDate: Timestamp.fromDate(new Date(2025, 10, 27, 18, 0)),
      location: "Complejo Deportivo UNIBE",
      isVirtual: false,
      organizerName: "Pedro Martínez",
      maxAttendees: 1000,
      registeredCount: 487,
    },
  ];

  async getAnnouncements(): Promise<SimpleAnnouncement[]> {
    await this.simulateDelay();
    return [...this.mockAnnouncements].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.createdAt.toMillis() - a.createdAt.toMillis();
    });
  }

  async getEvents(): Promise<SimpleEvent[]> {
    await this.simulateDelay();
    return [...this.mockEvents].sort(
      (a, b) => a.startDate.toMillis() - b.startDate.toMillis()
    );
  }

  async getStats() {
    await this.simulateDelay();
    return {
      totalAnnouncements: this.mockAnnouncements.length,
      totalEvents: this.mockEvents.length,
      pinnedAnnouncements: this.mockAnnouncements.filter((a) => a.isPinned)
        .length,
      upcomingEvents: this.mockEvents.filter(
        (e) => e.startDate.toMillis() > Date.now()
      ).length,
    };
  }

  private simulateDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 300));
  }
}

export const SimpleCommunicationService = new SimpleCommunicationServiceClass();
