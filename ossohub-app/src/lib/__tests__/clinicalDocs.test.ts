import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import {
  DOCTOR_PROFILE_STORAGE_KEY,
  EMPTY_DOCTOR_PROFILE,
  INDEX_HTML_TEMPLATES,
  MEDICAL_REVIEW_TAG,
  buildAltaDraft,
  buildChecklistDraft,
  buildTcleDraft,
  countReviewTagsInText,
  formatAltaToTxt,
  formatChecklistToTxt,
  formatDoctorCrmLine,
  formatDoctorDisplayName,
  formatForOutput,
  formatTcleToTxt,
  parseDoctorProfile,
  serializeDoctorProfile,
  stripReviewTags,
  withReviewTag,
} from "../clinicalDocs";
import { getSection } from "../navigation";

test("compartilha exatamente a chave localStorage ossohub_doc_perfil e o schema do index.html", () => {
  assert.equal(DOCTOR_PROFILE_STORAGE_KEY, "ossohub_doc_perfil");

  const payloadDoIndexHtml = JSON.stringify({
    nome: "Roberto Lopes",
    crm: "123456",
    uf: "SP",
    rqe: "45678",
    esp: "Ortopedia e Traumatologia",
    inst: "Instituto OssoHub",
    endereco: "Av. Paulista, 1000",
    cidade: "São Paulo",
    cidadeUf: "SP",
    telefone: "(11) 99999-9999",
    logo: "data:image/jpeg;base64,abc",
  });

  const parsed = parseDoctorProfile(payloadDoIndexHtml);
  assert.equal(parsed.nome, "Roberto Lopes");
  assert.equal(parsed.crm, "123456");
  assert.equal(parsed.uf, "SP");
  assert.equal(parsed.rqe, "45678");
  assert.equal(parsed.cidadeUf, "SP");
  assert.equal(parsed.logo, "data:image/jpeg;base64,abc");

  const roundTrip = parseDoctorProfile(serializeDoctorProfile(parsed));
  assert.deepEqual(roundTrip, parsed);

  assert.deepEqual(parseDoctorProfile("json-invalido{"), EMPTY_DOCTOR_PROFILE);
  assert.equal(formatDoctorDisplayName("Roberto Lopes"), "Dr(a). Roberto Lopes");
  assert.equal(formatDoctorDisplayName("Dr. Roberto Lopes"), "Dr. Roberto Lopes");
  assert.equal(formatDoctorCrmLine(parsed), "CRM 123456 / SP  |  RQE 45678");
});

test("marcação [REVISÃO MÉDICA], contagem e toggle de remoção para impressão/.txt", () => {
  const tagged = withReviewTag("Texto clínico novo.", true);
  assert.equal(tagged, `${MEDICAL_REVIEW_TAG} Texto clínico novo.`);
  assert.equal(withReviewTag(tagged, true), tagged);
  assert.equal(withReviewTag("Texto já validado no site.", false), "Texto já validado no site.");

  const sample = `${tagged}\nTexto do site\n${withReviewTag("Outro ponto novo.", true)}`;
  assert.equal(countReviewTagsInText(sample), 2);

  assert.equal(formatForOutput(sample, false), sample);
  const stripped = formatForOutput(sample, true);
  assert.equal(countReviewTagsInText(stripped), 0);
  assert.equal(stripped, "Texto clínico novo.\nTexto do site\nOutro ponto novo.");
  assert.equal(stripReviewTags("  [REVISÃO MÉDICA]   Espaço extra  "), "Espaço extra");
});

