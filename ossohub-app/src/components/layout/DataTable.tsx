"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DataTableColumn = {
  id: string;
  header: ReactNode;
  className?: string;
};

export type DataTableRow = {
  id: string;
  cells: ReactNode[];
};

export function DataTable({
  label,
  caption,
  columns,
  rows,
  scrollHint = "Deslize para o lado",
  className,
  tableClassName,
}: {
  /** Nome acessível da região com rolagem. */
  label: string;
  caption?: ReactNode;
  columns: DataTableColumn[];
  rows: DataTableRow[];
  /** Texto da dica quando a tabela não cabe na largura. `null` omite a dica. */
  scrollHint?: string | null;
  className?: string;
  tableClassName?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const measure = () => {
      setOverflow(el.scrollWidth - el.clientWidth > 1);
    };
    const observer = new ResizeObserver(() => measure());
    observer.observe(el);
    const table = el.querySelector("table");
    if (table) observer.observe(table);
    return () => observer.disconnect();
  }, [columns, rows, tableClassName]);

  const showHint = overflow && !!scrollHint;

  return (
    <div className={cn("min-w-0", className)}>
      {showHint && (
        <p className="mb-1.5 text-right text-[11px] text-[#8C9AB0]" aria-hidden>
          {scrollHint}
        </p>
      )}
      <div className="relative min-w-0">
        <div
          ref={scrollerRef}
          role="region"
          aria-label={label}
          tabIndex={0}
          className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D5E0]"
        >
          <table className={cn("w-full border-collapse text-left text-[13px]", tableClassName)}>
            {caption != null && <caption className="sr-only">{caption}</caption>}
            <thead>
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.id}
                    scope="col"
                    className={cn(
                      "border-b border-[var(--line)] px-2.5 py-2 text-[11.5px] font-semibold uppercase tracking-wide text-[#EADFC8]",
                      column.className,
                    )}
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="odd:bg-white/[0.02]">
                  {columns.map((column, index) => (
                    <td
                      key={column.id}
                      className={cn(
                        "border-b border-[var(--line)] px-2.5 py-2 align-top leading-snug text-[#DCE3EE]",
                        index === 0 && "font-medium text-white",
                        column.className,
                      )}
                    >
                      {row.cells[index]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {showHint && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[var(--film-0)] to-transparent"
          />
        )}
      </div>
    </div>
  );
}
