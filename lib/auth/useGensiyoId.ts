// lib/auth/useGensiyoId.ts
// Hook to get current user's gensiyo_id from Supabase
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";

interface GensiyoUser {
  gensiyoId: string;
  role: "individual" | "org";
  email: string;
}

export function useGensiyoUser(): GensiyoUser | null {
  const [user, setUser] = useState<GensiyoUser | null>(null);

  useEffect(() => {
    // Get current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadProfile(session.user.id, session.user.email || "");
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          loadProfile(session.user.id, session.user.email || "");
        } else {
          setUser(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function loadProfile(userId: string, email: string) {
    const { data } = await supabase
      .from("user_profiles")
      .select("gensiyo_id, preferred_lang")
      .eq("id", userId)
      .single();

    const meta = (await supabase.auth.getUser()).data.user?.user_metadata;
    const role = meta?.role === "org" ? "org" : "individual";

    setUser({
      gensiyoId: data?.gensiyo_id || "",
      role,
      email,
    });
  }

  return user;
}


