/**
 * AuthService - Centralized authentication service for Unibe noPay
 * Handles institutional login, role-based access control, and user management
 *
 * @module AuthService
 */

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  onAuthStateChanged,
  updateProfile,
  User,
  sendEmailVerification,
  GoogleAuthProvider,
  getRedirectResult,
} from "firebase/auth";
import { doc, setDoc, getDoc, updateDoc, Timestamp } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase";

/**
 * User roles in the Unibe noPay system
 */
export type UserRole = "student" | "teacher" | "admin" | "staff";

/**
 * Extended user profile with institutional information
 */
export interface UnibeuserProfile {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  studentId?: string; // Matrícula for students
  employeeId?: string; // Employee ID for teachers/staff
  department?: string;
  career?: string; // For students
  semester?: number; // For students
  isActive: boolean;
  emailVerified: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Authentication state
 */
export interface AuthState {
  user: User | null;
  profile: UnibeuserProfile | null;
  loading: boolean;
  error: string | null;
}

class AuthenticationService {
  private static instance: AuthenticationService;
  private authStateListeners: ((state: AuthState) => void)[] = [];

  private constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): AuthenticationService {
    if (!AuthenticationService.instance) {
      AuthenticationService.instance = new AuthenticationService();
    }
    return AuthenticationService.instance;
  }

