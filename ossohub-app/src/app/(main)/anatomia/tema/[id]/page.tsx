import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Library, ChevronRight, ExternalLink } from "lucide-react";
import { TEMAS_ANAT, acharTemaAnat, regiaoAnat, type SecaoAnat } from "@/data/anatomia";
import { cn } from "@/lib/utils";
import { FigurasProvider, FigurasTopo, FiguraSecao } from "@/app/(main)/regioes/[regiao]/[tema]/FigurasTema";

export function generateStaticParams() {
  return TEMAS_ANAT.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = acharTemaAnat(id);
  return t ? { title: `${t.titulo} — Anatomia`, description: t.resumo } : { title: "Anatomia" };
}

function Bloco({ titulo, icone: Icone, children, className, id }: { titulo: string; icone: React.ElementType; children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("scroll-mt-32 rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4 sm:p-5", className)}>
      <h2 className="mb-3 flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-wide text-[#EADFC8]"><Icone className="h-4 w-4 shrink-0" /> {titulo}</h2>
      {children}
    </section>
  );
}

function CorpoSecao({ s }: { s: SecaoAnat }) {
  return (
    <div className="space-y-3">
      {s.texto && <p className="text-[14.5px] leading-relaxed text-[#DCE3EE]">{s.texto}</p>}
      {s.itens?.length ? (
        <ul className="space-y-1.5">
          {s.itens.map((x, i) => (
            <li key={i} className="flex gap-2 text-[14.5px] leading-relaxed text-[#DCE3EE]"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#38D5E0]" /><span>{x}</span></li>
          ))}
        </ul>
      ) : null}
      {s.tabela && (
        <div className="-mx-1 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
            <thead><tr>{s.tabela.cab.map((c, i) => <th key={i} className="border-b border-[var(--line)] px-2 py-2 font-semibold text-[#EADFC8]">{c}</th>)}</tr></thead>
            <tbody>
              {s.tabela.linhas.map((l, i) => (
                <tr key={i} className="align-top">{l.map((c, j) => <td key={j} className={cn("border-b border-[var(--line)]/60 px-2 py-2 leading-relaxed", j === 0 ? "font-medium text-white" : "text-[#DCE3EE]")}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default async function TemaAnatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = acharTemaAnat(id);
  if (!t) notFound();
  const r = regiaoAnat(t.regiao)!;
  return (
    <div className="px-1 sm:px-2 lg:px-6 py-5 sm:py-8 max-w-4xl">
      <nav className="mb-3 flex flex-wrap items-center gap-1.5 text-[12.5px]">
        <Link href="/anatomia" className="oh-eyebrow">Anatomia e Exame Físico</Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#8C9AB0]" />
        <Link href={`/anatomia/${r.id}`} className="oh-eyebrow">{r.titulo}</Link>
      </nav>
      <header className="mb-4">
        <span className="text-[12px] text-[#8C9AB0]">{t.grupo}</span>
        <h1 className="text-[26px] font-bold leading-tight text-white sm:text-3xl">{t.titulo}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#C9D3E1]">{t.resumo}</p>
        {t.origem && (
          <Link href={t.origem.href} className="mt-2 inline-flex items-center gap-1 text-[12.5px] text-[#7FE7EE]">
            Também em: {t.origem.label} <ExternalLink className="h-3 w-3" />
          </Link>
        )}
      </header>
      <div className="space-y-4">
        <FigurasProvider regiao={t.figuras.regiao} temaId={t.figuras.tema} secoes={t.secoes.map((s) => s.t)}>
          <div className="space-y-4">
            <FigurasTopo />
            {t.secoes.map((s, i) => (
              <Bloco key={i} titulo={s.t} icone={BookOpen}>
                <CorpoSecao s={s} />
                <FiguraSecao i={i} />
              </Bloco>
            ))}
          </div>
        </FigurasProvider>
        <Bloco titulo="Fontes" icone={Library}>
          <ul className="space-y-1.5">{t.fontesTexto.map((f, i) => <li key={i} className="text-[13px] text-[#A3B1C6]">{f}</li>)}</ul>
        </Bloco>
      </div>
    </div>
  );
}
