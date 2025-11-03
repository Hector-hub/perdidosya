/**
 * Types for Communication Module
 * Handles announcements, events, and notifications
 */

import { Timestamp } from "firebase/firestore";
import { UserRole } from "@/services/shared/AuthService";

// ==================== ANNOUNCEMENTS ====================

export type AnnouncementCategory =
  | "academico"
  | "administrativo"
  | "deportivo"
  | "cultural"
  | "evento"
  | "urgente"
  | "general";

export type AnnouncementPriority = "baja" | "media" | "alta" | "urgente";

export interface AnnouncementTarget {
  roles?: UserRole[]; // Roles que pueden ver (student, teacher, etc.)
  departments?: string[]; // Departamentos específicos
  careers?: string[]; // Carreras específicas
  semesters?: number[]; // Semestres específicos
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  summary?: string; // Short preview
  category: AnnouncementCategory;
  priority: AnnouncementPriority;
  target: AnnouncementTarget;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  imageUrl?: string;
  attachments?: AnnouncementAttachment[];
  isPinned: boolean;
  isPublished: boolean;
  views: number;
  reactions?: AnnouncementReactions;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  publishedAt?: Timestamp;
  expiresAt?: Timestamp;
}

export interface AnnouncementAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface AnnouncementReactions {
  likes: number;
  helpful: number;
  important: number;
}

export interface UserAnnouncementInteraction {
  announcementId: string;
  userId: string;
  isRead: boolean;
  readAt?: Timestamp;
  reaction?: "like" | "helpful" | "important";
}

// ==================== EVENTS ====================

export type EventType =
  | "conferencia"
  | "seminario"
  | "taller"
  | "deportivo"
  | "cultural"
  | "feria"
  | "examen"
  | "reunion"
  | "otros";

export type EventStatus =
  | "programado"
  | "en_curso"
  | "completado"
  | "cancelado";

export interface EventLocation {
  building?: string;
  room?: string;
  address?: string;
  isVirtual: boolean;
  virtualLink?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: EventType;
  status: EventStatus;
  startDate: Timestamp;
  endDate: Timestamp;
  location: EventLocation;
  organizerId: string;
  organizerName: string;
  maxAttendees?: number;
  currentAttendees: number;
  registrationRequired: boolean;
  registrationDeadline?: Timestamp;
  target: AnnouncementTarget;
  imageUrl?: string;
  tags?: string[];
  attendees?: string[]; // User IDs
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface EventRegistration {
  eventId: string;
  userId: string;
  userName: string;
  userEmail: string;
  registeredAt: Timestamp;
  attended?: boolean;
  checkedInAt?: Timestamp;
}

// ==================== NOTIFICATIONS ====================

export type NotificationType =
  | "announcement"
  | "event"
  | "academic"
  | "administrative"
  | "perdidosya"
  | "system";

export type NotificationPriority = "low" | "medium" | "high" | "urgent";

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  isRead: boolean;
  actionUrl?: string;
  actionLabel?: string;
  imageUrl?: string;
  data?: Record<string, any>; // Extra data for specific notification types
  createdAt: Timestamp;
  readAt?: Timestamp;
  expiresAt?: Timestamp;
}

export interface NotificationPreferences {
  userId: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  categories: {
    academico: boolean;
    administrativo: boolean;
    deportivo: boolean;
    cultural: boolean;
    evento: boolean;
    urgente: boolean;
    general: boolean;
  };
  updatedAt: Timestamp;
}

// ==================== FILTERS ====================

export interface AnnouncementFilters {
  category?: AnnouncementCategory[];
  priority?: AnnouncementPriority[];
  authorRole?: UserRole[];
  dateFrom?: Date;
  dateTo?: Date;
  searchTerm?: string;
  onlyUnread?: boolean;
  onlyPinned?: boolean;
}

export interface EventFilters {
  type?: EventType[];
  status?: EventStatus[];
  dateFrom?: Date;
  dateTo?: Date;
  searchTerm?: string;
  onlyRegistered?: boolean;
  hasSpace?: boolean;
}

// ==================== STATS ====================

export interface CommunicationStats {
  totalAnnouncements: number;
  activeAnnouncements: number;
  totalEvents: number;
  upcomingEvents: number;
  totalNotifications: number;
  unreadNotifications: number;
  averageReadRate: number;
  byCategory: Record<AnnouncementCategory, number>;
}

// ==================== FEED ====================

export interface FeedItem {
  id: string;
  type: "announcement" | "event";
  title: string;
  summary: string;
  category: AnnouncementCategory | EventType;
  priority: AnnouncementPriority;
  authorName: string;
  createdAt: Timestamp;
  imageUrl?: string;
  actionUrl: string;
  isNew: boolean; // Less than 24 hours
  isPinned?: boolean;
}
