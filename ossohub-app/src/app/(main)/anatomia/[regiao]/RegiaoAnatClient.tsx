"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ChevronRight, Search, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type T = { id: string; titulo: string; resumo: string; grupo: string; tags: string[] };
type E = { id: string; nome: string; resumo: string; grupo: string; figs: number };
type M = { id: string; nome: string; latim: string; grupo: string; acao: string; inervacao: string };

const semAcento = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const agrupar = <X extends { grupo: string }>(xs: X[]) => {
  const m = new Map<string, X[]>();
  xs.forEach((x) => m.set(x.grupo, [...(m.get(x.grupo) ?? []), x]));
  return [...m.entries()];
};

export function RegiaoAnatClient({ temas, testes, musculos }: { temas: T[]; testes: E[]; musculos: M[] }) {
  const router = useRouter();
  const path = usePathname();
  const sp = useSearchParams();
  const abas = [
    { id: "anatomia", l: `Anatomia (${temas.length})`, n: temas.length },
    { id: "musculos", l: `Músculos (${musculos.length})`, n: musculos.length },
    { id: "exame", l: `Exame físico (${testes.length})`, n: testes.length },
  ].filter((a) => a.n > 0);
  const aba = sp.get("aba") ?? abas[0]?.id ?? "anatomia";
  const q = sp.get("q") ?? "";
  const mudar = (k: string, v: string) => {
    const n = new URLSearchParams(sp.toString());
    if (v) n.set(k, v); else n.delete(k);
    router.replace(`${path}${n.toString() ? `?${n}` : ""}`, { scroll: false });
  };
  const termo = semAcento(q.trim());
  const ok = (s: string) => !termo || semAcento(s).includes(termo);

  const tf = useMemo(() => temas.filter((t) => ok([t.titulo, t.resumo, ...t.tags].join(" "))), [temas, termo]); // eslint-disable-line react-hooks/exhaustive-deps
  const ef = useMemo(() => testes.filter((t) => ok([t.nome, t.resumo, t.grupo].join(" "))), [testes, termo]); // eslint-disable-line react-hooks/exhaustive-deps
  const mf = useMemo(() => musculos.filter((m) => ok([m.nome, m.latim, m.acao, m.inervacao].join(" "))), [musculos, termo]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!abas.length) return <p className="text-[14px] text-[#8C9AB0]">Conteúdo desta região em preparação.</p>;

  return (
    <div>
      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]" role="tablist">
        {abas.map((a) => (
          <button key={a.id} type="button" role="tab" aria-selected={aba === a.id} onClick={() => mudar("aba", a.id)}
            className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold",
              aba === a.id ? "border-[#38D5E0]/50 bg-[#38D5E0]/15 text-[#7FE7EE]" : "border-[var(--line)] text-[#A3B1C6]")}>
            {a.l}
          </button>
        ))}
      </div>
      <label className="mb-5 flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--film-2)] px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-[#8C9AB0]" />
        <input value={q} onChange={(e) => mudar("q", e.target.value)} placeholder="Buscar (ex.: Lachman, nervo ulnar, supraespinal)"
          className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-[#6B7A90]" />
      </label>

      {aba === "anatomia" && agrupar(tf).map(([g, xs]) => (
        <section key={g} className="mb-5">
          <h2 className="oh-eyebrow mb-2">{g}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {xs.map((t) => (
              <li key={t.id}>
                <Link href={`/anatomia/tema/${t.id}`} className="flex h-full items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--film-2)] p-3 hover:border-white/20">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-semibold text-white">{t.titulo}</span>
                    <span className="mt-1 line-clamp-2 block text-[12.5px] text-[#A3B1C6]">{t.resumo}</span>
                  </span>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8C9AB0]" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {aba === "musculos" && agrupar(mf).map(([g, xs]) => (
        <section key={g} className="mb-5">
          <h2 className="oh-eyebrow mb-2">{g}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {xs.map((m) => (
              <li key={m.id}>
                <Link href={`/anatomia/musculos/${m.id}`} className="flex h-full items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--film-2)] p-3 hover:border-white/20">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-semibold text-white">{m.nome} <span className="oh-mono text-[11px] font-normal text-[#8C9AB0]">{m.latim}</span></span>
                    <span className="mt-1 block text-[12.5px] text-[#A3B1C6]"><b className="text-[#C9D3E1]">Ação:</b> {m.acao}</span>
                    <span className="block text-[12.5px] text-[#A3B1C6]"><b className="text-[#C9D3E1]">Inervação:</b> {m.inervacao}</span>
                  </span>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8C9AB0]" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {aba === "exame" && agrupar(ef).map(([g, xs]) => (
        <section key={g} className="mb-5">
          <h2 className="oh-eyebrow mb-2">{g}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {xs.map((t) => (
              <li key={t.id}>
                <Link href={`/anatomia/teste/${t.id}`} className="flex h-full items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--film-2)] p-3 hover:border-white/20">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-semibold leading-snug text-white">{t.nome}</span>
                    <span className="mt-1 line-clamp-2 block text-[12.5px] text-[#A3B1C6]">{t.resumo}</span>
                  </span>
                  {t.figs > 0 && <ImageIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-[#8C9AB0]" aria-label="tem figuras" />}
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8C9AB0]" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
