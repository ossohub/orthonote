"use client";

import { useEffect } from "react";
import { registerServiceWorker } from "@/lib/pwaClient";

/** Registra o Service Worker (`/sw.js`) de forma silenciosa no cliente. */
export function PwaRegistrar() {
  useEffect(() => {
    void registerServiceWorker();
  }, []);

  return null;
}
