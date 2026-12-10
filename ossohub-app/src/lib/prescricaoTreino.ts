// Monta um treino de musculação a partir das escolhas do profissional e dos
// dados de src/data/musculacao (biblioteca de exercícios e variáveis por objetivo).
import {
  EXERCICIOS, PARAMS, type Equip, type Exercicio, type FaixaEtaria, type GrupoMusc, type Nivel,
  type Objetivo, type Padrao, type ParamObjetivo, type Restricao,
} from "@/data/musculacao";

export type Enfase = "equilibrado" | "inferiores" | "superiores";

export type EntradaTreino = {
  genero: "feminino" | "masculino";
  faixa: FaixaEtaria;
  nivel: Nivel;
  objetivo: Objetivo;
  dias: number;           // 2–6
  minutos: number;        // 30 | 45 | 60 | 75
  equip: Equip[];
  restricoes: Restricao[];
  enfase: Enfase;
  /** gira as opções de exercício ("Trocar exercícios") */
  semente?: number;
};

type Vaga = { g?: GrupoMusc[]; p?: Padrao[]; composto?: boolean; /** padrão preferido (tenta primeiro) */ pref?: Padrao[]; /** some se não houver opção */ opcional?: boolean };
type ModeloDia = { nome: string; foco: string; vagas: Vaga[]; extras?: Partial<Record<Enfase, Vaga[]>> };

export type ItemTreino = { vaga: Vaga; ex: Exercicio | null; aviso?: string };
export type DiaTreino = { nome: string; foco: string; itens: ItemTreino[] };
export type PlanoTreino = {
  divisao: string;
  porque: string;
  dias: DiaTreino[];
  params: ParamObjetivo;
  formato: "series" | "circuito";
  avisos: string[];
};

// Vagas reutilizáveis
const V = {
  agachar: { p: ["agachar"] as Padrao[], composto: true },
  dobradica: { p: ["dobradica-quadril"] as Padrao[] },
  avanco: { p: ["avanco"] as Padrao[] },
  empH: { p: ["empurrar-horizontal"] as Padrao[] },
  empV: { p: ["empurrar-vertical"] as Padrao[] },
  puxH: { p: ["puxar-horizontal"] as Padrao[] },
  puxV: { p: ["puxar-vertical"] as Padrao[] },
  core: { p: ["core-anti", "core-flexao"] as Padrao[] },
  potencia: { p: ["potencia"] as Padrao[], opcional: true },
  gluteo: { g: ["gluteos"] as GrupoMusc[] },
  posterior: { g: ["posteriores"] as GrupoMusc[], pref: ["isolador"] as Padrao[] },
  quad: { g: ["quadriceps"] as GrupoMusc[], pref: ["isolador"] as Padrao[] },
  pant: { g: ["panturrilha"] as GrupoMusc[] },
  adut: { g: ["adutores"] as GrupoMusc[] },
  peito: { g: ["peito"] as GrupoMusc[] },
  costas: { g: ["costas"] as GrupoMusc[] },
  ombro: { g: ["ombros"] as GrupoMusc[], pref: ["isolador"] as Padrao[] },
  biceps: { g: ["biceps"] as GrupoMusc[] },
  triceps: { g: ["triceps"] as GrupoMusc[] },
};


const CORPO_A: ModeloDia = { nome: "Corpo todo A", foco: "Agachar, empurrar e puxar", vagas: [V.agachar, V.empH, V.puxV, V.dobradica, V.empV, V.core, V.biceps, V.pant], extras: { inferiores: [V.gluteo], superiores: [V.costas] } };
const CORPO_B: ModeloDia = { nome: "Corpo todo B", foco: "Quadril, avanço e remadas", vagas: [V.dobradica, V.puxH, V.avanco, V.empH, V.core, V.triceps, V.ombro, V.pant], extras: { inferiores: [V.gluteo], superiores: [V.peito] } };
const CORPO_C: ModeloDia = { nome: "Corpo todo C", foco: "Unilateral e acessórios", vagas: [V.avanco, V.empV, V.puxV, V.gluteo, V.empH, V.core, V.posterior, V.biceps], extras: { inferiores: [V.quad], superiores: [V.ombro] } };
const SUPERIOR: ModeloDia = { nome: "Superior", foco: "Peito, costas, ombros e braços", vagas: [V.empH, V.puxV, V.empV, V.puxH, V.ombro, V.biceps, V.triceps, V.core], extras: { superiores: [V.peito] } };
const INFERIOR: ModeloDia = { nome: "Inferior", foco: "Coxas, glúteos e panturrilhas", vagas: [V.agachar, V.dobradica, V.avanco, V.posterior, V.gluteo, V.quad, V.pant, V.core], extras: { inferiores: [V.gluteo, V.adut] } };
const EMPURRAR: ModeloDia = { nome: "Empurrar", foco: "Peito, ombros e tríceps", vagas: [V.empH, V.empV, V.peito, V.ombro, V.triceps, V.triceps, V.core], extras: { superiores: [V.peito] } };
const PUXAR: ModeloDia = { nome: "Puxar", foco: "Costas, deltoide posterior e bíceps", vagas: [V.puxV, V.puxH, V.costas, V.ombro, V.biceps, V.biceps, V.core], extras: { superiores: [V.costas] } };
const PERNAS: ModeloDia = { nome: "Pernas", foco: "Quadríceps, posteriores, glúteos e panturrilhas", vagas: [V.agachar, V.dobradica, V.avanco, V.quad, V.posterior, V.gluteo, V.pant], extras: { inferiores: [V.gluteo, V.adut] } };
const GLUTEO_POST: ModeloDia = { nome: "Inferior B (glúteos e posteriores)", foco: "Dobradiça de quadril, glúteos e posteriores", vagas: [V.dobradica, V.gluteo, V.avanco, V.posterior, V.adut, V.gluteo, V.pant, V.core] };

