import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { MEDIDAS, FONTE_RX } from "@/data/radiologia";
import { MensuracaoClient } from "./MensuracaoClient";

export const metadata: Metadata = { title: "Mensuração Radiográfica" };

export default function MensuracaoHub() {
  const ped = MEDIDAS.filter((m) => m.ped).length;
  return (
    <PageShell>
      <PageHeader
        className="mb-6"
        marker="RX"
        tone="cyan"
        eyebrow={`${MEDIDAS.length} itens · ${ped} pediátricos`}
        title="Mensuração Radiográfica"
        intro="Linhas, ângulos, índices e critérios por região anatômica — com valores normais e alterados, como medir, desvio aceitável de fraturas e referências de implantes."
      >
        <p className="mt-4">
          <Link href="/dicom" className="text-[13.5px] font-semibold text-[#7FE7EE] hover:underline">
            Medir ângulo e distância num exame DICOM deste aparelho
          </Link>
        </p>
      </PageHeader>
      <Suspense fallback={null}>
        <MensuracaoClient />
      </Suspense>
      <p className="mt-8 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        Conteúdo educativo para profissionais de saúde, resumido com palavras próprias. Base: {FONTE_RX} Valores de
        referência variam entre autores — confirme na fonte quando a decisão depender do limite exato.
      </p>
    </PageShell>
  );
}
