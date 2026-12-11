// Anatomia e Exame Físico — aba própria (não confundir com os temas de anatomia
// das Regiões ou da Medicina Esportiva, que são duplicados aqui por adaptador).
// Figuras dos livros: tabela region_images com regiao "anatomia" (só administrador).

export type RegiaoAnat =
  | "ombro" | "cotovelo" | "mao-punho" | "quadril" | "joelho" | "perna-pe"
  | "cervical" | "toracolombar" | "neuro" | "pediatria" | "geral";

export const REGIOES_ANAT: { id: RegiaoAnat; titulo: string; desc: string }[] = [
  { id: "ombro", titulo: "Ombro e braço", desc: "Cintura escapular, manguito, plexo braquial proximal." },
  { id: "cotovelo", titulo: "Cotovelo e antebraço", desc: "Articulações, ligamentos, nervos no cotovelo." },
  { id: "mao-punho", titulo: "Punho e mão", desc: "Carpo, tendões, túneis e nervos da mão." },
  { id: "quadril", titulo: "Pelve, quadril e coxa", desc: "Articulação do quadril, músculos pélvicos e da coxa." },
  { id: "joelho", titulo: "Joelho", desc: "Ligamentos, meniscos, extensor e posterolateral." },
  { id: "perna-pe", titulo: "Perna, tornozelo e pé", desc: "Compartimentos, ligamentos do tornozelo, pé." },
  { id: "cervical", titulo: "Coluna cervical e torácica", desc: "Vértebras, raízes, miótomos e dermátomos do membro superior." },
  { id: "toracolombar", titulo: "Coluna lombar e sacroilíaca", desc: "Lombar, sacroilíaca, raízes do membro inferior." },
  { id: "neuro", titulo: "Nervos periféricos", desc: "Plexos, nervos, dermátomos, miótomos, reflexos e força muscular (MRC)." },
  { id: "pediatria", titulo: "Criança", desc: "Exame ortopédico da criança: marcha, quadril, pés, coluna." },
  { id: "geral", titulo: "Princípios do exame", desc: "Terminologia, sequência do exame, inspeção, palpação, ADM." },
];

/** Fontes próprias da aba (as duplicadas trazem a citação pronta em `fontesTexto`). */
export type FonteAnat =
  | "REIDER" | "COOK" | "EXAMSH" | "NETTERMSK" | "NETTEREX" | "EXAMDIAG" | "PEDEXAM" | "MSKHAND" | "SPECIAL"
  | "LAWRY" | "SHULTZ" | "SEIDEL" | "JARVIS" | "EVANS" | "NMSK" | "MIN3" | "OXFORD" | "CHILD" | "CLINTEST" | "AIDS";

export const FONTES_ANAT: Record<FonteAnat, string> = {
  REIDER: "Reider — The Orthopaedic Physical Examination (2ª ed., Elsevier, 2005)",
  COOK: "Cook & Hegedus — Orthopedic Physical Examination Tests: An Evidence-Based Approach (2ª ed., 2013)",
  EXAMSH: "Warth & Millett — Physical Examination of the Shoulder: An Evidence-Based Approach (Springer 2015)",
  NETTERMSK: "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022)",
  NETTEREX: "Cleland, Koppenhaver & Su — Netter's Orthopaedic Clinical Examination: An Evidence-Based Approach (3ª ed., 2016)",
  EXAMDIAG: "Bohndorf, Imhof & Fischer (orgs.) — Examination and Diagnosis of Musculoskeletal Disorders (Thieme, 2001)",
  PEDEXAM: "Duderstadt — Pediatric Physical Examination: An Illustrated Handbook (2ª ed., 2014)",
  MSKHAND: "Petty & Ryder — Musculoskeletal Examination and Assessment: A Handbook for Therapists (5ª ed.)",
  SPECIAL: "Konin et al. — Special Tests for Orthopedic Examination",
  LAWRY: "Lawry — Systematic Musculoskeletal Examinations (McGraw-Hill, 2012)",
  SHULTZ: "Shultz, Houglum & Perrin — Examination of Musculoskeletal Injuries (4ª ed., 2016)",
  SEIDEL: "Ball et al. — Seidel's Guide to Physical Examination: An Interprofessional Approach (9ª ed., 2019)",
  JARVIS: "Jarvis — Physical Examination and Health Assessment (4ª ed. canadense)",
  EVANS: "Evans — Illustrated Orthopedic Physical Assessment (Mosby)",
  NMSK: "Petty — Neuromusculoskeletal Examination and Assessment: A Handbook for Therapists (4ª ed., 2011)",
  MIN3: "Malanga & Nadler — The 3-Minute Musculoskeletal & Peripheral Nerve Exam (2009)",
  OXFORD: "Thomas & Monaghan — Oxford Handbook of Clinical Examination and Practical Skills (2ª ed.)",
  CHILD: "Gopinathan (org.) — Clinical Orthopedic Examination of a Child (1ª ed., 2021)",
  CLINTEST: "Buckup — Clinical Tests for the Musculoskeletal System (2ª ed., Thieme, 2008)",
  AIDS: "O'Brien (Guarantors of Brain) — Aids to the Examination of the Peripheral Nervous System (6ª ed., 2023)",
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
  /** "<FONTE> p. <página do PDF>" ou "<FONTE> p. <N> | <rótulo>" (rótulo = como o texto cita, ex.: "2" em "(Fig. 2)"). */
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
