/**
 * Types for Administration Module
 * Handles maintenance tickets, inventory, and administrative requests
 */

import { Timestamp } from "firebase/firestore";

// ==================== TICKETS ====================

export type TicketStatus =
  | "pendiente"
  | "asignado"
  | "en_progreso"
  | "completado"
  | "cancelado";

export type TicketPriority = "baja" | "media" | "alta" | "urgente";

export type TicketCategory =
  | "electricidad"
  | "plomeria"
  | "aire_acondicionado"
  | "mobiliario"
  | "limpieza"
  | "tecnologia"
  | "infraestructura"
  | "otros";

export interface TicketPhoto {
  id: string;
  url: string;
  caption?: string;
  uploadedAt: Timestamp;
  uploadedBy: string;
}

export interface TicketComment {
  id: string;
  userId: string;
  userName: string;
  comment: string;
  createdAt: Timestamp;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  location: string; // Building/room location
  floor?: string;
  reportedBy: string; // User ID who reported
  reporterName: string;
  reporterEmail: string;
  assignedTo?: string; // Staff user ID
  assigneeName?: string;
  photos: TicketPhoto[];
  comments: TicketComment[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
  assignedAt?: Timestamp;
  startedAt?: Timestamp;
  completedAt?: Timestamp;
  estimatedCompletion?: Timestamp;
}

export interface TicketStats {
  total: number;
  pendiente: number;
  asignado: number;
  en_progreso: number;
  completado: number;
  cancelado: number;
  averageResolutionTime: number; // in hours
  highPriorityOpen: number;
}

// ==================== INVENTORY ====================

export type InventoryCategory =
  | "equipo_electronico"
  | "mobiliario"
  | "herramientas"
  | "suministros"
  | "material_oficina"
  | "equipos_laboratorio"
  | "otros";

export type InventoryStatus =
  | "disponible"
  | "en_uso"
  | "mantenimiento"
  | "baja";

export interface InventoryItem {
  id: string;
  name: string;
  description?: string;
  category: InventoryCategory;
  status: InventoryStatus;
  quantity: number;
  location: string;
  building?: string;
  room?: string;
  serialNumber?: string;
  brand?: string;
  model?: string;
  purchaseDate?: Timestamp;
  purchasePrice?: number;
  condition?: "excelente" | "bueno" | "regular" | "malo";
  lastMaintenanceDate?: Timestamp;
  nextMaintenanceDate?: Timestamp;
  assignedTo?: string; // User or department
  photos?: string[];
  notes?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
}

export interface InventoryStats {
  totalItems: number;
  disponible: number;
  en_uso: number;
  mantenimiento: number;
  baja: number;
  totalValue: number;
  byCategory: Record<InventoryCategory, number>;
}

// ==================== ADMINISTRATIVE REQUESTS ====================

export type RequestType =
  | "certificado"
  | "constancia"
  | "permiso"
  | "solicitud_espacio"
  | "solicitud_equipo"
  | "reclamo"
  | "sugerencia"
  | "otros";

export type RequestStatus =
  | "pendiente"
  | "en_revision"
  | "aprobado"
  | "rechazado"
  | "completado";

export interface AdministrativeRequest {
  id: string;
  type: RequestType;
  title: string;
  description: string;
  status: RequestStatus;
  requestedBy: string;
  requesterName: string;
  requesterEmail: string;
  reviewedBy?: string;
  reviewerName?: string;
  attachments?: string[];
  response?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  reviewedAt?: Timestamp;
  completedAt?: Timestamp;
}

// ==================== FILTERS ====================

export interface TicketFilters {
  status?: TicketStatus[];
  category?: TicketCategory[];
  priority?: TicketPriority[];
  assignedTo?: string;
  dateFrom?: Date;
  dateTo?: Date;
  searchTerm?: string;
}

export interface InventoryFilters {
  category?: InventoryCategory[];
  status?: InventoryStatus[];
  location?: string;
  searchTerm?: string;
}

// ==================== STAFF ASSIGNMENT ====================

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  specialization?: string;
  activeTickets: number;
  completedTickets: number;
  averageResolutionTime: number;
  photoURL?: string;
}
