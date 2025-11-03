"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/shared";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = AuthService.initializeAuthListener((state) => {
      if (state.user && !state.loading) {
        // User is logged in, redirect to dashboard
        router.push("/dashboard");
      } else if (!state.loading) {
        // User is not logged in, redirect to landing page
        router.push("/landing");
      }
    });

    return () => unsubscribe();
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  );
}
