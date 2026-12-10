import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { REGIOES_ANAT, testesDe } from "@/data/anatomia";

export const metadata: Metadata = { title: "Exame físico — Anatomia e Exame Físico" };

export default function ExameFisicoHub() {
  return (
    <div className="px-1 sm:px-2 lg:px-6 py-5 sm:py-8 max-w-5xl">
      <header className="mb-5">
        <Link href="/anatomia" className="oh-eyebrow">Anatomia e Exame Físico</Link>
        <h1 className="mt-2 text-3xl font-bold text-white">Exame físico</h1>
        <p className="mt-1.5 text-[14.5px] text-[#A3B1C6]">Testes por região: técnica, interpretação, acurácia e figuras ligadas ao texto.</p>
      </header>
      <div className="space-y-6">
        {REGIOES_ANAT.map((r) => {
          const xs = testesDe(r.id);
          if (!xs.length) return null;
          return (
            <section key={r.id}>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="oh-eyebrow">{r.titulo} · {xs.length}</h2>
                <Link href={`/anatomia/${r.id}?aba=exame`} className="text-[12.5px] text-[#7FE7EE]">Ver região</Link>
              </div>
              <ul className="grid gap-1.5 sm:grid-cols-2">
                {xs.map((t) => (
                  <li key={t.id}>
                    <Link href={`/anatomia/teste/${t.id}`} className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--film-2)] px-3 py-2 text-[13.5px] text-white hover:border-white/20">
                      <span className="min-w-0 flex-1 truncate">{t.nome}</span><ChevronRight className="h-4 w-4 shrink-0 text-[#8C9AB0]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
