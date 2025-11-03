/**
 * Shared Services - Export all shared services for Unibe noPay
 *
 * @module services/shared
 */

export {
  AuthService,
  type UserRole,
  type UnibeuserProfile,
  type AuthState,
} from "./AuthService";
export {
  FirestoreService,
  type FirestoreDocument,
  type QueryOptions,
  type PaginationOptions,
} from "./FirestoreService";
export {
  NotificationService,
  type Notification,
  type NotificationType,
  type NotificationPriority,
  type NotificationSubscription,
} from "./NotificationService";
export {
  StorageService,
  type UploadOptions,
  type FileMetadata,
  type UploadProgressCallback,
} from "./StorageService";
