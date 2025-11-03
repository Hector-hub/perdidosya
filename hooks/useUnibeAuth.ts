/**
 * useUnibeAuth - Custom hook for Unibe noPay authentication
 * Now uses MockAuthService for development without Firebase
 */

"use client";

import { useState, useEffect } from "react";
import { MockAuthService } from "@/lib/mock-auth";
import type { UnibeuserProfile } from "@/services/shared";

export function useUnibeAuth() {
  const [profile, setProfile] = useState<UnibeuserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = MockAuthService.onAuthStateChanged((authProfile) => {
      setProfile(authProfile);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return {
    user: profile ? { uid: profile.id, email: profile.email } : null,
    profile,
    loading,
    error,
    isAuthenticated: !!profile,
    isEmailVerified: true, // Mock auth always returns verified
  };
}
