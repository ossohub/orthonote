// Musculação — subárea da Medicina Esportiva.
// Temas separados por gênero e por tipo de treino, biblioteca de exercícios e
// dados da ferramenta de prescrição. Texto em palavras próprias, a partir das
// fontes em FONTES_MUSC; figuras dos livros ficam no banco (region_images,
// regiao "musculacao"), visíveis só para administradores.

export type FonteMusc =
  | "NSCA" | "FOUND" | "NEWANAT" | "W90" | "BBBEG" | "WOMEN" | "DELAFEM" | "DELAWO"
  | "MENFIT" | "BBANAT" | "BBANAT2" | "BWANAT" | "BWBLUE" | "HOME100" | "FUNC"
  | "CORE50" | "SENIOR" | "STRETCH" | "MORAN";

export const FONTES_MUSC: Record<FonteMusc, string> = {
  NSCA: "Haff & Triplett (eds.) — Essentials of Strength Training and Conditioning (NSCA, 5ª ed., 2027)",
  FOUND: "Swimmer Strength — Foundations of Strength Training (2020)",
  NEWANAT: "Vella — New Anatomy for Strength & Fitness Training: An Illustrated Guide",
  W90: "The 90-Day Weight Training Plan: An Effective Workout and Nutrition Program (Rockridge, 2020)",
  BBBEG: "Levy — Bodybuilding for Beginners and Experts (2020)",
  WOMEN: "Weight Training for Women: Exercises and Workout Programs for Building Strength (Rockridge, 2020)",
  DELAFEM: "Delavier — Delavier's Women's Strength Training Anatomy Workouts",
  DELAWO: "Delavier & Gundill — The Strength Training Anatomy Workout",
  MENFIT: "Men's Fitness — Workout Manual",
  BBANAT: "Evans — Bodybuilding Anatomy (1ª ed., Human Kinetics)",
  BBANAT2: "Evans — Bodybuilding Anatomy (2ª ed., Human Kinetics)",
  BWANAT: "Contreras — Bodyweight Strength Training Anatomy (Human Kinetics)",
  BWBLUE: "Kolowich — The Bodyweight Blueprint: Over 70 Workouts to Achieve Your Training Goals",
  HOME100: "Nicole — Over 100 Exercises for Home Gym: Home Workout",
  FUNC: "Functional Strength Training for Physical Education (Human Kinetics)",
  CORE50: "Core Strength for 50+",
  SENIOR: "Deboo — 10-Minute Strength Training Exercises for Seniors (Callisto, 2024)",
  STRETCH: "Toussaint & Varda — Stretching Workouts Encyclopedia",
  MORAN: "Moran — Strength Training Exercises (3ª ed.)",
};

export const FONTES_MUSC_CURTO: Record<FonteMusc, string> = {
  NSCA: "NSCA (Haff & Triplett)", FOUND: "Foundations of Strength Training", NEWANAT: "Vella",
  W90: "Plano de 90 dias", BBBEG: "Levy", WOMEN: "Weight Training for Women", DELAFEM: "Delavier (feminino)",
  DELAWO: "Delavier & Gundill", MENFIT: "Men's Fitness", BBANAT: "Evans (1ª ed.)", BBANAT2: "Evans (2ª ed.)",
  BWANAT: "Contreras", BWBLUE: "Kolowich", HOME100: "Nicole (casa)", FUNC: "Functional Strength Training",
  CORE50: "Core 50+", SENIOR: "Deboo (idosos)", STRETCH: "Toussaint & Varda", MORAN: "Moran",
};

/** Público do tema. "todos" = vale para os dois gêneros. */
export type Genero = "todos" | "feminino" | "masculino";

export const GENEROS: { id: Genero; titulo: string }[] = [
  { id: "todos", titulo: "Todos" },
  { id: "feminino", titulo: "Feminino" },
  { id: "masculino", titulo: "Masculino" },
];

export type TipoTreino =
  | "fundamentos" | "hipertrofia" | "forca" | "resistencia" | "emagrecimento"
  | "peso-corporal" | "casa" | "funcional" | "core" | "flexibilidade" | "idosos" | "exercicios";

