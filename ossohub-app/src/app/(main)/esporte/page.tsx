import type { Metadata } from "next";
import { Activity, Apple, Bone, HeartPulse, Dumbbell, Footprints, Calculator } from "lucide-react";
import { HubCardGrid, type HubCardLink } from "@/components/layout/HubCardGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { AREAS_ESP, TOPICOS } from "@/data/esporte";
import { TEMAS_MUSC } from "@/data/musculacao";

export const metadata: Metadata = { title: "Medicina Esportiva" };

const ICONES = { lesoes: HeartPulse, reabilitacao: Footprints, fisioterapia: Dumbbell, biomecanica: Activity, anatomia: Bone, nutricao: Apple } as const;

export default function EsporteHub() {
  const total = Object.values(TOPICOS).reduce((s, l) => s + l.length, 0);
  const items: HubCardLink[] = [
    ...AREAS_ESP.map((a) => ({
      href: `/esporte/${a.id}`,
      label: a.titulo,
      description: a.desc,
      icon: ICONES[a.id],
      meta: `${TOPICOS[a.id].length} temas`,
    })),
    {
      href: "/esporte/musculacao",
      label: "Musculação",
      description: "Treinos por gênero e por tipo, exercícios por grupo muscular e ferramenta de prescrição.",
      icon: Dumbbell,
      meta: `${TEMAS_MUSC.length} temas · prescrição`,
    },
    {
      href: "/esporte/calculadoras",
      label: "Calculadoras do esporte",
      description: "Gasto energético, macros, % de gordura, sudorese, 1RM, zonas de FC e carga de treino.",
      icon: Calculator,
      meta: "7 ferramentas",
      chipClassName: "bg-[#38D5E0]/10 text-[#7FE7EE]",
    },
  ];

  return (
    <PageShell>
      <PageHeader
        marker="ME"
        tone="green"
        eyebrow={`${total} temas · 7 calculadoras`}
        title="Medicina Esportiva"
        intro="Lesões, reabilitação em fases, fisioterapia e treino, biomecânica, anatomia funcional e nutrição esportiva — com calculadoras para o dia a dia do atleta."
      />
      <HubCardGrid items={items} tone="green" />
    </PageShell>
  );
}
