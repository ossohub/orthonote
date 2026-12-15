import { useId, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { TONES, type NavTone } from "@/lib/navigation";

export type HubCardColumns = "hub" | "compact";

type HubCardBase = {
  key?: string;
};

/** Cartão padrão das páginas-resumo (oh-hub-card). */
export type HubCardLink = HubCardBase & {
  kind?: "link";
  href: string;
  label: string;
  description?: string;
  icon?: LucideIcon;
  /** Selo curto no lugar do ícone (ex.: "Ombro", "RX"). */
  marker?: string;
  meta?: ReactNode;
  chipClassName?: string;
};

/** Miolo próprio, quando o cartão não é o modelo oh-hub-card. */
export type HubCardCustom = HubCardBase & {
  kind: "custom";
  children: ReactNode;
};

export type HubCardItem = HubCardLink | HubCardCustom;

export type HubCardGroup = {
  title?: string;
  /** Classes do h2. Sem isso, o título fica na caixa alta escrita, sem uppercase CSS. */
  titleClassName?: string;
  items: HubCardItem[];
};

const GRIDS: Record<HubCardColumns, string> = {
  hub: "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3",
  compact: "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3",
};

function itemKey(item: HubCardItem, index: number): string {
  if (item.key) return item.key;
  if (item.kind === "custom") return `custom-${index}`;
  return item.href;
}

function HubLinkCard({ item, tone, heading }: { item: HubCardLink; tone: NavTone; heading: "h2" | "h3" }) {
  const t = TONES[tone];
  const Heading = heading;
  const chip = item.chipClassName ?? t.chip;
  const Icon = item.icon;
  const inner = (
    <>
      <div className="flex items-center justify-between gap-2">
        {Icon ? (
          <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", chip)}>
            <Icon className="h-5 w-5" />
          </span>
        ) : item.marker ? (
          <span className={cn("oh-marker shrink-0", chip)}>{item.marker}</span>
        ) : null}
        {item.meta != null && (
          <span className="oh-mono ml-auto text-right text-[11px] text-[#8C9AB0]">{item.meta}</span>
        )}
      </div>
      <div className="min-w-0">
        <Heading className="flex items-center gap-1.5 text-base font-semibold text-white">
          <span className="min-w-0 break-words">{item.label}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8C9AB0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Heading>
        {item.description && (
          <p className="mt-1 text-sm leading-relaxed text-[#A3B1C6]">{item.description}</p>
        )}
      </div>
    </>
  );
  const className = "group oh-hub-card h-full";
  if (item.href.endsWith(".html")) {
    return <a href={item.href} className={className}>{inner}</a>;
  }
  return <Link href={item.href} className={className}>{inner}</Link>;
}

function CardList({
  items,
  tone,
  columns,
  heading,
  labelledBy,
}: {
  items: HubCardItem[];
  tone: NavTone;
  columns: HubCardColumns;
  heading: "h2" | "h3";
  labelledBy?: string;
}) {
  return (
    <ul className={GRIDS[columns]} aria-labelledby={labelledBy}>
      {items.map((item, index) => (
        <li key={itemKey(item, index)} className="min-w-0">
          {item.kind === "custom" ? item.children : <HubLinkCard item={item} tone={tone} heading={heading} />}
        </li>
      ))}
    </ul>
  );
}

export function HubCardGrid({
  items,
  groups,
  tone = "cyan",
  columns = "hub",
  className,
}: {
  items?: HubCardItem[];
  groups?: HubCardGroup[];
  tone?: NavTone;
  columns?: HubCardColumns;
  className?: string;
}) {
  const baseId = useId();
  const list = groups ?? [{ items: items ?? [] }];
  const flat = list.length === 1 && !list[0]?.title;

  if (flat) {
    return (
      <div className={cn("min-w-0", className)}>
        <CardList items={list[0]?.items ?? []} tone={tone} columns={columns} heading="h2" />
      </div>
    );
  }

  return (
    <div className={cn("min-w-0 space-y-8", className)}>
      {list.map((group, index) => {
        const headingId = group.title ? `${baseId}-grupo-${index}` : undefined;
        return (
          <section key={group.title ?? `grupo-${index}`} className="min-w-0" aria-labelledby={headingId}>
            {group.title && (
              <h2
                id={headingId}
                className={group.titleClassName ?? "mb-3 text-[15px] font-semibold text-[#EADFC8]"}
              >
                {group.title}
              </h2>
            )}
            <CardList
              items={group.items}
              tone={tone}
              columns={columns}
              heading={group.title ? "h3" : "h2"}
              labelledBy={headingId}
            />
          </section>
        );
      })}
    </div>
  );
}
