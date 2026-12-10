import type { Metadata } from "next";
import Link from "next/link";
import { AbasEsporte } from "../../AbasEsporte";
import { PrescricaoClient } from "./PrescricaoClient";

export const metadata: Metadata = { title: "Prescrição de treino — Musculação" };

export default function PrescricaoPage() {
  return (
    <div className="px-1 sm:px-2 lg:px-6 py-5 sm:py-8 max-w-4xl">
      <header className="mb-4">
        <Link href="/esporte/musculacao" className="oh-eyebrow">Medicina Esportiva · Musculação</Link>
        <h1 className="mt-2 text-3xl font-bold text-white">Prescrição de treino</h1>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#A3B1C6]">
          Escolha o perfil e o objetivo: a ferramenta monta a divisão semanal, as variáveis (séries, repetições, intensidade, intervalo) e os exercícios,
          com os cuidados por idade, gênero e restrição — tudo a partir das fontes da aba.
        </p>
      </header>
      <AbasEsporte atual="musculacao" />
      <PrescricaoClient />
    </div>
  );
}
