/* eslint-disable no-restricted-globals */
// =====================================================================
// OssoHub Service Worker — Uso Offline Restrito a Classificações & Algoritmos
//
// Garantias de segurança:
// 1. NUNCA armazena em cache nem intercepta com fallback:
//    - /img/*
//    - /mensuracao/*
//    - Supabase Storage (*.supabase.co, /storage/v1/*) ou qualquer origem externa
//    - /api/*, /auth/*, /login, /signup, /sw.js
//    - Respostas com Cache-Control: private ou no-store
//    - Respostas redirecionadas (status 3xx, response.redirected ou URL final em /login)
// 2. Allowlist estrita de conteúdo clínico offline:
//    - /algoritmos.html, /algoritmos/*, /index.html,
//      /tools/classificacoes, /tools/algoritmos, /pediatria/classificacoes
// 3. Limpeza total do cache clínico via mensagem OSSO_CLEAR_CLINICAL_CACHE no logout.
// =====================================================================

const SHELL_CACHE_NAME = "ossohub-shell-v1";
const CLINICAL_CACHE_NAME = "ossohub-clinical-v1";
const CLINICAL_CACHE_PREFIX = "ossohub-clinical-";

const SHELL_PRECACHE_URLS = [
  "/offline",
  "/manifest.webmanifest",
  "/logo.webp",
  "/logo.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

const CLINICAL_PRECACHE_URLS = [
  "/algoritmos.html",
  "/index.html",
  "/tools/classificacoes",
  "/tools/algoritmos",
  "/pediatria/classificacoes",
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

function matchesPrefix(pathname, prefix) {
  return pathname === prefix || pathname.startsWith(prefix + "/");
}

function isAuthPathname(pathname) {
  return (
    matchesPrefix(pathname, "/login") ||
    matchesPrefix(pathname, "/signup") ||
    matchesPrefix(pathname, "/auth")
  );
}

function isBlockedUrl(url) {
  if (!url) return true;
  if (url.origin !== self.location.origin) return true;
  if (url.hostname.endsWith(".supabase.co")) return true;
  if (url.pathname === "/sw.js") return true;
  return BLOCKED_PATH_PREFIXES.some((prefix) => matchesPrefix(url.pathname, prefix));
}

function classifyUrl(url) {
  if (isBlockedUrl(url)) return "none";
  const pathname = url.pathname;
  if (
    CLINICAL_EXACT_PATHS.has(pathname) ||
    pathname === "/algoritmos" ||
    pathname.startsWith("/algoritmos/")
  ) {
    return "clinical";
  }
  if (
    SHELL_EXACT_PATHS.has(pathname) ||
    pathname.startsWith("/icons/") ||
    pathname.startsWith("/_next/static/")
  ) {
    return "shell";
  }
  return "none";
}

function canStoreResponse(requestUrl, response) {
  if (!response) return { allowed: false, target: "none" };
  const target = classifyUrl(requestUrl);
  if (target === "none") return { allowed: false, target: "none" };
  if (response.status !== 200) return { allowed: false, target: "none" };
  if (response.type && response.type !== "basic" && response.type !== "default") {
    return { allowed: false, target: "none" };
  }
  if (response.redirected) return { allowed: false, target: "none" };
  if (response.url) {
    try {
      const finalUrl = new URL(response.url, self.location.origin);
      if (isAuthPathname(finalUrl.pathname)) return { allowed: false, target: "none" };
      if (classifyUrl(finalUrl) === "none") return { allowed: false, target: "none" };
    } catch {
      return { allowed: false, target: "none" };
    }
  }
  const cacheControl = response.headers ? response.headers.get("Cache-Control") : null;
  if (cacheControl && /\b(private|no-store)\b/i.test(cacheControl)) {
    return { allowed: false, target: "none" };
  }
  return { allowed: true, target };
}

function normalizedCacheKey(url) {
  // Normaliza /index.html?tool=class -> /index.html para reaproveitar o mesmo HTML offline
  if (url.pathname === "/index.html" || url.pathname === "/algoritmos.html") {
    return new Request(url.origin + url.pathname, { method: "GET" });
  }
  return new Request(url.href, { method: "GET" });
}

async function storeIfAllowed(requestUrl, response) {
  const decision = canStoreResponse(requestUrl, response);
  if (!decision.allowed) return false;
  const cacheName = decision.target === "clinical" ? CLINICAL_CACHE_NAME : SHELL_CACHE_NAME;
  const cache = await caches.open(cacheName);
  await cache.put(normalizedCacheKey(requestUrl), response.clone());
  return true;
}

async function clearClinicalCaches() {
  const keys = await caches.keys();
  const removed = [];
  for (const key of keys) {
    if (key === CLINICAL_CACHE_NAME || key.startsWith(CLINICAL_CACHE_PREFIX)) {
      await caches.delete(key);
      removed.push(key);
    }
  }
  return removed;
}

async function precacheClinicalUrls(urls) {
  const list = Array.isArray(urls) && urls.length ? urls : CLINICAL_PRECACHE_URLS;
  const results = [];
  for (const rawUrl of list) {
    let url;
    try {
      url = new URL(rawUrl, self.location.origin);
    } catch {
      results.push({ url: rawUrl, status: "blocked" });
      continue;
    }
    if (classifyUrl(url) !== "clinical") {
      results.push({ url: rawUrl, status: "blocked" });
      continue;
    }
    try {
      const resp = await fetch(new Request(url.href, { credentials: "same-origin", cache: "no-cache" }));
      const saved = await storeIfAllowed(url, resp);
      results.push({ url: rawUrl, status: saved ? "cached" : "skipped", httpStatus: resp.status });
    } catch {
      results.push({ url: rawUrl, status: "error" });
    }
  }
  return results;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE_NAME);
      for (const path of SHELL_PRECACHE_URLS) {
        try {
          const url = new URL(path, self.location.origin);
          const resp = await fetch(new Request(url.href, { credentials: "same-origin" }));
          if (canStoreResponse(url, resp).allowed) {
            await cache.put(normalizedCacheKey(url), resp.clone());
          }
        } catch {
          // Instalação tolera falha pontual de rede
        }
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const valid = new Set([SHELL_CACHE_NAME, CLINICAL_CACHE_NAME]);
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => !valid.has(k)).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  const replyPort = event.ports && event.ports[0];

  if (data.type === "OSSO_CLEAR_CLINICAL_CACHE") {
    event.waitUntil(
      clearClinicalCaches().then((removed) => {
        if (replyPort) replyPort.postMessage({ ok: true, removed });
      }),
    );
  } else if (data.type === "OSSO_PRECACHE_CLINICAL") {
    event.waitUntil(
      precacheClinicalUrls(data.urls).then((results) => {
        if (replyPort) replyPort.postMessage({ ok: true, results });
      }),
    );
  } else if (data.type === "OSSO_SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (!request || request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // NUNCA intercepta nem armazena origens externas (Supabase Storage), /img/*, /mensuracao/*, /api/*, /login etc.
  if (isBlockedUrl(url)) return;

  const target = classifyUrl(url);

  // Ativos estáticos do shell (/_next/static/*, /icons/*, /logo.*): Cache-First com validação estrita
  if (target === "shell" && (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/") || url.pathname === "/logo.png" || url.pathname === "/logo.webp")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE_NAME);
        const cached = await cache.match(normalizedCacheKey(url));
        if (cached) return cached;
        const resp = await fetch(request);
        await storeIfAllowed(url, resp);
        return resp;
      })(),
    );
    return;
  }

  // Conteúdo clínico permitido (Classificações & Algoritmos) e /offline /manifest:
  // Network-First para SEMPRE respeitar autenticação/proxy quando online; fallback para cache somente offline.
  if (target === "clinical" || target === "shell") {
    event.respondWith(
      (async () => {
        try {
          const resp = await fetch(request);
          await storeIfAllowed(url, resp);
          return resp;
        } catch {
          const cacheName = target === "clinical" ? CLINICAL_CACHE_NAME : SHELL_CACHE_NAME;
          const cache = await caches.open(cacheName);
          const cached = await cache.match(normalizedCacheKey(url));
          if (cached) return cached;
          if (request.mode === "navigate") {
            const shellCache = await caches.open(SHELL_CACHE_NAME);
            const offlinePage = await shellCache.match(new Request(self.location.origin + "/offline"));
            if (offlinePage) return offlinePage;
          }
          throw new Error("Sem conexão e recurso indisponível offline.");
        }
      })(),
    );
    return;
  }

  // Demais navegações (fora da allowlist): nunca armazena em cache; se offline, redireciona para a Central Offline (/offline)
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          return await fetch(request);
        } catch {
          const shellCache = await caches.open(SHELL_CACHE_NAME);
          const offlinePage = await shellCache.match(new Request(self.location.origin + "/offline"));
          if (offlinePage) return offlinePage;
          return new Response(
            "Sem conexão. Apenas Classificações e Algoritmos previamente sincronizados ficam disponíveis offline.",
            { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } },
          );
        }
      })(),
    );
  }
});
