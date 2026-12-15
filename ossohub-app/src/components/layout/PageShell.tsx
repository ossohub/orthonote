import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Largura do miolo, alinhada à esquerda da coluna (a sidebar já centraliza o app). */
export type PageWidth = "estreita" | "padrao" | "larga";

const WIDTH: Record<PageWidth, string> = {
  estreita: "max-w-3xl",
  padrao: "max-w-6xl",
  larga: "max-w-7xl",
};

export function PageShell({
  width = "padrao",
  className,
  children,
}: {
  width?: PageWidth;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("w-full min-w-0 px-1 py-6 sm:px-2 sm:py-10 lg:px-6", WIDTH[width], className)}>
      {children}
    </div>
  );
}
