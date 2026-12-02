/**
 * Política central de uso Offline / PWA do OssoHub.
 *
 * Princípios de segurança:
 * 1. Disponibilizar offline APENAS Classificações e Algoritmos + shell mínimo.
 * 2. NUNCA armazenar nem contornar proteção de imagens autenticadas (/img/*,
 *    /mensuracao/*, Supabase Storage), respostas com Cache-Control private/no-store
 *    ou redirects (especialmente para /login).
 * 3. Limpar integralmente o cache clínico no logout.
 */

export const SHELL_CACHE_NAME = "ossohub-shell-v1";
export const CLINICAL_CACHE_NAME = "ossohub-clinical-v1";
export const CLINICAL_CACHE_PREFIX = "ossohub-clinical-";
export const OFFLINE_META_STORAGE_KEY = "ossohub.offline.meta";

export type CacheTarget = "clinical" | "shell" | "none";

export interface OfflineClinicalResource {
  id: string;
  label: string;
  description: string;
  url: string;
  openHref: string;
  category: "classificacoes" | "algoritmos";
}

export const OFFLINE_CLINICAL_RESOURCES: OfflineClinicalResource[] = [
  {
    id: "algoritmos-html",
    label: "Algoritmos de Conduta (Standalone)",
    description: "Fluxogramas clínicos completos em /algoritmos.html.",
    url: "/algoritmos.html",
    openHref: "/algoritmos.html",
    category: "algoritmos",
  },
  {
    id: "tools-algoritmos",
    label: "Algoritmos (Rota do App)",
    description: "Acesso integrado dos fluxogramas em /tools/algoritmos.",
    url: "/tools/algoritmos",
    openHref: "/tools/algoritmos",
    category: "algoritmos",
  },
  {
    id: "index-html",
    label: "Classificações Adulto (Base Clínica)",
    description: "Módulo de classificações de fraturas e lesões em /index.html.",
    url: "/index.html",
    openHref: "/index.html?tool=class",
    category: "classificacoes",
  },
  {
    id: "tools-classificacoes",
    label: "Classificações Adulto (Rota do App)",
    description: "Acesso integrado das classificações em /tools/classificacoes.",
    url: "/tools/classificacoes",
    openHref: "/tools/classificacoes",
    category: "classificacoes",
  },
  {
    id: "pediatria-classificacoes",
    label: "Classificações Pediátricas",
    description: "Delbet, Loder, Salter-Harris, Gartland, Herring, Lenke, Risser e mais.",
    url: "/pediatria/classificacoes",
    openHref: "/pediatria/classificacoes",
    category: "classificacoes",
  },
];