test("Orientações de Alta puxam conteúdo real de src/data/cirurgia, src/data/infiltracoes e public/index.html", () => {
  const altaCir = buildAltaDraft({
    origin: "cirurgia",
    cirurgiaId: "atq-hibrida-nao-cimentada",
    templateMed: "posop",
  });

  assert.match(altaCir.tituloProcedimento, /Artroplastia total do quadril/i);
  assert.ok(altaCir.cuidadosEspecificos.length >= 3);
  assert.ok(altaCir.cuidadosEspecificos.every((l) => l.source === "cirurgia" && !l.requiresReview));
  assert.ok(altaCir.cuidadosEspecificos.every((l) => !l.text.includes(MEDICAL_REVIEW_TAG)));
  assert.equal(altaCir.medicacoesTexto, INDEX_HTML_TEMPLATES.posop.text);
  assert.ok(altaCir.cuidadosFerida.every((l) => l.requiresReview && l.text.includes(MEDICAL_REVIEW_TAG)));
  assert.ok(altaCir.sinaisAlarme.every((l) => l.requiresReview && l.text.includes(MEDICAL_REVIEW_TAG)));

  const altaInj = buildAltaDraft({
    origin: "infiltracao",
    infiltracaoId: "joelho-articular",
  });
  assert.match(altaInj.tituloProcedimento, /Joelho/i);
  assert.ok(altaInj.cuidadosEspecificos.some((l) => l.source === "infiltracoes" && !l.requiresReview));
  assert.ok(altaInj.sinaisAlarme.some((l) => l.source === "infiltracoes"));
  assert.ok(altaInj.sinaisAlarme.some((l) => l.source === "novo" && l.text.includes(MEDICAL_REVIEW_TAG)));
});

test("TCLE puxa conteúdo de cirurgia e de infiltracoes/principios e marca cláusulas novas com [REVISÃO MÉDICA]", () => {
  const tcleCir = buildTcleDraft({
    origin: "cirurgia",
    cirurgiaId: "artroscopia-joelho",
  });
  assert.ok(tcleCir.descricaoObjetivo.some((l) => l.source === "cirurgia"));
  assert.ok(tcleCir.descricaoObjetivo.some((l) => l.source === "index_html"));
  assert.ok(tcleCir.riscosComplicacoes.some((l) => l.source === "cirurgia" && !l.requiresReview));
  assert.ok(tcleCir.riscosComplicacoes.some((l) => l.source === "novo" && l.text.includes(MEDICAL_REVIEW_TAG)));
  assert.ok(tcleCir.clausulasDeclaracao.every((l) => l.requiresReview && l.text.includes(MEDICAL_REVIEW_TAG)));

  const tcleInj = buildTcleDraft({
    origin: "infiltracao",
    infiltracaoId: "joelho-articular",
  });
  assert.ok(tcleInj.alternativas.some((l) => l.source === "infiltracoes" && !l.requiresReview));
  assert.ok(tcleInj.riscosComplicacoes.some((l) => l.source === "infiltracoes"));
  assert.ok(tcleInj.clausulasDeclaracao.every((l) => l.text.includes(MEDICAL_REVIEW_TAG)));
});

