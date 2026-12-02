"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloudOff, Wifi, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  OFFLINE_STATUS_EVENT,
  inspectOfflineStatus,
  type OfflineStatusSnapshot,
} from "@/lib/pwaClient";
import { OFFLINE_CLINICAL_RESOURCES } from "@/lib/pwaPolicy";

/**
 * Widget compacto de status Offline / PWA fixado no rodapé da Sidebar,
 * com atalho direto para a Central Offline (/offline).
 */
export function SidebarOfflineWidget({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const active = pathname === "/offline" || pathname.startsWith("/offline/");
  const [status, setStatus] = useState<Pick<OfflineStatusSnapshot, "online" | "cachedCount" | "totalCount">>({
    online: true,
    cachedCount: 0,
    totalCount: OFFLINE_CLINICAL_RESOURCES.length,
  });

  useEffect(() => {
    let cancelled = false;
    async function refresh() {
      const snap = await inspectOfflineStatus();
      if (!cancelled) {
        setStatus({
          online: snap.online,
          cachedCount: snap.cachedCount,
          totalCount: snap.totalCount,
        });
      }
    }

    void refresh();
    window.addEventListener("online", refresh);
    window.addEventListener("offline", refresh);
    window.addEventListener(OFFLINE_STATUS_EVENT, refresh);
    return () => {
      cancelled = true;
      window.removeEventListener("online", refresh);
      window.removeEventListener("offline", refresh);
      window.removeEventListener(OFFLINE_STATUS_EVENT, refresh);
    };
  }, []);

  return (
    <div className="mt-3 pt-3 border-t border-[var(--line)] px-1">
      <Link
        href="/offline"
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors",
          active
            ? "border-[#38D5E0]/40 bg-[#38D5E0]/10"
            : status.online
              ? "border-white/[0.08] bg-white/[0.02] hover:border-[#38D5E0]/30 hover:bg-white/[0.04]"
              : "border-amber-400/35 bg-amber-500/10 hover:bg-amber-500/15",
        )}
      >
        <div
          className={cn(
            "grid h-7 w-7 shrink-0 place-items-center rounded-lg",
            status.online
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-amber-500/20 text-amber-300",
          )}
        >
          {status.online ? <Wifi className="h-3.5 w-3.5" /> : <CloudOff className="h-3.5 w-3.5" />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "inline-block h-1.5 w-1.5 rounded-full",
                status.online ? "bg-emerald-400" : "bg-amber-400",
              )}
            />
            <span className="text-xs font-semibold text-white truncate">
              {status.online ? "Central Offline" : "Modo Offline"}
            </span>
          </div>
          <p className="oh-mono text-[10.5px] text-[#8C9AB0] truncate">
            {status.cachedCount > 0
              ? `${status.cachedCount}/${status.totalCount} em cache local`
              : "Classif. & Algoritmos"}
          </p>
        </div>

        <ChevronRight className="h-3.5 w-3.5 text-[#6B7A90] group-hover:text-[#7FE7EE] shrink-0" />
      </Link>
    </div>
  );
}
