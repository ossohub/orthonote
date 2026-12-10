// Anatomia e Exame Físico — aba própria (não confundir com os temas de anatomia
// das Regiões ou da Medicina Esportiva, que são duplicados aqui por adaptador).
// Figuras dos livros: tabela region_images com regiao "anatomia" (só administrador).

export type RegiaoAnat =
  | "ombro" | "cotovelo" | "mao-punho" | "quadril" | "joelho" | "perna-pe"
  | "cervical" | "toracolombar" | "geral";

export const REGIOES_ANAT: { id: RegiaoAnat; titulo: string; desc: string }[] = [
  { id: "ombro", titulo: "Ombro e braço", desc: "Cintura escapular, manguito, plexo braquial proximal." },
  { id: "cotovelo", titulo: "Cotovelo e antebraço", desc: "Articulações, ligamentos, nervos no cotovelo." },
  { id: "mao-punho", titulo: "Punho e mão", desc: "Carpo, tendões, túneis e nervos da mão." },
  { id: "quadril", titulo: "Pelve, quadril e coxa", desc: "Articulação do quadril, músculos pélvicos e da coxa." },
  { id: "joelho", titulo: "Joelho", desc: "Ligamentos, meniscos, extensor e posterolateral." },
  { id: "perna-pe", titulo: "Perna, tornozelo e pé", desc: "Compartimentos, ligamentos do tornozelo, pé." },
  { id: "cervical", titulo: "Coluna cervical e torácica", desc: "Vértebras, raízes, miótomos e dermátomos do membro superior." },
  { id: "toracolombar", titulo: "Coluna lombar e sacroilíaca", desc: "Lombar, sacroilíaca, raízes do membro inferior." },
  { id: "geral", titulo: "Geral", desc: "Terminologia, planos, princípios do exame." },
];

/** Fontes próprias da aba (as duplicadas trazem a citação pronta em `fontesTexto`). */
export type FonteAnat = "REIDER" | "COOK" | "EXAMSH";

export const FONTES_ANAT: Record<FonteAnat, string> = {
  REIDER: "Reider — The Orthopaedic Physical Examination (2ª ed., Elsevier)",
  COOK: "Cook & Hegedus — Orthopedic Physical Examination Tests: An Evidence-Based Approach (2ª ed.)",
  EXAMSH: "Warth & Millett — Physical Examination of the Shoulder: An Evidence-Based Approach (Springer 2015)",
};

export type RefFonteAnat = { f: FonteAnat; ref: string };

/** Figura citada no texto: `rotulo` é a letra/número que o texto usa, ex.: "A" em "(A)". */
export type FigAnat = { ref: string; rotulo?: string };

export type TesteExame = {
  id: string;              // prefixo "ef-"
  regiao: RegiaoAnat;
  grupo: string;           // ex.: "Manguito rotador"
  nome: string;
  resumo: string;
  tecnica: string;         // pode citar figuras: "(Fig. A)"
  positivo: string;
  negativo?: string;
  alerta?: string;
  acuracia?: string;       // sensibilidade/especificidade/LR com fonte
  figs?: FigAnat[];
  fontes: RefFonteAnat[];
};

export type SecaoAnat = {
  t: string;
  texto?: string;
  itens?: string[];
  tabela?: { cab: string[]; linhas: string[][] };
  figs?: string[];
};

export type TemaAnat = {
  id: string;
  regiao: RegiaoAnat;
  grupo: string;
  titulo: string;
  resumo: string;
  tags: string[];
  secoes: SecaoAnat[];
  /** De onde vêm as figuras (region_images): regiao + tema. */
  figuras: { regiao: string; tema: string };
  /** Origem do tema (para temas duplicados de outras áreas do site). */
  origem?: { label: string; href: string };
  fontesTexto: string[];
};
