import Link from "next/link";
import { AREAS_ESP } from "@/data/esporte";
import { cn } from "@/lib/utils";

/** Abas da Medicina Esportiva (áreas + Musculação + Calculadoras). */
export const ABAS_ESPORTE: { id: string; titulo: string }[] = [
  ...AREAS_ESP.map((a) => ({ id: a.id as string, titulo: a.titulo })),
  { id: "musculacao", titulo: "Musculação" },
  { id: "calculadoras", titulo: "Calculadoras" },
];

export function AbasEsporte({ atual }: { atual: string }) {
  return (
    <nav className="mb-5 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label="Áreas da medicina esportiva">
      {ABAS_ESPORTE.map((a) => (
        <Link key={a.id} href={`/esporte/${a.id}`} aria-current={a.id === atual ? "page" : undefined}
          className={cn("shrink-0 rounded-lg border px-3 py-1.5 text-[13px] font-semibold",
            a.id === atual ? "border-[#10B981]/45 bg-[#10B981]/12 text-[#6EE7B7]" : "border-[var(--line)] text-[#A3B1C6] hover:text-white")}>
          {a.titulo}
        </Link>
      ))}
    </nav>
  );
}
