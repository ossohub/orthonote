import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_ATIVIDADE, COOKIE_INICIO, COOKIE_LEMBRAR, MAX_AGE_LEMBRAR_S, opcoesCookieAuth, sessaoExpirada } from "@/lib/sessao";

// Todas as páginas do grupo (main) dependem de uma sessão autenticada.
// A autorização real de dados continua sendo aplicada por RLS e pelas
// verificações das APIs/RPCs; o Proxy é uma primeira barreira de navegação.
const PROTECTED = [
  "/feed",
  "/explore",
  "/network",
  "/notifications",
  "/profile",
  "/post",
  "/desempenho",
  "/dicom",
  "/documentos-clinicos",
  "/esporte",
  "/estudos",
  "/flashcards",
  "/infiltracoes",
  "/anatomia",
  "/mensuracao",
  "/moderacao",
  "/ortopedia",
  "/regioes",
  "/pediatria",
  "/procedimentos",
  "/pronto-socorro",
  "/questions",
  "/referencia",
  "/tools",
];
const AUTH_ROUTES = ["/login", "/signup"];

function matchesPath(pathname: string, root: string): boolean {
  return pathname === root || pathname.startsWith(`${root}/`);
}

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const lembrar = request.cookies.get(COOKIE_LEMBRAR)?.value === "1";

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, opcoesCookieAuth(options, lembrar))
          );
          Object.entries(headers).forEach(([key, value]) => {
            supabaseResponse.headers.set(key, value);
          });
        },
      },
    }
  );

  let {
    data: { user },
  } = await supabase.auth.getUser();
  const pathname = request.nextUrl.pathname;

  // Expiração da sessão: sem uso por muito tempo ou login antigo demais → sai.
  if (user) {
    const num = (n: string) => Number(request.cookies.get(n)?.value) || null;
    const motivo = sessaoExpirada(lembrar, num(COOKIE_INICIO), num(COOKIE_ATIVIDADE));
    if (motivo) {
      await supabase.auth.signOut({ scope: "local" });
      user = null;
      [COOKIE_INICIO, COOKIE_ATIVIDADE, COOKIE_LEMBRAR].forEach((n) => supabaseResponse.cookies.delete(n));
      const isProt = PROTECTED.some((root) => matchesPath(pathname, root));
      if (isProt) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        url.search = "";
        url.searchParams.set("redirect", pathname + request.nextUrl.search);
        url.searchParams.set("expirou", "1");
        const r = NextResponse.redirect(url);
        supabaseResponse.cookies.getAll().forEach((c) => r.cookies.set(c));
        return r;
      }
    } else {
      // renova a marca de atividade (no máximo 1×/min para não regravar sempre)
      const ultima = num(COOKIE_ATIVIDADE) ?? 0;
      if (Date.now() - ultima > 60_000) {
        supabaseResponse.cookies.set(COOKIE_ATIVIDADE, String(Date.now()), {
          path: "/", sameSite: "lax", secure: request.nextUrl.protocol === "https:", httpOnly: false,
          ...(lembrar ? { maxAge: MAX_AGE_LEMBRAR_S } : {}),
        });
      }
    }
  }

  const isProtected = PROTECTED.some((root) => matchesPath(pathname, root));
  if (!user && isProtected) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirect", pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }

  const isAuthRoute = AUTH_ROUTES.some((root) => matchesPath(pathname, root));
  if (user && isAuthRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/feed";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sw\\.js|manifest\\.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
