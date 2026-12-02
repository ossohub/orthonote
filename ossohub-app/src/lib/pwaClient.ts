"use client";

import {
  CLINICAL_CACHE_NAME,
  CLINICAL_CACHE_PREFIX,
  OFFLINE_CLINICAL_RESOURCES,
  OFFLINE_META_STORAGE_KEY,
} from "./pwaPolicy";

export const OFFLINE_STATUS_EVENT = "ossohub:offline-status-updated";

export interface OfflineSyncMeta {
  lastSyncedAt: string | null;
}

export interface OfflineResourceStatus {
  id: string;
  label: string;
  description: string;
  url: string;
  openHref: string;
  category: "classificacoes" | "algoritmos";
  cached: boolean;
}

export interface OfflineStatusSnapshot {
  online: boolean;
  swSupported: boolean;
  swRegistered: boolean;
  swActive: boolean;
  cachedCount: number;
  totalCount: number;
  lastSyncedAt: string | null;
  usageBytes: number | null;
  quotaBytes: number | null;
  resources: OfflineResourceStatus[];
}

export interface PrecacheResultItem {
  url: string;
  status: "cached" | "skipped" | "blocked" | "error";
  httpStatus?: number;
}

function dispatchOfflineStatusEvent() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OFFLINE_STATUS_EVENT));
  }
}

export function readOfflineMeta(): OfflineSyncMeta {
  if (typeof window === "undefined") return { lastSyncedAt: null };
  try {
    const raw = localStorage.getItem(OFFLINE_META_STORAGE_KEY);
    if (!raw) return { lastSyncedAt: null };
    const parsed = JSON.parse(raw) as Partial<OfflineSyncMeta>;
    return { lastSyncedAt: typeof parsed.lastSyncedAt === "string" ? parsed.lastSyncedAt : null };
  } catch {
    return { lastSyncedAt: null };
  }
}

function writeOfflineMeta(meta: OfflineSyncMeta) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(OFFLINE_META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // sem armazenamento
  }
}

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
    dispatchOfflineStatusEvent();
    return reg;
  } catch {
    return null;
  }
}

async function sendSwMessage<T>(payload: Record<string, unknown>, timeoutMs = 4000): Promise<T | null> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.getRegistration("/");
    const worker = navigator.serviceWorker.controller ?? reg?.active ?? reg?.waiting ?? null;
    if (!worker) return null;

    return await new Promise<T | null>((resolve) => {
      const channel = new MessageChannel();
      const timer = window.setTimeout(() => resolve(null), timeoutMs);
      channel.port1.onmessage = (event) => {
        window.clearTimeout(timer);
        resolve((event.data ?? null) as T | null);
      };
      worker.postMessage(payload, [channel.port2]);
    });
  } catch {
    return null;
  }
}

/**
 * Solicita ao Service Worker o pré-carregamento estrito de Classificações e Algoritmos
 * (somente quando online e respeitando todas as barreiras de autenticação/Cache-Control).
 */
export async function precacheClinicalOfflinePack(): Promise<PrecacheResultItem[]> {
  if (typeof window === "undefined") return [];
  await registerServiceWorker();

  const urls = OFFLINE_CLINICAL_RESOURCES.map((r) => r.url);
  const reply = await sendSwMessage<{ ok: boolean; results?: PrecacheResultItem[] }>(
    { type: "OSSO_PRECACHE_CLINICAL", urls },
    15000,
  );

  if (reply?.ok && Array.isArray(reply.results)) {
    const anyCached = reply.results.some((r) => r.status === "cached");
    if (anyCached) {
      writeOfflineMeta({ lastSyncedAt: new Date().toISOString() });
    }
    dispatchOfflineStatusEvent();
    return reply.results;
  }

  return [];
}

/**
 * Limpa integralmente o cache clínico (`ossohub-clinical-*`), via Service Worker e
 * diretamente via `window.caches` como defesa em profundidade. Chamado no logout e na
 * Central Offline.
 */
export async function clearClinicalOfflineCache(): Promise<void> {
  if (typeof window === "undefined") return;

  await sendSwMessage({ type: "OSSO_CLEAR_CLINICAL_CACHE" }, 2000);

  if ("caches" in window) {
    try {
      const keys = await window.caches.keys();
      await Promise.all(
        keys
          .filter((k) => k === CLINICAL_CACHE_NAME || k.startsWith(CLINICAL_CACHE_PREFIX))
          .map((k) => window.caches.delete(k)),
      );
    } catch {
      // ignora erro de acesso a CacheStorage
    }
  }

  try {
    localStorage.removeItem(OFFLINE_META_STORAGE_KEY);
  } catch {
    // ok
  }
  dispatchOfflineStatusEvent();
}

export async function inspectOfflineStatus(): Promise<OfflineStatusSnapshot> {
  const online = typeof navigator !== "undefined" ? navigator.onLine : true;
  const swSupported = typeof navigator !== "undefined" && "serviceWorker" in navigator;
  let swRegistered = false;
  let swActive = false;

  if (swSupported) {
    try {
      const reg = await navigator.serviceWorker.getRegistration("/");
      swRegistered = !!reg;
      swActive = !!(reg?.active || navigator.serviceWorker.controller);
    } catch {
      // ok
    }
  }

  const cachedPaths = new Set<string>();
  if (typeof window !== "undefined" && "caches" in window) {
    try {
      const hasClinical = await window.caches.has(CLINICAL_CACHE_NAME);
      if (hasClinical) {
        const cache = await window.caches.open(CLINICAL_CACHE_NAME);
        const reqs = await cache.keys();
        for (const req of reqs) {
          try {
            const u = new URL(req.url);
            cachedPaths.add(u.pathname);
          } catch {
            // ok
          }
        }
      }
    } catch {
      // ok
    }
  }

  let usageBytes: number | null = null;
  let quotaBytes: number | null = null;
  if (typeof navigator !== "undefined" && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      usageBytes = typeof est.usage === "number" ? est.usage : null;
      quotaBytes = typeof est.quota === "number" ? est.quota : null;
    } catch {
      // ok
    }
  }

  const resources: OfflineResourceStatus[] = OFFLINE_CLINICAL_RESOURCES.map((item) => ({
    ...item,
    cached: cachedPaths.has(item.url),
  }));

  return {
    online,
    swSupported,
    swRegistered,
    swActive,
    cachedCount: resources.filter((r) => r.cached).length,
    totalCount: resources.length,
    lastSyncedAt: readOfflineMeta().lastSyncedAt,
    usageBytes,
    quotaBytes,
    resources,
  };
}
