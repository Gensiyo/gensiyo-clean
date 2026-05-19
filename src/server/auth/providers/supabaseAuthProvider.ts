import type { AuthProvider } from "../types";

export const supabaseAuthProvider: AuthProvider = {
  async getCurrentUser() {
    // TODO:
    // import { createClient } from "@/utils/supabase/server"
    // const supabase = await createClient()
    // const { data } = await supabase.auth.getUser()
    // const user = data.user
    // if (!user) return null
    // return {
    //   id: user.id,
    //   email: user.email ?? null,
    //   name: user.user_metadata?.name ?? null,
    // }

    throw new Error("Supabase auth provider is not configured yet.");
  },
};

