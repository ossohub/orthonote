import { PROCEDIMENTOS, acharProcedimento, type Procedimento } from "@/data/cirurgia";
import { INFILTRACOES, acharInfiltracao, type Infiltracao } from "@/data/infiltracoes";
import { acharTopico, type Topico } from "@/data/esporte";

export const DOCTOR_PROFILE_STORAGE_KEY = "ossohub_doc_perfil";
export const MEDICAL_REVIEW_TAG = "[REVISÃO MÉDICA]";

export const UF_LIST = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG",
  "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

/**
 * Schema exatamente compatível com `public/index.html` (`salvarPerfilMedico` /
 * `carregarPerfilMedico`), compartilhando `localStorage["ossohub_doc_perfil"]`
 * entre Documentos Médicos e Documentos Clínicos.
 */
export interface DoctorProfile {
  nome: string;
  crm: string;
  uf: string;
  rqe: string;
  esp: string;
  inst: string;
  endereco: string;
  cidade: string;
  cidadeUf: string;
  telefone: string;
  logo: string;
}

export const EMPTY_DOCTOR_PROFILE: DoctorProfile = {
  nome: "",
  crm: "",
  uf: "",
  rqe: "",
  esp: "Ortopedia e Traumatologia",
  inst: "",
  endereco: "",
  cidade: "",
  cidadeUf: "",
  telefone: "",
  logo: "",
};

export function parseDoctorProfile(raw: string | null | undefined): DoctorProfile {
  if (!raw) return { ...EMPTY_DOCTOR_PROFILE };
  try {
    const parsed = JSON.parse(raw) as Partial<DoctorProfile> | null;
    if (!parsed || typeof parsed !== "object") return { ...EMPTY_DOCTOR_PROFILE };
    return {
      nome: typeof parsed.nome === "string" ? parsed.nome : "",
      crm: typeof parsed.crm === "string" ? parsed.crm : "",
      uf: typeof parsed.uf === "string" ? parsed.uf : "",
      rqe: typeof parsed.rqe === "string" ? parsed.rqe : "",
      esp: typeof parsed.esp === "string" ? parsed.esp : EMPTY_DOCTOR_PROFILE.esp,
      inst: typeof parsed.inst === "string" ? parsed.inst : "",
      endereco: typeof parsed.endereco === "string" ? parsed.endereco : "",
      cidade: typeof parsed.cidade === "string" ? parsed.cidade : "",
      cidadeUf: typeof parsed.cidadeUf === "string" ? parsed.cidadeUf : "",
      telefone: typeof parsed.telefone === "string" ? parsed.telefone : "",
      logo: typeof parsed.logo === "string" ? parsed.logo : "",
    };
  } catch {
    return { ...EMPTY_DOCTOR_PROFILE };
  }
}

export function serializeDoctorProfile(profile: DoctorProfile): string {
  return JSON.stringify(profile);
}

export function formatDoctorDisplayName(nome: string): string {
  const clean = nome.trim();
  if (!clean) return "Dr(a). ___________________________";
  return /^dr(\(a\))?\.?\s/i.test(clean) ? clean : `Dr(a). ${clean}`;
}

export function formatDoctorCrmLine(profile: Pick<DoctorProfile, "crm" | "uf" | "rqe">): string {
  const crm = profile.crm.trim();
  const uf = profile.uf.trim();
  const rqe = profile.rqe.trim();
  let txt = crm ? `CRM ${crm}${uf ? ` / ${uf}` : ""}` : "CRM ______ / UF";
  if (rqe) txt += `  |  RQE ${rqe}`;
  return txt;
}

export function formatDoctorLocationLine(
  profile: Pick<DoctorProfile, "endereco" | "cidade" | "cidadeUf" | "telefone">,
): string {
  const cidadeUf = [profile.cidade.trim(), profile.cidadeUf.trim()].filter(Boolean).join("/");
  return [profile.endereco.trim(), cidadeUf, profile.telefone.trim()].filter(Boolean).join(" · ");
}

/**
 * Templates clínicos já publicados em `public/index.html` (aba Documentos Médicos
 * e calculadoras perioperatórias), reutilizados como base sem duplicar divergências.
 */
export const INDEX_HTML_TEMPLATES = {
  posop: {
    id: "posop",
    label: "Pós-op Eletivo (index.html)",
    sourceLabel: "public/index.html · TEMPLATES.posop",
    text: `1. DIPIRONA 500mg — 1cp VO de 6/6h por 5 dias (se dor/febre, EVA ≥ 4)
2. PARACETAMOL 750mg — 1cp VO de 6/6h alternado com dipirona
3. IBUPROFENO 600mg — 1cp VO de 8/8h com alimento por 5 dias
4. OMEPRAZOL 20mg — 1cp VO em jejum por 14 dias
5. AMOXICILINA 500mg + Ácido Clavulânico 125mg — 1cp VO de 8/8h por 7 dias
6. REPOUSO relativo conforme orientação médica`,
  },
  dor: {
    id: "dor",
    label: "Dor Aguda (index.html)",
    sourceLabel: "public/index.html · TEMPLATES.dor",
    text: `1. IBUPROFENO 600mg — 1cp VO de 8/8h com alimento por 7 dias
2. PARACETAMOL 750mg — 1cp VO de 6/6h (se dor intensa)
3. CICLOBENZAPRINA 5mg — 1cp VO de 8/8h por 5 dias (se contratura muscular)
4. OMEPRAZOL 20mg — 1cp VO em jejum por 7 dias
5. Aplicar gelo local 20min, 3–4×/dia nos primeiros 2 dias`,
  },
  aine: {
    id: "aine",
    label: "AINEs (index.html)",
    sourceLabel: "public/index.html · TEMPLATES.aine",
    text: `1. MELOXICAM 15mg — 1cp VO 1×/dia por ___ dias
2. NIMESULIDA 100mg — 1cp VO de 12/12h por até 7 dias (máx)
3. IBUPROFENO 600mg — 1cp VO de 8/8h com alimento por ___ dias
4. OMEPRAZOL 20mg — 1cp VO em jejum durante uso de AINE`,
  },
  opioide: {
    id: "opioide",
    label: "Opioides (index.html)",
    sourceLabel: "public/index.html · TEMPLATES.opioide",
    text: `1. TRAMADOL 50mg — 1cp VO de 6/6h por ___ dias (dor moderada–intensa)
   * Não exceder 400mg/dia
2. CODEÍNA 30mg + PARACETAMOL 500mg — 1cp VO de 6/6h (alternativa)
3. PARACETAMOL 750mg — 1cp VO de 6/6h
4. ONDANSETRONA 4mg — 1cp VO de 8/8h (se náusea)
5. OMEPRAZOL 20mg — 1cp VO em jejum
   * Reavaliar necessidade de opioide em 5–7 dias`,
  },
  atbProfilatico: {
    sourceLabel: "public/index.html · TEMPLATES.atb",
    lines: [
      "CEFAZOLINA 2g IV — administrar 30–60 min antes da incisão.",
      "Repetir 1g a cada 4h em cirurgias prolongadas (> 4h) ou se sangramento > 1,5L.",
      "Alternativa (alergia a cefalosporina): CLINDAMICINA 600mg IV — 30–60 min antes da incisão.",
    ],
  },
  laudoCirurgico: {
    sourceLabel: "public/index.html · TEMPLATES_LAUDO.cirurgico",
    text: "Diante do quadro clínico e dos achados de exame físico/complementares, há indicação de tratamento cirúrgico ortopédico. Paciente orientado(a) quanto a riscos, benefícios e alternativas terapêuticas.",
  },
  periopAnticoag: {
    sourceLabel: "public/index.html · perioperative-anticoag (ACC / CHEST)",
    lines: [
      "Classificar o risco de sangramento do procedimento: mínimo (~0%), baixo-moderado (0–2% em 30 dias) ou alto (≥2% em 30 dias).",
      "Ponte com heparina (bridging) só é recomendada em pacientes de ALTO risco tromboembólico em uso de varfarina (prótese valvar mecânica, FA CHA2DS2-VASc ≥7 ou AVC/AIT <3 meses, TEV <3 meses, trombofilia grave).",
      "Ponte NÃO é recomendada rotineiramente para pacientes em uso de DOACs (apixabana, dabigatrana, edoxabana, rivaroxabana) — suspensão e reintrodução guiadas por função renal e risco hemorrágico.",
      "Sempre individualizar com base no risco tromboembólico, risco hemorrágico do procedimento e discussão multidisciplinar quando aplicável.",
    ],
  },
} as const;

