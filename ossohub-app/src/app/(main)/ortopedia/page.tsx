import type { Metadata } from "next";
import { HubPage, type HubGroupSpec } from "@/components/HubPage";

export const metadata: Metadata = { title: "Ortopedia Adulto" };

const GRUPOS: HubGroupSpec[] = [
  { title: "Consulta", hrefs: ["/tools/classificacoes", "/tools/vias-acesso", "/tools/exame-fisico"] },
  { title: "Imagem", hrefs: ["/mensuracao", "/dicom"] },
  { title: "Cirurgia", hrefs: ["/procedimentos", "/infiltracoes"] },
  { title: "Ferramentas", hrefs: ["/tools/calculadora", "/tools/algoritmos"] },
  { title: "Estudo", hrefs: ["/referencia/ortopedia-adulto"] },
];

export default function OrtopediaHub() {
  return (
    <HubPage
      sectionId="ortopedia"
      intro="Classificações, vias de acesso, exame físico, calculadoras, algoritmos, material de estudo e anatomia 3D — tudo da ortopedia do adulto reunido aqui."
      groups={GRUPOS}
    />
  );
}
