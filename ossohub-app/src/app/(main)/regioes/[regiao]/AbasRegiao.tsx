"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AbaRegiao, TemaRegiao } from "@/data/regioes/types";
import { ABAS_REGIAO } from "@/data/regioes/types";

const semAcento = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function AbasRegiao({ regiao, temas }: { regiao: string; temas: TemaRegiao[] }) {
  const [aba, setAba] = useState<AbaRegiao>("ortopedia");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    const h = window.location.hash.replace("#", "") as AbaRegiao;
    if (ABAS_REGIAO.some((a) => a.id === h)) setAba(h);
  }, []);

  const escolher = (id: AbaRegiao) => {
    setAba(id);
    history.replaceState(null, "", `#${id}`);
  };

  const lista = useMemo(() => {
    const q = semAcento(busca.trim());
    return temas.filter((t) => (q ? semAcento([t.titulo, t.resumo, ...t.tags].join(" ")).includes(q) : t.aba === aba));
  }, [temas, aba, busca]);

  const grupos = useMemo(() => {
    const m = new Map<string, TemaRegiao[]>();
    for (const t of lista) m.set(t.grupo, [...(m.get(t.grupo) ?? []), t]);
    return [...m.entries()];
  }, [lista]);

  return (
    <div>
      <div className="mb-4 flex gap-1.5 overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Abas">
        {ABAS_REGIAO.map((a) => {
          const n = temas.filter((t) => t.aba === a.id).length;
          return (
            <button key={a.id} type="button" role="tab" aria-selected={!busca && aba === a.id} onClick={() => { setBusca(""); escolher(a.id); }}
              className={cn("shrink-0 rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                !busca && aba === a.id ? "border-[#38D5E0]/60 bg-[#38D5E0]/15 text-white" : "border-[var(--line)] text-[#C9D3E1] hover:text-white")}>
              {a.titulo} <span className="ml-1 text-[12px] font-normal text-[#8C9AB0]">{n}</span>
            </button>
          );
        })}
      </div>

      <label className="mb-5 flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--film-2)] px-3 py-2.5">
        <Search className="h-4 w-4 text-[#8C9AB0]" />
        <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar em todas as abas (ex.: Schatzker, LPFM, revisão)"
          className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-[#8C9AB0]" />
      </label>

      {!busca && <p className="mb-4 text-[13.5px] text-[#A3B1C6]">{ABAS_REGIAO.find((a) => a.id === aba)?.desc}</p>}

      {grupos.length === 0 ? (
        <p className="rounded-xl border border-[var(--line)] p-4 text-[14px] text-[#A3B1C6]">Nenhum tema encontrado.</p>
      ) : (
        <div className="space-y-6">
          {grupos.map(([g, itens]) => (
            <section key={g}>
              <h2 className="oh-eyebrow mb-2">{g}</h2>
              <ul className="grid gap-2 md:grid-cols-2">
                {itens.map((t) => (
                  <li key={t.id}>
                    <Link href={`/regioes/${regiao}/${t.id}`}
                      className="group flex h-full items-start justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--film-2)] px-4 py-2.5 hover:border-[#38D5E0]/40">
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold leading-snug text-white">{t.titulo}</span>
                        <span className="mt-1 line-clamp-1 text-[13px] leading-snug text-[#8C9AB0]" title={t.resumo}>{t.resumo}</span>
                      </span>
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8C9AB0]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
