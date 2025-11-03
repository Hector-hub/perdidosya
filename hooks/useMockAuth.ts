"use client";

import { useState, useEffect } from "react";
import { MockAuthService } from "@/lib/mock-auth";
import { UnibeuserProfile } from "@/services/shared/AuthService";
import { useRouter } from "next/navigation";

export function useMockAuth() {
  const [user, setUser] = useState<UnibeuserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = MockAuthService.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  /**
   * Sign in with email and password
   */
  const login = async (email: string, password: string): Promise<void> => {
    try {
      setError(null);
      setLoading(true);
      await MockAuthService.signInWithEmail(email, password);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sign out
   */
  const logout = async (): Promise<void> => {
    try {
      setError(null);
      setLoading(true);
      await MockAuthService.signOut();
      router.push("/landing");
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Register (disabled in mock mode)
   */
  const register = async (
    email: string,
    password: string,
    displayName: string
  ): Promise<void> => {
    try {
      setError(null);
      setLoading(true);
      await MockAuthService.register(email, password, displayName);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Google login (disabled in mock mode)
   */
  const loginWithGoogle = async (): Promise<void> => {
    setError(
      "Google login no está disponible en modo mock. Usa las cuentas de prueba."
    );
    throw new Error("Google login no está disponible en modo mock");
  };

  return {
    user,
    profile: user,
    loading,
    error,
    isAuthenticated: !!user,
    isEmailVerified: true, // Always true in mock mode
    login,
    logout,
    register,
    loginWithGoogle,
  };
}
