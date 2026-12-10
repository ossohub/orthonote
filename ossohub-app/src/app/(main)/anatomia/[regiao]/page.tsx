import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { REGIOES_ANAT, regiaoAnat, temasAnatDe, testesDe, musculosDe } from "@/data/anatomia";
import { RegiaoAnatClient } from "./RegiaoAnatClient";

export function generateStaticParams() {
  return REGIOES_ANAT.map((r) => ({ regiao: r.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ regiao: string }> }): Promise<Metadata> {
  const { regiao } = await params;
  return { title: `${regiaoAnat(regiao)?.titulo ?? "Região"} — Anatomia e Exame Físico` };
}

export default async function RegiaoAnatPage({ params }: { params: Promise<{ regiao: string }> }) {
  const { regiao } = await params;
  const r = regiaoAnat(regiao);
  if (!r) notFound();
  const temas = temasAnatDe(r.id).map((t) => ({ id: t.id, titulo: t.titulo, resumo: t.resumo, grupo: t.grupo, tags: t.tags }));
  const testes = testesDe(r.id).map((t) => ({ id: t.id, nome: t.nome, resumo: t.resumo, grupo: t.grupo, figs: t.figs?.length ?? 0 }));
  const musculos = musculosDe(r.id).map((m) => ({ id: m.id, nome: m.nome, latim: m.latim, grupo: m.grupo, acao: m.acao, inervacao: m.inervacao }));
  return (
    <div className="px-1 sm:px-2 lg:px-6 py-5 sm:py-8 max-w-5xl">
      <header className="mb-4">
        <Link href="/anatomia" className="oh-eyebrow">Anatomia e Exame Físico</Link>
        <h1 className="mt-2 text-3xl font-bold text-white">{r.titulo}</h1>
        <p className="mt-1.5 text-[14.5px] text-[#A3B1C6]">{r.desc}</p>
      </header>
      <nav className="mb-5 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label="Regiões">
        {REGIOES_ANAT.map((x) => (
          <Link key={x.id} href={`/anatomia/${x.id}`} aria-current={x.id === r.id ? "page" : undefined}
            className={`shrink-0 rounded-lg border px-3 py-1.5 text-[13px] font-semibold ${x.id === r.id ? "border-[#38D5E0]/45 bg-[#38D5E0]/12 text-[#7FE7EE]" : "border-[var(--line)] text-[#A3B1C6]"}`}>
            {x.titulo}
          </Link>
        ))}
      </nav>
      <Suspense fallback={null}>
        <RegiaoAnatClient temas={temas} testes={testes} musculos={musculos} />
      </Suspense>
    </div>
  );
}
