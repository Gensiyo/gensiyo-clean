import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

type CookieToSet = {
  name: string;
  value: string;
  options?: Record<string, unknown>;
};

type CookieStoreWritable = {
  set: (name: string, value: string, options?: Record<string, unknown>) => void;
};

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: CookieToSet[]) {
          // Server Components / 某些上下文 cookieStore 可能是只读的：没有 set()
          const writable = cookieStore as unknown as Partial<CookieStoreWritable>;
          if (typeof writable.set !== "function") return;

          for (const { name, value, options } of cookiesToSet) {
            try {
              writable.set(name, value, options);
            } catch {
              // 某些上下文禁止写 cookie：忽略，交给 middleware/route handler
            }
          }
        },
      },
    }
  );
}

