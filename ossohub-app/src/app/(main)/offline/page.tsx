import type { Metadata } from "next";
import { OfflineClient } from "./OfflineClient";

export const metadata: Metadata = {
  title: "Central Offline (PWA)",
  description:
    "Gerencie o acesso offline exclusivo a Classificações e Algoritmos do OssoHub, com limpeza automática no logout.",
};

export default function OfflinePage() {
  return <OfflineClient />;
}
