import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/lib/types";
import { COOKIE_LEMBRAR, opcoesCookieAuth } from "@/lib/sessao";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            const lembrar = cookieStore.get(COOKIE_LEMBRAR)?.value === "1";
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, opcoesCookieAuth(options, lembrar))
            );
          } catch {
            // Ignorado em Server Components (read-only)
          }
        },
      },
    }
  );
}
