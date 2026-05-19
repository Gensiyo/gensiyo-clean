// src/components/auth/ProtectedRoute.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/lib/user/useUser";
import type { AccountType } from "@/lib/user/userModel";

interface Props {
  children: React.ReactNode;
  requiredAccountType?: AccountType;
}

export default function ProtectedRoute({ children, requiredAccountType }: Props) {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    // Not logged in
    if (!user) {
      router.push("/anmelden");
      return;
    }

    // Wrong account type
    if (requiredAccountType && user.accountType !== requiredAccountType) {
      if (user.accountType === "individual") {
        router.push("/mirror");
      } else {
        router.push("/for-organizations/org-cockpit");
      }
    }
  }, [user, loading, requiredAccountType, router]);

  // Show loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  // Show content if authorized
  if (user && (!requiredAccountType || user.accountType === requiredAccountType)) {
    return <>{children}</>;
  }

  return null;
}

