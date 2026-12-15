import { HubCardGrid, type HubCardGroup, type HubCardLink } from "@/components/layout/HubCardGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { getSection, type NavItem } from "@/lib/navigation";

export type HubGroupSpec = { title: string; hrefs: string[] };

function toCard(item: NavItem, meta: string): HubCardLink {
  return {
    href: item.href,
    label: item.label,
    description: item.desc,
    icon: item.icon,
    meta,
  };
}

// Página-resumo de uma área (Ortopedia Adulto, Pediatria, Estudos):
// reúne num só lugar todas as ferramentas e conteúdos daquela área.
export function HubPage({
  sectionId,
  intro,
  aviso,
  groups,
}: {
  sectionId: string;
  intro: string;
  aviso?: string;
  groups?: HubGroupSpec[];
}) {
  const section = getSection(sectionId);
  const byHref = new Map(section.items.map((item) => [item.href, item]));

  let ordered: { title?: string; items: NavItem[] }[];
  if (groups?.length) {
    const used = new Set<string>();
    ordered = groups.map((group) => ({
      title: group.title,
      items: group.hrefs.map((href) => {
        const item = byHref.get(href);
        if (!item) throw new Error(`Item ausente na seção ${sectionId}: ${href}`);
        used.add(href);
        return item;
      }),
    }));
    const rest = section.items.filter((item) => !used.has(item.href));
    if (rest.length) ordered.push({ items: rest });
  } else {
    ordered = [{ items: section.items }];
  }

  const numbered = ordered.flatMap((group) => group.items);
  const metaByHref = new Map(numbered.map((item, index) => [item.href, String(index + 1).padStart(2, "0")]));
  const cardGroups: HubCardGroup[] = ordered.map((group) => ({
    title: group.title,
    items: group.items.map((item) => toCard(item, metaByHref.get(item.href) ?? "")),
  }));

  return (
    <PageShell>
      <PageHeader
        marker={section.marker}
        eyebrow={`${section.items.length} itens nesta área`}
        title={section.label}
        intro={intro}
        aviso={aviso}
        icon={section.icon}
        tone={section.tone}
      />
      <HubCardGrid groups={cardGroups} tone={section.tone} />
    </PageShell>
  );
}