test("Checklist Pré-op integra preparo cirúrgico + profilaxia ATB (index.html) + TEV/anticoagulantes", () => {
  const chk = buildChecklistDraft({
    cirurgiaId: "atq-hibrida-nao-cimentada",
    atbProfile: "limpa_implante",
    tevRisk: "alto",
  });

  assert.ok(chk.items.some((i) => i.source === "cirurgia" && i.section.includes("Preparo")));
  assert.ok(chk.items.some((i) => i.source === "index_html" && /CEFAZOLINA 2g IV/i.test(i.label)));
  assert.ok(chk.items.some((i) => i.source === "index_html" && /DOACs/i.test(i.label)));
  assert.ok(chk.items.some((i) => i.source === "infiltracoes" && /clopidogrel/i.test(i.label)));
  assert.ok(chk.items.some((i) => i.source === "cirurgia" && /Profilaxia tromboembólica/i.test(i.label)));
  assert.ok(chk.items.some((i) => i.source === "novo" && i.label.includes(MEDICAL_REVIEW_TAG)));

  // Exportação .txt respeita o estado marcado/desmarcado e o toggle hideReviewTags
  const itemsWithOneChecked = chk.items.map((item, idx) =>
    idx === 0 ? { ...item, checked: true } : item,
  );
  const txtVisible = formatChecklistToTxt({
    doctor: { ...EMPTY_DOCTOR_PROFILE, nome: "Ana Souza", crm: "99999", uf: "MG" },
    patient: {
      pacienteNome: "João Silva",
      pacienteIdade: "68 anos",
      pesoKg: "80",
      prontuario: "PR-102",
      lateralidade: "Direito",
      dataCirurgia: "02/12/2026",
      alergias: "Nega",
      anticoagulantesEmUso: "Nenhum",
      atbPrescrito: "Cefazolina 2g IV",
      atbHorario: "07:30",
      tevEsquema: "Enoxaparina 40mg SC",
      observacoes: "",
    },
    tituloProcedimento: chk.tituloProcedimento,
    atbProfileLabel: "Cirurgia limpa",
    tevRiskLabel: "Alto risco",
    items: itemsWithOneChecked,
    hideReviewTags: false,
  });
  assert.match(txtVisible, /\[x\]/);
  assert.match(txtVisible, /\[ \]/);
  assert.match(txtVisible, /\[REVISÃO MÉDICA\]/);

  const txtHidden = formatChecklistToTxt({
    doctor: { ...EMPTY_DOCTOR_PROFILE, nome: "Ana Souza", crm: "99999", uf: "MG" },
    patient: {
      pacienteNome: "João Silva",
      pacienteIdade: "68 anos",
      pesoKg: "80",
      prontuario: "PR-102",
      lateralidade: "Direito",
      dataCirurgia: "02/12/2026",
      alergias: "Nega",
      anticoagulantesEmUso: "Nenhum",
      atbPrescrito: "Cefazolina 2g IV",
      atbHorario: "07:30",
      tevEsquema: "Enoxaparina 40mg SC",
      observacoes: "",
    },
    tituloProcedimento: chk.tituloProcedimento,
    atbProfileLabel: "Cirurgia limpa",
    tevRiskLabel: "Alto risco",
    items: itemsWithOneChecked,
    hideReviewTags: true,
  });
  assert.equal(countReviewTagsInText(txtHidden), 0);
});

