import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { PROCEDIMENTOS, SECOES_CIR, FONTE_CIR } from "@/data/cirurgia";
import { ProcedimentosClient } from "./ProcedimentosClient";

export const metadata: Metadata = { title: "Procedimentos Cirúrgicos" };

export default function ProcedimentosHub() {
  return (
    <PageShell>
      <PageHeader
        className="mb-6"
        marker="CX"
        tone="cyan"
        eyebrow={`${PROCEDIMENTOS.length} técnicas · ${SECOES_CIR.length} regiões`}
        title="Procedimentos Cirúrgicos"
        intro="Técnica passo a passo das cirurgias ortopédicas mais comuns — indicações, preparo, posição, etapas, pérolas, o que evitar e pós-operatório, com roteiro e modelo de descrição cirúrgica para copiar."
      />
      <ProcedimentosClient />
      <p className="mt-8 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        Conteúdo educativo para profissionais de saúde, resumido com palavras próprias. Base: {FONTE_CIR} As
        ilustrações do livro ficam visíveis só para administradores (direito autoral); para os demais, as figuras
        são citadas pelo número original. A técnica de cada
        serviço e as instruções do fabricante do implante prevalecem.
      </p>
    </PageShell>
  );
}
