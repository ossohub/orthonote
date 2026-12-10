"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { TEMAS_MUSC, TIPOS_TREINO, type Genero, type TipoTreino } from "@/data/musculacao";

const PUBLICOS: { id: "tudo" | Genero; titulo: string }[] = [
  { id: "tudo", titulo: "Todos os temas" },
  { id: "todos", titulo: "Geral" },
  { id: "feminino", titulo: "Feminino" },
  { id: "masculino", titulo: "Masculino" },
];
const ROTULO_GENERO: Record<Genero, { l: string; cls: string }> = {
  todos: { l: "Geral", cls: "bg-white/5 text-[#A3B1C6]" },
  feminino: { l: "Feminino", cls: "bg-pink-400/15 text-pink-200" },
  masculino: { l: "Masculino", cls: "bg-sky-400/15 text-sky-200" },
};
const semAcento = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function MusculacaoClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const publico = (sp.get("p") as "tudo" | Genero) || "tudo";
  const tipo = (sp.get("t") as "tudo" | TipoTreino) || "tudo";
  const q = sp.get("q") ?? "";

  const mudar = (k: string, v: string) => {
    const n = new URLSearchParams(sp.toString());
    if (!v || v === "tudo") n.delete(k); else n.set(k, v);
    router.replace(`/esporte/musculacao${n.toString() ? `?${n}` : ""}`, { scroll: false });
  };

  const lista = useMemo(() => {
    const termo = semAcento(q.trim());
    return TEMAS_MUSC.filter((t) =>
      (publico === "tudo" || t.genero === publico) &&
      (tipo === "tudo" || t.tipo === tipo) &&
      (!termo || semAcento([t.titulo, t.resumo, t.grupo, ...t.tags, ...t.secoes.map((s) => s.t)].join(" ")).includes(termo)));
  }, [publico, tipo, q]);

  const tiposComTema = TIPOS_TREINO.filter((x) => TEMAS_MUSC.some((t) => t.tipo === x.id && (publico === "tudo" || t.genero === publico)));
  const grupos = TIPOS_TREINO.map((x) => ({ ...x, temas: lista.filter((t) => t.tipo === x.id) })).filter((g) => g.temas.length);

  return (
    <div>
      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]" role="tablist" aria-label="Público">
        {PUBLICOS.map((p) => (
          <button key={p.id} type="button" role="tab" aria-selected={publico === p.id} onClick={() => mudar("p", p.id)}
            className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold",
              publico === p.id ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#6EE7B7]" : "border-[var(--line)] text-[#A3B1C6]")}>
            {p.titulo}
          </button>
        ))}
      </div>
      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label="Tipo de treino">
        <button type="button" onClick={() => mudar("t", "tudo")}
          className={cn("shrink-0 rounded-lg border px-2.5 py-1 text-[12.5px]", tipo === "tudo" ? "border-white/30 text-white" : "border-[var(--line)] text-[#8C9AB0]")}>
          Todos os tipos
        </button>
        {tiposComTema.map((x) => (
          <button key={x.id} type="button" onClick={() => mudar("t", x.id)}
            className={cn("shrink-0 rounded-lg border px-2.5 py-1 text-[12.5px]", tipo === x.id ? "border-white/30 text-white" : "border-[var(--line)] text-[#8C9AB0]")}>
            {x.titulo}
          </button>
        ))}
      </div>
      <label className="mb-5 flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--film-2)] px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-[#8C9AB0]" />
        <input value={q} onChange={(e) => mudar("q", e.target.value)} placeholder="Buscar tema ou exercício (ex.: agachamento, glúteo, RIR)"
          className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-[#6B7A90]" />
      </label>

      {!grupos.length && <p className="text-[14px] text-[#8C9AB0]">Nenhum tema encontrado.</p>}
      <div className="space-y-6">
        {grupos.map((g) => (
          <section key={g.id}>
            <h2 className="mb-1 text-[13px] font-semibold uppercase tracking-wide text-[#EADFC8]">{g.titulo}</h2>
            <p className="mb-2.5 text-[12.5px] text-[#8C9AB0]">{g.desc}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {g.temas.map((t) => (
                <li key={t.id}>
                  <Link href={`/esporte/musculacao/${t.id}`}
                    className="flex h-full items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--film-2)] p-3 hover:border-white/20">
                    <span className="min-w-0 flex-1">
                      <span className="mb-1 flex flex-wrap items-center gap-1.5">
                        <span className={cn("rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide", ROTULO_GENERO[t.genero].cls)}>{ROTULO_GENERO[t.genero].l}</span>
                        <span className="text-[11.5px] text-[#8C9AB0]">{t.grupo}</span>
                      </span>
                      <span className="block text-[14.5px] font-semibold leading-snug text-white">{t.titulo}</span>
                      <span className="mt-1 line-clamp-2 block text-[12.5px] leading-relaxed text-[#A3B1C6]">{t.resumo}</span>
                    </span>
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8C9AB0]" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
