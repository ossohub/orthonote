import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { INFILTRACOES, SECOES_INJ } from "@/data/infiltracoes";
import { InfiltracoesClient } from "./InfiltracoesClient";

export const metadata: Metadata = { title: "Infiltrações e Procedimentos Minimamente Invasivos" };

export default function InfiltracoesHub() {
  return (
    <PageShell>
      <PageHeader
        className="mb-6"
        marker="INF"
        tone="cyan"
        eyebrow={`${INFILTRACOES.length} tópicos · ${SECOES_INJ.length} seções`}
        title="Infiltrações e Procedimentos Minimamente Invasivos"
        intro="Resumos práticos para o dia a dia: indicação, material, droga e dose, posição, técnica passo a passo, cuidados e pérolas — das articulações periféricas à coluna guiada por imagem e às terapias regenerativas."
      />
      <InfiltracoesClient />
      <p className="mt-8 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        Conteúdo educativo para profissionais de saúde, resumido com palavras próprias a partir da literatura citada em cada
        tópico. Doses são referências para adultos de porte médio — ajuste ao paciente e siga as bulas e a regulamentação
        vigentes. As figuras dos livros aparecem só para administradores (direito autoral).
      </p>
    </PageShell>
  );
}
