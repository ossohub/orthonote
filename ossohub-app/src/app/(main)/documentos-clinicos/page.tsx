import type { Metadata } from "next";
import { DocumentosClinicosClient } from "./DocumentosClinicosClient";

export const metadata: Metadata = {
  title: "Documentos Clínicos",
  description:
    "Orientações de alta, Termo de Consentimento Livre e Esclarecido (TCLE) e Checklist Pré-operatório com profilaxia ATB e TEV.",
};

export default function DocumentosClinicosPage() {
  return <DocumentosClinicosClient />;
}
