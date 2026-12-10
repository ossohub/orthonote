import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, HandMetal, Bone, Activity } from "lucide-react";
import { REGIOES_ANAT, TEMAS_ANAT, TESTES, musculosDe, temasAnatDe, testesDe } from "@/data/anatomia";
import { MUSCULOS } from "@/data/musculos";

export const metadata: Metadata = { title: "Anatomia e Exame Físico" };

export default function AnatomiaHub() {
  return (
    <div className="px-1 sm:px-2 lg:px-6 py-6 sm:py-10 max-w-6xl">
      <header className="mb-6 rounded-3xl border border-[var(--line)] p-6 sm:p-8"
        style={{ background: "radial-gradient(600px 220px at 85% 0%, rgba(56,213,224,0.16), transparent 70%), linear-gradient(180deg, rgba(19,34,57,0.7), rgba(8,17,31,0.9))" }}>
        <div className="mb-4 flex items-center gap-3">
          <span className="oh-marker bg-[#38D5E0]/10 text-[#7FE7EE]">AN</span>
          <span className="oh-eyebrow">{TEMAS_ANAT.length} temas · {MUSCULOS.length} músculos · {TESTES.length} testes</span>
        </div>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">Anatomia e Exame Físico</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#A3B1C6]">
          Por região: anatomia (ossos, articulações, músculos com função, ação e inervação, nervos e vasos) e exame físico
          detalhado, com as figuras ligadas ao texto.
        </p>
      </header>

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

      <h2 className="oh-eyebrow mb-2">Regiões</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {REGIOES_ANAT.filter((r) => r.id !== "geral").map((r) => (
          <li key={r.id}>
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
          </li>
        ))}
      </ul>

      <p className="mt-8 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        Conteúdo para profissionais, com palavras próprias a partir das fontes citadas. As figuras dos livros aparecem só para administradores, por direito autoral.
      </p>
    </div>
  );
}