test("Exportação .txt de Alta e TCLE respeita o toggle hideReviewTags", () => {
  const doctor = { ...EMPTY_DOCTOR_PROFILE, nome: "Carlos Lima", crm: "54321", uf: "RJ" };
  const altaTxtWithTag = formatAltaToTxt({
    doctor,
    patient: {
      pacienteNome: "Maria",
      pacienteIdade: "50 anos",
      prontuario: "123",
      lateralidade: "Esquerdo",
      dataProcedimento: "01/12/2026",
      dataAlta: "02/12/2026",
      dataRetorno: "09/12/2026",
      localRetorno: "Ambulatório",
      observacoesExtras: "",
    },
    tituloProcedimento: "Artroscopia do joelho",
    cuidadosEspecificosText: "Carga conforme tolerância.",
    cuidadosFeridaText: `${MEDICAL_REVIEW_TAG} Manter curativo seco.`,
    medicacoesText: INDEX_HTML_TEMPLATES.posop.text,
    sinaisAlarmeText: `${MEDICAL_REVIEW_TAG} Febre ≥ 37,8 °C.`,
    retornoText: "Retorno em 7 dias.",
    hideReviewTags: false,
  });
  assert.equal(countReviewTagsInText(altaTxtWithTag), 2);

  const altaTxtClean = formatAltaToTxt({
    doctor,
    patient: {
      pacienteNome: "Maria",
      pacienteIdade: "50 anos",
      prontuario: "123",
      lateralidade: "Esquerdo",
      dataProcedimento: "01/12/2026",
      dataAlta: "02/12/2026",
      dataRetorno: "09/12/2026",
      localRetorno: "Ambulatório",
      observacoesExtras: "",
    },
    tituloProcedimento: "Artroscopia do joelho",
    cuidadosEspecificosText: "Carga conforme tolerância.",
    cuidadosFeridaText: `${MEDICAL_REVIEW_TAG} Manter curativo seco.`,
    medicacoesText: INDEX_HTML_TEMPLATES.posop.text,
    sinaisAlarmeText: `${MEDICAL_REVIEW_TAG} Febre ≥ 37,8 °C.`,
    retornoText: "Retorno em 7 dias.",
    hideReviewTags: true,
  });
  assert.equal(countReviewTagsInText(altaTxtClean), 0);

  const tcleTxtClean = formatTcleToTxt({
    doctor,
    patient: {
      pacienteNome: "Maria",
      pacienteDocumento: "111.222.333-44",
      pacienteIdade: "50 anos",
      prontuario: "123",
      responsavelNome: "",
      responsavelDocumento: "",
      lateralidade: "Esquerdo",
      diagnosticoIndicacao: "Lesão meniscal",
      dataEmissao: "02/12/2026",
      localCidade: "Rio de Janeiro",
      observacoesEspecificas: "",
    },
    tituloProcedimento: "Artroscopia do joelho",
    descricaoText: "Descrição base.",
    alternativasText: `${MEDICAL_REVIEW_TAG} Tratamento conservador.`,
    riscosText: `${MEDICAL_REVIEW_TAG} Infecção.`,
    anestesiaText: "Raqui.",
    posopText: "Carga conforme tolerância.",
    declaracaoText: `${MEDICAL_REVIEW_TAG} Declaro que compreendi.`,
    hideReviewTags: true,
  });
  assert.equal(countReviewTagsInText(tcleTxtClean), 0);
  assert.match(tcleTxtClean, /TERMO DE CONSENTIMENTO LIVRE E ESCLARECIDO/);
});

test("alta da medicina esportiva reaproveita o acervo e não inventa receita", () => {
  const alta = buildAltaDraft({ origin: "esporte", esporteId: "r-fratura" });
  assert.match(alta.tituloProcedimento, /fratura|imobiliza/i);
  assert.ok(
    alta.cuidadosEspecificos.some(
      (l) => l.source === "esporte" && /isom/i.test(l.text) && !l.requiresReview,
    ),
  );
  assert.ok(
    alta.sinaisAlarme.some(
      (l) => l.source === "index_html" && l.text.includes("perfusão") && !l.requiresReview,
    ),
  );
  assert.equal(alta.medicacoesTexto, "");
  assert.ok(alta.cuidadosFerida.every((l) => l.requiresReview && l.text.includes(MEDICAL_REVIEW_TAG)));

  const conc = buildAltaDraft({ origin: "esporte", esporteId: "l-concussao" });
  assert.ok(conc.sinaisAlarme.some((l) => l.source === "esporte" && /convuls/i.test(l.text)));
});

test("checklist não inclui dose de vancomicina nem de apixabana", () => {
  const chk = buildChecklistDraft({
    cirurgiaId: "atq-hibrida-nao-cimentada",
    atbProfile: "alergia_betalactamico",
    tevRisk: "alto",
  });
  const blob = chk.items.map((i) => i.label).join("\n");
  assert.doesNotMatch(blob, /vancomicina 15/i);
  assert.doesNotMatch(blob, /apixabana 2,5/i);
  assert.match(blob, /rivaroxabana 10 mg/i);
  assert.match(blob, /30 mg 12\/12h/);
});

test("rota /documentos-clinicos está na seção Consultório e protegida em src/proxy.ts", () => {
  const consultorio = getSection("consultorio");
  assert.ok(consultorio.items.some((item) => item.href === "/documentos-clinicos"));

  const proxySource = readFileSync(path.resolve(process.cwd(), "src/proxy.ts"), "utf8");
  assert.match(proxySource, /"\/documentos-clinicos"/);
});