export type IndexTemplateKey = "posop" | "dor" | "aine" | "opioide";

export type DocSourceKind = "cirurgia" | "infiltracoes" | "index_html" | "esporte" | "novo";

/** Frase pronta da anamnese (chips de conduta). Não é texto novo. */
export const ALARME_ANAMNESE =
  "Sinais de alarme: retornar se febre, dor progressiva ou alteração de perfusão.";

/**
 * Temas de medicina esportiva que já trazem conduta, carga, imobilização ou retorno
 * — a folha de alta só reaproveita esses trechos.
 */
export const ALTA_ESPORTE_IDS = [
  "r-fratura",
  "l-entorse-tornozelo",
  "r-tornozelo",
  "l-lca",
  "r-lca",
  "l-menisco",
  "l-lcm",
  "l-aquiles",
  "l-concussao",
  "r-concussao",
  "l-isquios",
  "l-fascite",
  "l-manguito",
  "l-epicondilite",
  "r-tunel-carpo",
] as const;

export const ALTAS_ESPORTE: { id: string; titulo: string; grupo: string }[] = ALTA_ESPORTE_IDS.flatMap(
  (id) => {
    const t = acharTopico(id);
    return t ? [{ id: t.id, titulo: t.titulo, grupo: t.grupo }] : [];
  },
);

export interface DocLine {
  text: string;
  source: DocSourceKind;
  sourceLabel: string;
  requiresReview: boolean;
}

export interface DocTabKindMap {
  alta: "alta";
  tcle: "tcle";
  checklist: "checklist";
}
export type DocTabKind = keyof DocTabKindMap;

export type OriginMode = "cirurgia" | "infiltracao" | "esporte" | "geral";
export type Lateralidade = "Direito" | "Esquerdo" | "Bilateral" | "Linha média / Não se aplica";

export function withReviewTag(text: string, requiresReview: boolean): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  if (!requiresReview) return trimmed;
  return trimmed.includes(MEDICAL_REVIEW_TAG)
    ? trimmed
    : `${MEDICAL_REVIEW_TAG} ${trimmed}`;
}

/**
 * Remove os marcadores `[REVISÃO MÉDICA]` do texto quando o médico confirma a
 * revisão antes de imprimir, copiar ou exportar `.txt`.
 */
