"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  AlertTriangle,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  Lock,
  Printer,
  RotateCcw,
  ShieldAlert,
  Square,
  Stethoscope,
  Trash2,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/hooks/useUser";
import { SECOES_CIR } from "@/data/cirurgia";
import { SECOES_INJ } from "@/data/infiltracoes";
import {
  ALTAS_ESPORTE,
  CIRURGIAS_DISPONIVEIS,
  DOCTOR_PROFILE_STORAGE_KEY,
  EMPTY_DOCTOR_PROFILE,
  INDEX_HTML_TEMPLATES,
  INFILTRACOES_PROCEDIMENTOS,
  MEDICAL_REVIEW_TAG,
  UF_LIST,
  buildAltaDraft,
  buildChecklistDraft,
  buildTcleDraft,
  countReviewTagsInText,
  formatAltaToTxt,
  formatChecklistToTxt,
  formatDoctorCrmLine,
  formatDoctorDisplayName,
  formatDoctorLocationLine,
  formatForOutput,
  formatTcleToTxt,
  parseDoctorProfile,
  serializeDoctorProfile,
  type AltaPatientFields,
  type AtbProfile,
  type ChecklistItem,
  type ChecklistPatientFields,
  type DocLine,
  type DocTabKind,
  type DoctorProfile,
  type IndexTemplateKey,
  type Lateralidade,
  type OriginMode,
  type TclePatientFields,
  type TevRiskProfile,
} from "@/lib/clinicalDocs";

const LATERALIDADES: Lateralidade[] = [
  "Direito",
  "Esquerdo",
  "Bilateral",
  "Linha média / Não se aplica",
];

const ATB_OPTIONS: { id: AtbProfile; label: string }[] = [
  { id: "limpa_implante", label: "Cirurgia limpa / implante (Cefazolina)" },
  { id: "alergia_betalactamico", label: "Alergia a beta-lactâmico (Clindamicina / Vanco)" },
  { id: "fratura_exposta", label: "Fratura exposta (Gustilo — ATB precoce)" },
  { id: "sem_atb", label: "Sem indicação rotineira de ATB" },
];

const TEV_OPTIONS: { id: TevRiskProfile; label: string }[] = [
  { id: "alto", label: "Alto risco (ATQ, ATJ, fratura quadril/fêmur)" },
  { id: "moderado", label: "Risco moderado (MMII maior / imobilização / fatores)" },
  { id: "baixo", label: "Baixo risco (artroscopia simples / MMSS sem fatores)" },
];

function todayPtBr(): string {
  return new Date().toLocaleDateString("pt-BR");
}

function linesToTextarea(lines: DocLine[]): string {
  return lines.map((l) => `• ${l.text}`).join("\n");
}

