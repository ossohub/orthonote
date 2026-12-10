import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hand, CheckCircle2, XCircle, AlertTriangle, BarChart3, Library, ChevronRight, ChevronLeft } from "lucide-react";
import { TESTES, acharTeste, regiaoAnat, citarFonteAnat } from "@/data/anatomia";
import { cn } from "@/lib/utils";
import { FigurasProvider, FigurasTopo, FiguraSecao } from "@/app/(main)/regioes/[regiao]/[tema]/FigurasTema";

export function generateStaticParams() {
  return TESTES.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = acharTeste(id);
  return t ? { title: `${t.nome} — Exame físico`, description: t.resumo } : { title: "Exame físico" };
}

function Bloco({ titulo, icone: Icone, children, className }: { titulo: string; icone: React.ElementType; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4 sm:p-5", className)}>
      <h2 className="mb-2.5 flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-wide text-[#EADFC8]"><Icone className="h-4 w-4 shrink-0" /> {titulo}</h2>
      {children}
    </section>
  );
}

const P = ({ t }: { t: string }) => <p className="whitespace-pre-line text-[14.5px] leading-relaxed text-[#DCE3EE]">{t}</p>;

/** Seções do teste, na ordem em que as figuras podem ser associadas (secao_index). */
const SECOES_TESTE = ["Técnica", "Interpretação"];

export default async function TestePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = acharTeste(id);
  if (!t) notFound();
  const r = regiaoAnat(t.regiao)!;
  const mesmos = TESTES.filter((x) => x.regiao === t.regiao);
  const i = mesmos.findIndex((x) => x.id === t.id);
  const ant = mesmos[i - 1], prox = mesmos[i + 1];
  return (
    <div className="px-1 sm:px-2 lg:px-6 py-5 sm:py-8 max-w-4xl">
      <nav className="mb-3 flex flex-wrap items-center gap-1.5 text-[12.5px]">
        <Link href="/anatomia" className="oh-eyebrow">Anatomia e Exame Físico</Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#8C9AB0]" />
        <Link href={`/anatomia/${r.id}?aba=exame`} className="oh-eyebrow">{r.titulo} · Exame físico</Link>
      </nav>
      <header className="mb-4">
        <span className="text-[12px] text-[#8C9AB0]">{t.grupo}</span>
        <h1 className="text-[24px] font-bold leading-tight text-white sm:text-3xl">{t.nome}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[#C9D3E1]">{t.resumo}</p>
      </header>
      <FigurasProvider regiao="anatomia" temaId={t.id} secoes={SECOES_TESTE}>
        <div className="space-y-4">
          <FigurasTopo />
          <Bloco titulo="Técnica" icone={Hand}>
            <P t={t.tecnica} />
            <FiguraSecao i={0} />
          </Bloco>
          <div className="grid gap-4 md:grid-cols-2">
            <Bloco titulo="Positivo" icone={CheckCircle2} className="border-[#10B981]/25"><P t={t.positivo} /></Bloco>
            {t.negativo && <Bloco titulo="Negativo" icone={XCircle}><P t={t.negativo} /></Bloco>}
          </div>
          <FiguraSecao i={1} />
          {t.acuracia && <Bloco titulo="Acurácia" icone={BarChart3}><P t={t.acuracia} /></Bloco>}
          {t.alerta && <Bloco titulo="Atenção" icone={AlertTriangle} className="border-amber-400/25 bg-amber-400/[0.04]"><P t={t.alerta} /></Bloco>}
          <Bloco titulo="Fontes" icone={Library}>
            <ul className="space-y-1">{t.fontes.map((f, k) => <li key={k} className="text-[13px] text-[#A3B1C6]">{citarFonteAnat(f)}</li>)}</ul>
          </Bloco>
        </div>
      </FigurasProvider>
      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {ant ? (
          <Link href={`/anatomia/teste/${ant.id}`} className="flex min-w-0 items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2.5"><ChevronLeft className="h-4 w-4 shrink-0 text-[#8C9AB0]" /><span className="truncate text-[13.5px] text-white">{ant.nome}</span></Link>
        ) : <span />}
        {prox && (
          <Link href={`/anatomia/teste/${prox.id}`} className="flex min-w-0 items-center justify-end gap-2 rounded-xl border border-[var(--line)] px-3 py-2.5 text-right"><span className="truncate text-[13.5px] text-white">{prox.nome}</span><ChevronRight className="h-4 w-4 shrink-0 text-[#8C9AB0]" /></Link>
        )}
      </div>
    </div>
  );
}
