/**
 * NotificationService - Push notification management for Unibe noPay
 * Handles Firebase Cloud Messaging (FCM) and notification delivery
 *
 * @module NotificationService
 */

import { Timestamp } from "firebase/firestore";
import { FirestoreService } from "./FirestoreService";
import { UserRole } from "./AuthService";

/**
 * Notification types
 */
export type NotificationType =
  | "academic"
  | "administrative"
  | "communication"
  | "event"
  | "lost-found"
  | "system";

/**
 * Notification priority
 */
export type NotificationPriority = "low" | "medium" | "high" | "urgent";

/**
 * Notification interface
 */
export interface Notification {
  id?: string;
  title: string;
  body: string;
  type: NotificationType;
  priority: NotificationPriority;
  targetRoles?: UserRole[]; // Roles that should receive this notification
  targetUsers?: string[]; // Specific user IDs
  imageUrl?: string;
  actionUrl?: string; // URL to navigate when notification is clicked
  data?: Record<string, any>; // Additional custom data
  read: boolean;
  sentAt: Timestamp;
  expiresAt?: Timestamp;
  createdBy: string;
  createdAt: Timestamp;
}

/**
 * User notification subscription
 */
export interface NotificationSubscription {
  userId: string;
  token: string; // FCM token
  device: string; // Device type: web, ios, android
  enabled: boolean;
  preferences: {
    academic: boolean;
    administrative: boolean;
    communication: boolean;
    event: boolean;
    lostFound: boolean;
    system: boolean;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

class NotificationServiceClass {
  private static instance: NotificationServiceClass;
  private readonly NOTIFICATIONS_COLLECTION = "notifications";
  private readonly SUBSCRIPTIONS_COLLECTION = "notification_subscriptions";

  private constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): NotificationServiceClass {
    if (!NotificationServiceClass.instance) {
      NotificationServiceClass.instance = new NotificationServiceClass();
    }
    return NotificationServiceClass.instance;
  }

  /**
   * Request notification permission (browser)
   */
  async requestPermission(): Promise<boolean> {
    if (!("Notification" in window)) {
      console.warn("This browser does not support notifications");
      return false;
    }

    try {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    } catch (error) {
      console.error("Error requesting notification permission:", error);
      return false;
    }
  }

  /**
   * Subscribe user to notifications
   */
  async subscribeUser(
    userId: string,
    token: string,
    device: string = "web"
  ): Promise<void> {
    const subscription: Omit<NotificationSubscription, "id"> = {
      userId,
      token,
      device,
      enabled: true,
      preferences: {
        academic: true,
        administrative: true,
        communication: true,
        event: true,
        lostFound: true,
        system: true,
      },
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    await FirestoreService.createWithId(
      this.SUBSCRIPTIONS_COLLECTION,
      `${userId}_${device}`,
      subscription
    );
  }

  /**
   * Unsubscribe user from notifications
   */
  async unsubscribeUser(userId: string, device: string = "web"): Promise<void> {
    await FirestoreService.delete(
      this.SUBSCRIPTIONS_COLLECTION,
      `${userId}_${device}`
    );
  }

  /**
   * Update notification preferences
   */
  async updatePreferences(
    userId: string,
    preferences: Partial<NotificationSubscription["preferences"]>,
    device: string = "web"
  ): Promise<void> {
    const subscriptionId = `${userId}_${device}`;
    const subscription =
      await FirestoreService.getById<NotificationSubscription>(
        this.SUBSCRIPTIONS_COLLECTION,
        subscriptionId
      );

    if (subscription) {
      await FirestoreService.update(
        this.SUBSCRIPTIONS_COLLECTION,
        subscriptionId,
        {
          preferences: {
            ...subscription.preferences,
            ...preferences,
          },
        }
      );
    }
  }

  /**
   * Create and send a notification
   */
  async sendNotification(
    notification: Omit<Notification, "id" | "createdAt" | "sentAt" | "read">
  ): Promise<string> {
    const notificationData: Omit<Notification, "id"> = {
      ...notification,
      read: false,
      sentAt: Timestamp.now(),
      createdAt: Timestamp.now(),
    };

    const notificationId = await FirestoreService.create(
      this.NOTIFICATIONS_COLLECTION,
      notificationData
    );

    // In a real implementation, this would trigger FCM to send push notifications
    // For now, we'll just store it in Firestore
    await this.sendPushNotification(notificationData, notificationId);

    return notificationId;
  }

  /**
   * Send push notification via FCM (mock implementation)
   */
  private async sendPushNotification(
    notification: Omit<Notification, "id">,
    notificationId: string
  ): Promise<void> {
    // This would call Firebase Cloud Functions to send FCM notifications
    // For now, it's a mock implementation
    console.log("Sending push notification:", {
      id: notificationId,
      title: notification.title,
      body: notification.body,
      targetRoles: notification.targetRoles,
      targetUsers: notification.targetUsers,
    });

    // In production, this would be:
    // await fetch('/api/send-notification', {
    //   method: 'POST',
    //   body: JSON.stringify({ notification, notificationId })
    // });
  }

  /**
   * Send notification to specific users
   */
  async sendToUsers(
    userIds: string[],
    title: string,
    body: string,
    type: NotificationType,
    options?: {
      priority?: NotificationPriority;
      imageUrl?: string;
      actionUrl?: string;
      data?: Record<string, any>;
    }
  ): Promise<string> {
    return this.sendNotification({
      title,
      body,
      type,
      priority: options?.priority || "medium",
      targetUsers: userIds,
      imageUrl: options?.imageUrl,
      actionUrl: options?.actionUrl,
      data: options?.data,
      createdBy: "system",
    });
  }

  /**
   * Send notification to specific roles
   */
  async sendToRoles(
    roles: UserRole[],
    title: string,
    body: string,
    type: NotificationType,
    options?: {
      priority?: NotificationPriority;
      imageUrl?: string;
      actionUrl?: string;
      data?: Record<string, any>;
    }
  ): Promise<string> {
    return this.sendNotification({
      title,
      body,
      type,
      priority: options?.priority || "medium",
      targetRoles: roles,
      imageUrl: options?.imageUrl,
      actionUrl: options?.actionUrl,
      data: options?.data,
      createdBy: "system",
    });
  }

  /**
   * Get notifications for a user
   */
  async getUserNotifications(
    userId: string,
    userRole: UserRole,
    unreadOnly: boolean = false
  ): Promise<Notification[]> {
    const whereConditions: any[] = [];

    if (unreadOnly) {
      whereConditions.push({
        field: "read",
        operator: "==",
        value: false,
      });
    }

    const allNotifications = await FirestoreService.getAll<Notification>(
      this.NOTIFICATIONS_COLLECTION,
      {
        whereConditions:
          whereConditions.length > 0 ? whereConditions : undefined,
        orderByField: "sentAt",
        orderDirection: "desc",
        limitCount: 50,
      }
    );

    // Filter notifications by target users and roles
    return allNotifications.filter((notification) => {
      const isTargetUser =
        !notification.targetUsers ||
        notification.targetUsers.length === 0 ||
        notification.targetUsers.includes(userId);

      const isTargetRole =
        !notification.targetRoles ||
        notification.targetRoles.length === 0 ||
        notification.targetRoles.includes(userRole);

      return isTargetUser && isTargetRole;
    });
  }

  /**
   * Mark notification as read
   */
  async markAsRead(notificationId: string): Promise<void> {
    await FirestoreService.update(
      this.NOTIFICATIONS_COLLECTION,
      notificationId,
      {
        read: true,
      }
    );
  }

  /**
   * Mark all notifications as read for a user
   */
  async markAllAsRead(userId: string, userRole: UserRole): Promise<void> {
    const notifications = await this.getUserNotifications(
      userId,
      userRole,
      true
    );

    const operations = notifications.map((notification) => ({
      type: "update" as const,
      collectionName: this.NOTIFICATIONS_COLLECTION,
      documentId: notification.id,
      data: { read: true },
    }));

    if (operations.length > 0) {
      await FirestoreService.batchWrite(operations);
    }
  }

  /**
   * Delete a notification
   */
  async deleteNotification(notificationId: string): Promise<void> {
    await FirestoreService.delete(
      this.NOTIFICATIONS_COLLECTION,
      notificationId
    );
  }

  /**
   * Get unread notification count
   */
  async getUnreadCount(userId: string, userRole: UserRole): Promise<number> {
    const unreadNotifications = await this.getUserNotifications(
      userId,
      userRole,
      true
    );
    return unreadNotifications.length;
  }

  /**
   * Clean up expired notifications
   */
  async cleanupExpired(): Promise<void> {
    const now = Timestamp.now();
    const allNotifications = await FirestoreService.getAll<Notification>(
      this.NOTIFICATIONS_COLLECTION
    );

    const expiredNotifications = allNotifications.filter(
      (notification) =>
        notification.expiresAt &&
        notification.expiresAt.toMillis() < now.toMillis()
    );

    const operations = expiredNotifications.map((notification) => ({
      type: "delete" as const,
      collectionName: this.NOTIFICATIONS_COLLECTION,
      documentId: notification.id!,
    }));

    if (operations.length > 0) {
      await FirestoreService.batchWrite(operations);
    }
  }

  /**
   * Show browser notification (for immediate display)
   */
  showBrowserNotification(
    title: string,
    body: string,
    options?: {
      icon?: string;
      badge?: string;
      tag?: string;
      requireInteraction?: boolean;
    }
  ): void {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, {
        body,
        icon: options?.icon || "/images/logo-no-bg.png",
        badge: options?.badge,
        tag: options?.tag,
        requireInteraction: options?.requireInteraction || false,
      });
    }
  }
}

export const NotificationService = NotificationServiceClass.getInstance();
