import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, HandMetal, Bone, Activity } from "lucide-react";
import { HubCardGrid } from "@/components/layout/HubCardGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { REGIOES_ANAT, TEMAS_ANAT, TESTES, musculosDe, temasAnatDe, testesDe } from "@/data/anatomia";
import { MUSCULOS } from "@/data/musculos";

export const metadata: Metadata = { title: "Anatomia e Exame Físico" };

export default function AnatomiaHub() {
  return (
    <PageShell>
      <PageHeader
        className="mb-6"
        marker="AN"
        tone="cyan"
        eyebrow={`${TEMAS_ANAT.length} temas · ${MUSCULOS.length} músculos · ${TESTES.length} testes`}
        title="Anatomia e Exame Físico"
        intro="Por região: anatomia (ossos, articulações, músculos com função, ação e inervação, nervos e vasos) e exame físico detalhado, com as figuras ligadas ao texto."
      />

      <div className="mb-6 grid gap-2 sm:grid-cols-3">
        <Link href="/anatomia/exame-fisico" className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4 hover:border-[#38D5E0]/40">
          <HandMetal className="h-5 w-5 text-[#7FE7EE]" /><span className="flex-1 text-[15px] font-semibold text-white">Todos os testes</span><ChevronRight className="h-4 w-4 text-[#8C9AB0]" />
        </Link>
        <Link href="/anatomia/musculos" className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4 hover:border-[#38D5E0]/40">
          <Activity className="h-5 w-5 text-[#7FE7EE]" /><span className="flex-1 text-[15px] font-semibold text-white">Músculos</span><ChevronRight className="h-4 w-4 text-[#8C9AB0]" />
        </Link>
        <Link href="/anatomia/geral" className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4 hover:border-[#38D5E0]/40">
          <Bone className="h-5 w-5 text-[#7FE7EE]" /><span className="flex-1 text-[15px] font-semibold text-white">Terminologia e princípios</span><ChevronRight className="h-4 w-4 text-[#8C9AB0]" />
        </Link>
      </div>

      <HubCardGrid
        columns="compact"
        groups={[{
          title: "Regiões",
          titleClassName: "oh-eyebrow mb-2",
          items: REGIOES_ANAT.filter((r) => r.id !== "geral").map((r) => ({
            kind: "custom" as const,
            key: r.id,
            children: (
              <Link href={`/anatomia/${r.id}`} className="group flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--film-2)] px-4 py-3 hover:border-[#38D5E0]/40">
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-white">{r.titulo}</span>
                  <span className="block text-[12.5px] text-[#A3B1C6]">{r.desc}</span>
                  <span className="oh-mono mt-1 block text-[11px] text-[#8C9AB0]">
                    {temasAnatDe(r.id).length} temas · {musculosDe(r.id).length} músculos · {testesDe(r.id).length} testes
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#8C9AB0]" />
              </Link>
            ),
          })),
        }]}
      />

      <p className="mt-8 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        Conteúdo para profissionais, com palavras próprias a partir das fontes citadas. As figuras dos livros aparecem só para administradores, por direito autoral.
      </p>
    </PageShell>
  );
}
