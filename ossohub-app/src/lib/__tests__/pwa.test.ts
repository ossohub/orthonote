import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import manifest from "../../app/manifest";
import {
  CLINICAL_CACHE_NAME,
  SHELL_CACHE_NAME,
  classifyCacheTarget,
  evaluateCacheability,
  isBlockedFromCache,
} from "../pwaPolicy";

const ORIGIN = "https://ossohub.com";

test("allowlist clínica permite apenas Classificações e Algoritmos + shell mínimo", () => {
  const allowedClinical = [
    "/algoritmos.html",
    "/algoritmos/fratura-tornozelo",
    "/index.html",
    "/index.html?tool=class",
    "/tools/classificacoes",
    "/tools/algoritmos",
    "/pediatria/classificacoes",
  ];
  for (const p of allowedClinical) {
    assert.equal(classifyCacheTarget(`${ORIGIN}${p}`, ORIGIN), "clinical", `Esperava clinical para ${p}`);
  }

  const allowedShell = [
    "/offline",
    "/manifest.webmanifest",
    "/logo.png",
    "/logo.webp",
    "/icons/icon-192.png",
    "/icons/icon-512.png",
    "/_next/static/chunks/main.js",
  ];
  for (const p of allowedShell) {
    assert.equal(classifyCacheTarget(`${ORIGIN}${p}`, ORIGIN), "shell", `Esperava shell para ${p}`);
  }

  // Rotas clínicas fora do escopo offline devem retornar "none"
  const disallowedRoutes = [
    "/feed",
    "/infiltracoes",
    "/infiltracoes/ombro",
    "/procedimentos",
    "/pronto-socorro/adulto",
    "/tools/anamnese",
    "/tools/documentos",
    "/tools/texto-salvo",
    "/profile",
    "/questions",
  ];
  for (const p of disallowedRoutes) {
    assert.equal(classifyCacheTarget(`${ORIGIN}${p}`, ORIGIN), "none", `Não deveria cachear ${p}`);
  }
});

test("bloqueia categoricamente /img/*, /mensuracao/*, Supabase Storage, APIs e /sw.js", () => {
  const blockedUrls = [
    `${ORIGIN}/img/cl/ao.png`,
    `${ORIGIN}/img/va/deltopeitoral.jpg`,
    `${ORIGIN}/mensuracao`,
    `${ORIGIN}/mensuracao/rx-01.webp`,
    `${ORIGIN}/mensuracao/quadril`,
    "https://xyzabc.supabase.co/storage/v1/object/sign/injection-images/fig1.png?token=123",
    "https://xyzabc.supabase.co/storage/v1/object/public/posts/photo.jpg",
    `${ORIGIN}/storage/v1/object/public/x.png`,
    `${ORIGIN}/api/v1/resident/consent`,
    `${ORIGIN}/login`,
    `${ORIGIN}/auth/callback`,
    `${ORIGIN}/sw.js`,
  ];

  for (const url of blockedUrls) {
    assert.equal(isBlockedFromCache(url, ORIGIN), true, `Esperava bloqueio para ${url}`);
    assert.equal(classifyCacheTarget(url, ORIGIN), "none", `Esperava none para ${url}`);
    const decision = evaluateCacheability({
      requestUrl: url,
      origin: ORIGIN,
      status: 200,
      type: "basic",
      redirected: false,
      responseUrl: url,
    });
    assert.equal(decision.allowed, false, `evaluateCacheability deveria rejeitar ${url}`);
  }
});

test("rejeita Cache-Control private/no-store, redirects para /login, respostas opacas e status != 200", () => {
  const base = {
    requestUrl: `${ORIGIN}/tools/classificacoes`,
    origin: ORIGIN,
    method: "GET",
    status: 200,
    type: "basic",
    redirected: false,
    responseUrl: `${ORIGIN}/tools/classificacoes`,
    cacheControl: "public, max-age=0, must-revalidate",
  };

  assert.equal(evaluateCacheability(base).allowed, true);
  assert.equal(evaluateCacheability({ ...base, cacheControl: "private, max-age=60" }).allowed, false);
  assert.equal(evaluateCacheability({ ...base, cacheControl: "no-store" }).allowed, false);
  assert.equal(evaluateCacheability({ ...base, cacheControl: "NO-CACHE, PRIVATE" }).allowed, false);
  assert.equal(evaluateCacheability({ ...base, redirected: true }).allowed, false);
  assert.equal(
    evaluateCacheability({
      ...base,
      responseUrl: `${ORIGIN}/login?redirect=%2Ftools%2Fclassificacoes`,
    }).allowed,
    false,
  );
  assert.equal(evaluateCacheability({ ...base, status: 302 }).allowed, false);
  assert.equal(evaluateCacheability({ ...base, status: 401 }).allowed, false);
  assert.equal(evaluateCacheability({ ...base, type: "opaque" }).allowed, false);
  assert.equal(evaluateCacheability({ ...base, method: "POST" }).allowed, false);
});

