import type { Metadata } from "next";
import { DicomViewerClient } from "./DicomViewerClient";

export const metadata: Metadata = {
  title: "Visualizador DICOM",
  description:
    "Visualizador local de RX e séries multi-corte de TC no navegador, com janelamento W/L, cine, régua em mm, ângulo e ângulo de Cobb.",
};

export default function DicomViewerPage() {
  return <DicomViewerClient />;
}
