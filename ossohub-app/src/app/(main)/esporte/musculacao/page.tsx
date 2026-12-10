import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ClipboardList, ArrowUpRight } from "lucide-react";
import { TEMAS_MUSC, EXERCICIOS } from "@/data/musculacao";
import { AbasEsporte } from "../AbasEsporte";
import { MusculacaoClient } from "./MusculacaoClient";

export const metadata: Metadata = { title: "Musculação — Medicina Esportiva" };

export default function MusculacaoPage() {
  return (
    <div className="px-1 sm:px-2 lg:px-6 py-5 sm:py-8">
      <header className="mb-4">
        <Link href="/esporte" className="oh-eyebrow">Medicina Esportiva</Link>
        <h1 className="mt-2 text-3xl font-bold text-white">Musculação</h1>
        <p className="mt-1.5 max-w-2xl text-[14.5px] leading-relaxed text-[#A3B1C6]">
          {TEMAS_MUSC.length} temas por público e por tipo de treino, exercícios por grupo muscular e uma ferramenta de prescrição baseada nas fontes.
        </p>
      </header>
      <AbasEsporte atual="musculacao" />

      <Link href="/esporte/musculacao/prescricao"
        className="group mb-5 flex items-center gap-3 rounded-2xl border border-[#10B981]/35 bg-[#10B981]/[0.07] p-4 hover:border-[#10B981]/60">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#10B981]/15 text-[#6EE7B7]"><ClipboardList className="h-5 w-5" /></span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-[15px] font-semibold text-white">
            Prescrição de treino <ArrowUpRight className="h-4 w-4 text-[#8C9AB0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          <span className="mt-0.5 block text-[13px] leading-relaxed text-[#A3B1C6]">
            Gênero, idade, nível, objetivo, dias, equipamento e restrições → divisão, variáveis e treino montado ({EXERCICIOS.length} exercícios).
          </span>
        </span>
      </Link>

      <Suspense fallback={null}>
        <MusculacaoClient />
      </Suspense>

      <p className="mt-8 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        Conteúdo educativo para profissionais de saúde e do exercício, resumido com palavras próprias a partir das fontes citadas em cada tema.
        As figuras dos livros aparecem só para administradores, por direito autoral.
      </p>
    </div>
  );
}