test("public/sw.js real bloqueia imagens autenticadas, private/no-store, redirects para /login e limpa cache no logout", async () => {
  const swPath = path.resolve(process.cwd(), "public/sw.js");
  const swCode = readFileSync(swPath, "utf8");

  // Mock completo de CacheStorage
  const store = new Map<string, Map<string, MockResponse>>();
  const cachesMock = {
    async open(name: string) {
      let bucket = store.get(name);
      if (!bucket) {
        bucket = new Map();
        store.set(name, bucket);
      }
      return {
        async put(req: { url: string } | string, resp: MockResponse) {
          const key = typeof req === "string" ? req : req.url;
          bucket!.set(key, resp);
        },
        async match(req: { url: string } | string) {
          const key = typeof req === "string" ? req : req.url;
          return bucket!.get(key);
        },
      };
    },
    async keys() {
      return Array.from(store.keys());
    },
    async delete(name: string) {
      return store.delete(name);
    },
  };

  class MockHeaders {
    private map: Map<string, string>;
    constructor(init: Record<string, string> = {}) {
      this.map = new Map(Object.entries(init).map(([k, v]) => [k.toLowerCase(), v]));
    }
    get(k: string) {
      return this.map.get(k.toLowerCase()) ?? null;
    }
  }

  class MockResponse {
    status: number;
    type: string;
    redirected: boolean;
    url: string;
    headers: MockHeaders;
    body: string;
    constructor(
      body: string,
      opts: {
        status?: number;
        type?: string;
        redirected?: boolean;
        url?: string;
        headers?: Record<string, string>;
      } = {},
    ) {
      this.body = body;
      this.status = opts.status ?? 200;
      this.type = opts.type ?? "basic";
      this.redirected = opts.redirected ?? false;
      this.url = opts.url ?? "";
      this.headers = new MockHeaders(opts.headers);
    }
    clone() {
      return this;
    }
  }

  class MockRequest {
    url: string;
    method: string;
    mode: string;
    constructor(url: string, init: { method?: string; mode?: string } = {}) {
      this.url = url;
      this.method = init.method ?? "GET";
      this.mode = init.mode ?? "same-origin";
    }
  }

  const listeners: Record<string, ((event: Record<string, unknown>) => void)[]> = {};
  let nextFetchImpl: (req: MockRequest | string) => Promise<MockResponse> = async () =>
    new MockResponse("ok");

  const sandbox: Record<string, unknown> = {
    URL,
    Request: MockRequest,
    Response: MockResponse,
    caches: cachesMock,
    fetch: (req: MockRequest | string) => nextFetchImpl(req),
    self: {
      location: { origin: ORIGIN },
      addEventListener: (type: string, fn: (event: Record<string, unknown>) => void) => {
        listeners[type] = listeners[type] ?? [];
        listeners[type].push(fn);
      },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
    },
  };

  vm.runInNewContext(swCode, sandbox);

  const dispatchFetch = async (url: string, mode = "navigate") => {
    let respondedWith: Promise<MockResponse> | null = null;
    const req = new MockRequest(url, { method: "GET", mode });
    for (const fn of listeners.fetch ?? []) {
      fn({
        request: req,
        respondWith: (p: Promise<MockResponse>) => {
          respondedWith = p;
        },
      });
    }
    if (!respondedWith) return { intercepted: false, response: null as MockResponse | null };
    return { intercepted: true, response: await respondedWith };
  };

  // 1. /img/*, /mensuracao/* e Supabase Storage NÃO são interceptados nem cacheados
  for (const forbidden of [
    `${ORIGIN}/img/cl/ao.png`,
    `${ORIGIN}/mensuracao/rx-01.webp`,
    "https://demo.supabase.co/storage/v1/object/sign/bucket/img.png",
  ]) {
    const res = await dispatchFetch(forbidden, "no-cors");
    assert.equal(res.intercepted, false, `SW não deveria interceptar ${forbidden}`);
  }
  assert.equal(store.get(CLINICAL_CACHE_NAME)?.size ?? 0, 0);

  // 2. Resposta com Cache-Control: private ou no-store ou redirect para /login NÃO entra em cache
  nextFetchImpl = async () =>
    new MockResponse("secret", {
      status: 200,
      url: `${ORIGIN}/tools/classificacoes`,
      headers: { "Cache-Control": "private, no-store" },
    });
  await dispatchFetch(`${ORIGIN}/tools/classificacoes`);
  assert.equal(store.get(CLINICAL_CACHE_NAME)?.size ?? 0, 0);

  nextFetchImpl = async () =>
    new MockResponse("login page", {
      status: 200,
      redirected: true,
      url: `${ORIGIN}/login?redirect=%2Ftools%2Fclassificacoes`,
    });
  await dispatchFetch(`${ORIGIN}/tools/classificacoes`);
  assert.equal(store.get(CLINICAL_CACHE_NAME)?.size ?? 0, 0);

  // 3. /algoritmos.html com 200 público É cacheado e funciona offline
  nextFetchImpl = async () =>
    new MockResponse("<html>algoritmos</html>", {
      status: 200,
      url: `${ORIGIN}/algoritmos.html`,
      headers: { "Cache-Control": "public, max-age=0" },
    });
  await dispatchFetch(`${ORIGIN}/algoritmos.html`);
  assert.equal(store.get(CLINICAL_CACHE_NAME)?.has(`${ORIGIN}/algoritmos.html`), true);

  // Offline: fetch falha, SW serve do cache clínico
  nextFetchImpl = async () => {
    throw new Error("network offline");
  };
  const offlineRes = await dispatchFetch(`${ORIGIN}/algoritmos.html`);
  assert.equal(offlineRes.intercepted, true);
  assert.equal(offlineRes.response?.body, "<html>algoritmos</html>");

  // 4. Logout envia OSSO_CLEAR_CLINICAL_CACHE -> limpa cache clínico preservando shell
  store.set(SHELL_CACHE_NAME, new Map([[`${ORIGIN}/offline`, new MockResponse("offline shell")]]));
  const waitPromises: Promise<unknown>[] = [];
  let replyPayload: unknown = null;
  for (const fn of listeners.message ?? []) {
    fn({
      data: { type: "OSSO_CLEAR_CLINICAL_CACHE" },
      ports: [{ postMessage: (msg: unknown) => { replyPayload = msg; } }],
      waitUntil: (p: Promise<unknown>) => waitPromises.push(p),
    });
  }
  await Promise.all(waitPromises);
  assert.equal(store.has(CLINICAL_CACHE_NAME), false);
  assert.equal(store.has(SHELL_CACHE_NAME), true);
  assert.ok(replyPayload && (replyPayload as { ok: boolean }).ok === true);
});

test("manifesto PWA, ícones gerados de logo.png, widget na Sidebar e limpeza no logout estão conectados", () => {
  const m = manifest();
  assert.equal(m.display, "standalone");
  assert.ok(Array.isArray(m.icons) && m.icons.length >= 3);
  for (const icon of m.icons) {
    const iconFile = path.resolve(process.cwd(), "public", icon.src.replace(/^\//, ""));
    assert.equal(existsSync(iconFile), true, `Ícone ausente: ${icon.src}`);
  }
  assert.equal(existsSync(path.resolve(process.cwd(), "public/icons/apple-touch-icon.png")), true);

  const useUserSrc = readFileSync(path.resolve(process.cwd(), "src/hooks/useUser.ts"), "utf8");
  assert.match(useUserSrc, /clearClinicalOfflineCache/);
  assert.match(useUserSrc, /SIGNED_OUT/);

  const sidebarSrc = readFileSync(path.resolve(process.cwd(), "src/components/Sidebar.tsx"), "utf8");
  assert.match(sidebarSrc, /SidebarOfflineWidget/);
});
