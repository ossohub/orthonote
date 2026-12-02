"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  CheckCircle2,
  CloudDownload,
  CloudOff,
  ExternalLink,
  GitBranch,
  HardDrive,
  LayoutGrid,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Trash2,
  Wifi,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  OFFLINE_STATUS_EVENT,
  clearClinicalOfflineCache,
  inspectOfflineStatus,
  precacheClinicalOfflinePack,
  registerServiceWorker,
  type OfflineStatusSnapshot,
} from "@/lib/pwaClient";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function formatBytes(bytes: number | null): string {
  if (bytes === null) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function OfflineClient() {
  const [status, setStatus] = useState<OfflineStatusSnapshot | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const refresh = useCallback(async () => {
    const snap = await inspectOfflineStatus();
    setStatus(snap);
  }, []);

  useEffect(() => {
    void registerServiceWorker().then(() => refresh());

    const onChange = () => {
      void refresh();
    };
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("online", onChange);
    window.addEventListener("offline", onChange);
    window.addEventListener(OFFLINE_STATUS_EVENT, onChange);
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => {
      window.removeEventListener("online", onChange);
      window.removeEventListener("offline", onChange);
      window.removeEventListener(OFFLINE_STATUS_EVENT, onChange);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
    };
  }, [refresh]);

  async function handleSyncOffline() {
    if (!navigator.onLine) {
      toast.error("Você está offline. Conecte-se à internet para sincronizar o pacote.");
      return;
    }
    setSyncing(true);
    try {
      const results = await precacheClinicalOfflinePack();
      await refresh();
      const cached = results.filter((r) => r.status === "cached").length;
      const skipped = results.filter((r) => r.status === "skipped").length;
      if (cached > 0) {
        toast.success(
          `${cached} recurso(s) de Classificações & Algoritmos salvo(s) para uso offline${skipped ? ` (${skipped} ignorado(s) por política de segurança/cabeçalho)` : ""}.`,
        );
      } else {
        toast.info(
          "Nenhum item pôde ser salvo agora — verifique se o Service Worker está ativo e se você está autenticado.",
        );
      }
    } finally {
      setSyncing(false);
    }
  }

  async function handleClearCache() {
    setClearing(true);
    try {
      await clearClinicalOfflineCache();
      await refresh();
      toast.success("Cache clínico offline removido deste dispositivo.");
    } finally {
      setClearing(false);
    }
  }

  async function handleInstallPwa() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") {
      toast.success("OssoHub instalado na tela inicial!");
      setInstallPrompt(null);
    }
  }

  const online = status?.online ?? true;

  return (
    <div className="px-1 sm:px-2 lg:px-6 py-6 sm:py-9 max-w-5xl space-y-6">
      {/* Cabeçalho */}
      <header
        className="relative overflow-hidden rounded-3xl border border-[var(--line)] p-6 sm:p-8"
        style={{
          background:
            "radial-gradient(600px 220px at 85% 0%, rgba(56,213,224,0.16), transparent 70%), linear-gradient(180deg, rgba(19,34,57,0.72), rgba(8,17,31,0.92))",
        }}
      >
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <span className="oh-marker bg-[#38D5E0]/15 text-[#7FE7EE]">PWA</span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold",
              online
                ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-200"
                : "border-amber-400/40 bg-amber-500/15 text-amber-200",
            )}
          >
            {online ? <Wifi className="h-3.5 w-3.5" /> : <CloudOff className="h-3.5 w-3.5" />}
            {online ? "Conectado (Online)" : "Sem conexão (Modo Offline)"}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white">Central Offline &amp; PWA</h1>
        <p className="mt-2 max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#A3B1C6]">
          Disponibilize <strong>Classificações</strong> e <strong>Algoritmos de Conduta</strong>{" "}
          para consulta rápida mesmo sem sinal no centro cirúrgico ou pronto-socorro. Imagens
          autenticadas e dados privados nunca são gravados em cache e todo o cache clínico é limpo
          automaticamente ao sair da conta.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={syncing || !online}
            onClick={handleSyncOffline}
            className="btn-teal inline-flex items-center gap-2 !py-2.5 !px-4 !text-xs disabled:opacity-50"
          >
            {syncing ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <CloudDownload className="h-4 w-4" />
            )}
            {syncing ? "Sincronizando pacote..." : "Baixar / Atualizar Classificações & Algoritmos"}
          </button>

          <button
            type="button"
            disabled={clearing}
            onClick={handleClearCache}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-semibold text-red-200 hover:bg-red-500/20 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {clearing ? "Limpando..." : "Limpar cache clínico"}
          </button>

          {installPrompt && (
            <button
              type="button"
              onClick={handleInstallPwa}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#38D5E0]/40 bg-[#38D5E0]/15 px-3.5 py-2.5 text-xs font-semibold text-[#7FE7EE] hover:bg-[#38D5E0]/25"
            >
              <Smartphone className="h-4 w-4" /> Instalar app (PWA)
            </button>
          )}
        </div>
      </header>

      {/* Cartões de diagnóstico */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="ossohub-card p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#8C9AB0] oh-mono">
            Service Worker
          </p>
          <p className="mt-1 text-lg font-bold text-white">
            {!status
              ? "Verificando..."
              : !status.swSupported
                ? "Indisponível"
                : status.swActive
                  ? "Ativo"
                  : status.swRegistered
                    ? "Registrado"
                    : "Inativo"}
          </p>
          <p className="text-xs text-[#A3B1C6] mt-0.5">Escopo: /sw.js (shell mínimo)</p>
        </div>

        <div className="ossohub-card p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#8C9AB0] oh-mono">
            Pacote Clínico Offline
          </p>
          <p className="mt-1 text-lg font-bold text-[#7FE7EE]">
            {status ? `${status.cachedCount} / ${status.totalCount}` : "—"}
          </p>
          <p className="text-xs text-[#A3B1C6] mt-0.5">
            {status?.lastSyncedAt
              ? `Atualizado em ${new Date(status.lastSyncedAt).toLocaleString("pt-BR")}`
              : "Ainda não sincronizado"}
          </p>
        </div>

        <div className="ossohub-card p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#8C9AB0] oh-mono flex items-center gap-1.5">
            <HardDrive className="h-3.5 w-3.5" /> Armazenamento Local
          </p>
          <p className="mt-1 text-lg font-bold text-white">
            {formatBytes(status?.usageBytes ?? null)}
          </p>
          <p className="text-xs text-[#A3B1C6] mt-0.5">
            Cota estimada: {formatBytes(status?.quotaBytes ?? null)}
          </p>
        </div>
      </div>

      {/* Lista de módulos permitidos offline */}
      <section className="ossohub-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-white">
            Conteúdo liberado offline (Classificações &amp; Algoritmos)
          </h2>
          <button
            type="button"
            onClick={() => void refresh()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs text-[#C9D3E1] hover:bg-white/[0.08]"
          >
            <RefreshCw className="h-3 w-3" /> Atualizar status
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(status?.resources ?? []).map((item) => (
            <div
              key={item.id}
              className={cn(
                "rounded-xl border p-4 flex items-start justify-between gap-3",
                item.cached
                  ? "border-emerald-400/30 bg-emerald-500/[0.07]"
                  : "border-white/10 bg-white/[0.02]",
              )}
            >
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-xl",
                    item.category === "algoritmos"
                      ? "bg-[#38D5E0]/15 text-[#7FE7EE]"
                      : "bg-[#EADFC8]/15 text-[#EADFC8]",
                  )}
                >
                  {item.category === "algoritmos" ? (
                    <GitBranch className="h-4 w-4" />
                  ) : (
                    <LayoutGrid className="h-4 w-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <span
                      className={cn(
                        "oh-mono inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        item.cached
                          ? "bg-emerald-500/20 text-emerald-200"
                          : "bg-white/[0.07] text-[#8C9AB0]",
                      )}
                    >
                      {item.cached && <CheckCircle2 className="h-3 w-3" />}
                      {item.cached ? "Em cache" : "Somente online"}
                    </span>
                  </div>
                  <p className="text-xs text-[#A3B1C6] mt-1">{item.description}</p>
                  <p className="oh-mono text-[10.5px] text-[#8C9AB0] mt-1">{item.url}</p>
                </div>
              </div>

              <Link
                href={item.openHref}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-[#7FE7EE] hover:bg-white/[0.09]"
              >
                Abrir <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Garantias de segurança e proteção de imagens autenticadas */}
      <section className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-emerald-200">
          <ShieldCheck className="h-5 w-5" /> Proteção de dados e imagens autenticadas
        </div>
        <ul className="space-y-1.5 text-xs text-[#C9D3E1] list-disc pl-5 leading-relaxed">
          <li>
            <strong>Escopo clínico restrito:</strong> apenas Classificações e Algoritmos (
            <code>/algoritmos.html</code>, <code>/algoritmos/*</code>, <code>/index.html</code>,{" "}
            <code>/tools/classificacoes</code>, <code>/tools/algoritmos</code>,{" "}
            <code>/pediatria/classificacoes</code>) + shell mínimo entram em cache.
          </li>
          <li>
            <strong>Imagens autenticadas nunca são cacheadas:</strong> requisições para{" "}
            <code>/img/*</code>, <code>/mensuracao/*</code>, <strong>Supabase Storage</strong> (
            <code>*.supabase.co</code> / <code>/storage/v1/*</code>), respostas com{" "}
            <code>Cache-Control: private</code> ou <code>no-store</code> e redirecionamentos para{" "}
            <code>/login</code> são bloqueados no Service Worker.
          </li>
          <li>
            <strong>Limpeza no logout:</strong> ao clicar em <em>Sair</em> (ou encerrar a sessão), o
            cache clínico <code>ossohub-clinical-*</code> é apagado imediatamente deste dispositivo.
          </li>
        </ul>
      </section>
    </div>
  );
}
