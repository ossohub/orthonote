import { TEMAS_REGIAO, citarFonteReg } from "@/data/regioes";
import { TOPICOS, FONTES_ESP } from "@/data/esporte";
import { MUSCULOS, type Musculo } from "@/data/musculos";
import type { RegiaoAnat, TemaAnat, TesteExame } from "./types";
import { FONTES_ANAT, REGIOES_ANAT, type RefFonteAnat } from "./types";
import { TESTES_REIDER } from "./exame-reider";
import { REGIOES_CONTEUDO } from "./regioes";

export * from "./types";

// ——— Temas duplicados de outras áreas do site ———

const DE_REGIOES: TemaAnat[] = TEMAS_REGIAO.filter((t) => t.aba === "anatomia").map((t) => ({
  id: `an-${t.id}`,
  regiao: (t.regiao === "joelho" ? "joelho" : t.grupo === "Cotovelo" ? "cotovelo" : "ombro") as RegiaoAnat,
  grupo: "Anatomia cirúrgica (subespecialista)",
  titulo: t.titulo,
  resumo: t.resumo,
  tags: t.tags,
  secoes: t.secoes,
  figuras: { regiao: t.regiao, tema: t.id },
  origem: { label: "Regiões — subespecialista", href: `/regioes/${t.regiao}/${t.id}` },
  fontesTexto: t.fontes.map(citarFonteReg),
}));

const REG_ESPORTE: Record<string, RegiaoAnat> = {
  "a-planos": "geral", "a-ombro": "ombro", "a-cotovelo": "cotovelo", "a-punho": "mao-punho", "a-cervical": "cervical",
  "a-lombar": "toracolombar", "a-quadril": "quadril", "a-joelho": "joelho", "a-tornozelo": "perna-pe",
};

const DE_ESPORTE: TemaAnat[] = TOPICOS.anatomia.map((t) => ({
  id: `an-${t.id}`,
  regiao: REG_ESPORTE[t.id] ?? "geral",
  grupo: "Anatomia funcional",
  titulo: t.titulo,
  resumo: t.resumo,
  tags: t.tags ?? [],
  secoes: [
    ...t.secoes.map((s) => ({ t: s.t, itens: s.itens })),
    ...(t.tabela ? [{ t: "Músculos, ações e inervação", tabela: t.tabela }] : []),
  ],
  figuras: { regiao: "anatomia", tema: `an-${t.id}` },
  origem: { label: "Medicina Esportiva — Anatomia funcional", href: `/esporte/anatomia#${t.id}` },
  fontesTexto: t.fontes.map((f) => FONTES_ESP[f]),
}));

const NOVOS_TEMAS = REGIOES_CONTEUDO.flatMap((r) => r.temas);
const NOVOS_TESTES = REGIOES_CONTEUDO.flatMap((r) => r.testes);
export const TEMAS_ANAT: TemaAnat[] = [...NOVOS_TEMAS, ...DE_ESPORTE, ...DE_REGIOES];
// Testes novos ou revistos substituem os do Reider com o mesmo id
export const TESTES: TesteExame[] = [
  ...TESTES_REIDER.map((t) => NOVOS_TESTES.find((n) => n.id === t.id) ?? t),
  ...NOVOS_TESTES.filter((n) => !TESTES_REIDER.some((t) => t.id === n.id)),
];

// Músculos (piloto do membro superior) agrupados por região
const REG_MUSC: Record<string, RegiaoAnat> = {
  "Escápula e ombro": "ombro", "Braço": "ombro", "Antebraço anterior": "cotovelo", "Antebraço posterior": "cotovelo",
};
export const musculosDe = (r: RegiaoAnat): Musculo[] => MUSCULOS.filter((m) => (REG_MUSC[m.grupo] ?? "geral") === r);

export const regiaoAnat = (id: string) => REGIOES_ANAT.find((r) => r.id === id);
export const temasAnatDe = (r: RegiaoAnat) => TEMAS_ANAT.filter((t) => t.regiao === r);
export const testesDe = (r: RegiaoAnat) => TESTES.filter((t) => t.regiao === r);
export const acharTemaAnat = (id: string) => TEMAS_ANAT.find((t) => t.id === id);
export const acharTeste = (id: string) => TESTES.find((t) => t.id === id);
export const citarFonteAnat = (r: RefFonteAnat) => `${FONTES_ANAT[r.f]}${r.ref ? ` — ${r.ref}` : ""}`;