function escolherDivisao(e: EntradaTreino): { nome: string; porque: string; dias: ModeloDia[] } {
  const d = Math.min(6, Math.max(2, e.dias));
  const simples = e.nivel === "iniciante" || e.faixa === "idoso" || e.objetivo === "saude";
  if (e.faixa === "idoso" && d > 3) {
    return { nome: "Corpo todo (3×/semana)", porque: "Para idosos, 2–3 sessões de força por semana, em dias alternados; os demais dias podem ser de caminhada, equilíbrio e mobilidade.", dias: [CORPO_A, CORPO_B, CORPO_C] };
  }
  if (e.objetivo === "emagrecimento" || e.objetivo === "resistencia") {
    const base = [CORPO_A, CORPO_B, CORPO_C];
    if (d <= 3 || simples) return { nome: `Corpo todo em circuito (${d}×/semana)`, porque: "Circuitos de corpo todo aumentam a densidade da sessão (mais trabalho por minuto), que é o que mais pesa nesses objetivos.", dias: Array.from({ length: d }, (_, i) => base[i % 3]) };
    return { nome: `Superior/inferior em circuito (${d}×/semana)`, porque: "Com 4 ou mais dias, alternar superior e inferior permite circuitos densos sem repetir o mesmo grupo em dias seguidos.", dias: Array.from({ length: d }, (_, i) => (i % 2 ? INFERIOR : SUPERIOR)) };
  }
  if (d === 2) return { nome: "Corpo todo A/B (2×/semana)", porque: "Duas sessões de corpo todo treinam cada grupo 2×/semana.", dias: [CORPO_A, CORPO_B] };
  if (d === 3) return simples
    ? { nome: "Corpo todo A/B/C (3×/semana)", porque: "Iniciante: corpo todo em dias alternados, foco em técnica dos padrões básicos.", dias: [CORPO_A, CORPO_B, CORPO_C] }
    : { nome: "Empurrar / Puxar / Pernas (3×/semana)", porque: "Cada grupo 1×/semana com volume concentrado; boa opção para quem já domina a técnica.", dias: [EMPURRAR, PUXAR, PERNAS] };
  if (simples) return { nome: "Corpo todo A/B (alternando)", porque: "Para iniciantes, mais dias não precisam de divisões complexas: alterne A e B.", dias: Array.from({ length: d }, (_, i) => (i % 2 ? CORPO_B : CORPO_A)) };
  if (d === 4) {
    const inf2 = e.enfase === "inferiores" ? GLUTEO_POST : INFERIOR;
    return { nome: "Superior / Inferior (4×/semana)", porque: "Cada grupo 2×/semana, com recuperação entre as sessões do mesmo segmento.", dias: [SUPERIOR, INFERIOR, SUPERIOR, inf2] };
  }
  if (d === 5) {
    const dias = e.enfase === "inferiores" ? [INFERIOR, SUPERIOR, GLUTEO_POST, PUXAR, PERNAS] : [SUPERIOR, INFERIOR, EMPURRAR, PUXAR, PERNAS];
    return { nome: "Superior/Inferior + Empurrar/Puxar/Pernas (5×/semana)", porque: "Combina frequência 2×/semana por grupo com sessões mais específicas.", dias };
  }
  const dias = e.enfase === "inferiores" ? [PERNAS, EMPURRAR, GLUTEO_POST, PUXAR, PERNAS, SUPERIOR] : [EMPURRAR, PUXAR, PERNAS, EMPURRAR, PUXAR, PERNAS];
  return { nome: "Empurrar / Puxar / Pernas ×2 (6×/semana)", porque: "Avançado: cada grupo 2×/semana com volume alto; exige sono e recuperação em dia.", dias };
}

const NIVEL_NUM: Record<Nivel, number> = { iniciante: 1, intermediario: 2, avancado: 3 };
const QTD_POR_MIN: Record<number, number> = { 30: 4, 45: 5, 60: 6, 75: 8 };

function serve(ex: Exercicio, v: Vaga) {
  if (v.p && !v.p.includes(ex.padrao)) return false;
  if (v.g && !v.g.includes(ex.grupo)) return false;
  if (v.composto && !ex.composto) return false;
  return true;
}