export const SHELL_PRECACHE_URLS: readonly string[] = [
  "/offline",
  "/manifest.webmanifest",
  "/logo.webp",
  "/logo.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

const CLINICAL_EXACT_PATHS = new Set([
  "/algoritmos.html",
  "/index.html",
  "/tools/classificacoes",
  "/tools/algoritmos",
  "/pediatria/classificacoes",
]);

const SHELL_EXACT_PATHS = new Set([
  "/offline",
  "/manifest.webmanifest",
  "/logo.png",
  "/logo.webp",
]);

const BLOCKED_PATH_PREFIXES = [
  "/img",
  "/mensuracao",
  "/storage/v1",
  "/api",
  "/auth",
  "/login",
  "/signup",
  "/reset-password",
  "/forgot-password",
];

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function isSupabaseOrExternalUrl(url: URL, appOrigin: string): boolean {
  if (url.origin !== appOrigin) return true;
  if (url.hostname.endsWith(".supabase.co")) return true;
  if (url.pathname.startsWith("/storage/v1/")) return true;
  return false;
}

export function isAuthRedirectPathname(pathname: string): boolean {
  return (
    matchesPrefix(pathname, "/login") ||
    matchesPrefix(pathname, "/signup") ||
    matchesPrefix(pathname, "/auth")
  );
}

/**
 * Retorna `true` se a URL for explicitamente proibida de entrar em qualquer cache
 * (imagens autenticadas `/img/*`, `/mensuracao/*`, Supabase Storage, origens externas,
 * APIs, rotas de auth e o próprio `/sw.js`).
 */
export function isBlockedFromCache(urlStr: string, appOrigin: string): boolean {
  let url: URL;
  try {
    url = new URL(urlStr, appOrigin);
  } catch {
    return true;
  }

  if (isSupabaseOrExternalUrl(url, appOrigin)) return true;

  const pathname = url.pathname;
  if (pathname === "/sw.js") return true;

  return BLOCKED_PATH_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
}

/**
 * Classifica o destino de cache permitido para uma URL.
 * Tudo fora da allowlist estrita (Classificações + Algoritmos + shell mínimo) retorna `"none"`.
 */
export function classifyCacheTarget(urlStr: string, appOrigin: string): CacheTarget {
  if (isBlockedFromCache(urlStr, appOrigin)) return "none";

  let url: URL;
  try {
    url = new URL(urlStr, appOrigin);
  } catch {
    return "none";
  }

  const pathname = url.pathname;

  // Allowlist clínica: apenas Classificações e Algoritmos
  if (
    CLINICAL_EXACT_PATHS.has(pathname) ||
    pathname === "/algoritmos" ||
    pathname.startsWith("/algoritmos/")
  ) {
    return "clinical";
  }

  // Shell mínimo do PWA
  if (
    SHELL_EXACT_PATHS.has(pathname) ||
    pathname.startsWith("/icons/") ||
    pathname.startsWith("/_next/static/")
  ) {
    return "shell";
  }

  return "none";
}

export interface CacheDecisionInput {
  requestUrl: string;
  origin: string;
  method?: string;
  status: number;
  type?: string;
  redirected?: boolean;
  responseUrl?: string;
  cacheControl?: string | null;
}

export interface CacheDecision {
  allowed: boolean;
  target: CacheTarget;
  reason: string;
}

/**
 * Avalia se uma resposta HTTP pode ser gravada no cache do Service Worker.
 * Rejeita qualquer violação de segurança: método != GET, rota bloqueada ou fora da
 * allowlist, status != 200, resposta opaca, redirect (especialmente para /login) e
 * `Cache-Control: private` ou `no-store`.
 */
export function evaluateCacheability(input: CacheDecisionInput): CacheDecision {
  const method = (input.method ?? "GET").toUpperCase();
  if (method !== "GET") {
    return { allowed: false, target: "none", reason: "method-not-get" };
  }

  const target = classifyCacheTarget(input.requestUrl, input.origin);
  if (target === "none") {
    return { allowed: false, target: "none", reason: "url-not-allowlisted-or-blocked" };
  }

  if (input.status !== 200) {
    return { allowed: false, target: "none", reason: "status-not-200" };
  }

  if (input.type && input.type !== "basic" && input.type !== "default") {
    return { allowed: false, target: "none", reason: "response-type-not-basic" };
  }

  if (input.redirected) {
    return { allowed: false, target: "none", reason: "response-redirected" };
  }

  if (input.responseUrl) {
    try {
      const finalUrl = new URL(input.responseUrl, input.origin);
      if (isAuthRedirectPathname(finalUrl.pathname)) {
        return { allowed: false, target: "none", reason: "redirected-to-auth" };
      }
      if (classifyCacheTarget(finalUrl.href, input.origin) === "none") {
        return { allowed: false, target: "none", reason: "final-url-not-allowlisted" };
      }
    } catch {
      return { allowed: false, target: "none", reason: "invalid-response-url" };
    }
  }

  if (input.cacheControl && /\b(private|no-store)\b/i.test(input.cacheControl)) {
    return { allowed: false, target: "none", reason: "cache-control-private-or-no-store" };
  }

  return { allowed: true, target, reason: "allowed" };
}