export function stripReviewTags(text: string): string {
  return text
    .replace(/\[REVISÃO MÉDICA\]\s*/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .trim();
}

export function formatForOutput(text: string, hideReviewTags: boolean): string {
  return hideReviewTags ? stripReviewTags(text) : text;
}

export function countReviewTagsInText(text: string): number {
  const matches = text.match(/\[REVISÃO MÉDICA\]/g);
  return matches ? matches.length : 0;
}

function makeLine(
  text: string,
  source: DocSourceKind,
  sourceLabel: string,
): DocLine {
  const requiresReview = source === "novo";
  return {
    text: withReviewTag(text, requiresReview),
    source,
    sourceLabel,
    requiresReview,
  };
}

function getPrincipioInfiltracao(id: string): Infiltracao | undefined {
  return INFILTRACOES.find((item) => item.id === id);
}

/** Lista de infiltrações procedimentais (exclui capítulos puramente conceituais de princípios). */
export const INFILTRACOES_PROCEDIMENTOS: Infiltracao[] = INFILTRACOES.filter(
  (i) => i.secao !== "principios",
);

export const CIRURGIAS_DISPONIVEIS: Procedimento[] = PROCEDIMENTOS;

// =====================================================================
// ABA 1 — ORIENTAÇÕES DE ALTA
// =====================================================================

export interface AltaDraft {
  tituloProcedimento: string;
  origemResumo: string;
  fontesSite: string[];
  cuidadosEspecificos: DocLine[];
  cuidadosFerida: DocLine[];
  medicacoesTexto: string;
  medicacoesFonte: string;
  sinaisAlarme: DocLine[];
  orientacoesRetorno: DocLine[];
}

export interface AltaPatientFields {
  pacienteNome: string;
  pacienteIdade: string;
  prontuario: string;
  lateralidade: Lateralidade;
  dataProcedimento: string;
  dataAlta: string;
  dataRetorno: string;
  localRetorno: string;
  observacoesExtras: string;
}

function linhasEsporte(t: Topico): { cuidado: string[]; retorno: string[]; alarme: string[] } {
  const cuidado: string[] = [];
  const retorno: string[] = [];
  const alarme: string[] = [];
  const seen = new Set<string>();
  const add = (bucket: string[], text: string) => {
    const k = text.trim();
    if (!k || seen.has(k)) return;
    seen.add(k);
    bucket.push(k);
  };
  const pularSecao = /^(exame|imagem|mecanismo|classifica|quadro|avalia|reconhecer|diferenciar)/;

  for (const s of t.secoes) {
    const titulo = s.t.toLowerCase();
    const destinoRetorno = /retorno/.test(titulo);
    for (const item of s.itens) {
      const blob = `${titulo} ${item}`.toLowerCase();
      if (/alerta|alarme|emergênc|vômitos repetidos|convulsão|rebaixamento/.test(blob)) {
        add(alarme, item);
        continue;
      }
      if (pularSecao.test(titulo)) continue;
      if (destinoRetorno) add(retorno, item);
      else add(cuidado, item);
    }
  }

  for (const f of t.fases ?? []) {
    const cab = [f.nome, f.tempo].filter(Boolean).join(" — ");
    if (f.exercicios.length) add(cuidado, `${cab}: ${f.exercicios.join(" ")}`);
    if (f.criterios.length) add(retorno, `${cab}: ${f.criterios.join(" ")}`);
  }

  return { cuidado, retorno, alarme };
}

export function buildAltaDraft(params: {
  origin: OriginMode;
  cirurgiaId?: string;
  infiltracaoId?: string;
  esporteId?: string;
  templateMed?: IndexTemplateKey;
}): AltaDraft {
  const templateKey = params.templateMed ?? "posop";
  const medTpl = INDEX_HTML_TEMPLATES[templateKey];

  if (params.origin === "esporte") {
    const escolhido =
      (params.esporteId ? acharTopico(params.esporteId) : undefined) ??
      acharTopico(ALTAS_ESPORTE[0]?.id ?? "");
    if (!escolhido) {
      return buildAltaDraft({ origin: "geral", templateMed: templateKey });
    }
    const partes = linhasEsporte(escolhido);
    const ref = `src/data/esporte (${escolhido.id})`;
    return {
      tituloProcedimento: escolhido.titulo,
      origemResumo: `Conduta, carga, imobilização e retorno puxados de Medicina Esportiva (${escolhido.id}). Sem receita automática.`,
      fontesSite: [ref, "public/index.html · chips de conduta da anamnese"],
      cuidadosEspecificos: partes.cuidado.map((item) => makeLine(item, "esporte", ref)),
      cuidadosFerida: [
        makeLine(
          "Outros cuidados com tala ou gesso, se houver (molhar, coçar por dentro, mau cheiro) — completar: ___",
          "novo",
          "Campo em branco — higiene de tala/gesso não está descrita no acervo",
        ),
      ],
      medicacoesTexto: "",
      medicacoesFonte: "Sem prescrição automática. A medicina esportiva não traz receita nesta folha.",
      sinaisAlarme: [
        ...partes.alarme.map((item) => makeLine(item, "esporte", ref)),
        makeLine(ALARME_ANAMNESE, "index_html", "public/index.html · chips de conduta da anamnese"),
      ],
      orientacoesRetorno: partes.retorno.map((item) => makeLine(item, "esporte", ref)),
    };
  }

  if (params.origin === "cirurgia") {
    const proc =
      (params.cirurgiaId ? acharProcedimento(params.cirurgiaId) : undefined) ??
      PROCEDIMENTOS[0];

    const cuidadosEspecificos: DocLine[] = proc.posop.map((item) =>
      makeLine(item, "cirurgia", `src/data/cirurgia (${proc.id})`),
    );

    const cuidadosFerida: DocLine[] = [
      makeLine(
        "Manter o curativo limpo e seco conforme orientação da equipe; não aplicar pomadas, cremes ou soluções caseiras sobre a incisão sem prescrição.",
        "novo",
        "Texto novo — cuidados gerais de ferida operatória",
      ),
      makeLine(
        "Elevar o membro operado acima do nível do coração nos períodos de repouso e aplicar compressa fria protegida por pano por 15–20 minutos, 3 a 4 vezes ao dia, se orientado para controle de edema.",
        "novo",
        "Texto novo — controle de edema pós-operatório",
      ),
      makeLine(
        "Respeitar rigorosamente o limite de carga, uso de imobilização (tala, tipoia, órtese ou muletas) e restrições de movimento definidas para este procedimento.",
        "novo",
        "Texto novo — proteção mecânica e carga",
      ),
    ];

    const sinaisAlarme: DocLine[] = [
      makeLine(
        "Procurar atendimento de urgência/pronto-socorro imediatamente se apresentar: febre (≥ 37,8 °C) ou calafrios; secreção purulenta, odor fétido, abertura dos pontos ou vermelhidão em expansão na ferida.",
        "novo",
        "Texto novo — sinais de infecção de sítio cirúrgico",
      ),
      makeLine(
        "Procurar urgência se dor intensa e progressiva que não melhora com a medicação prescrita, sensação de aperto crescente sob gesso/curativo, dormência nova, perda de força ou dedos frios/arroxeados.",
        "novo",
        "Texto novo — síndrome compartimental / neurovascular",
      ),
      makeLine(
        "Procurar urgência se inchaço assimétrico súbito ou dor em panturrilha, falta de ar súbita, dor torácica ou palpitações (sinais de alerta para TVP/TEP).",
        "novo",
        "Texto novo — sinais de alerta de TEV",
      ),
    ];

    const orientacoesRetorno: DocLine[] = [
      makeLine(
        "Trazer todos os exames de imagem anteriores, sumário de alta e lista atualizada de medicamentos na consulta de retorno para reavaliação da ferida e programação da retirada de pontos.",
        "novo",
        "Texto novo — seguimento ambulatorial",
      ),
    ];

    return {
      tituloProcedimento: proc.titulo,
      origemResumo: `Pós-operatório puxado de Procedimentos Cirúrgicos (cap. ${proc.cap}) + prescrição base de index.html.`,
      fontesSite: [`src/data/cirurgia/${proc.secao}.ts (${proc.id})`, medTpl.sourceLabel],
      cuidadosEspecificos,
      cuidadosFerida,
      medicacoesTexto: medTpl.text,
      medicacoesFonte: medTpl.sourceLabel,
      sinaisAlarme,
      orientacoesRetorno,
    };
  }

  if (params.origin === "infiltracao") {
    const inj =
      (params.infiltracaoId ? acharInfiltracao(params.infiltracaoId) : undefined) ??
      INFILTRACOES_PROCEDIMENTOS[0];
    const tecnicaGeral = getPrincipioInfiltracao("tecnica-geral");
    const seguranca = getPrincipioInfiltracao("seguranca-complicacoes");

    const posInfiltracaoGeral =
      tecnicaGeral?.etapas.find((e) => e.t.toLowerCase().includes("pós"))?.passos ?? [];

    const cuidadosEspecificos: DocLine[] = [
      ...(inj.posop ?? []).map((item) =>
        makeLine(item, "infiltracoes", `src/data/infiltracoes (${inj.id})`),
      ),
      ...posInfiltracaoGeral.map((item) =>
        makeLine(item, "infiltracoes", "src/data/infiltracoes/principios.ts (tecnica-geral)"),
      ),
    ];

    const cuidadosFerida: DocLine[] = [
      makeLine(
        "Manter o curativo pequeno no ponto de punção limpo e seco por 24 horas; evitar imersão em piscina, banheira ou mar nas primeiras 48 horas.",
        "novo",
        "Texto novo — cuidado local pós-punção",
      ),
    ];

    const alarmeDoSite = (seguranca?.complicacoes ?? [])
      .filter((c) => /flare|artrite séptica|hiperglicemia|hematoma/i.test(c))
      .map((c) => makeLine(c, "infiltracoes", "src/data/infiltracoes/principios.ts (seguranca-complicacoes)"));

    const sinaisAlarme: DocLine[] = [
      ...alarmeDoSite,
      makeLine(
        "Retornar imediatamente ao pronto-socorro se dor progressiva após 48 horas, calor intenso, inchaço acentuado, vermelhidão local, febre ou perda de movimento da articulação infiltrada.",
        "novo",
        "Texto novo — orientação ao paciente para sinais de alarme",
      ),
    ];

    const orientacoesRetorno: DocLine[] = [
      makeLine(
        "Anotar a evolução da dor nos primeiros 7–14 dias (alívio imediato e resposta tardia) para relatar na reavaliação ambulatorial.",
        "novo",
        "Texto novo — diário de resposta à infiltração",
      ),
    ];

    return {
      tituloProcedimento: inj.titulo,
      origemResumo: `Pós-procedimento puxado de Infiltrações (${inj.id}) + Princípios de Segurança.`,
      fontesSite: [
        `src/data/infiltracoes/${inj.secao}.ts (${inj.id})`,
        "src/data/infiltracoes/principios.ts (tecnica-geral, seguranca-complicacoes)",
        medTpl.sourceLabel,
      ],
      cuidadosEspecificos,
      cuidadosFerida,
      medicacoesTexto: INDEX_HTML_TEMPLATES.dor.text,
      medicacoesFonte: INDEX_HTML_TEMPLATES.dor.sourceLabel,
      sinaisAlarme,
      orientacoesRetorno,
    };
  }

  // Origem geral / clínica
  return {
    tituloProcedimento: "Alta Hospitalar / Ambulatorial Ortopédica",
    origemResumo: "Prescrição base puxada de Documentos Médicos (public/index.html) + bloco complementar de alta.",
    fontesSite: [medTpl.sourceLabel],
    cuidadosEspecificos: [
      makeLine(
        "Seguir o plano de repouso relativo, mobilização assistida e carga conforme orientação individualizada na alta.",
        "novo",
        "Texto novo — orientação geral de alta",
      ),
    ],
    cuidadosFerida: [
      makeLine(
        "Manter curativos, talas ou imobilizações secos e íntegros; não molhar gesso convencional nem introduzir objetos sob a imobilização.",
        "novo",
        "Texto novo — cuidados com curativo e imobilização",
      ),
    ],
    medicacoesTexto: medTpl.text,
    medicacoesFonte: medTpl.sourceLabel,
    sinaisAlarme: [
      makeLine(
        "Procurar pronto-socorro imediatamente se febre (≥ 37,8 °C), dor desproporcional ou refratária, secreção purulenta, dormência, palidez/cianose de extremidades, inchaço súbito de panturrilha ou falta de ar.",
        "novo",
        "Texto novo — sinais de alarme na alta",
      ),
    ],
    orientacoesRetorno: [
      makeLine(
        "Comparecer ao retorno agendado com exames de imagem e receita de alta para reavaliação clínica e radiográfica.",
        "novo",
        "Texto novo — orientações de retorno",
      ),
    ],
  };
}

export function formatAltaToTxt(params: {
  doctor: DoctorProfile;
  patient: AltaPatientFields;
  tituloProcedimento: string;
  cuidadosEspecificosText: string;
  cuidadosFeridaText: string;
  medicacoesText: string;
  sinaisAlarmeText: string;
  retornoText: string;
  hideReviewTags: boolean;
}): string {
  const { doctor, patient, hideReviewTags } = params;
  const clean = (s: string) => formatForOutput(s, hideReviewTags);
  const lines: string[] = [
    "ORIENTAÇÕES DE ALTA ORTOPÉDICA — OssoHub",
    doctor.inst ? `Instituição: ${doctor.inst}` : "",
    formatDoctorLocationLine(doctor) ? `Endereço/Contato: ${formatDoctorLocationLine(doctor)}` : "",
    "",
    `Paciente: ${patient.pacienteNome || "—"}   |   Idade: ${patient.pacienteIdade || "—"}   |   Prontuário: ${patient.prontuario || "—"}`,
    `Procedimento / Motivo: ${params.tituloProcedimento || "—"}   |   Lateralidade: ${patient.lateralidade}`,
    `Data do procedimento: ${patient.dataProcedimento || "—"}   |   Data da alta: ${patient.dataAlta || "—"}`,
    "",
    "1. CUIDADOS ESPECÍFICOS E MOBILIZAÇÃO",
    clean(params.cuidadosEspecificosText) || "(não preenchido)",
    "",
    "2. CURATIVO, FERIDA E IMOBILIZAÇÃO",
    clean(params.cuidadosFeridaText) || "(não preenchido)",
    "",
    "3. MEDICAÇÕES E ANALGESIA DE ALTA",
    clean(params.medicacoesText) || "(conforme receituário anexo)",
    "",
    "4. SINAIS DE ALARME (PROCURAR PRONTO-SOCORRO IMEDIATAMENTE)",
    clean(params.sinaisAlarmeText) || "(não preenchido)",
    "",
    "5. RETORNO E SEGUIMENTO",
    `Retorno agendado: ${patient.dataRetorno || "___/___/______"}   |   Local: ${patient.localRetorno || "Consultório / Ambulatório"}`,
    clean(params.retornoText),
    patient.observacoesExtras.trim()
      ? `\n6. OBSERVAÇÕES ADICIONAIS\n${clean(patient.observacoesExtras)}`
      : "",
    "",
    "________________________________________",
    formatDoctorDisplayName(doctor.nome),
    formatDoctorCrmLine(doctor),
    doctor.esp || "",
  ];
  return lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n").trim();
}

// =====================================================================
// ABA 2 — TERMO DE CONSENTIMENTO LIVRE E ESCLARECIDO (TCLE)
// =====================================================================

export interface TcleDraft {
  tituloProcedimento: string;
  origemResumo: string;
  fontesSite: string[];
  descricaoObjetivo: DocLine[];
  alternativas: DocLine[];
  riscosComplicacoes: DocLine[];
  anestesiaIntraop: DocLine[];
  cuidadosPos: DocLine[];
  clausulasDeclaracao: DocLine[];
}

export interface TclePatientFields {
  pacienteNome: string;
  pacienteDocumento: string;
  pacienteIdade: string;
  prontuario: string;
  responsavelNome: string;
  responsavelDocumento: string;
  lateralidade: Lateralidade;
  diagnosticoIndicacao: string;
  dataEmissao: string;
  localCidade: string;
  observacoesEspecificas: string;
}

export function buildTcleDraft(params: {
  origin: OriginMode;
  cirurgiaId?: string;
  infiltracaoId?: string;
}): TcleDraft {
  if (params.origin === "infiltracao") {
    const inj =
      (params.infiltracaoId ? acharInfiltracao(params.infiltracaoId) : undefined) ??
      INFILTRACOES_PROCEDIMENTOS[0];
    const legal = getPrincipioInfiltracao("consentimento-legal");
    const seguranca = getPrincipioInfiltracao("seguranca-complicacoes");

    const explicar = legal?.etapas.find((e) => e.t.toLowerCase().includes("explicar"))?.passos ?? [];

    const descricaoObjetivo: DocLine[] = [
      makeLine(inj.resumo, "infiltracoes", `src/data/infiltracoes/${inj.secao}.ts (${inj.id})`),
      ...inj.indicacoes.slice(0, 3).map((ind) =>
        makeLine(`Indicação prevista: ${ind}`, "infiltracoes", `src/data/infiltracoes (${inj.id})`),
      ),
      ...(inj.medicacao?.length
        ? [
            makeLine(
              `Medicação/esquema de referência: ${inj.medicacao[0]}`,
              "infiltracoes",
              `src/data/infiltracoes (${inj.id})`,
            ),
          ]
        : []),
    ];

    const alternativas: DocLine[] = [
      ...(explicar[0]
        ? [makeLine(explicar[0], "infiltracoes", "src/data/infiltracoes/principios.ts (consentimento-legal)")]
        : []),
      ...(explicar[3]
        ? [makeLine(explicar[3], "infiltracoes", "src/data/infiltracoes/principios.ts (consentimento-legal)")]
        : []),
    ];

    const riscosComplicacoes: DocLine[] = [
      ...(inj.complicacoes ?? []).map((c) =>
        makeLine(c, "infiltracoes", `src/data/infiltracoes (${inj.id})`),
      ),
      ...(explicar[1]
        ? [makeLine(explicar[1], "infiltracoes", "src/data/infiltracoes/principios.ts (consentimento-legal)")]
        : []),
      ...(explicar[2]
        ? [makeLine(explicar[2], "infiltracoes", "src/data/infiltracoes/principios.ts (consentimento-legal)")]
        : []),
      ...((seguranca?.complicacoes ?? []).slice(0, 3).map((c) =>
        makeLine(c, "infiltracoes", "src/data/infiltracoes/principios.ts (seguranca-complicacoes)"),
      )),
    ];

    const anestesiaIntraop: DocLine[] = [
      makeLine(
        "Procedimento realizado em ambiente ambulatorial ou centro cirúrgico, sob técnica asséptica e anestesia local (ou guia por imagem quando indicado), podendo exigir suspensão ou ajuste caso haja achado inesperado (por exemplo, líquido turvo suspeito de infecção).",
        "novo",
        "Texto novo — conduta em intercorrências de infiltração",
      ),
    ];

    const cuidadosPos: DocLine[] = [
      ...(inj.posop ?? []).map((p) =>
        makeLine(p, "infiltracoes", `src/data/infiltracoes (${inj.id})`),
      ),
      makeLine(
        "Observação pós-procedimento de aproximadamente 30 minutos e atenção a sinais de alerta (dor crescente após 48h, calor, rubor ou febre).",
        "infiltracoes",
        "src/data/infiltracoes/principios.ts (tecnica-geral)",
      ),
    ];

    const clausulasDeclaracao: DocLine[] = [
      makeLine(
        "Declaro que compreendi o diagnóstico, o objetivo do procedimento, as alternativas terapêuticas, os benefícios esperados e os riscos comuns e raros explicados pelo(a) médico(a), tendo tido oportunidade para esclarecer todas as minhas dúvidas.",
        "novo",
        "Texto novo — cláusula padrão de consentimento (verificar com jurídico institucional)",
      ),
      makeLine(
        "Estou ciente de que nenhum procedimento médico oferece garantia absoluta de resultado ou cura definitiva, e que posso revogar este consentimento a qualquer momento antes da realização do procedimento, sem prejuízo do meu atendimento.",
        "novo",
        "Texto novo — cláusula de não garantia de resultado e revogação",
      ),
    ];

    return {
      tituloProcedimento: inj.titulo,
      origemResumo: `Base puxada de Infiltrações (${inj.id}) e Princípios Médico-Legais (consentimento-legal + seguranca-complicacoes).`,
      fontesSite: [
        `src/data/infiltracoes/${inj.secao}.ts (${inj.id})`,
        "src/data/infiltracoes/principios.ts (consentimento-legal, seguranca-complicacoes)",
      ],
      descricaoObjetivo,
      alternativas,
      riscosComplicacoes,
      anestesiaIntraop,
      cuidadosPos,
      clausulasDeclaracao,
    };
  }

  // Cirurgia (ou geral baseado em cirurgia)
  const proc =
    params.origin === "cirurgia"
      ? (params.cirurgiaId ? acharProcedimento(params.cirurgiaId) : undefined) ?? PROCEDIMENTOS[0]
      : undefined;

  const descricaoObjetivo: DocLine[] = proc
    ? [
        makeLine(proc.resumo, "cirurgia", `src/data/cirurgia/${proc.secao}.ts (${proc.id})`),
        ...proc.indicacoes.slice(0, 3).map((ind) =>
          makeLine(`Indicação: ${ind}`, "cirurgia", `src/data/cirurgia (${proc.id})`),
        ),
        makeLine(
          INDEX_HTML_TEMPLATES.laudoCirurgico.text,
          "index_html",
          INDEX_HTML_TEMPLATES.laudoCirurgico.sourceLabel,
        ),
      ]
    : [
        makeLine(
          INDEX_HTML_TEMPLATES.laudoCirurgico.text,
          "index_html",
          INDEX_HTML_TEMPLATES.laudoCirurgico.sourceLabel,
        ),
        makeLine(
          "O procedimento cirúrgico ortopédico tem como objetivo restaurar anatomia, estabilidade ou função e aliviar sintomas conforme a indicação clínica estabelecida.",
          "novo",
          "Texto novo — objetivo geral de cirurgia ortopédica",
        ),
      ];

  const alternativas: DocLine[] = [
    makeLine(
      "Foram discutidas as alternativas ao procedimento proposto, incluindo tratamento conservador (medicações, fisioterapia, órteses/imobilização, infiltração quando aplicável), observação clínica ou técnicas cirúrgicas alternativas, bem como os riscos da não realização da cirurgia.",
      "novo",
      "Texto novo — alternativas terapêuticas cirúrgicas",
    ),
  ];

  const riscosComplicacoes: DocLine[] = [
    ...(proc
      ? proc.evitar.map((ev) =>
          makeLine(`Ponto crítico / risco técnico específico: ${ev}`, "cirurgia", `src/data/cirurgia (${proc.id})`),
        )
      : []),
    makeLine(
      "Riscos gerais inerentes a cirurgias ortopédicas: infecção superficial ou profunda (inclusive de implantes/próteses), sangramento ou hematoma, trombose venosa profunda (TVP) e embolia pulmonar (TEP), lesão vascular ou nervosa transitória ou definitiva, dor residual, rigidez articular, consolidação viciosa, retardo de consolidação ou pseudoartrose, falha/soltura ou necessidade de retirada/revisão de implantes, cicatriz hipertrófica/queloide e complicações clínicas ou anestésicas (incluindo eventos graves raros).",
      "novo",
      "Texto novo — lista geral de riscos em cirurgia ortopédica",
    ),
  ];

  const anestesiaIntraop: DocLine[] = [
    ...(proc && proc.anestesia
      ? proc.anestesia.map((an) =>
          makeLine(`Anestesia de referência para o procedimento: ${an}`, "cirurgia", `src/data/cirurgia (${proc.id})`),
        )
      : []),
    makeLine(
      "Autorizo a equipe cirúrgica a realizar ajustes técnicos, utilização de implantes/enxertos ou procedimentos complementares que se mostrarem clinicamente necessários durante o ato operatório para preservar minha segurança e o objetivo terapêutico. A anestesia será conduzida por médico anestesiologista, com termo próprio quando aplicável.",
      "novo",
      "Texto novo — autorização intraoperatória e anestesia",
    ),
  ];

  const cuidadosPos: DocLine[] = [
    ...(proc
      ? proc.posop.map((p) =>
          makeLine(p, "cirurgia", `src/data/cirurgia (${proc.id})`),
        )
      : []),
    makeLine(
      "Comprometo-me a seguir as orientações pós-operatórias, restrições de carga/movimento, uso de medicamentos prescritos (incluindo profilaxia quando indicada), fisioterapia e consultas de retorno.",
      "novo",
      "Texto novo — corresponsabilidade pós-operatória",
    ),
  ];

  const clausulasDeclaracao: DocLine[] = [
    makeLine(
      "Declaro que li (ou me foi lido) e compreendi integralmente este Termo de Consentimento Livre e Esclarecido, que tive oportunidade de fazer perguntas e recebi respostas claras em linguagem acessível sobre diagnóstico, benefícios, riscos e alternativas.",
      "novo",
      "Texto novo — declaração de esclarecimento (Resolução CFM / Código de Ética Médica)",
    ),
    makeLine(
      "Estou ciente de que a medicina não é ciência exata, não havendo garantia absoluta de cura ou ausência de complicações, e de que posso revogar este consentimento a qualquer momento antes do início do procedimento.",
      "novo",
      "Texto novo — cláusula de revogação e obrigação de meio",
    ),
  ];

  return {
    tituloProcedimento: proc ? proc.titulo : "Procedimento Cirúrgico Ortopédico",
    origemResumo: proc
      ? `Base clínica puxada de Procedimentos Cirúrgicos (cap. ${proc.cap}) + template cirúrgico de index.html.`
      : "Base puxada de public/index.html (TEMPLATES_LAUDO.cirurgico) + cláusulas gerais cirúrgicas.",
    fontesSite: proc
      ? [`src/data/cirurgia/${proc.secao}.ts (${proc.id})`, INDEX_HTML_TEMPLATES.laudoCirurgico.sourceLabel]
      : [INDEX_HTML_TEMPLATES.laudoCirurgico.sourceLabel],
    descricaoObjetivo,
    alternativas,
    riscosComplicacoes,
    anestesiaIntraop,
    cuidadosPos,
    clausulasDeclaracao,
  };
}

export function formatTcleToTxt(params: {
  doctor: DoctorProfile;
  patient: TclePatientFields;
  tituloProcedimento: string;
  descricaoText: string;
  alternativasText: string;
  riscosText: string;
  anestesiaText: string;
  posopText: string;
  declaracaoText: string;
  hideReviewTags: boolean;
}): string {
  const { doctor, patient, hideReviewTags } = params;
  const clean = (s: string) => formatForOutput(s, hideReviewTags);
  const localData = [patient.localCidade || doctor.cidade || "______________", patient.dataEmissao || "___/___/______"].join(", ");
  const lines: string[] = [
    "TERMO DE CONSENTIMENTO LIVRE E ESCLARECIDO (TCLE) — OssoHub",
    doctor.inst ? `Instituição: ${doctor.inst}` : "",
    formatDoctorLocationLine(doctor) ? `Endereço/Contato: ${formatDoctorLocationLine(doctor)}` : "",
    "",
    `Paciente: ${patient.pacienteNome || "___________________________"}   |   CPF/RG: ${patient.pacienteDocumento || "______________"}`,
    `Idade: ${patient.pacienteIdade || "___"}   |   Prontuário: ${patient.prontuario || "________"}`,
    patient.responsavelNome
      ? `Representante Legal: ${patient.responsavelNome}   |   CPF/RG: ${patient.responsavelDocumento || "______________"}`
      : "",
    `Procedimento Proposto: ${params.tituloProcedimento || "___________________________"}`,
    `Lateralidade / Sítio: ${patient.lateralidade}   |   Diagnóstico / Indicação: ${patient.diagnosticoIndicacao || "___________________________"}`,
    "",
    "1. NATUREZA E OBJETIVO DO PROCEDIMENTO",
    clean(params.descricaoText),
    "",
    "2. ALTERNATIVAS TERAPÊUTICAS",
    clean(params.alternativasText),
    "",
    "3. RISCOS, COMPLICAÇÕES E INTERCORRÊNCIAS POSSÍVEIS",
    clean(params.riscosText),
    "",
    "4. ANESTESIA E CONDUTA INTRAOPERATÓRIA",
    clean(params.anestesiaText),
    "",
    "5. CUIDADOS PÓS-PROCEDIMENTO E SEGUIMENTO",
    clean(params.posopText),
    patient.observacoesEspecificas.trim()
      ? `\n6. OBSERVAÇÕES INDIVIDUALIZADAS DO CASO\n${clean(patient.observacoesEspecificas)}`
      : "",
    "",
    "DECLARAÇÃO DE CONSENTIMENTO",
    clean(params.declaracaoText),
    "",
    `Local e data: ${localData}`,
    "",
    "________________________________________        ________________________________________",
    `Paciente / Responsável Legal                     ${formatDoctorDisplayName(doctor.nome)}`,
    `CPF/RG: ${patient.pacienteDocumento || patient.responsavelDocumento || "___________________"}                     ${formatDoctorCrmLine(doctor)}`,
  ];
  return lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n").trim();
}

// =====================================================================
// ABA 3 — CHECKLIST PRÉ-OPERATÓRIO COM PROFILAXIA (ATB + TEV)
// =====================================================================

export type AtbProfile =
  | "limpa_implante"
  | "alergia_betalactamico"
  | "fratura_exposta"
  | "sem_atb";

export type TevRiskProfile = "alto" | "moderado" | "baixo";

export interface ChecklistItem {
  id: string;
  section: string;
  label: string;
  checked: boolean;
  source: DocSourceKind;
  sourceLabel: string;
  requiresReview: boolean;
}

export interface ChecklistDraft {
  tituloProcedimento: string;
  origemResumo: string;
  fontesSite: string[];
  atbResumo: DocLine[];
  tevResumo: DocLine[];
  items: ChecklistItem[];
}

export interface ChecklistPatientFields {
  pacienteNome: string;
  pacienteIdade: string;
  pesoKg: string;
  prontuario: string;
  lateralidade: Lateralidade;
  dataCirurgia: string;
  alergias: string;
  anticoagulantesEmUso: string;
  atbPrescrito: string;
  atbHorario: string;
  tevEsquema: string;
  observacoes: string;
}

export function buildAtbLines(profile: AtbProfile): DocLine[] {
  switch (profile) {
    case "limpa_implante":
      return [
        makeLine(
          INDEX_HTML_TEMPLATES.atbProfilatico.lines[0],
          "index_html",
          INDEX_HTML_TEMPLATES.atbProfilatico.sourceLabel,
        ),
        makeLine(
          INDEX_HTML_TEMPLATES.atbProfilatico.lines[1],
          "index_html",
          INDEX_HTML_TEMPLATES.atbProfilatico.sourceLabel,
        ),
        makeLine(
          "Ajuste de dose por peso ou duração depois da incisão: ___ (o receituário eletivo do site traz cefazolina 2 g, sem ajuste por peso).",
          "novo",
          "Campo em branco — o acervo eletivo não fixa ajuste por peso",
        ),
      ];
    case "alergia_betalactamico":
      return [
        makeLine(
          INDEX_HTML_TEMPLATES.atbProfilatico.lines[2],
          "index_html",
          INDEX_HTML_TEMPLATES.atbProfilatico.sourceLabel,
        ),
        makeLine(
          "Outra alternativa, se a CCIH indicar (o receituário eletivo só traz clindamicina 600 mg): ___",
          "novo",
          "Campo em branco — vancomicina não está no receituário eletivo do site",
        ),
      ];
    case "fratura_exposta":
      return [
        makeLine(
          "ATB EV o mais cedo possível, idealmente em até 1 h do trauma, profilaxia antitetânica, alinhamento, curativo estéril e cirurgia.",
          "cirurgia",
          "src/data/ps/adulto-3.ts (fratura exposta — Gustilo)",
        ),
        makeLine(
          "Cefazolina 1 g — 2 g EV (3 g se ≥ 120 kg), depois 1–2 g EV 8/8 h por 24–72 h.",
          "cirurgia",
          "src/data/ps/adulto-3.ts (fratura exposta — receita)",
        ),
        makeLine(
          "Gentamicina 80 mg/2 mL — 5 mg/kg EV 1x/dia (Gustilo III).",
          "cirurgia",
          "src/data/ps/adulto-3.ts (fratura exposta — receita)",
        ),
        makeLine(
          "Clindamicina 600 mg/4 mL — 900 mg EV 8/8 h. Alergia grave a betalactâmico.",
          "cirurgia",
          "src/data/ps/adulto-3.ts (fratura exposta — receita)",
        ),
        makeLine(
          "Penicilina G cristalina 5.000.000 UI — 4–5 milhões UI EV 4/4 h. Contaminação com terra/fezes.",
          "cirurgia",
          "src/data/ps/adulto-3.ts (fratura exposta — receita)",
        ),
      ];
    case "sem_atb":
      return [
        makeLine(
          "Procedimento limpo sem implante e sem indicação rotineira de antibioticoprofilaxia — confirmar protocolo institucional da CCIH e fatores de risco do paciente.",
          "novo",
          "Texto novo — dispensa de ATB profilático",
        ),
      ];
  }
}

export function buildTevLines(risk: TevRiskProfile): DocLine[] {
  const anticoagLines = INDEX_HTML_TEMPLATES.periopAnticoag.lines.map((l) =>
    makeLine(l, "index_html", INDEX_HTML_TEMPLATES.periopAnticoag.sourceLabel),
  );

  if (risk === "alto") {
    return [
      makeLine(
        "Profilaxia tromboembólica: heparina intraoperatória, AAS, varfarina, HBPM ou compressão pneumática.",
        "cirurgia",
        "src/data/cirurgia/quadril.ts (ATQ — pós-operatório)",
      ),
      makeLine(
        "Enoxaparina 40 mg SC 1x/dia (profilaxia de TEV).",
        "cirurgia",
        "src/data/ps/adulto-2.ts (profilaxia de TEV)",
      ),
      makeLine(
        "Enoxaparina 40 mg SC 1x/dia (ou 30 mg 12/12h se alto risco). Início: 6-12h pós-op em pacientes de baixo risco hemorrágico. Duração: mínimo 14 dias; até 35 dias em cirurgia de quadril. CPI: manter até deambulação total.",
        "index_html",
        "public/algoritmos.html · Profilaxia de TEV em Trauma (alto risco, cirurgia nas próximas 12 h)",
      ),
      makeLine(
        "Alternativa: rivaroxabana 10 mg VO 1x/dia após cirurgia de quadril/joelho. Duração: 14-35 dias dependendo do procedimento. CPI: associar sempre.",
        "index_html",
        "public/algoritmos.html · Profilaxia de TEV em Trauma (início imediato)",
      ),
      ...anticoagLines.slice(1, 3),
    ];
  }

  if (risk === "moderado") {
    return [
      makeLine(
        "Enoxaparina 40 mg SC 1x/dia (profilaxia de TEV).",
        "cirurgia",
        "src/data/ps/adulto-2.ts (profilaxia de TEV)",
      ),
      makeLine(
        "Profilaxia padrão no risco intermediário: enoxaparina 20-40 mg SC 1x/dia + compressão mecânica. Duração mínima de 7-14 dias. Estimular deambulação precoce.",
        "index_html",
        "public/algoritmos.html · Profilaxia de TEV em Trauma (risco intermediário)",
      ),
      ...anticoagLines.slice(1, 3),
    ];
  }

  return [
    makeLine(
      "Baixo risco: apenas medidas mecânicas + deambulação ativa precoce. CPI durante a internação. Deambulação no 1º dia pós-op se possível.",
      "index_html",
      "public/algoritmos.html · Profilaxia de TEV em Trauma (baixo risco)",
    ),
    anticoagLines[3],
  ];
}

export function buildChecklistDraft(params: {
  cirurgiaId?: string;
  atbProfile: AtbProfile;
  tevRisk: TevRiskProfile;
}): ChecklistDraft {
  const proc = params.cirurgiaId ? acharProcedimento(params.cirurgiaId) : undefined;
  const situacoesEspeciais = getPrincipioInfiltracao("situacoes-especiais");
  const suspensaoColuna = situacoesEspeciais?.etapas[0]?.passos[1];

  const items: ChecklistItem[] = [];
  let seq = 1;
  const push = (
    section: string,
    text: string,
    source: DocSourceKind,
    sourceLabel: string,
  ) => {
    const requiresReview = source === "novo";
    items.push({
      id: `chk_${seq++}`,
      section,
      label: withReviewTag(text, requiresReview),
      checked: false,
      source,
      sourceLabel,
      requiresReview,
    });
  };

  // 1. Identificação, Lateralidade e Time-Out
  push(
    "1. Identificação, Lateralidade e Segurança (OMS)",
    "Identidade do paciente confirmada (nome completo + data de nascimento / prontuário) e pulseira conferida.",
    "novo",
    "Texto novo — Checklist de Cirurgia Segura (OMS)",
  );
  push(
    "1. Identificação, Lateralidade e Segurança (OMS)",
    "Sítio cirúrgico e lateralidade demarcados com o paciente acordado e confirmados com exames de imagem em sala.",
    "novo",
    "Texto novo — Demarcação de lateralidade ortopédica",
  );
  push(
    "1. Identificação, Lateralidade e Segurança (OMS)",
    "TCLE cirúrgico e anestésico explicados, assinados e anexados ao prontuário.",
    "novo",
    "Texto novo — conferência documental pré-operatória",
  );

  // 2. Exames, Planejamento e Preparo Específico (do site)
  if (proc && proc.preparo.length) {
    const procRef = proc;
    procRef.preparo.forEach((p) =>
      push("2. Preparo, Exames e Planejamento", p, "cirurgia", `src/data/cirurgia/${procRef.secao}.ts (${procRef.id})`),
    );
  } else {
    push(
      "2. Preparo, Exames e Planejamento",
      "Documentar exame neurovascular pré-operatório (pulsos, enchimento capilar, sensibilidade e motricidade distal).",
      "cirurgia",
      "src/data/cirurgia/quadril.ts (preparo padrão)",
    );
    push(
      "2. Preparo, Exames e Planejamento",
      "Exames de imagem essenciais (RX / TC / RM) e planejamento/template conferidos e disponíveis em sala.",
      "novo",
      "Texto novo — conferência de imagem e template",
    );
  }

  // 3. Avaliação Clínica, Jejum e Anticoagulantes
  push(
    "3. Avaliação Clínica, Jejum e Anticoagulantes",
    "Jejum pré-operatório adequado confirmado, alergias revisadas e avaliação pré-anestésica/risco cirúrgico liberados.",
    "novo",
    "Texto novo — jejum e risco cirúrgico",
  );
  push(
    "3. Avaliação Clínica, Jejum e Anticoagulantes",
    "Exames laboratoriais pré-operatórios revisados (hemograma, coagulograma, função renal, glicemia; tipagem/reserva de sangue se cirurgia de maior porte).",
    "novo",
    "Texto novo — conferência laboratorial e hemoterápica",
  );
  push(
    "3. Avaliação Clínica, Jejum e Anticoagulantes",
    INDEX_HTML_TEMPLATES.periopAnticoag.lines[2],
    "index_html",
    INDEX_HTML_TEMPLATES.periopAnticoag.sourceLabel,
  );
  if (suspensaoColuna) {
    push(
      "3. Avaliação Clínica, Jejum e Anticoagulantes",
      `Se bloqueio neuroaxial ou cirurgia de coluna — checar suspensão conforme prescritor: ${suspensaoColuna}`,
      "infiltracoes",
      "src/data/infiltracoes/principios.ts (situacoes-especiais)",
    );
  }

  // 4. Profilaxia Antibiótica (ATB)
  const atbResumo = buildAtbLines(params.atbProfile);
  atbResumo.forEach((line) =>
    push("4. Profilaxia Antibiótica (ATB)", stripReviewTags(line.text), line.source, line.sourceLabel),
  );
  push(
    "4. Profilaxia Antibiótica (ATB)",
    "Alergia a antibióticos checada e horário da administração/infusão registrado antes da incisão ou insuflação do garrote.",
    "novo",
    "Texto novo — conferência de horário de ATB antes de incisão/garrote",
  );

  // 5. Profilaxia Tromboembólica (TEV)
  const tevResumo = buildTevLines(params.tevRisk);
  tevResumo.slice(0, 4).forEach((line) =>
    push("5. Profilaxia Tromboembólica (TEV)", stripReviewTags(line.text), line.source, line.sourceLabel),
  );
  push(
    "5. Profilaxia Tromboembólica (TEV)",
    "Contraindicações a anticoagulação química checadas (sangramento ativo, plaquetopenia, sangramento intracraniano, cateter peridural) e prescrição pós-op alinhada com anestesia.",
    "novo",
    "Texto novo — segurança de profilaxia TEV",
  );

  // 6. Sala Cirúrgica, Posicionamento, Material / OPME e Anestesia
  if (proc && proc.posicao.length) {
    const procRef = proc;
    procRef.posicao.forEach((pos) =>
      push("6. Sala Cirúrgica, Posição e Material/OPME", `Posicionamento: ${pos}`, "cirurgia", `src/data/cirurgia (${procRef.id})`),
    );
  }
  if (proc && proc.anestesia && proc.anestesia.length) {
    const procRef = proc;
    proc.anestesia.forEach((an) =>
      push("6. Sala Cirúrgica, Posição e Material/OPME", `Anestesia prevista: ${an}`, "cirurgia", `src/data/cirurgia (${procRef.id})`),
    );
  }
  if (proc && proc.material.length) {
    push(
      "6. Sala Cirúrgica, Posição e Material/OPME",
      `OPME / Material conferido e estéril em sala: ${proc.material.join("; ")}.`,
      "cirurgia",
      `src/data/cirurgia (${proc.id})`,
    );
  } else {
    push(
      "6. Sala Cirúrgica, Posição e Material/OPME",
      "Implantes / OPME (tamanhos e reservas), caixa instrumental, arco em C/fluoroscopia, garrote pneumático e coxins de posicionamento conferidos em sala.",
      "novo",
      "Texto novo — conferência de OPME e equipamentos",
    );
  }

  const fontesSite = new Set<string>([
    INDEX_HTML_TEMPLATES.atbProfilatico.sourceLabel,
    INDEX_HTML_TEMPLATES.periopAnticoag.sourceLabel,
    "src/data/infiltracoes/principios.ts (situacoes-especiais)",
  ]);
  if (proc) fontesSite.add(`src/data/cirurgia/${proc.secao}.ts (${proc.id})`);
  if (params.tevRisk === "alto") fontesSite.add("src/data/cirurgia/quadril.ts (ATQ — TEV)");
  if (params.tevRisk !== "baixo") fontesSite.add("src/data/ps/adulto-2.ts (enoxaparina TEV)");
  if (params.atbProfile === "fratura_exposta") fontesSite.add("src/data/ps/adulto-3.ts (fratura exposta)");

  return {
    tituloProcedimento: proc ? proc.titulo : "Cirurgia Ortopédica (Checklist Geral)",
    origemResumo: proc
      ? `Preparo, posição, anestesia e material puxados de Procedimentos Cirúrgicos (cap. ${proc.cap}) + profilaxia ATB/anticoagulação de index.html e protocolos internos.`
      : "Profilaxia ATB e manejo perioperatório de anticoagulantes puxados de public/index.html e src/data.",
    fontesSite: Array.from(fontesSite),
    atbResumo,
    tevResumo,
    items,
  };
}

export function formatChecklistToTxt(params: {
  doctor: DoctorProfile;
  patient: ChecklistPatientFields;
  tituloProcedimento: string;
  atbProfileLabel: string;
  tevRiskLabel: string;
  items: ChecklistItem[];
  hideReviewTags: boolean;
}): string {
  const { doctor, patient, items, hideReviewTags } = params;
  const clean = (s: string) => formatForOutput(s, hideReviewTags);
  const done = items.filter((i) => i.checked).length;

  const grouped = new Map<string, ChecklistItem[]>();
  for (const item of items) {
    const arr = grouped.get(item.section) ?? [];
    arr.push(item);
    grouped.set(item.section, arr);
  }

  const lines: string[] = [
    "CHECKLIST PRÉ-OPERATÓRIO ORTOPÉDICO + PROFILAXIA (ATB + TEV) — OssoHub",
    doctor.inst ? `Instituição: ${doctor.inst}` : "",
    formatDoctorLocationLine(doctor) ? `Endereço/Contato: ${formatDoctorLocationLine(doctor)}` : "",
    "",
    `Paciente: ${patient.pacienteNome || "—"}   |   Idade: ${patient.pacienteIdade || "—"}   |   Peso: ${patient.pesoKg ? `${patient.pesoKg} kg` : "—"}   |   Prontuário: ${patient.prontuario || "—"}`,
    `Procedimento: ${params.tituloProcedimento || "—"}   |   Lateralidade: ${patient.lateralidade}`,
    `Data prevista: ${patient.dataCirurgia || "—"}   |   Progresso: ${done}/${items.length} itens conferidos`,
    `Alergias: ${patient.alergias || "Nenhuma relatada"}   |   Anticoagulantes/Antiagregantes: ${patient.anticoagulantesEmUso || "Nenhum"}`,
    `Perfil ATB: ${params.atbProfileLabel}   |   Esquema/Dose: ${patient.atbPrescrito || "—"}   |   Horário: ${patient.atbHorario || "___:___"}`,
    `Perfil TEV: ${params.tevRiskLabel}   |   Esquema TEV: ${patient.tevEsquema || "—"}`,
    "",
  ];

  grouped.forEach((sectionItems, sectionTitle) => {
    lines.push(sectionTitle.toUpperCase());
    sectionItems.forEach((it) => {
      lines.push(`[${it.checked ? "x" : " "}] ${clean(it.label)}`);
    });
    lines.push("");
  });

  if (patient.observacoes.trim()) {
    lines.push("OBSERVAÇÕES PRÉ-OPERATÓRIAS");
    lines.push(clean(patient.observacoes));
    lines.push("");
  }

  lines.push("________________________________________");
  lines.push(formatDoctorDisplayName(doctor.nome));
  lines.push(formatDoctorCrmLine(doctor));
  if (doctor.esp) lines.push(doctor.esp);

  return lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n").trim();
}
