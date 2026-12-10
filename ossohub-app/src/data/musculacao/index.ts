import type { Genero, TemaMusc, TipoTreino } from "./types";
import { FONTES_MUSC, type RefFonteMusc } from "./types";
import { MUSC_FUNDAMENTOS } from "./fundamentos";
import { MUSC_GENERO_TIPOS } from "./genero-tipos";
import { MUSC_CORPO_CASA } from "./corpo-casa-funcional";
import { MUSC_FLEX_IDOSOS } from "./flex-idosos";
import { MUSC_EX_SUPERIORES } from "./exercicios-superiores";
import { MUSC_EX_INFERIORES } from "./exercicios-inferiores";

export * from "./types";
export * from "./prescricao-dados";

export const TEMAS_MUSC: TemaMusc[] = [
  ...MUSC_FUNDAMENTOS, ...MUSC_GENERO_TIPOS, ...MUSC_CORPO_CASA, ...MUSC_FLEX_IDOSOS,
  ...MUSC_EX_SUPERIORES, ...MUSC_EX_INFERIORES,
];

export const acharTemaMusc = (id: string) => TEMAS_MUSC.find((t) => t.id === id);

export function filtrarTemasMusc(genero: Genero | "tudo", tipo: TipoTreino | "tudo"): TemaMusc[] {
  return TEMAS_MUSC.filter((t) =>
    (genero === "tudo" || t.genero === genero || t.genero === "todos") && (tipo === "tudo" || t.tipo === tipo));
}

export const citarFonteMusc = (r: RefFonteMusc) => `${FONTES_MUSC[r.f]}${r.ref ? ` — ${r.ref}` : ""}`;
