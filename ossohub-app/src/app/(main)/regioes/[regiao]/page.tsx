import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { REGIOES, regiaoInfo, temasDe } from "@/data/regioes";
import { AbasRegiao } from "./AbasRegiao";

export function generateStaticParams() {
  return REGIOES.map((r) => ({ regiao: r.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ regiao: string }> }): Promise<Metadata> {
  const { regiao } = await params;
  const r = regiaoInfo(regiao);
  return { title: r ? `${r.titulo} — Regiões` : "Regiões" };
}

export default async function RegiaoPage({ params }: { params: Promise<{ regiao: string }> }) {
  const { regiao } = await params;
  const r = regiaoInfo(regiao);
  if (!r) notFound();
  const temas = temasDe(regiao);

  return (
    <div className="px-1 sm:px-2 lg:px-6 py-6 sm:py-10 max-w-6xl">
      <nav className="mb-3 flex items-center gap-1.5 text-[12.5px]" aria-label="Trilha">
        <Link href="/regioes" className="oh-eyebrow">Regiões</Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#8C9AB0]" />
        <span className="oh-eyebrow">{r.titulo}</span>
      </nav>
      <header className="mb-6 rounded-3xl border border-[var(--line)] p-6 sm:p-8"
        style={{ background: "radial-gradient(600px 220px at 85% 0%, rgba(56,213,224,0.16), transparent 70%), linear-gradient(180deg, rgba(19,34,57,0.7), rgba(8,17,31,0.9))" }}>
        <div className="mb-3 flex items-center gap-3">
          <span className="oh-marker bg-[#38D5E0]/10 text-[#7FE7EE]">RG</span>
          <span className="oh-eyebrow">{temas.length} temas · nível subespecialista</span>
        </div>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{r.titulo}</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#A3B1C6]">{r.resumo}</p>
      </header>
      <AbasRegiao regiao={regiao} temas={temas} />
      <p className="mt-8 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        Conteúdo para profissionais, escrito com palavras próprias a partir das fontes citadas em cada tema. Divergências entre autores
        aparecem sinalizadas. As figuras dos livros ficam visíveis só para administradores, por direito autoral.
      </p>
    </div>
  );
}
