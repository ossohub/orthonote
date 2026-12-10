import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Scale, Library, ChevronLeft, ChevronRight, CheckCircle2, XCircle, TrendingUp, ShieldAlert, Activity, ClipboardList } from "lucide-react";
import { TEMAS_MUSC, TIPOS_TREINO, FONTES_MUSC_CURTO, acharTemaMusc, citarFonteMusc, type SecaoMusc } from "@/data/musculacao";
import { cn } from "@/lib/utils";
import { FigurasProvider, FigurasTopo, FiguraSecao } from "@/app/(main)/regioes/[regiao]/[tema]/FigurasTema";

export function generateStaticParams() {
  return TEMAS_MUSC.map((t) => ({ tema: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ tema: string }> }): Promise<Metadata> {
  const { tema } = await params;
  const t = acharTemaMusc(tema);
  return t ? { title: `${t.titulo} — Musculação`, description: t.resumo } : { title: "Musculação" };
}

function Bloco({ id, titulo, icone: Icone, children, className }: {
  id?: string; titulo: string; icone: React.ElementType; children: React.ReactNode; className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-32 rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4 sm:p-5", className)}>
      <h2 className="mb-3 flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-wide text-[#EADFC8]">
        <Icone className="h-4 w-4 shrink-0" /> {titulo}
      </h2>
      {children}
    </section>
  );
}

function Lista({ itens, cor = "bg-[#A3B1C6]" }: { itens: string[]; cor?: string }) {
  return (
    <ul className="space-y-1.5">
      {itens.map((t, i) => (
        <li key={i} className="flex gap-2 text-[14.5px] leading-relaxed text-[#DCE3EE]">
          <span className={cn("mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full", cor)} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function CorpoSecao({ s }: { s: SecaoMusc }) {
  return (
    <div className="space-y-3">
      {s.texto && <p className="text-[14.5px] leading-relaxed text-[#DCE3EE]">{s.texto}</p>}
      {s.itens?.length ? <Lista itens={s.itens} cor="bg-[#10B981]" /> : null}
      {s.tabela && (
        <div className="-mx-1 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
            <thead>
              <tr>{s.tabela.cab.map((c, i) => <th key={i} className="border-b border-[var(--line)] px-2 py-2 font-semibold text-[#EADFC8]">{c}</th>)}</tr>
            </thead>
            <tbody>
              {s.tabela.linhas.map((l, i) => (
                <tr key={i} className="align-top">
                  {l.map((c, j) => (
                    <td key={j} className={cn("border-b border-[var(--line)]/60 px-2 py-2 leading-relaxed", j === 0 ? "font-medium text-white" : "text-[#DCE3EE]")}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const GENERO = { todos: "Geral", feminino: "Feminino", masculino: "Masculino" } as const;

export default async function TemaMuscPage({ params }: { params: Promise<{ tema: string }> }) {
  const { tema } = await params;
  const t = acharTemaMusc(tema);
  if (!t) notFound();
  const mesmoTipo = TEMAS_MUSC.filter((x) => x.tipo === t.tipo);
  const idx = mesmoTipo.findIndex((x) => x.id === t.id);
  const ant = mesmoTipo[idx - 1];
  const prox = mesmoTipo[idx + 1];
  const tipo = TIPOS_TREINO.find((x) => x.id === t.tipo)!;
  const o = t.orientacoes ?? {};
  const temOrient = !!(o.progressao?.length || o.seguranca?.length || o.pode?.length || o.naoPode?.length);

  const atalhos = [
    { href: "#corpo", label: "Tema" },
    ...(t.divergencias?.length ? [{ href: "#divergencias", label: "Divergências" }] : []),
    ...(temOrient ? [{ href: "#orientacoes", label: "Orientações" }] : []),
    { href: "#fontes", label: "Fontes" },
  ];

  return (
    <div className="px-1 sm:px-2 lg:px-6 py-5 sm:py-8 max-w-4xl">
      <nav className="mb-3 flex flex-wrap items-center gap-1.5 text-[12.5px]" aria-label="Trilha">
        <Link href="/esporte" className="oh-eyebrow">Medicina Esportiva</Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#8C9AB0]" />
        <Link href={`/esporte/musculacao?t=${t.tipo}`} className="oh-eyebrow">Musculação · {tipo.titulo}</Link>
      </nav>

      <header className="mb-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="oh-marker bg-[#10B981]/12 text-[#6EE7B7]">{GENERO[t.genero]}</span>
          <span className="text-[12px] text-[#8C9AB0]">{t.grupo}</span>
        </div>
        <h1 className="text-[26px] font-bold leading-tight text-white sm:text-3xl">{t.titulo}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#C9D3E1]">{t.resumo}</p>
      </header>

      <nav className="sticky top-16 z-10 -mx-1 mb-4 flex gap-1.5 overflow-x-auto bg-[var(--film-0)]/95 px-1 py-2 backdrop-blur [scrollbar-width:none]" aria-label="Seções">
        {atalhos.map((a) => (
          <a key={a.href} href={a.href} className="shrink-0 rounded-full border border-[var(--line)] px-3 py-1 text-[12.5px] font-medium text-[#C9D3E1] hover:border-[#10B981]/40 hover:text-white">
            {a.label}
          </a>
        ))}
        <Link href="/esporte/musculacao/prescricao" className="shrink-0 rounded-full border border-[#10B981]/40 px-3 py-1 text-[12.5px] font-medium text-[#6EE7B7]">
          Prescrever treino
        </Link>
      </nav>

      <div className="space-y-4">
        <FigurasProvider regiao="musculacao" temaId={t.id} secoes={t.secoes.map((s) => s.t)}>
          <div id="corpo" className="scroll-mt-32 space-y-4">
            <FigurasTopo />
            {t.secoes.map((s, i) => (
              <Bloco key={i} titulo={s.t} icone={BookOpen}>
                <CorpoSecao s={s} />
                <FiguraSecao i={i} />
              </Bloco>
            ))}
          </div>
        </FigurasProvider>

        {t.divergencias?.length ? (
          <Bloco id="divergencias" titulo="Divergências e concordâncias entre autores" icone={Scale} className="border-amber-400/25 bg-amber-400/[0.04]">
            <ul className="space-y-3">
              {t.divergencias.map((d, i) => (
                <li key={i} className="rounded-xl border border-[var(--line)] p-3">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide",
                      d.tipo === "diverge" ? "bg-amber-400/15 text-amber-200" : "bg-[#10B981]/15 text-[#6EE7B7]")}>
                      {d.tipo === "diverge" ? "Diverge" : "Concorda"}
                    </span>
                    <span className="text-[14px] font-semibold text-white">{d.tema}</span>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#DCE3EE]">{d.texto}</p>
                  <p className="mt-1.5 text-[12px] text-[#8C9AB0]">Fontes: {d.fontes.map((f) => FONTES_MUSC_CURTO[f]).join(" · ")}</p>
                </li>
              ))}
            </ul>
          </Bloco>
        ) : null}

        {temOrient && (
          <div id="orientacoes" className="scroll-mt-32 grid gap-4 md:grid-cols-2">
            {o.progressao?.length ? <Bloco titulo="Progressão" icone={TrendingUp} className="md:col-span-2"><Lista itens={o.progressao} cor="bg-[#38D5E0]" /></Bloco> : null}
            {o.seguranca?.length ? <Bloco titulo="Segurança" icone={ShieldAlert} className="md:col-span-2"><Lista itens={o.seguranca} cor="bg-amber-300" /></Bloco> : null}
            {o.pode?.length ? <Bloco titulo="Pode" icone={CheckCircle2} className="border-[#10B981]/25"><Lista itens={o.pode} cor="bg-[#10B981]" /></Bloco> : null}
            {o.naoPode?.length ? <Bloco titulo="Não pode / evitar" icone={XCircle} className="border-[#F87171]/25 bg-[#F87171]/[0.03]"><Lista itens={o.naoPode} cor="bg-[#F87171]" /></Bloco> : null}
          </div>
        )}

        <Bloco id="fontes" titulo="Fontes" icone={Library}>
          <ul className="space-y-1.5">
            {t.fontes.map((f, i) => <li key={i} className="text-[13px] leading-relaxed text-[#A3B1C6]">{citarFonteMusc(f)}</li>)}
          </ul>
        </Bloco>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {ant ? (
          <Link href={`/esporte/musculacao/${ant.id}`} className="flex min-w-0 items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2.5 hover:border-white/20">
            <ChevronLeft className="h-4 w-4 shrink-0 text-[#8C9AB0]" />
            <span className="block truncate text-[13.5px] font-medium text-white">{ant.titulo}</span>
          </Link>
        ) : <span />}
        {prox && (
          <Link href={`/esporte/musculacao/${prox.id}`} className="flex min-w-0 items-center justify-end gap-2 rounded-xl border border-[var(--line)] px-3 py-2.5 text-right hover:border-white/20">
            <span className="block truncate text-[13.5px] font-medium text-white">{prox.titulo}</span>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#8C9AB0]" />
          </Link>
        )}
      </div>

      <p className="mt-8 flex gap-2 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        <Activity className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Conteúdo para profissionais, com palavras próprias a partir das fontes listadas. Ajuste a prescrição ao indivíduo.
        As figuras dos livros aparecem só para administradores, por direito autoral.
        <Link href="/esporte/musculacao/prescricao" className="ml-auto hidden shrink-0 items-center gap-1 text-[#6EE7B7] sm:flex"><ClipboardList className="h-3.5 w-3.5" /> Prescrição</Link>
      </p>
    </div>
  );
}
