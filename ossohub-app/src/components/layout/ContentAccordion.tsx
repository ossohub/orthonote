"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  children: ReactNode;
};

export function ContentAccordion({
  items,
  type = "multiple",
  defaultOpenIds = [],
  openIds,
  onOpenChange,
  headingLevel = "h3",
  className,
}: {
  items: AccordionItem[];
  type?: "single" | "multiple";
  defaultOpenIds?: string[];
  /** Controlado. Quando omitido, o componente guarda o estado. */
  openIds?: string[];
  onOpenChange?: (ids: string[]) => void;
  /** h2 quando o accordion é uma seção da página (abaixo de um h1). */
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const baseId = useId();
  const [uncontrolled, setUncontrolled] = useState<string[]>(() =>
    type === "single" ? defaultOpenIds.slice(0, 1) : defaultOpenIds,
  );
  const current = openIds ?? uncontrolled;
  const HeadingTag = headingLevel === "h2" ? "h2" : "h3";

  const setCurrent = (next: string[]) => {
    onOpenChange?.(next);
    if (openIds === undefined) setUncontrolled(next);
  };

  const toggle = (id: string) => {
    const isOpen = current.includes(id);
    if (type === "single") {
      setCurrent(isOpen ? [] : [id]);
      return;
    }
    setCurrent(isOpen ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--film-2)]", className)}>
      {items.map((item, index) => {
        const open = current.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div key={item.id} className={cn(index > 0 && "border-t border-[var(--line)]")}>
            <HeadingTag className="m-0 text-base font-semibold">
              <button
                id={triggerId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#38D5E0]"
              >
                <span className="min-w-0 flex-1 break-words">{item.title}</span>
                <ChevronDown className={cn("h-4 w-4 shrink-0 text-[#8C9AB0] transition-transform", open && "rotate-180")} />
              </button>
            </HeadingTag>
            <div id={panelId} role="region" aria-labelledby={triggerId} hidden={!open} className="px-4 pb-4">
              {item.children}
            </div>
          </div>
        );
      })}
    </div>
  );
}
