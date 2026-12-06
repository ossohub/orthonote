import type { Metadata } from "next";
import { HubPage } from "@/components/HubPage";

export const metadata: Metadata = { title: "Regiões — Subespecialista" };

export default function RegioesHub() {
  return (
    <HubPage
      sectionId="regioes"
      intro="Conteúdo denso por região do corpo, para o subespecialista: ortopedia, trauma e anatomia, com divergências entre autores, manejo de consultório e orientações."
    />
  );
}
