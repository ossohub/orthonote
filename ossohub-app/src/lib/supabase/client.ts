import { createBrowserClient, parse, serialize } from "@supabase/ssr";
import type { Database } from "@/lib/types";
import { COOKIE_LEMBRAR, opcoesCookieAuth } from "@/lib/sessao";

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          const todos = parse(document.cookie);
          return Object.entries(todos).map(([name, value]) => ({ name, value: value ?? "" }));
        },
        setAll(cookies) {
          const lembrar = parse(document.cookie)[COOKIE_LEMBRAR] === "1";
          cookies.forEach(({ name, value, options }) => {
            document.cookie = serialize(name, value, opcoesCookieAuth(options, lembrar));
          });
        },
      },
    }
  );
}
