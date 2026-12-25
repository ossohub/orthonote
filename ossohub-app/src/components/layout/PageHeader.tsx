import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { TONES, type NavTone } from "@/lib/navigation";

export function PageHeader({
  marker = "",
  eyebrow,
  title,
  intro,
  aviso,
  icon: Icon,
  tone = "cyan",
  className,
  children,
}: {
  /** Vazio omite o selo — páginas sem marcador na navegação não inventam um rótulo. */
  marker?: string;
  eyebrow?: ReactNode;
  title: string;
  intro?: ReactNode;
  aviso?: ReactNode;
  icon?: LucideIcon;
  tone?: NavTone;
  className?: string;
  children?: ReactNode;
}) {
  const t = TONES[tone];
  const showMarker = marker.length > 0;

  return (
    <header
      className={cn(
        "relative mb-8 overflow-hidden rounded-3xl border border-[var(--line)] p-6 sm:p-8",
        className,
      )}
      style={{
        background: `radial-gradient(600px 220px at 85% 0%, ${t.glow}, transparent 70%), linear-gradient(180deg, rgba(19,34,57,0.7), rgba(8,17,31,0.9))`,
      }}
    >
      {(showMarker || eyebrow != null) && (
        <div className="mb-4 flex items-center gap-3">
          {showMarker && <span className={cn("oh-marker", t.chip)}>{marker}</span>}
          {eyebrow != null && <span className="oh-eyebrow">{eyebrow}</span>}
        </div>
      )}
      <div className="flex items-start gap-4">
        {Icon && (
          <span className={cn("hidden h-14 w-14 shrink-0 place-items-center rounded-2xl border sm:grid", t.ring, t.chip)}>
            <Icon className="h-7 w-7" />
          </span>
        )}
        <div className="min-w-0">
          <h1 className="break-words text-3xl font-bold text-white sm:text-4xl">{title}</h1>
          {intro != null && (
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#A3B1C6]">{intro}</p>
          )}
        </div>
      </div>
      {aviso != null && (
        <p className="mt-5 rounded-xl border border-amber-400/25 bg-amber-400/[0.07] px-4 py-3 text-[13px] leading-relaxed text-amber-100">
          {aviso}
        </p>
      )}
      {children}
    </header>
  );
}
