// Regiões do corpo — conteúdo denso para o subespecialista.
// Cada região tem três abas: Anatomia, Ortopedia e Trauma. Cada tema termina
// com manejo no consultório e orientações (conservador, pós-operatório,
// fisioterapia, o que pode e o que não pode). Texto em palavras próprias;
// figuras dos livros ficam no banco, visíveis só para administradores.

export type FonteReg =
  | "INSALL" | "KEITH" | "MRIK" | "OPTEC" | "MASTER"
  | "BASICS" | "HANDBOOK" | "ESSENT" | "ATLASARTRO"
  | "ROCKMAT" | "AAOSCOT16" | "ELBOW18" | "SPRSH" | "EXAMSH";

export const FONTES_REG: Record<FonteReg, string> = {
  INSALL: "Scott (ed.) — Insall & Scott Cirurgia do Joelho (6ª ed., Elsevier, 2019 [orig. 2017])",
  KEITH: "Berend & Lombardi — Partial Knee Arthroplasty: Techniques for Optimal Outcomes (Saunders, 2012)",
  MRIK: "Kramer et al. (ESSR) — MRI of the Knee (1ª ed. em inglês, 2013)",
  OPTEC: "Miller & Browne — Operative Techniques: Knee Surgery (2ª ed., Elsevier, 2018)",
  MASTER: "Pagnano & Hanssen — Master Techniques in Orthopaedic Surgery: Knee Arthroplasty (4ª ed., Wolters Kluwer, 2019)",
  BASICS: "Vaidya (ed.) — Basics in Hip and Knee Arthroplasty (Elsevier India, 2015)",
  HANDBOOK: "Scuderi & Tria — Knee Arthroplasty Handbook: Techniques in Total Knee and Revision Arthroplasty (Springer, 2006)",
  ESSENT: "Parvizi & Klatt — Essentials in Total Knee Arthroplasty (SLACK, 2011)",
  ATLASARTRO: "Prejbeanu (ed.) — Atlas of Knee Arthroscopy (Springer, 2015)",
  ROCKMAT: "Rockwood, Matsen, Wirth, Lippitt, Fehringer & Sperling — Rockwood and Matsen's The Shoulder (5ª ed., Elsevier, 2017)",
  AAOSCOT16: "Ring (ed.) — AAOS Advanced Reconstruction: Elbow 2 (AAOS, 2016)",
  ELBOW18: "Porcellini, Rotini, Stignani Kantar & Di Giacomo (eds.) — The Elbow: Principles of Surgical Treatment and Rehabilitation (Springer, 2018)",
  SPRSH: "Funk, Walton, Watts, Hayton & Ng (eds.) — Sports Injuries of the Shoulder (Springer, 2019)",
  EXAMSH: "Warth & Millett — Physical Examination of the Shoulder: An Evidence-Based Approach (Springer, 2015)",
};

export const FONTES_REG_CURTO: Record<FonteReg, string> = {
  INSALL: "Insall & Scott", KEITH: "Berend & Lombardi", MRIK: "Kramer (RM)", OPTEC: "Miller & Browne",
  MASTER: "Pagnano & Hanssen", BASICS: "Vaidya", HANDBOOK: "Scuderi & Tria", ESSENT: "Parvizi & Klatt",
  ATLASARTRO: "Prejbeanu",
  ROCKMAT: "Rockwood & Matsen", AAOSCOT16: "AAOS Elbow 2 (Ring)", ELBOW18: "Porcellini et al.", SPRSH: "Funk et al.",
  EXAMSH: "Warth & Millett",
};

export type RegiaoId = "joelho" | "ombro-cotovelo";
export type AbaRegiao = "anatomia" | "ortopedia" | "trauma";

export const ABAS_REGIAO: { id: AbaRegiao; titulo: string; desc: string }[] = [
  { id: "ortopedia", titulo: "Ortopedia", desc: "Doenças, lesões esportivas, reconstruções e artroplastia." },
  { id: "trauma", titulo: "Trauma", desc: "Fraturas, luxações e lesões do aparelho extensor." },
  { id: "anatomia", titulo: "Anatomia", desc: "Ossos, ligamentos, músculos, nervos, vasos e riscos nas vias de acesso." },
];

export type Tabela = { cab: string[]; linhas: string[][] };

/** Bloco do corpo do tema. Use `texto` (parágrafo curto), `itens` (lista) e/ou `tabela`. */
export type SecaoTema = {
  t: string;
  texto?: string;
  itens?: string[];
  tabela?: Tabela;
  /** Referências às figuras do livro, para encaixar as imagens depois (ex.: "INSALL 109.4"). */
  figs?: string[];
};

/** Aviso de divergência ou de concordância entre autores, sempre com a fonte. */
export type Divergencia = {
  tipo: "diverge" | "concorda";
  tema: string;
  texto: string;
  fontes: FonteReg[];
};

export type Orientacoes = {
  conservador?: string[];
  posop?: string[];
  fisioterapia?: string[];
  pode?: string[];
  naoPode?: string[];
};

export type RefFonte = { f: FonteReg; ref: string };

export type TemaRegiao = {
  id: string;
  regiao: RegiaoId;
  aba: AbaRegiao;
  grupo: string;
  titulo: string;
  resumo: string;
  tags: string[];
  secoes: SecaoTema[];
  divergencias?: Divergencia[];
  /** Manejo rápido no consultório (passo a passo curto). */
  manejo: string[];
  orientacoes: Orientacoes;
  fontes: RefFonte[];
};