export function montarTreino(e: EntradaTreino): PlanoTreino {
  const div = escolherDivisao(e);
  const params = PARAMS[e.objetivo]?.[e.nivel];
  const nivelMax = Math.min(NIVEL_NUM[e.nivel], e.faixa === "idoso" ? 1 : e.faixa === "50mais" ? 2 : 3);
  const equip = e.equip.length ? e.equip : (["peso-corporal"] as Equip[]);
  const permitido = (x: Exercicio) => !x.evitarSe?.some((r) => e.restricoes.includes(r));
  const comEquip = (x: Exercicio) => x.equip.some((q) => equip.includes(q));
  const usados = new Map<string, number>(); // id → vezes usado na semana
  const avisos: string[] = [];

  const escolher = (v: Vaga, diaIdx: number, jaNoDia: Set<string>): ItemTreino => {
    const tentativas: [(x: Exercicio) => boolean, string | undefined][] = [
      [(x) => comEquip(x) && x.nivel <= nivelMax, undefined],
      [(x) => comEquip(x), "acima do nível escolhido — ensinar com cuidado"],
      [(x) => x.nivel <= nivelMax, "precisa de equipamento que não foi marcado"],
    ];
    const formas: Vaga[] = v.pref ? [{ ...v, p: v.pref }, v] : [v];
    for (const [filtro, aviso] of tentativas) for (const vv of formas) {
      const op = EXERCICIOS.filter((x) => serve(x, vv) && permitido(x) && filtro(x) && !jaNoDia.has(x.id));
      if (!op.length) continue;
      // varia ao longo da semana: prefere o menos usado, depois roda pela posição do dia
      op.sort((a, b) => (usados.get(a.id) ?? 0) - (usados.get(b.id) ?? 0) || Number(b.composto) - Number(a.composto));
      const menor = usados.get(op[0].id) ?? 0;
      const empatados = op.filter((x) => (usados.get(x.id) ?? 0) === menor);
      const ex = empatados[(diaIdx + (e.semente ?? 0)) % empatados.length];
      usados.set(ex.id, (usados.get(ex.id) ?? 0) + 1);
      jaNoDia.add(ex.id);
      return { vaga: v, ex, aviso };
    }
    return { vaga: v, ex: null, aviso: "sem opção compatível com as restrições e o equipamento" };
  };

  let qtd = QTD_POR_MIN[e.minutos] ?? 6;
  if (e.faixa === "idoso") qtd = Math.min(qtd, 6);
  const dias: DiaTreino[] = div.dias.map((m, i) => {
    const base = [...(e.objetivo === "potencia" ? [V.potencia] : []), ...m.vagas];
    const extra = e.enfase === "equilibrado" ? [] : (m.extras?.[e.enfase] ?? []);
    const vagas = [...base.slice(0, Math.max(3, qtd - extra.length)), ...extra].slice(0, qtd);
    const ja = new Set<string>();
    const itens = vagas.map((v) => escolher(v, i, ja)).filter((it) => it.ex || !it.vaga.opcional);
    return { nome: div.dias.length > 1 ? `Dia ${i + 1} — ${m.nome}` : m.nome, foco: m.foco, itens };
  });

  if (e.restricoes.length) avisos.push("Exercícios marcados como inadequados para as restrições escolhidas foram retirados; ajuste amplitude e carga pela dor.");
  if (e.restricoes.includes("gestante")) avisos.push("Gestante: liberação do obstetra antes de iniciar; evitar decúbito dorsal prolongado após o 1º trimestre, Valsalva e cargas máximas.");
  if (e.faixa !== "adulto" && e.nivel !== "iniciante") avisos.push("Faixa etária acima de 50 anos: exercícios limitados ao nível intermediário (50+) ou iniciante (idoso) por segurança.");

  return {
    divisao: div.nome,
    porque: div.porque,
    dias,
    params,
    formato: e.objetivo === "emagrecimento" || e.objetivo === "resistencia" ? "circuito" : "series",
    avisos,
  };
}

export function textoPlano(p: PlanoTreino, e: EntradaTreino, cab: string[]): string {
  const l: string[] = [...cab, "", `DIVISÃO: ${p.divisao}`];
  if (p.params) {
    l.push(`Séries: ${p.params.series} · Repetições: ${p.params.reps} · Intensidade: ${p.params.intensidade}`);
    l.push(`Intervalo: ${p.params.descanso}${p.params.cadencia ? ` · Cadência: ${p.params.cadencia}` : ""} · Frequência: ${p.params.frequencia}`);
  }
  if (p.formato === "circuito") l.push("Formato: circuito — um exercício após o outro, intervalo curto entre exercícios e maior ao fim de cada volta.");
  for (const d of p.dias) {
    l.push("", `${d.nome.toUpperCase()} (${d.foco})`);
    d.itens.forEach((it, k) => { if (it.ex) l.push(`  ${k + 1}. ${it.ex.nome}${p.params ? ` — ${p.params.series} × ${p.params.reps}` : ""}`); });
  }
  if (p.avisos.length) l.push("", "CUIDADOS:", ...p.avisos.map((a) => `  • ${a}`));
  void e;
  return l.join("\n");
}
