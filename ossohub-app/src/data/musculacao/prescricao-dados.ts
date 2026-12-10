import type { Exercicio, FaixaEtaria, Nivel, Objetivo, ParamObjetivo, Restricao, RefFonteMusc } from "./types";

/** Biblioteca de exercícios usada pela ferramenta de prescrição. */
export const EXERCICIOS: Exercicio[] = [];

/** Variáveis de treino por objetivo e nível. */
export const PARAMS = {} as Record<Objetivo, Record<Nivel, ParamObjetivo>>;

/** Ajustes por faixa etária (texto curto, com fonte). */
export const AJUSTES_IDADE = {} as Record<FaixaEtaria, { itens: string[]; fontes: RefFonteMusc[] }>;

/** Cuidados por restrição. */
export const AJUSTES_RESTRICAO = {} as Record<Restricao, { itens: string[]; fontes: RefFonteMusc[] }>;

/** Particularidades por gênero citadas nas fontes. */
export const NOTAS_GENERO = {} as Record<"feminino" | "masculino", { itens: string[]; fontes: RefFonteMusc[] }>;

/** Aquecimento e volta à calma padrão. */
export const AQUECIMENTO: { itens: string[]; fontes: RefFonteMusc[] } = { itens: [], fontes: [] };
