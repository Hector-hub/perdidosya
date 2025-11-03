/**
 * Mock Authentication Service
 * Simulates Firebase authentication without actually connecting to Firebase
 * Uses localStorage to persist auth state
 */

import { UnibeuserProfile } from "@/services/shared/AuthService";
import { MOCK_CREDENTIALS, getMockUserByEmail } from "./mock-users";

const AUTH_STORAGE_KEY = "unibe_mock_auth";
const SESSION_TIMEOUT = 24 * 60 * 60 * 1000; // 24 hours

interface MockAuthSession {
  user: UnibeuserProfile;
  email: string;
  timestamp: number;
}

class MockAuthServiceClass {
  private listeners: Array<(user: UnibeuserProfile | null) => void> = [];
  private currentUser: UnibeuserProfile | null = null;

  constructor() {
    // Check for existing session on initialization
    this.loadSession();
  }

  /**
   * Load session from localStorage
   */
  private loadSession(): void {
    if (typeof window === "undefined") return;

    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!stored) return;

      const session: MockAuthSession = JSON.parse(stored);

      // Check if session is still valid
      const now = Date.now();
      if (now - session.timestamp > SESSION_TIMEOUT) {
        this.clearSession();
        return;
      }

      // Restore user
      this.currentUser = session.user;
      this.notifyListeners(this.currentUser);
    } catch (error) {
      console.error("Error loading mock auth session:", error);
      this.clearSession();
    }
  }

  /**
   * Save session to localStorage
   */
  private saveSession(user: UnibeuserProfile, email: string): void {
    if (typeof window === "undefined") return;

    const session: MockAuthSession = {
      user,
      email,
      timestamp: Date.now(),
    };

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  }

  /**
   * Clear session from localStorage
   */
  private clearSession(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  /**
   * Notify all listeners of auth state change
   */
  private notifyListeners(user: UnibeuserProfile | null): void {
    this.listeners.forEach((listener) => listener(user));
  }

  /**
   * Sign in with email and password
   */
  async signInWithEmail(
    email: string,
    password: string
  ): Promise<UnibeuserProfile> {
    // Simulate network delay
    await this.simulateDelay(500);

    // Check if credentials exist
    const credential = MOCK_CREDENTIALS[email as keyof typeof MOCK_CREDENTIALS];

    if (!credential) {
      throw new Error("Usuario no encontrado. Verifica tu correo electrónico.");
    }

    if (credential.password !== password) {
      throw new Error("Contraseña incorrecta. Inténtalo de nuevo.");
    }

    // Success - set current user
    this.currentUser = credential.profile;
    this.saveSession(this.currentUser, email);
    this.notifyListeners(this.currentUser);

    return this.currentUser;
  }

  /**
   * Sign out
   */
  async signOut(): Promise<void> {
    await this.simulateDelay(300);

    this.currentUser = null;
    this.clearSession();
    this.notifyListeners(null);
  }

  /**
   * Get current user
   */
  getCurrentUser(): UnibeuserProfile | null {
    return this.currentUser;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  /**
   * Listen to auth state changes
   */
  onAuthStateChanged(
    callback: (user: UnibeuserProfile | null) => void
  ): () => void {
    // Add listener
    this.listeners.push(callback);

    // Immediately call with current state
    callback(this.currentUser);

    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(
        (listener) => listener !== callback
      );
    };
  }

  /**
   * Register new user (mock - just validates)
   */
  async register(
    email: string,
    password: string,
    displayName: string
  ): Promise<void> {
    await this.simulateDelay(500);

    // Check if user already exists
    const existing = MOCK_CREDENTIALS[email as keyof typeof MOCK_CREDENTIALS];
    if (existing) {
      throw new Error(
        "Este correo ya está registrado. Por favor inicia sesión."
      );
    }

    throw new Error(
      "El registro está deshabilitado en modo mock. Usa una de las cuentas de prueba."
    );
  }

  /**
   * Simulate network delay
   */
  private simulateDelay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Get user by role (for testing)
   */
  getUsersByRole(role: string): UnibeuserProfile[] {
    return Object.values(MOCK_CREDENTIALS)
      .filter((cred) => cred.profile.role === role)
      .map((cred) => cred.profile);
  }

  /**
   * Quick login for development (bypasses password check)
   */
  async devLogin(email: string): Promise<UnibeuserProfile> {
    const user = getMockUserByEmail(email);
    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    this.currentUser = user;
    this.saveSession(user, email);
    this.notifyListeners(user);

    return user;
  }
}

export const MockAuthService = new MockAuthServiceClass();

// Export helper to get all mock users for UI display
export function getAllMockUsers() {
  return Object.entries(MOCK_CREDENTIALS).map(([email, cred]) => ({
    email,
    password: cred.password,
    profile: cred.profile,
  }));
}