  /**
   * Initialize auth state listener
   */
  initializeAuthListener(callback: (state: AuthState) => void): () => void {
    this.authStateListeners.push(callback);

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      const state: AuthState = {
        user: currentUser,
        profile: null,
        loading: false,
        error: null,
      };

      if (currentUser) {
        try {
          const profile = await this.getUserProfile(currentUser.uid);
          state.profile = profile;
        } catch (error: any) {
          state.error = error.message;
        }
      }

      this.authStateListeners.forEach((listener) => listener(state));
    });

    return () => {
      this.authStateListeners = this.authStateListeners.filter(
        (listener) => listener !== callback
      );
      unsubscribe();
    };
  }

  /**
   * Sign in with email and password
   */
  async signInWithEmail(
    email: string,
    password: string
  ): Promise<UnibeuserProfile> {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const profile = await this.getUserProfile(userCredential.user.uid);

      // Check if user is active
      if (!profile.isActive) {
        await this.signOut();
        throw new Error(
          "Tu cuenta ha sido desactivada. Contacta al administrador."
        );
      }

      return profile;
    } catch (error: any) {
      throw new Error(this.getErrorMessage(error.code));
    }
  }

  /**
   * Sign in with Google (institutional account)
   */
  async signInWithGoogle(): Promise<UnibeuserProfile> {
    try {
      const result = await signInWithPopup(auth, googleProvider);

      // Check if email is from institutional domain
      if (!this.isInstitutionalEmail(result.user.email || "")) {
        await this.signOut();
        throw new Error("Debes usar tu correo institucional (@unibe.edu.do)");
      }

      // Check if user profile exists, create if not
      let profile = await this.getUserProfile(result.user.uid).catch(
        () => null
      );

      if (!profile) {
        profile = await this.createUserProfile(result.user, "student");
      }

      if (!profile.isActive) {
        await this.signOut();
        throw new Error(
          "Tu cuenta ha sido desactivada. Contacta al administrador."
        );
      }

      return profile;
    } catch (error: any) {
      throw new Error(this.getErrorMessage(error.code));
    }
  }

  /**
   * Create new user with email and password
   */
  async createUser(
    email: string,
    password: string,
    displayName: string,
    role: UserRole = "student"
  ): Promise<UnibeuserProfile> {
    try {
      // Validate institutional email
      if (!this.isInstitutionalEmail(email)) {
        throw new Error("Debes usar tu correo institucional (@unibe.edu.do)");
      }

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update display name
      await updateProfile(userCredential.user, { displayName });

      // Create user profile in Firestore
      const profile = await this.createUserProfile(userCredential.user, role);

      // Send verification email
      await sendEmailVerification(userCredential.user);

      return profile;
    } catch (error: any) {
      throw new Error(this.getErrorMessage(error.code));
    }
  }

  /**
   * Create user profile in Firestore
   */
  private async createUserProfile(
    user: User,
    role: UserRole
  ): Promise<UnibeuserProfile> {
    const profile: UnibeuserProfile = {
      id: user.uid,
      email: user.email || "",
      displayName: user.displayName || "",
      photoURL: user.photoURL || undefined,
      role,
      isActive: true,
      emailVerified: user.emailVerified,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, profile);

    return profile;
  }

  /**
   * Get user profile from Firestore
   */
  async getUserProfile(userId: string): Promise<UnibeuserProfile> {
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      throw new Error("Perfil de usuario no encontrado");
    }

    return userSnap.data() as UnibeuserProfile;
  }

  /**
   * Update user profile
   */
  async updateUserProfile(
    userId: string,
    updates: Partial<UnibeuserProfile>
  ): Promise<void> {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
  }

  /**
   * Update user role (admin only)
   */
  async updateUserRole(userId: string, newRole: UserRole): Promise<void> {
    await this.updateUserProfile(userId, { role: newRole });
  }

  /**
   * Send email verification
   */
  async sendVerificationEmail(): Promise<void> {
    if (!auth.currentUser) {
      throw new Error("No hay usuario autenticado");
    }
    await sendEmailVerification(auth.currentUser);
  }

  /**
   * Check if email is verified and update profile
   */
  async checkEmailVerification(): Promise<boolean> {
    if (!auth.currentUser) {
      return false;
    }

    await auth.currentUser.reload();
    const isVerified = auth.currentUser.emailVerified;

    if (isVerified) {
      await this.updateUserProfile(auth.currentUser.uid, {
        emailVerified: true,
      });
    }

    return isVerified;
  }

  /**
   * Sign out
   */
  async signOut(): Promise<void> {
    await signOut(auth);
  }

  /**
   * Check if email belongs to institutional domain
   */
  private isInstitutionalEmail(email: string): boolean {
    // For development, allow any email
    // In production, uncomment the line below
    // return email.endsWith("@unibe.edu.do");
    return true; // Development mode
  }

  /**
   * Get user-friendly error message
   */
  private getErrorMessage(errorCode: string): string {
    const errorMessages: Record<string, string> = {
      "auth/invalid-email": "Correo electrónico inválido",
      "auth/user-disabled": "Usuario deshabilitado",
      "auth/user-not-found": "Usuario no encontrado",
      "auth/wrong-password": "Contraseña incorrecta",
      "auth/email-already-in-use": "El correo ya está en uso",
      "auth/weak-password": "La contraseña debe tener al menos 6 caracteres",
      "auth/network-request-failed": "Error de conexión",
      "auth/too-many-requests": "Demasiados intentos. Intenta más tarde",
      "auth/popup-closed-by-user": "Ventana de autenticación cerrada",
    };

    return errorMessages[errorCode] || "Error de autenticación";
  }

  /**
   * Check if user has required role
   */
  hasRole(profile: UnibeuserProfile | null, allowedRoles: UserRole[]): boolean {
    if (!profile) return false;
    return allowedRoles.includes(profile.role);
  }

  /**
   * Check if user is admin
   */
  isAdmin(profile: UnibeuserProfile | null): boolean {
    return this.hasRole(profile, ["admin"]);
  }

  /**
   * Check if user is student
   */
  isStudent(profile: UnibeuserProfile | null): boolean {
    return this.hasRole(profile, ["student"]);
  }

  /**
   * Check if user is teacher
   */
  isTeacher(profile: UnibeuserProfile | null): boolean {
    return this.hasRole(profile, ["teacher"]);
  }
}

export const AuthService = AuthenticationService.getInstance();