export const TIPOS_TREINO: { id: TipoTreino; titulo: string; desc: string }[] = [
  { id: "fundamentos", titulo: "Fundamentos", desc: "Princípios, variáveis, avaliação, periodização, técnica e segurança." },
  { id: "hipertrofia", titulo: "Hipertrofia", desc: "Musculação e fisiculturismo: volume, divisões e progressão." },
  { id: "forca", titulo: "Força e potência", desc: "Cargas altas, levantamentos básicos e potência." },
  { id: "resistencia", titulo: "Resistência muscular", desc: "Cargas leves, muitas repetições, circuitos." },
  { id: "emagrecimento", titulo: "Emagrecimento e condicionamento", desc: "Gasto energético, circuitos e nutrição." },
  { id: "peso-corporal", titulo: "Peso corporal", desc: "Calistenia: progressões sem equipamento." },
  { id: "casa", titulo: "Treino em casa", desc: "Halteres, elásticos e peso corporal." },
  { id: "funcional", titulo: "Funcional", desc: "Padrões de movimento, planos e unilateral." },
  { id: "core", titulo: "Core", desc: "Estabilização e força do tronco." },
  { id: "flexibilidade", titulo: "Alongamento e mobilidade", desc: "Flexibilidade, alongamento e aquecimento." },
  { id: "idosos", titulo: "50+ e idosos", desc: "Força, equilíbrio e segurança no envelhecimento." },
  { id: "exercicios", titulo: "Exercícios por grupo muscular", desc: "Execução, músculos, erros e variações." },
];

export type Tabela = { cab: string[]; linhas: string[][] };

export type SecaoMusc = {
  t: string;
  texto?: string;
  itens?: string[];
  tabela?: Tabela;
  /** Figuras do livro para esta seção: "<FONTE> p. <página do PDF>" (ex.: "DELAFEM p. 112"). */
  figs?: string[];
};

export type DivergenciaMusc = {
  tipo: "diverge" | "concorda";
  tema: string;
  texto: string;
  fontes: FonteMusc[];
};

export type OrientacoesMusc = {
  progressao?: string[];
  seguranca?: string[];
  pode?: string[];
  naoPode?: string[];
};

export type RefFonteMusc = { f: FonteMusc; ref: string };

export type TemaMusc = {
  id: string;            // prefixo "m-"
  titulo: string;
  genero: Genero;
  tipo: TipoTreino;
  grupo: string;         // agrupador da lista (ex.: "Peito", "Princípios")
  resumo: string;
  tags: string[];
  secoes: SecaoMusc[];
  divergencias?: DivergenciaMusc[];
  orientacoes?: OrientacoesMusc;
  fontes: RefFonteMusc[];
};

// ——— Ferramenta de prescrição ———

export type Objetivo = "hipertrofia" | "forca" | "resistencia" | "potencia" | "emagrecimento" | "saude";
export type Nivel = "iniciante" | "intermediario" | "avancado";
export type FaixaEtaria = "adulto" | "50mais" | "idoso";
export type Equip = "academia" | "halteres" | "elastico" | "peso-corporal" | "kettlebell";
export type Restricao = "joelho" | "lombar" | "ombro" | "punho" | "cervical" | "gestante";
export type GrupoMusc =
  | "peito" | "costas" | "ombros" | "biceps" | "triceps" | "antebraco"
  | "quadriceps" | "posteriores" | "gluteos" | "adutores" | "panturrilha" | "core" | "corpo-todo";
export type Padrao =
  | "empurrar-horizontal" | "empurrar-vertical" | "puxar-horizontal" | "puxar-vertical"
  | "agachar" | "dobradica-quadril" | "avanco" | "isolador" | "core-anti" | "core-flexao" | "potencia" | "mobilidade";

export type Exercicio = {
  id: string;             // prefixo "ex-"
  nome: string;
  grupo: GrupoMusc;
  padrao: Padrao;
  equip: Equip[];         // qualquer um destes serve
  nivel: 1 | 2 | 3;       // 1 iniciante · 2 intermediário · 3 avançado
  composto: boolean;      // multiarticular
  musculos: string;       // principais músculos
  execucao: string;       // 1–2 frases
  evitarSe?: Restricao[]; // restrições em que não deve ser escolhido
  tema?: string;          // id do tema com detalhes/figuras
  fontes: FonteMusc[];
};

/** Variáveis por objetivo e nível (séries, repetições, intensidade, descanso, frequência). */
export type ParamObjetivo = {
  series: string;
  reps: string;
  intensidade: string;    // %1RM e/ou RIR/PSE
  descanso: string;
  cadencia?: string;
  frequencia: string;     // sessões/semana por grupo ou total
  obs?: string[];
  fontes: RefFonteMusc[];
};