function downloadTxtFile(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/** Renderiza texto na folha A4 destacando `[REVISÃO MÉDICA]` quando visível. */
function SheetRichText({ text, hideReviewTags }: { text: string; hideReviewTags: boolean }) {
  const output = formatForOutput(text, hideReviewTags);
  if (!output.trim()) {
    return <p className="oh-a4-muted text-xs italic">(não preenchido)</p>;
  }

  return (
    <div className="space-y-1.5 text-[12.5px] leading-relaxed whitespace-pre-wrap">
      {output.split("\n").map((line, idx) => {
        if (!line.trim()) return <div key={idx} className="h-1" />;
        const parts = line.split(MEDICAL_REVIEW_TAG);
        return (
          <p key={idx} className="m-0">
            {parts.map((part, pIdx) => (
              <span key={pIdx}>
                {pIdx > 0 && (
                  <span className="oh-a4-review-pill inline-block rounded px-1.5 py-0.5 mr-1 text-[10px] font-bold tracking-wide align-baseline">
                    {MEDICAL_REVIEW_TAG}
                  </span>
                )}
                {part}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}

function SheetHeader({
  doctor,
  title,
  subtitle,
  badge,
}: {
  doctor: DoctorProfile;
  title: string;
  subtitle?: string;
  badge: string;
}) {
  const loc = formatDoctorLocationLine(doctor);
  return (
    <div className="border-b-2 pb-3 mb-4 flex items-start justify-between gap-4">
      <div className="w-24 shrink-0 flex items-center">
        {doctor.logo ? (
          <Image
            src={doctor.logo}
            alt="Logo da instituição"
            width={96}
            height={52}
            unoptimized
            className="max-h-14 w-auto object-contain"
          />
        ) : (
          <div className="oh-a4-box w-24 h-12 rounded flex items-center justify-center text-[10px] text-center px-1 leading-tight">
            Logo da instituição
          </div>
        )}
      </div>

      <div className="flex-1 text-center">
        <h2 className="text-lg font-bold tracking-tight uppercase m-0">{title}</h2>
        {subtitle && <p className="oh-a4-muted text-xs mt-0.5 m-0">{subtitle}</p>}
        {doctor.inst && <p className="font-semibold text-xs mt-1 m-0">{doctor.inst}</p>}
        {loc && <p className="oh-a4-muted text-[11px] m-0">{loc}</p>}
      </div>

      <div className="oh-a4-box shrink-0 rounded px-2 py-1 text-[10px] font-mono font-bold text-center leading-tight">
        {badge}
      </div>
    </div>
  );
}

function DoctorSignFooter({
  doctor,
  showPatientSignature,
  patientName,
  patientDoc,
  localData,
}: {
  doctor: DoctorProfile;
  showPatientSignature?: boolean;
  patientName?: string;
  patientDoc?: string;
  localData?: string;
}) {
  return (
    <div className="oh-a4-sign-block mt-8 pt-4 border-t">
      {localData && (
        <p className="text-xs text-right mb-6 oh-a4-muted">
          Local e data: <strong className="oh-a4-ink">{localData}</strong>
        </p>
      )}

      {showPatientSignature ? (
        <div className="grid grid-cols-2 gap-8 mt-6">
          <div className="text-center">
            <div className="border-t border-slate-400 pt-1.5 text-xs font-semibold">
              {patientName?.trim() || "Paciente / Responsável Legal"}
            </div>
            <div className="oh-a4-muted text-[11px]">
              CPF/RG: {patientDoc?.trim() || "___________________"}
            </div>
          </div>
          <div className="text-center">
            <div className="border-t border-slate-400 pt-1.5 text-xs font-semibold">
              {formatDoctorDisplayName(doctor.nome)}
            </div>
            <div className="oh-a4-muted text-[11px]">{formatDoctorCrmLine(doctor)}</div>
            {doctor.esp && <div className="oh-a4-muted text-[11px]">{doctor.esp}</div>}
          </div>
        </div>
      ) : (
        <div className="flex items-end justify-between gap-6 mt-6">
          <div className="flex-1 text-center">
            <div className="border-t border-slate-400 max-w-xs mx-auto pt-1.5 text-xs font-semibold">
              {formatDoctorDisplayName(doctor.nome)}
            </div>
            <div className="oh-a4-muted text-[11px]">{formatDoctorCrmLine(doctor)}</div>
            {doctor.esp && <div className="oh-a4-muted text-[11px]">{doctor.esp}</div>}
          </div>
          <div className="oh-a4-box w-28 h-14 rounded flex items-center justify-center text-[10px] uppercase tracking-wider shrink-0">
            Carimbo
          </div>
        </div>
      )}
    </div>
  );
}

export function DocumentosClinicosClient() {
  const { profile: userProfile } = useUser();
  const [activeTab, setActiveTab] = useState<DocTabKind>("alta");
  const [doctorOpen, setDoctorOpen] = useState(false);
  const [doctor, setDoctor] = useState<DoctorProfile>(EMPTY_DOCTOR_PROFILE);
  const doctorLoadedRef = useRef(false);

  // Toggle explícito antes da impressão/cópia/exportação
  const [hideReviewTags, setHideReviewTags] = useState(false);

  // Carrega perfil compartilhado do localStorage (`ossohub_doc_perfil`)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DOCTOR_PROFILE_STORAGE_KEY);
      const saved = parseDoctorProfile(raw);
      doctorLoadedRef.current = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDoctor(saved);
    } catch {
      doctorLoadedRef.current = true;
    }
  }, []);

  // Preenche suavemente nome/CRM do usuário logado apenas se o perfil local ainda não tiver
  useEffect(() => {
    if (!doctorLoadedRef.current || !userProfile) return;
    setDoctor((prev) => {
      if (prev.nome || prev.crm) return prev;
      const next: DoctorProfile = {
        ...prev,
        nome: userProfile.full_name || prev.nome,
        crm: userProfile.crm || prev.crm,
      };
      try {
        localStorage.setItem(DOCTOR_PROFILE_STORAGE_KEY, serializeDoctorProfile(next));
      } catch {
        // sem localStorage disponível
      }
      return next;
    });
  }, [userProfile]);

  function updateDoctorField<K extends keyof DoctorProfile>(key: K, value: DoctorProfile[K]) {
    setDoctor((prev) => {
      const next = { ...prev, [key]: value };
      try {
        localStorage.setItem(DOCTOR_PROFILE_STORAGE_KEY, serializeDoctorProfile(next));
      } catch {
        // ok
      }
      return next;
    });
  }

  function handleLogoUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      toast.error("Use uma imagem JPEG ou PNG.");
      event.target.value = "";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Imagem muito grande (máx. 8 MB).");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 400;
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        updateDoctorField("logo", canvas.toDataURL("image/jpeg", 0.9));
        toast.success("Logo atualizada e sincronizada com Documentos Médicos.");
      };
      img.onerror = () => toast.error("Não foi possível ler essa imagem.");
      if (typeof e.target?.result === "string") img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // ── ESTADO ABA 1: ORIENTAÇÕES DE ALTA ─────────────────────────────
  const initialAlta = useMemo(
    () =>
      buildAltaDraft({
        origin: "cirurgia",
        cirurgiaId: CIRURGIAS_DISPONIVEIS[0]?.id,
        templateMed: "posop",
      }),
    [],
  );
  const [altaOrigin, setAltaOrigin] = useState<OriginMode>("cirurgia");
  const [altaCirurgiaId, setAltaCirurgiaId] = useState<string>(CIRURGIAS_DISPONIVEIS[0]?.id ?? "");
  const [altaInfiltracaoId, setAltaInfiltracaoId] = useState<string>(
    INFILTRACOES_PROCEDIMENTOS[0]?.id ?? "",
  );
  const [altaEsporteId, setAltaEsporteId] = useState<string>(ALTAS_ESPORTE[0]?.id ?? "r-fratura");
  const [altaMedTpl, setAltaMedTpl] = useState<IndexTemplateKey>("posop");
  const [altaTitulo, setAltaTitulo] = useState<string>(initialAlta.tituloProcedimento);
  const [altaFontes, setAltaFontes] = useState<string[]>(initialAlta.fontesSite);
  const [altaOrigemResumo, setAltaOrigemResumo] = useState<string>(initialAlta.origemResumo);
  const [altaCuidadosText, setAltaCuidadosText] = useState<string>(
    linesToTextarea(initialAlta.cuidadosEspecificos),
  );
  const [altaFeridaText, setAltaFeridaText] = useState<string>(
    linesToTextarea(initialAlta.cuidadosFerida),
  );
  const [altaMedText, setAltaMedText] = useState<string>(initialAlta.medicacoesTexto);
  const [altaAlarmeText, setAltaAlarmeText] = useState<string>(
    linesToTextarea(initialAlta.sinaisAlarme),
  );
  const [altaRetornoText, setAltaRetornoText] = useState<string>(
    linesToTextarea(initialAlta.orientacoesRetorno),
  );
  const [altaPatient, setAltaPatient] = useState<AltaPatientFields>({
    pacienteNome: "",
    pacienteIdade: "",
    prontuario: "",
    lateralidade: "Direito",
    dataProcedimento: "",
    dataAlta: todayPtBr(),
    dataRetorno: "",
    localRetorno: "",
    observacoesExtras: "",
  });

  function applyAltaDraft(
    origin: OriginMode,
    cirurgiaId: string,
    infiltracaoId: string,
    templateMed: IndexTemplateKey,
    esporteId: string = altaEsporteId,
  ) {
    const draft = buildAltaDraft({ origin, cirurgiaId, infiltracaoId, esporteId, templateMed });
    setAltaTitulo(draft.tituloProcedimento);
    setAltaFontes(draft.fontesSite);
    setAltaOrigemResumo(draft.origemResumo);
    setAltaCuidadosText(linesToTextarea(draft.cuidadosEspecificos));
    setAltaFeridaText(linesToTextarea(draft.cuidadosFerida));
    setAltaMedText(draft.medicacoesTexto);
    setAltaAlarmeText(linesToTextarea(draft.sinaisAlarme));
    setAltaRetornoText(linesToTextarea(draft.orientacoesRetorno));
  }

  // ── ESTADO ABA 2: TCLE ────────────────────────────────────────────
  const initialTcle = useMemo(
    () =>
      buildTcleDraft({
        origin: "cirurgia",
        cirurgiaId: CIRURGIAS_DISPONIVEIS[0]?.id,
      }),
    [],
  );
  const [tcleOrigin, setTcleOrigin] = useState<OriginMode>("cirurgia");
  const [tcleCirurgiaId, setTcleCirurgiaId] = useState<string>(CIRURGIAS_DISPONIVEIS[0]?.id ?? "");
  const [tcleInfiltracaoId, setTcleInfiltracaoId] = useState<string>(
    INFILTRACOES_PROCEDIMENTOS[0]?.id ?? "",
  );
  const [tcleTitulo, setTcleTitulo] = useState<string>(initialTcle.tituloProcedimento);
  const [tcleFontes, setTcleFontes] = useState<string[]>(initialTcle.fontesSite);
  const [tcleOrigemResumo, setTcleOrigemResumo] = useState<string>(initialTcle.origemResumo);
  const [tcleDescText, setTcleDescText] = useState<string>(
    linesToTextarea(initialTcle.descricaoObjetivo),
  );
  const [tcleAltText, setTcleAltText] = useState<string>(linesToTextarea(initialTcle.alternativas));
  const [tcleRiscosText, setTcleRiscosText] = useState<string>(
    linesToTextarea(initialTcle.riscosComplicacoes),
  );
  const [tcleAnestText, setTcleAnestText] = useState<string>(
    linesToTextarea(initialTcle.anestesiaIntraop),
  );
  const [tclePosText, setTclePosText] = useState<string>(linesToTextarea(initialTcle.cuidadosPos));
  const [tcleDeclText, setTcleDeclText] = useState<string>(
    linesToTextarea(initialTcle.clausulasDeclaracao),
  );
  const [tclePatient, setTclePatient] = useState<TclePatientFields>({
    pacienteNome: "",
    pacienteDocumento: "",
    pacienteIdade: "",
    prontuario: "",
    responsavelNome: "",
    responsavelDocumento: "",
    lateralidade: "Direito",
    diagnosticoIndicacao: "",
    dataEmissao: todayPtBr(),
    localCidade: "",
    observacoesEspecificas: "",
  });

  function applyTcleDraft(origin: OriginMode, cirurgiaId: string, infiltracaoId: string) {
    const draft = buildTcleDraft({ origin, cirurgiaId, infiltracaoId });
    setTcleTitulo(draft.tituloProcedimento);
    setTcleFontes(draft.fontesSite);
    setTcleOrigemResumo(draft.origemResumo);
    setTcleDescText(linesToTextarea(draft.descricaoObjetivo));
    setTcleAltText(linesToTextarea(draft.alternativas));
    setTcleRiscosText(linesToTextarea(draft.riscosComplicacoes));
    setTcleAnestText(linesToTextarea(draft.anestesiaIntraop));
    setTclePosText(linesToTextarea(draft.cuidadosPos));
    setTcleDeclText(linesToTextarea(draft.clausulasDeclaracao));
  }

  // ── ESTADO ABA 3: CHECKLIST PRÉ-OP (ATB + TEV) ────────────────────
  const initialChecklist = useMemo(
    () =>
      buildChecklistDraft({
        cirurgiaId: CIRURGIAS_DISPONIVEIS[0]?.id,
        atbProfile: "limpa_implante",
        tevRisk: "alto",
      }),
    [],
  );
  const [chkCirurgiaId, setChkCirurgiaId] = useState<string>(CIRURGIAS_DISPONIVEIS[0]?.id ?? "");
  const [chkAtbProfile, setChkAtbProfile] = useState<AtbProfile>("limpa_implante");
  const [chkTevRisk, setChkTevRisk] = useState<TevRiskProfile>("alto");
  const [chkTitulo, setChkTitulo] = useState<string>(initialChecklist.tituloProcedimento);
  const [chkFontes, setChkFontes] = useState<string[]>(initialChecklist.fontesSite);
  const [chkOrigemResumo, setChkOrigemResumo] = useState<string>(initialChecklist.origemResumo);
  const [chkItems, setChkItems] = useState<ChecklistItem[]>(initialChecklist.items);
  const [chkPatient, setChkPatient] = useState<ChecklistPatientFields>({
    pacienteNome: "",
    pacienteIdade: "",
    pesoKg: "",
    prontuario: "",
    lateralidade: "Direito",
    dataCirurgia: todayPtBr(),
    alergias: "Nega alergias medicamentosas",
    anticoagulantesEmUso: "Nenhum",
    atbPrescrito: "Cefazolina 2g IV (30–60 min antes da incisão)",
    atbHorario: "",
    tevEsquema: "Compressão mecânica + Enoxaparina 40mg SC 1x/dia pós-op",
    observacoes: "",
  });

  function applyChecklistDraft(cirurgiaId: string, atbProfile: AtbProfile, tevRisk: TevRiskProfile) {
    const draft = buildChecklistDraft({
      cirurgiaId: cirurgiaId || undefined,
      atbProfile,
      tevRisk,
    });
    setChkTitulo(draft.tituloProcedimento);
    setChkFontes(draft.fontesSite);
    setChkOrigemResumo(draft.origemResumo);
    setChkItems(draft.items);

    const defaultAtb: Record<AtbProfile, string> = {
      limpa_implante: "Cefazolina 2g IV (30–60 min antes da incisão)",
      alergia_betalactamico: "Clindamicina 600mg IV (30–60 min antes da incisão)",
      fratura_exposta: "ATB EV precoce (< 1h) + antitetânica conforme Gustilo",
      sem_atb: "Sem indicação rotineira de ATB",
    };
    const defaultTev: Record<TevRiskProfile, string> = {
      alto: "Mecânica + Enoxaparina 40mg SC 1x/dia (ou DOAC/AAS conforme protocolo)",
      moderado: "Mobilização precoce + avaliar HBPM/DOAC se imobilização ou fatores",
      baixo: "Deambulação precoce e hidratação (sem farmacoprofilaxia de rotina)",
    };
    setChkPatient((prev) => ({
      ...prev,
      atbPrescrito: defaultAtb[atbProfile],
      tevEsquema: defaultTev[tevRisk],
    }));
  }

  function toggleChecklistItem(id: string) {
    setChkItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)),
    );
  }

  // ── CONTAGEM DE [REVISÃO MÉDICA] E FONTES ATIVAS ──────────────────
  const activeReviewCount = useMemo(() => {
    if (activeTab === "alta") {
      return countReviewTagsInText(
        [
          altaCuidadosText,
          altaFeridaText,
          altaMedText,
          altaAlarmeText,
          altaRetornoText,
          altaPatient.observacoesExtras,
        ].join("\n"),
      );
    }
    if (activeTab === "tcle") {
      return countReviewTagsInText(
        [
          tcleDescText,
          tcleAltText,
          tcleRiscosText,
          tcleAnestText,
          tclePosText,
          tcleDeclText,
          tclePatient.observacoesEspecificas,
        ].join("\n"),
      );
    }
    return countReviewTagsInText(
      [...chkItems.map((i) => i.label), chkPatient.observacoes].join("\n"),
    );
  }, [
    activeTab,
    altaCuidadosText,
    altaFeridaText,
    altaMedText,
    altaAlarmeText,
    altaRetornoText,
    altaPatient.observacoesExtras,
    tcleDescText,
    tcleAltText,
    tcleRiscosText,
    tcleAnestText,
    tclePosText,
    tcleDeclText,
    tclePatient.observacoesEspecificas,
    chkItems,
    chkPatient.observacoes,
  ]);

  const activeFontes =
    activeTab === "alta" ? altaFontes : activeTab === "tcle" ? tcleFontes : chkFontes;
  const activeOrigemResumo =
    activeTab === "alta"
      ? altaOrigemResumo
      : activeTab === "tcle"
        ? tcleOrigemResumo
        : chkOrigemResumo;

  // ── EXPORTAÇÃO / CÓPIA / IMPRESSÃO ────────────────────────────────
  function buildCurrentTxt(): { txt: string; filename: string } {
    const safeDate = todayPtBr().replace(/\//g, "-");
    if (activeTab === "alta") {
      return {
        txt: formatAltaToTxt({
          doctor,
          patient: altaPatient,
          tituloProcedimento: altaTitulo,
          cuidadosEspecificosText: altaCuidadosText,
          cuidadosFeridaText: altaFeridaText,
          medicacoesText: altaMedText,
          sinaisAlarmeText: altaAlarmeText,
          retornoText: altaRetornoText,
          hideReviewTags,
        }),
        filename: `Orientacoes_Alta_${safeDate}.txt`,
      };
    }
    if (activeTab === "tcle") {
      return {
        txt: formatTcleToTxt({
          doctor,
          patient: tclePatient,
          tituloProcedimento: tcleTitulo,
          descricaoText: tcleDescText,
          alternativasText: tcleAltText,
          riscosText: tcleRiscosText,
          anestesiaText: tcleAnestText,
          posopText: tclePosText,
          declaracaoText: tcleDeclText,
          hideReviewTags,
        }),
        filename: `TCLE_${safeDate}.txt`,
      };
    }
    const atbLabel = ATB_OPTIONS.find((o) => o.id === chkAtbProfile)?.label ?? chkAtbProfile;
    const tevLabel = TEV_OPTIONS.find((o) => o.id === chkTevRisk)?.label ?? chkTevRisk;
    return {
      txt: formatChecklistToTxt({
        doctor,
        patient: chkPatient,
        tituloProcedimento: chkTitulo,
        atbProfileLabel: atbLabel,
        tevRiskLabel: tevLabel,
        items: chkItems,
        hideReviewTags,
      }),
      filename: `Checklist_PreOp_${safeDate}.txt`,
    };
  }

  async function handleCopy() {
    const { txt } = buildCurrentTxt();
    try {
      await navigator.clipboard.writeText(txt);
      toast.success("Documento copiado para a área de transferência.");
    } catch {
      toast.error("Não foi possível copiar automaticamente — use Exportar .txt.");
    }
  }

  function handleExportTxt() {
    const { txt, filename } = buildCurrentTxt();
    downloadTxtFile(txt, filename);
    toast.success(`Arquivo ${filename} salvo.`);
  }

  function handlePrint() {
    if (activeReviewCount > 0 && !hideReviewTags) {
      toast.info(
        `Atenção: há ${activeReviewCount} trecho(s) com ${MEDICAL_REVIEW_TAG} visíveis na impressão.`,
      );
    }
    window.print();
  }

  // Agrupamento do checklist por seção
  const checklistSections = useMemo(() => {
    const map = new Map<string, ChecklistItem[]>();
    for (const item of chkItems) {
      const list = map.get(item.section) ?? [];
      list.push(item);
      map.set(item.section, list);
    }
    return Array.from(map.entries());
  }, [chkItems]);

  const checklistDoneCount = chkItems.filter((i) => i.checked).length;

  return (
    <div className="px-1 sm:px-2 lg:px-6 py-6 sm:py-8 max-w-6xl">
      {/* Cabeçalho da página (oculto na impressão) */}
      <header
        className="no-print relative mb-6 overflow-hidden rounded-3xl border border-[var(--line)] p-6 sm:p-7"
        style={{
          background:
            "radial-gradient(620px 220px at 85% 0%, rgba(96,165,250,0.16), transparent 70%), linear-gradient(180deg, rgba(19,34,57,0.72), rgba(8,17,31,0.92))",
        }}
      >
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <span className="oh-marker bg-[#60A5FA]/15 text-[#93C5FD]">CX</span>
          <span className="oh-eyebrow">Consultório · Folha A4 imprimível</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Documentos Clínicos</h1>
        <p className="mt-2 max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#A3B1C6]">
          Orientações de Alta, Termo de Consentimento Livre e Esclarecido (TCLE) e Checklist
          Pré-operatório com profilaxia antibiótica e de TEV. A alta também reaproveita conduta,
          carga e retorno da medicina esportiva. O rascunho fica só neste navegador.
        </p>
      </header>

      {/* Perfil do médico compartilhado (localStorage ossohub_doc_perfil) */}
      <section className="no-print ossohub-card mb-5 overflow-hidden">
        <button
          type="button"
          onClick={() => setDoctorOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left hover:bg-white/[0.02]"
          aria-expanded={doctorOpen}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#60A5FA]/15 text-[#93C5FD]">
              <Stethoscope className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                Dados do Médico e da Instituição
              </p>
              <p className="text-xs text-[#A3B1C6] truncate">
                {doctor.nome
                  ? `${formatDoctorDisplayName(doctor.nome)} · ${formatDoctorCrmLine(doctor)}${doctor.inst ? ` · ${doctor.inst}` : ""}`
                  : "Clique para preencher — salvo localmente e compartilhado com Documentos Médicos"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#8C9AB0]">
              <Lock className="h-3 w-3" /> ossohub_doc_perfil
            </span>
            {doctorOpen ? (
              <ChevronUp className="h-4 w-4 text-[#8C9AB0]" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#8C9AB0]" />
            )}
          </div>
        </button>

        {doctorOpen && (
          <div className="border-t border-[var(--line)] px-5 py-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">Nome completo</label>
                <input
                  type="text"
                  className="ossohub-input"
                  placeholder="Dr(a). Nome Completo"
                  value={doctor.nome}
                  onChange={(e) => updateDoctorField("nome", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">CRM</label>
                <input
                  type="text"
                  className="ossohub-input"
                  placeholder="123456"
                  value={doctor.crm}
                  onChange={(e) => updateDoctorField("crm", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">UF (CRM)</label>
                <select
                  className="ossohub-input"
                  value={doctor.uf}
                  onChange={(e) => updateDoctorField("uf", e.target.value)}
                >
                  <option value="">UF</option>
                  {UF_LIST.map((uf) => (
                    <option key={uf} value={uf}>
                      {uf}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">RQE (opcional)</label>
                <input
                  type="text"
                  className="ossohub-input"
                  placeholder="45678"
                  value={doctor.rqe}
                  onChange={(e) => updateDoctorField("rqe", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">Especialidade</label>
                <input
                  type="text"
                  className="ossohub-input"
                  placeholder="Ortopedia e Traumatologia"
                  value={doctor.esp}
                  onChange={(e) => updateDoctorField("esp", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">Instituição / Clínica</label>
                <input
                  type="text"
                  className="ossohub-input"
                  placeholder="Nome do hospital ou clínica"
                  value={doctor.inst}
                  onChange={(e) => updateDoctorField("inst", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs text-[#A3B1C6] mb-1">Endereço</label>
                <input
                  type="text"
                  className="ossohub-input"
                  placeholder="Rua, número, bairro"
                  value={doctor.endereco}
                  onChange={(e) => updateDoctorField("endereco", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">Cidade</label>
                <input
                  type="text"
                  className="ossohub-input"
                  placeholder="São Paulo"
                  value={doctor.cidade}
                  onChange={(e) => updateDoctorField("cidade", e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">UF</label>
                  <select
                    className="ossohub-input"
                    value={doctor.cidadeUf}
                    onChange={(e) => updateDoctorField("cidadeUf", e.target.value)}
                  >
                    <option value="">UF</option>
                    {UF_LIST.map((uf) => (
                      <option key={uf} value={uf}>
                        {uf}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Telefone</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="(11) 99999-9999"
                    value={doctor.telefone}
                    onChange={(e) => updateDoctorField("telefone", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#DCE3EE] hover:bg-white/[0.08]">
                <Upload className="h-3.5 w-3.5" />
                {doctor.logo ? "Trocar logo (JPEG/PNG)" : "Enviar logo da instituição"}
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="sr-only"
                  onChange={handleLogoUpload}
                />
              </label>
              {doctor.logo && (
                <button
                  type="button"
                  onClick={() => updateDoctorField("logo", "")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/25 bg-red-500/10 px-3 py-2 text-xs text-red-300 hover:bg-red-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remover logo
                </button>
              )}
              <span className="text-[11px] text-[#8C9AB0]">
                Salvo automaticamente neste dispositivo e reaproveitado em Documentos Médicos.
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Abas dos 3 Documentos Clínicos */}
      <div
        role="tablist"
        aria-label="Tipo de documento clínico"
        className="no-print mb-5 grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl border border-[var(--line)] bg-[#08111F] p-1.5"
      >
        {[
          {
            id: "alta" as DocTabKind,
            label: "Orientações de Alta",
            sub: "Pós-op, ferida, analgesia e alarme",
            icon: FileText,
          },
          {
            id: "tcle" as DocTabKind,
            label: "Termo de Consentimento (TCLE)",
            sub: "Cirurgia ou infiltração + riscos",
            icon: FileCheck2,
          },
          {
            id: "checklist" as DocTabKind,
            label: "Checklist Pré-op (ATB + TEV)",
            sub: "Segurança OMS + profilaxias",
            icon: ClipboardCheck,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const isCurrent = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all",
                isCurrent
                  ? "bg-[#38D5E0]/15 text-white border border-[#38D5E0]/40 shadow-sm"
                  : "text-[#A3B1C6] border border-transparent hover:bg-white/[0.04] hover:text-white",
              )}
            >
              <Icon className={cn("h-5 w-5 shrink-0", isCurrent ? "text-[#7FE7EE]" : "text-[#8C9AB0]")} />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{tab.label}</p>
                <p className="text-[11px] text-[#8C9AB0] truncate">{tab.sub}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Banner resumo de [REVISÃO MÉDICA] + toggle antes da impressão */}
      <div
        className={cn(
          "no-print mb-5 rounded-2xl border p-4",
          activeReviewCount > 0 && !hideReviewTags
            ? "border-amber-400/35 bg-amber-500/10"
            : "border-emerald-400/30 bg-emerald-500/10",
        )}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            {activeReviewCount > 0 && !hideReviewTags ? (
              <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className="text-sm font-semibold text-white">
                {activeReviewCount > 0
                  ? `${activeReviewCount} trecho(s) marcado(s) com ${MEDICAL_REVIEW_TAG} neste documento`
                  : "Nenhum marcador [REVISÃO MÉDICA] pendente neste documento"}
              </p>
              <p className="text-xs text-[#C9D3E1] leading-relaxed">{activeOrigemResumo}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeFontes.map((src) => (
                  <span
                    key={src}
                    className="oh-mono inline-flex items-center rounded-md bg-white/[0.07] px-2 py-0.5 text-[10.5px] text-[#7FE7EE]"
                  >
                    Base do site: {src}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setHideReviewTags((v) => !v)}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors",
              hideReviewTags
                ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                : "border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25",
            )}
          >
            {hideReviewTags ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {hideReviewTags
              ? "Revisão confirmada — marcadores ocultos na saída"
              : "Ocultar [REVISÃO MÉDICA] antes de imprimir"}
          </button>
        </div>
      </div>

      {/* Formulário específico da aba ativa (oculto na impressão) */}
      <div className="no-print mb-6 space-y-4">
        {activeTab === "alta" && (
          <>
            <div className="ossohub-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-white">
                  1. Base Clínica (puxar conteúdo do OssoHub)
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    applyAltaDraft(altaOrigin, altaCirurgiaId, altaInfiltracaoId, altaMedTpl, altaEsporteId)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-[#C9D3E1] hover:bg-white/[0.08]"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Recarregar texto base
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Origem do conteúdo</label>
                  <select
                    className="ossohub-input"
                    value={altaOrigin}
                    onChange={(e) => {
                      const next = e.target.value as OriginMode;
                      setAltaOrigin(next);
                      applyAltaDraft(next, altaCirurgiaId, altaInfiltracaoId, altaMedTpl, altaEsporteId);
                    }}
                  >
                    <option value="cirurgia">Procedimento Cirúrgico (src/data/cirurgia)</option>
                    <option value="infiltracao">Infiltração (src/data/infiltracoes)</option>
                    <option value="esporte">Medicina esportiva (conduta, carga e retorno)</option>
                    <option value="geral">Alta Ortopédica Geral (index.html)</option>
                  </select>
                </div>

                {altaOrigin === "cirurgia" && (
                  <div>
                    <label className="block text-xs text-[#A3B1C6] mb-1">Procedimento cirúrgico</label>
                    <select
                      className="ossohub-input"
                      value={altaCirurgiaId}
                      onChange={(e) => {
                        setAltaCirurgiaId(e.target.value);
                        applyAltaDraft("cirurgia", e.target.value, altaInfiltracaoId, altaMedTpl);
                      }}
                    >
                      {SECOES_CIR.map((sec) => (
                        <optgroup key={sec.id} label={sec.titulo}>
                          {CIRURGIAS_DISPONIVEIS.filter((p) => p.secao === sec.id).map((p) => (
                            <option key={p.id} value={p.id}>
                              Cap. {p.cap} — {p.titulo}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                )}

                {altaOrigin === "esporte" && (
                  <div>
                    <label className="block text-xs text-[#A3B1C6] mb-1">Lesão ou reabilitação</label>
                    <select
                      className="ossohub-input"
                      value={altaEsporteId}
                      onChange={(e) => {
                        setAltaEsporteId(e.target.value);
                        applyAltaDraft("esporte", altaCirurgiaId, altaInfiltracaoId, altaMedTpl, e.target.value);
                      }}
                    >
                      {ALTAS_ESPORTE.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.grupo} — {t.titulo}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {altaOrigin === "infiltracao" && (
                  <div>
                    <label className="block text-xs text-[#A3B1C6] mb-1">Infiltração / sítio</label>
                    <select
                      className="ossohub-input"
                      value={altaInfiltracaoId}
                      onChange={(e) => {
                        setAltaInfiltracaoId(e.target.value);
                        applyAltaDraft("infiltracao", altaCirurgiaId, e.target.value, altaMedTpl);
                      }}
                    >
                      {SECOES_INJ.filter((s) => s.id !== "principios").map((sec) => (
                        <optgroup key={sec.id} label={sec.titulo}>
                          {INFILTRACOES_PROCEDIMENTOS.filter((p) => p.secao === sec.id).map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.titulo}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Template de prescrição (public/index.html)
                  </label>
                  <select
                    className="ossohub-input"
                    value={altaMedTpl}
                    onChange={(e) => {
                      const key = e.target.value as IndexTemplateKey;
                      setAltaMedTpl(key);
                      setAltaMedText(INDEX_HTML_TEMPLATES[key].text);
                    }}
                  >
                    {(Object.keys(INDEX_HTML_TEMPLATES) as string[])
                      .filter((k): k is IndexTemplateKey =>
                        ["posop", "dor", "aine", "opioide"].includes(k),
                      )
                      .map((k) => (
                        <option key={k} value={k}>
                          {INDEX_HTML_TEMPLATES[k].label}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="ossohub-card p-5 space-y-3">
              <h2 className="text-base font-semibold text-white">2. Dados do Paciente e Retorno</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#A3B1C6] mb-1">Nome do paciente</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Nome completo"
                    value={altaPatient.pacienteNome}
                    onChange={(e) =>
                      setAltaPatient((p) => ({ ...p, pacienteNome: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Idade</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Ex: 58 anos"
                    value={altaPatient.pacienteIdade}
                    onChange={(e) =>
                      setAltaPatient((p) => ({ ...p, pacienteIdade: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Prontuário</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Opcional"
                    value={altaPatient.prontuario}
                    onChange={(e) => setAltaPatient((p) => ({ ...p, prontuario: e.target.value }))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#A3B1C6] mb-1">Título do procedimento</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={altaTitulo}
                    onChange={(e) => setAltaTitulo(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Lateralidade</label>
                  <select
                    className="ossohub-input"
                    value={altaPatient.lateralidade}
                    onChange={(e) =>
                      setAltaPatient((p) => ({
                        ...p,
                        lateralidade: e.target.value as Lateralidade,
                      }))
                    }
                  >
                    {LATERALIDADES.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Data da alta</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={altaPatient.dataAlta}
                    onChange={(e) => setAltaPatient((p) => ({ ...p, dataAlta: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Data do procedimento</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="dd/mm/aaaa"
                    value={altaPatient.dataProcedimento}
                    onChange={(e) =>
                      setAltaPatient((p) => ({ ...p, dataProcedimento: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Data do retorno</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Ex: em 7–14 dias"
                    value={altaPatient.dataRetorno}
                    onChange={(e) =>
                      setAltaPatient((p) => ({ ...p, dataRetorno: e.target.value }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#A3B1C6] mb-1">Local do retorno</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Ambulatório / Consultório"
                    value={altaPatient.localRetorno}
                    onChange={(e) =>
                      setAltaPatient((p) => ({ ...p, localRetorno: e.target.value }))
                    }
                  />
                </div>
              </div>
            </div>

            <div className="ossohub-card p-5 space-y-3">
              <h2 className="text-base font-semibold text-white">3. Conteúdo Editável da Alta</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#7FE7EE] mb-1">
                    Cuidados específicos e carga/mobilização
                  </label>
                  <textarea
                    rows={5}
                    className="ossohub-input"
                    value={altaCuidadosText}
                    onChange={(e) => setAltaCuidadosText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Curativo, ferida e imobilização
                  </label>
                  <textarea
                    rows={5}
                    className="ossohub-input"
                    value={altaFeridaText}
                    onChange={(e) => setAltaFeridaText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#7FE7EE] mb-1">
                    Medicações e analgesia de alta
                  </label>
                  <textarea
                    rows={5}
                    className="ossohub-input"
                    value={altaMedText}
                    onChange={(e) => setAltaMedText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-amber-300 mb-1">
                    Sinais de alarme (procurar PS)
                  </label>
                  <textarea
                    rows={5}
                    className="ossohub-input"
                    value={altaAlarmeText}
                    onChange={(e) => setAltaAlarmeText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Orientações de retorno</label>
                  <textarea
                    rows={3}
                    className="ossohub-input"
                    value={altaRetornoText}
                    onChange={(e) => setAltaRetornoText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Observações adicionais do médico
                  </label>
                  <textarea
                    rows={3}
                    className="ossohub-input"
                    placeholder="Ex.: fisioterapia a partir da 2ª semana, meias elásticas, receitas anexas..."
                    value={altaPatient.observacoesExtras}
                    onChange={(e) =>
                      setAltaPatient((p) => ({ ...p, observacoesExtras: e.target.value }))
                    }
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "tcle" && (
          <>
            <div className="ossohub-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-white">
                  1. Selecionar Procedimento para o TCLE
                </h2>
                <button
                  type="button"
                  onClick={() => applyTcleDraft(tcleOrigin, tcleCirurgiaId, tcleInfiltracaoId)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-[#C9D3E1] hover:bg-white/[0.08]"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Recarregar texto base
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Tipo de procedimento</label>
                  <select
                    className="ossohub-input"
                    value={tcleOrigin}
                    onChange={(e) => {
                      const next = e.target.value as OriginMode;
                      setTcleOrigin(next);
                      applyTcleDraft(next, tcleCirurgiaId, tcleInfiltracaoId);
                    }}
                  >
                    <option value="cirurgia">Cirurgia Ortopédica (src/data/cirurgia)</option>
                    <option value="infiltracao">
                      Infiltração / Minimamente Invasivo (src/data/infiltracoes)
                    </option>
                    <option value="geral">TCLE Cirúrgico Geral (index.html)</option>
                  </select>
                </div>

                {tcleOrigin === "cirurgia" && (
                  <div>
                    <label className="block text-xs text-[#A3B1C6] mb-1">Procedimento cirúrgico</label>
                    <select
                      className="ossohub-input"
                      value={tcleCirurgiaId}
                      onChange={(e) => {
                        setTcleCirurgiaId(e.target.value);
                        applyTcleDraft("cirurgia", e.target.value, tcleInfiltracaoId);
                      }}
                    >
                      {SECOES_CIR.map((sec) => (
                        <optgroup key={sec.id} label={sec.titulo}>
                          {CIRURGIAS_DISPONIVEIS.filter((p) => p.secao === sec.id).map((p) => (
                            <option key={p.id} value={p.id}>
                              Cap. {p.cap} — {p.titulo}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                )}

                {tcleOrigin === "infiltracao" && (
                  <div>
                    <label className="block text-xs text-[#A3B1C6] mb-1">Infiltração / sítio</label>
                    <select
                      className="ossohub-input"
                      value={tcleInfiltracaoId}
                      onChange={(e) => {
                        setTcleInfiltracaoId(e.target.value);
                        applyTcleDraft("infiltracao", tcleCirurgiaId, e.target.value);
                      }}
                    >
                      {SECOES_INJ.filter((s) => s.id !== "principios").map((sec) => (
                        <optgroup key={sec.id} label={sec.titulo}>
                          {INFILTRACOES_PROCEDIMENTOS.filter((p) => p.secao === sec.id).map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.titulo}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="ossohub-card p-5 space-y-3">
              <h2 className="text-base font-semibold text-white">2. Identificação do Paciente</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#A3B1C6] mb-1">Nome do paciente</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Nome completo"
                    value={tclePatient.pacienteNome}
                    onChange={(e) =>
                      setTclePatient((p) => ({ ...p, pacienteNome: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">CPF ou RG</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="000.000.000-00"
                    value={tclePatient.pacienteDocumento}
                    onChange={(e) =>
                      setTclePatient((p) => ({ ...p, pacienteDocumento: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Idade / Prontuário</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      className="ossohub-input"
                      placeholder="Idade"
                      value={tclePatient.pacienteIdade}
                      onChange={(e) =>
                        setTclePatient((p) => ({ ...p, pacienteIdade: e.target.value }))
                      }
                    />
                    <input
                      type="text"
                      className="ossohub-input"
                      placeholder="Pront."
                      value={tclePatient.prontuario}
                      onChange={(e) =>
                        setTclePatient((p) => ({ ...p, prontuario: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Representante legal (se menor ou incapaz)
                  </label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Opcional"
                    value={tclePatient.responsavelNome}
                    onChange={(e) =>
                      setTclePatient((p) => ({ ...p, responsavelNome: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">CPF/RG representante</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Opcional"
                    value={tclePatient.responsavelDocumento}
                    onChange={(e) =>
                      setTclePatient((p) => ({ ...p, responsavelDocumento: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Lateralidade</label>
                  <select
                    className="ossohub-input"
                    value={tclePatient.lateralidade}
                    onChange={(e) =>
                      setTclePatient((p) => ({
                        ...p,
                        lateralidade: e.target.value as Lateralidade,
                      }))
                    }
                  >
                    {LATERALIDADES.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Diagnóstico / Indicação clínica
                  </label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Ex: Gonartrose tricompartimental avançada (CID M17)"
                    value={tclePatient.diagnosticoIndicacao}
                    onChange={(e) =>
                      setTclePatient((p) => ({ ...p, diagnosticoIndicacao: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Cidade</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder={doctor.cidade || "Cidade"}
                    value={tclePatient.localCidade}
                    onChange={(e) =>
                      setTclePatient((p) => ({ ...p, localCidade: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Data</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={tclePatient.dataEmissao}
                    onChange={(e) =>
                      setTclePatient((p) => ({ ...p, dataEmissao: e.target.value }))
                    }
                  />
                </div>
              </div>
            </div>

            <div className="ossohub-card p-5 space-y-3">
              <h2 className="text-base font-semibold text-white">3. Cláusulas Editáveis do TCLE</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#7FE7EE] mb-1">
                    Natureza e objetivo do procedimento
                  </label>
                  <textarea
                    rows={4}
                    className="ossohub-input"
                    value={tcleDescText}
                    onChange={(e) => setTcleDescText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Alternativas terapêuticas
                  </label>
                  <textarea
                    rows={4}
                    className="ossohub-input"
                    value={tcleAltText}
                    onChange={(e) => setTcleAltText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-amber-300 mb-1">
                    Riscos, complicações e intercorrências
                  </label>
                  <textarea
                    rows={5}
                    className="ossohub-input"
                    value={tcleRiscosText}
                    onChange={(e) => setTcleRiscosText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Anestesia e conduta intraoperatória
                  </label>
                  <textarea
                    rows={5}
                    className="ossohub-input"
                    value={tcleAnestText}
                    onChange={(e) => setTcleAnestText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#7FE7EE] mb-1">
                    Cuidados pós-procedimento
                  </label>
                  <textarea
                    rows={4}
                    className="ossohub-input"
                    value={tclePosText}
                    onChange={(e) => setTclePosText(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Declaração de consentimento
                  </label>
                  <textarea
                    rows={4}
                    className="ossohub-input"
                    value={tcleDeclText}
                    onChange={(e) => setTcleDeclText(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">
                  Observações individualizadas do caso (opcional)
                </label>
                <textarea
                  rows={2}
                  className="ossohub-input"
                  placeholder="Comorbidades específicas, uso de enxertos/implantes especiais ou dúvidas discutidas..."
                  value={tclePatient.observacoesEspecificas}
                  onChange={(e) =>
                    setTclePatient((p) => ({ ...p, observacoesEspecificas: e.target.value }))
                  }
                />
              </div>
            </div>
          </>
        )}

        {activeTab === "checklist" && (
          <>
            <div className="ossohub-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-white">
                  1. Procedimento e Estratificação de Profilaxia (ATB + TEV)
                </h2>
                <button
                  type="button"
                  onClick={() => applyChecklistDraft(chkCirurgiaId, chkAtbProfile, chkTevRisk)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-[#C9D3E1] hover:bg-white/[0.08]"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Recarregar checklist
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Procedimento cirúrgico (puxa preparo/material/posição)
                  </label>
                  <select
                    className="ossohub-input"
                    value={chkCirurgiaId}
                    onChange={(e) => {
                      setChkCirurgiaId(e.target.value);
                      applyChecklistDraft(e.target.value, chkAtbProfile, chkTevRisk);
                    }}
                  >
                    <option value="">Checklist Ortopédico Geral</option>
                    {SECOES_CIR.map((sec) => (
                      <optgroup key={sec.id} label={sec.titulo}>
                        {CIRURGIAS_DISPONIVEIS.filter((p) => p.secao === sec.id).map((p) => (
                          <option key={p.id} value={p.id}>
                            Cap. {p.cap} — {p.titulo}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Profilaxia Antibiótica (ATB)
                  </label>
                  <select
                    className="ossohub-input"
                    value={chkAtbProfile}
                    onChange={(e) => {
                      const next = e.target.value as AtbProfile;
                      setChkAtbProfile(next);
                      applyChecklistDraft(chkCirurgiaId, next, chkTevRisk);
                    }}
                  >
                    {ATB_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">
                    Risco Tromboembólico (TEV)
                  </label>
                  <select
                    className="ossohub-input"
                    value={chkTevRisk}
                    onChange={(e) => {
                      const next = e.target.value as TevRiskProfile;
                      setChkTevRisk(next);
                      applyChecklistDraft(chkCirurgiaId, chkAtbProfile, next);
                    }}
                  >
                    {TEV_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="ossohub-card p-5 space-y-3">
              <h2 className="text-base font-semibold text-white">
                2. Paciente, Alergias e Prescrição de Profilaxia
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#A3B1C6] mb-1">Paciente</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Nome completo"
                    value={chkPatient.pacienteNome}
                    onChange={(e) =>
                      setChkPatient((p) => ({ ...p, pacienteNome: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Idade / Peso (kg)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      className="ossohub-input"
                      placeholder="Idade"
                      value={chkPatient.pacienteIdade}
                      onChange={(e) =>
                        setChkPatient((p) => ({ ...p, pacienteIdade: e.target.value }))
                      }
                    />
                    <input
                      type="text"
                      className="ossohub-input"
                      placeholder="kg"
                      value={chkPatient.pesoKg}
                      onChange={(e) => setChkPatient((p) => ({ ...p, pesoKg: e.target.value }))}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Lateralidade</label>
                  <select
                    className="ossohub-input"
                    value={chkPatient.lateralidade}
                    onChange={(e) =>
                      setChkPatient((p) => ({
                        ...p,
                        lateralidade: e.target.value as Lateralidade,
                      }))
                    }
                  >
                    {LATERALIDADES.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Data cirurgia</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={chkPatient.dataCirurgia}
                    onChange={(e) =>
                      setChkPatient((p) => ({ ...p, dataCirurgia: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A3B1C6] mb-1">Prontuário</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={chkPatient.prontuario}
                    onChange={(e) => setChkPatient((p) => ({ ...p, prontuario: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-amber-300 mb-1">Alergias</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={chkPatient.alergias}
                    onChange={(e) => setChkPatient((p) => ({ ...p, alergias: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-amber-300 mb-1">
                    Anticoagulantes / Antiagregantes
                  </label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={chkPatient.anticoagulantesEmUso}
                    onChange={(e) =>
                      setChkPatient((p) => ({ ...p, anticoagulantesEmUso: e.target.value }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[#7FE7EE] mb-1">
                    Esquema ATB definido
                  </label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={chkPatient.atbPrescrito}
                    onChange={(e) =>
                      setChkPatient((p) => ({ ...p, atbPrescrito: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#7FE7EE] mb-1">Horário infusão ATB</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    placeholder="Ex: 07:30"
                    value={chkPatient.atbHorario}
                    onChange={(e) => setChkPatient((p) => ({ ...p, atbHorario: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6EE7B7] mb-1">Esquema TEV definido</label>
                  <input
                    type="text"
                    className="ossohub-input"
                    value={chkPatient.tevEsquema}
                    onChange={(e) => setChkPatient((p) => ({ ...p, tevEsquema: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            <div className="ossohub-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-white">
                  3. Conferência Interativa ({checklistDoneCount}/{chkItems.length} checados)
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setChkItems((prev) => prev.map((i) => ({ ...i, checked: true })))}
                    className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-200 hover:bg-emerald-500/20"
                  >
                    Marcar todos
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setChkItems((prev) => prev.map((i) => ({ ...i, checked: false })))
                    }
                    className="rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs text-[#A3B1C6] hover:bg-white/[0.08]"
                  >
                    Desmarcar
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {checklistSections.map(([sectionTitle, sectionItems]) => (
                  <div key={sectionTitle} className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7FE7EE]">
                      {sectionTitle}
                    </h3>
                    <div className="space-y-1.5">
                      {sectionItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleChecklistItem(item.id)}
                          className={cn(
                            "flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs transition-colors",
                            item.checked
                              ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-100"
                              : "border-white/[0.08] bg-white/[0.02] text-[#DCE3EE] hover:bg-white/[0.05]",
                          )}
                        >
                          {item.checked ? (
                            <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="h-4 w-4 text-[#8C9AB0] shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 space-y-1">
                            <p className="leading-relaxed">
                              {formatForOutput(item.label, hideReviewTags)}
                            </p>
                            <span className="oh-mono block text-[10px] text-[#8C9AB0]">
                              {item.sourceLabel}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs text-[#A3B1C6] mb-1">
                  Observações pré-operatórias adicionais
                </label>
                <textarea
                  rows={2}
                  className="ossohub-input"
                  placeholder="Reserva de UTI, banco de sangue, interconsulta, cuidados especiais de pele..."
                  value={chkPatient.observacoes}
                  onChange={(e) => setChkPatient((p) => ({ ...p, observacoes: e.target.value }))}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Barra de ações (cópia, .txt, impressão A4) */}
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#A3B1C6]">
          Pré-visualização da folha A4 branca (pronta para impressão ou salvar em PDF):
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/[0.1]"
          >
            <Copy className="h-3.5 w-3.5" /> Copiar texto
          </button>
          <button
            type="button"
            onClick={handleExportTxt}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#38D5E0]/35 bg-[#38D5E0]/10 px-3.5 py-2 text-xs font-semibold text-[#7FE7EE] hover:bg-[#38D5E0]/20"
          >
            <Download className="h-3.5 w-3.5" /> Exportar .txt
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="btn-teal inline-flex items-center gap-1.5 !py-2 !px-4 !text-xs"
          >
            <Printer className="h-3.5 w-3.5" /> Imprimir / Salvar PDF (A4)
          </button>
        </div>
      </div>

      {/* FOLHA A4 BRANCA IMPRIMÍVEL */}
      <div className="oh-a4-wrap">
        <article className="oh-a4-sheet">
          {activeTab === "alta" && (
            <>
              <SheetHeader
                doctor={doctor}
                title="Orientações de Alta Ortopédica"
                subtitle={altaTitulo}
                badge="ALTA"
              />

              <div className="oh-a4-box rounded p-3 mb-4 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs">
                <div className="col-span-2 sm:col-span-2">
                  <span className="oh-a4-muted font-semibold">Paciente: </span>
                  <strong className="oh-a4-ink">{altaPatient.pacienteNome || "—"}</strong>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Idade: </span>
                  <span>{altaPatient.pacienteIdade || "—"}</span>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Lateralidade: </span>
                  <span>{altaPatient.lateralidade}</span>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Data proc.: </span>
                  <span>{altaPatient.dataProcedimento || "—"}</span>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Data alta: </span>
                  <span>{altaPatient.dataAlta || "—"}</span>
                </div>
              </div>

              <div className="space-y-4">
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2">
                    1. Cuidados Específicos, Carga e Mobilização
                  </h3>
                  <SheetRichText text={altaCuidadosText} hideReviewTags={hideReviewTags} />
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2">
                    2. Curativo, Ferida Operatória e Imobilização
                  </h3>
                  <SheetRichText text={altaFeridaText} hideReviewTags={hideReviewTags} />
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2">
                    3. Medicações e Analgesia de Alta
                  </h3>
                  <SheetRichText text={altaMedText} hideReviewTags={hideReviewTags} />
                </section>

                <section className="oh-a4-box rounded p-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider mb-1.5">
                    4. Sinais de Alarme — Procurar Pronto-Socorro Imediatamente
                  </h3>
                  <SheetRichText text={altaAlarmeText} hideReviewTags={hideReviewTags} />
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2">
                    5. Retorno e Seguimento
                  </h3>
                  <p className="text-xs mb-1.5">
                    <strong>Retorno agendado:</strong> {altaPatient.dataRetorno || "___/___/______"}{" "}
                    &nbsp;|&nbsp; <strong>Local:</strong>{" "}
                    {altaPatient.localRetorno || "Consultório / Ambulatório"}
                  </p>
                  <SheetRichText text={altaRetornoText} hideReviewTags={hideReviewTags} />
                </section>

                {altaPatient.observacoesExtras.trim() && (
                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2">
                      6. Observações Adicionais
                    </h3>
                    <SheetRichText
                      text={altaPatient.observacoesExtras}
                      hideReviewTags={hideReviewTags}
                    />
                  </section>
                )}
              </div>

              <DoctorSignFooter doctor={doctor} />
            </>
          )}

          {activeTab === "tcle" && (
            <>
              <SheetHeader
                doctor={doctor}
                title="Termo de Consentimento Livre e Esclarecido"
                subtitle={tcleTitulo}
                badge="TCLE"
              />

              <div className="oh-a4-box rounded p-3 mb-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                <div>
                  <span className="oh-a4-muted font-semibold">Paciente: </span>
                  <strong className="oh-a4-ink">
                    {tclePatient.pacienteNome || "___________________________"}
                  </strong>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">CPF/RG: </span>
                  <span>{tclePatient.pacienteDocumento || "___________________"}</span>
                </div>
                {tclePatient.responsavelNome && (
                  <>
                    <div>
                      <span className="oh-a4-muted font-semibold">Representante legal: </span>
                      <strong>{tclePatient.responsavelNome}</strong>
                    </div>
                    <div>
                      <span className="oh-a4-muted font-semibold">CPF/RG resp.: </span>
                      <span>{tclePatient.responsavelDocumento || "___________________"}</span>
                    </div>
                  </>
                )}
                <div>
                  <span className="oh-a4-muted font-semibold">Lateralidade / Sítio: </span>
                  <strong>{tclePatient.lateralidade}</strong>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Prontuário / Idade: </span>
                  <span>
                    {tclePatient.prontuario || "—"} / {tclePatient.pacienteIdade || "—"}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="oh-a4-muted font-semibold">Diagnóstico / Indicação: </span>
                  <span>{tclePatient.diagnosticoIndicacao || "___________________________"}</span>
                </div>
              </div>

              <div className="space-y-3.5">
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5">
                    1. Natureza e Objetivo do Procedimento
                  </h3>
                  <SheetRichText text={tcleDescText} hideReviewTags={hideReviewTags} />
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5">
                    2. Alternativas Terapêuticas
                  </h3>
                  <SheetRichText text={tcleAltText} hideReviewTags={hideReviewTags} />
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5">
                    3. Riscos, Complicações e Intercorrências Possíveis
                  </h3>
                  <SheetRichText text={tcleRiscosText} hideReviewTags={hideReviewTags} />
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5">
                    4. Anestesia e Conduta Intraoperatória
                  </h3>
                  <SheetRichText text={tcleAnestText} hideReviewTags={hideReviewTags} />
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5">
                    5. Cuidados Pós-procedimento e Seguimento
                  </h3>
                  <SheetRichText text={tclePosText} hideReviewTags={hideReviewTags} />
                </section>

                {tclePatient.observacoesEspecificas.trim() && (
                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5">
                      6. Observações Individualizadas
                    </h3>
                    <SheetRichText
                      text={tclePatient.observacoesEspecificas}
                      hideReviewTags={hideReviewTags}
                    />
                  </section>
                )}

                <section className="oh-a4-box rounded p-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider mb-1.5">
                    Declaração de Consentimento
                  </h3>
                  <SheetRichText text={tcleDeclText} hideReviewTags={hideReviewTags} />
                </section>
              </div>

              <DoctorSignFooter
                doctor={doctor}
                showPatientSignature
                patientName={tclePatient.responsavelNome || tclePatient.pacienteNome}
                patientDoc={tclePatient.responsavelDocumento || tclePatient.pacienteDocumento}
                localData={`${tclePatient.localCidade || doctor.cidade || "______________"}, ${tclePatient.dataEmissao || "___/___/______"}`}
              />
            </>
          )}

          {activeTab === "checklist" && (
            <>
              <SheetHeader
                doctor={doctor}
                title="Checklist Pré-operatório & Profilaxia"
                subtitle={`${chkTitulo} · ATB + TEV`}
                badge="PRÉ-OP"
              />

              <div className="oh-a4-box rounded p-3 mb-4 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs">
                <div className="col-span-2">
                  <span className="oh-a4-muted font-semibold">Paciente: </span>
                  <strong className="oh-a4-ink">{chkPatient.pacienteNome || "—"}</strong>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Idade / Peso: </span>
                  <span>
                    {chkPatient.pacienteIdade || "—"} /{" "}
                    {chkPatient.pesoKg ? `${chkPatient.pesoKg} kg` : "—"}
                  </span>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Lateralidade: </span>
                  <strong>{chkPatient.lateralidade}</strong>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Data: </span>
                  <span>{chkPatient.dataCirurgia || "—"}</span>
                </div>
                <div>
                  <span className="oh-a4-muted font-semibold">Prontuário: </span>
                  <span>{chkPatient.prontuario || "—"}</span>
                </div>
                <div className="col-span-2 sm:col-span-3 border-t pt-1.5 mt-1 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  <div>
                    <span className="oh-a4-muted font-semibold">Alergias: </span>
                    <strong>{chkPatient.alergias || "Nenhuma relatada"}</strong>
                  </div>
                  <div>
                    <span className="oh-a4-muted font-semibold">Anticoagulantes: </span>
                    <strong>{chkPatient.anticoagulantesEmUso || "Nenhum"}</strong>
                  </div>
                  <div>
                    <span className="oh-a4-muted font-semibold">ATB: </span>
                    <span>
                      {chkPatient.atbPrescrito || "—"}
                      {chkPatient.atbHorario ? ` (${chkPatient.atbHorario})` : ""}
                    </span>
                  </div>
                  <div>
                    <span className="oh-a4-muted font-semibold">TEV: </span>
                    <span>{chkPatient.tevEsquema || "—"}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3.5">
                {checklistSections.map(([sectionTitle, sectionItems]) => (
                  <section key={sectionTitle}>
                    <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5">
                      {sectionTitle}
                    </h3>
                    <ul className="space-y-1.5 list-none p-0 m-0">
                      {sectionItems.map((it) => {
                        const txt = formatForOutput(it.label, hideReviewTags);
                        const parts = txt.split(MEDICAL_REVIEW_TAG);
                        return (
                          <li key={it.id} className="flex items-start gap-2 text-[12px] leading-snug">
                            <span
                              aria-hidden
                              className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border border-slate-500 mt-0.5 text-[10px] font-bold"
                            >
                              {it.checked ? <Check className="h-3 w-3" /> : ""}
                            </span>
                            <span>
                              {parts.map((part, pIdx) => (
                                <span key={pIdx}>
                                  {pIdx > 0 && (
                                    <span className="oh-a4-review-pill inline-block rounded px-1 py-0.5 mr-1 text-[9.5px] font-bold">
                                      {MEDICAL_REVIEW_TAG}
                                    </span>
                                  )}
                                  {part}
                                </span>
                              ))}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}

                {chkPatient.observacoes.trim() && (
                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5">
                      Observações Pré-operatórias
                    </h3>
                    <SheetRichText text={chkPatient.observacoes} hideReviewTags={hideReviewTags} />
                  </section>
                )}
              </div>

              <DoctorSignFooter doctor={doctor} />
            </>
          )}
        </article>
      </div>
    </div>
  );
}
