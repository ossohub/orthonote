import type { AbaRegiao, RefFonte, RegiaoId, TemaRegiao } from "./types";
import { FONTES_REG } from "./types";
import { TEMAS_JOELHO } from "./joelho";

export * from "./types";

export const REGIOES: { id: RegiaoId; titulo: string; resumo: string }[] = [
  { id: "joelho", titulo: "Joelho", resumo: "Ortopedia, trauma e anatomia do joelho em nível de subespecialista, com manejo de consultório e orientações." },
];

export const TEMAS_REGIAO: TemaRegiao[] = [...TEMAS_JOELHO];

export const regiaoInfo = (id: string) => REGIOES.find((r) => r.id === id);
export const temasDe = (regiao: string, aba?: AbaRegiao) =>
  TEMAS_REGIAO.filter((t) => t.regiao === regiao && (!aba || t.aba === aba));
export const acharTemaRegiao = (regiao: string, id: string) =>
  TEMAS_REGIAO.find((t) => t.regiao === regiao && t.id === id);
export const citarFonteReg = (r: RefFonte) => `${FONTES_REG[r.f]} — ${r.ref}`;
