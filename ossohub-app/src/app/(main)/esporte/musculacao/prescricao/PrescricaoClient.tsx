"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Copy, Check, ClipboardList, Flame, AlertTriangle, Users, Library, Shuffle, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AJUSTES_IDADE, AJUSTES_RESTRICAO, NOTAS_GENERO, AQUECIMENTO, FONTES_MUSC_CURTO,
  type Equip, type FaixaEtaria, type Nivel, type Objetivo, type Restricao, type RefFonteMusc,
} from "@/data/musculacao";
import { montarTreino, textoPlano, type EntradaTreino, type Enfase } from "@/lib/prescricaoTreino";

type Op<T extends string | number> = { v: T; l: string };
const GENERO: Op<"feminino" | "masculino">[] = [{ v: "feminino", l: "Feminino" }, { v: "masculino", l: "Masculino" }];
const FAIXA: Op<FaixaEtaria>[] = [{ v: "adulto", l: "18–49 anos" }, { v: "50mais", l: "50–64 anos" }, { v: "idoso", l: "65+ anos" }];
const NIVEL: Op<Nivel>[] = [{ v: "iniciante", l: "Iniciante" }, { v: "intermediario", l: "Intermediário" }, { v: "avancado", l: "Avançado" }];
const OBJ: Op<Objetivo>[] = [
  { v: "hipertrofia", l: "Hipertrofia" }, { v: "forca", l: "Força" }, { v: "potencia", l: "Potência" },
  { v: "resistencia", l: "Resistência muscular" }, { v: "emagrecimento", l: "Emagrecimento" }, { v: "saude", l: "Saúde e condicionamento" },
];
const DIAS: Op<number>[] = [2, 3, 4, 5, 6].map((d) => ({ v: d, l: `${d} dias` }));
const MIN: Op<number>[] = [30, 45, 60, 75].map((m) => ({ v: m, l: `${m} min` }));
const EQUIP: Op<Equip>[] = [
  { v: "academia", l: "Academia (barras, máquinas, cabos)" }, { v: "halteres", l: "Halteres" },
  { v: "kettlebell", l: "Kettlebell" }, { v: "elastico", l: "Elásticos" }, { v: "peso-corporal", l: "Peso corporal" },
];
const RESTR: Op<Restricao>[] = [
  { v: "joelho", l: "Joelho" }, { v: "lombar", l: "Coluna lombar" }, { v: "ombro", l: "Ombro" },
  { v: "punho", l: "Punho/mão" }, { v: "cervical", l: "Cervical" }, { v: "gestante", l: "Gestante" },
];
const ENFASE: Op<Enfase>[] = [{ v: "equilibrado", l: "Equilibrado" }, { v: "inferiores", l: "Inferiores e glúteos" }, { v: "superiores", l: "Superiores" }];

function Grupo<T extends string | number>({ titulo, ops, valor, onChange, multi }: {
  titulo: string; ops: Op<T>[]; valor: T | T[]; onChange: (v: T) => void; multi?: boolean;
}) {
  const ativo = (v: T) => (multi ? (valor as T[]).includes(v) : valor === v);
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-[12px] font-semibold uppercase tracking-wide text-[#8C9AB0]">{titulo}</legend>
      <div className="flex flex-wrap gap-1.5">
        {ops.map((o) => (
          <button key={String(o.v)} type="button" aria-pressed={ativo(o.v)} onClick={() => onChange(o.v)}
            className={cn("rounded-lg border px-3 py-1.5 text-[13.5px] font-medium",
              ativo(o.v) ? "border-[#10B981]/55 bg-[#10B981]/15 text-[#A7F3D0]" : "border-[var(--line)] text-[#A3B1C6]")}>
            {o.l}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Fontes({ fs }: { fs: RefFonteMusc[] }) {
  if (!fs?.length) return null;
  return <p className="mt-2 text-[11.5px] text-[#8C9AB0]">Fontes: {fs.map((f) => `${FONTES_MUSC_CURTO[f.f]}${f.ref ? ` (${f.ref})` : ""}`).join(" · ")}</p>;
}

function Caixa({ titulo, icone: I, children, className }: { titulo: string; icone: React.ElementType; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4", className)}>
      <h2 className="mb-2.5 flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-wide text-[#EADFC8]"><I className="h-4 w-4" /> {titulo}</h2>
      {children}
    </section>
  );
}

const Lista = ({ itens }: { itens: string[] }) => (
  <ul className="space-y-1.5">
    {itens.map((t, i) => (
      <li key={i} className="flex gap-2 text-[14px] leading-relaxed text-[#DCE3EE]"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" /><span>{t}</span></li>
    ))}
  </ul>
);

export function PrescricaoClient() {
  const [e, setE] = useState<EntradaTreino>({
    genero: "feminino", faixa: "adulto", nivel: "iniciante", objetivo: "hipertrofia",
    dias: 3, minutos: 60, equip: ["academia", "halteres"], restricoes: [], enfase: "inferiores",
  });
  const [semente, setSemente] = useState(0);
  const [copiado, setCopiado] = useState(false);
  const set = <K extends keyof EntradaTreino>(k: K, v: EntradaTreino[K]) => setE((x) => ({ ...x, [k]: v }));
  const alternar = <T,>(lista: T[], v: T) => (lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v]);

  // "Trocar": gira as opções de cada vaga sem mudar a estrutura do treino
  const plano = useMemo(() => montarTreino({ ...e, semente }), [e, semente]);

  const p = plano.params;
  const notasGenero = NOTAS_GENERO[e.genero];
  const idade = AJUSTES_IDADE[e.faixa];
  const restr = e.restricoes.map((r) => ({ r, a: AJUSTES_RESTRICAO[r] })).filter((x) => x.a);

  const copiar = async () => {
    const cab = [
      "PRESCRIÇÃO DE TREINO — MUSCULAÇÃO",
      `${GENERO.find((x) => x.v === e.genero)!.l} · ${FAIXA.find((x) => x.v === e.faixa)!.l} · ${NIVEL.find((x) => x.v === e.nivel)!.l} · Objetivo: ${OBJ.find((x) => x.v === e.objetivo)!.l}`,
      `${e.dias} dias/semana · ${e.minutos} min/sessão`,
    ];
    const extra = [
      ...(AQUECIMENTO.itens.length ? ["", "AQUECIMENTO:", ...AQUECIMENTO.itens.map((a) => `  • ${a}`)] : []),
      ...(p?.obs?.length ? ["", "PROGRESSÃO E OBSERVAÇÕES:", ...p.obs.map((a) => `  • ${a}`)] : []),
    ];
    const txt = textoPlano(plano, e, cab) + "\n" + extra.join("\n");
    try { await navigator.clipboard.writeText(txt); setCopiado(true); setTimeout(() => setCopiado(false), 2000); } catch { /* sem permissão */ }
  };

  return (
    <div className="space-y-4">
      <section className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Grupo titulo="Gênero" ops={GENERO} valor={e.genero}
            onChange={(v) => setE((x) => ({ ...x, genero: v, enfase: v === "feminino" ? "inferiores" : "equilibrado" }))} />
          <Grupo titulo="Idade" ops={FAIXA} valor={e.faixa} onChange={(v) => set("faixa", v)} />
          <Grupo titulo="Nível" ops={NIVEL} valor={e.nivel} onChange={(v) => set("nivel", v)} />
          <Grupo titulo="Dias por semana" ops={DIAS} valor={e.dias} onChange={(v) => set("dias", v)} />
        </div>
        <Grupo titulo="Objetivo" ops={OBJ} valor={e.objetivo} onChange={(v) => set("objetivo", v)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Grupo titulo="Tempo por sessão" ops={MIN} valor={e.minutos} onChange={(v) => set("minutos", v)} />
          <Grupo titulo="Ênfase" ops={ENFASE} valor={e.enfase} onChange={(v) => set("enfase", v)} />
        </div>
        <Grupo titulo="Equipamento disponível" ops={EQUIP} valor={e.equip} multi onChange={(v) => set("equip", alternar(e.equip, v))} />
        <Grupo titulo="Restrições" ops={RESTR} valor={e.restricoes} multi onChange={(v) => set("restricoes", alternar(e.restricoes, v))} />
        <p className="flex gap-1.5 text-[12px] leading-relaxed text-[#8C9AB0]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          A ênfase muda sozinha com o gênero (feminino → inferiores e glúteos, como nos livros dirigidos a mulheres), mas pode ser trocada.
        </p>
      </section>

      <section className="rounded-2xl border border-[#10B981]/35 bg-[#10B981]/[0.06] p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wide text-[#6EE7B7]">Divisão</p>
            <h2 className="text-[19px] font-bold text-white">{plano.divisao}</h2>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#C9D3E1]">{plano.porque}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setSemente((s) => s + 1)} className="flex items-center gap-1.5 rounded-lg border border-[var(--line)] px-3 py-1.5 text-[13px] text-[#C9D3E1]">
              <Shuffle className="h-4 w-4" /> Trocar
            </button>
            <button type="button" onClick={copiar} className="flex items-center gap-1.5 rounded-lg border border-[#10B981]/50 bg-[#10B981]/15 px-3 py-1.5 text-[13px] font-semibold text-[#A7F3D0]">
              {copiado ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copiado ? "Copiado" : "Copiar treino"}
            </button>
          </div>
        </div>
        {p ? (
          <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {[["Séries", p.series], ["Repetições", p.reps], ["Intensidade", p.intensidade], ["Intervalo", p.descanso], ["Cadência", p.cadencia ?? "—"], ["Frequência", p.frequencia]].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-[var(--line)] bg-[var(--film-1,transparent)] p-2.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#8C9AB0]">{k}</dt>
                <dd className="mt-0.5 text-[13.5px] leading-snug text-white">{v}</dd>
              </div>
            ))}
          </dl>
        ) : <p className="mt-3 text-[13px] text-amber-200">Variáveis deste objetivo ainda não cadastradas.</p>}
        {plano.formato === "circuito" && (
          <p className="mt-2 text-[13px] leading-relaxed text-[#C9D3E1]">Formato em circuito: um exercício atrás do outro, com intervalo curto entre eles e maior ao fim de cada volta.</p>
        )}
        {p && <Fontes fs={p.fontes} />}
      </section>

      <div className="grid gap-3 md:grid-cols-2">
        {plano.dias.map((d) => (
          <section key={d.nome} className="rounded-2xl border border-[var(--line)] bg-[var(--film-2)] p-4">
            <h3 className="text-[15px] font-bold text-white">{d.nome}</h3>
            <p className="mb-2.5 text-[12.5px] text-[#8C9AB0]">{d.foco}</p>
            <ol className="space-y-2">
              {d.itens.map((it, k) => (
                <li key={k} className="flex gap-2.5">
                  <span className="oh-mono mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#10B981]/40 text-[11px] text-[#6EE7B7]">{k + 1}</span>
                  <span className="min-w-0">
                    {it.ex ? (
                      <>
                        <span className="block text-[14px] font-semibold leading-snug text-white">
                          {it.ex.tema ? <Link href={`/esporte/musculacao/${it.ex.tema}`} className="hover:underline">{it.ex.nome}</Link> : it.ex.nome}
                          {p && <span className="ml-1.5 font-normal text-[#6EE7B7]">{p.series} × {p.reps}</span>}
                        </span>
                        <span className="block text-[12.5px] leading-relaxed text-[#A3B1C6]">{it.ex.musculos} — {it.ex.execucao}</span>
                        {it.aviso && <span className="block text-[12px] text-amber-200">Atenção: {it.aviso}.</span>}
                      </>
                    ) : <span className="text-[13px] text-amber-200">Sem exercício compatível ({it.aviso}).</span>}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      {(p?.obs?.length || plano.avisos.length) ? (
        <Caixa titulo="Progressão e cuidados" icone={AlertTriangle} className="border-amber-400/25">
          <Lista itens={[...(p?.obs ?? []), ...plano.avisos]} />
        </Caixa>
      ) : null}

      <div className="grid gap-3 md:grid-cols-2">
        {AQUECIMENTO.itens.length ? <Caixa titulo="Aquecimento e volta à calma" icone={Flame}><Lista itens={AQUECIMENTO.itens} /><Fontes fs={AQUECIMENTO.fontes} /></Caixa> : null}
        {idade?.itens.length ? <Caixa titulo={`Ajustes — ${FAIXA.find((x) => x.v === e.faixa)!.l}`} icone={Users}><Lista itens={idade.itens} /><Fontes fs={idade.fontes} /></Caixa> : null}
        {notasGenero?.itens.length ? <Caixa titulo={`Particularidades — ${e.genero === "feminino" ? "feminino" : "masculino"}`} icone={Users}><Lista itens={notasGenero.itens} /><Fontes fs={notasGenero.fontes} /></Caixa> : null}
        {restr.map(({ r, a }) => (
          <Caixa key={r} titulo={`Restrição — ${RESTR.find((x) => x.v === r)!.l}`} icone={AlertTriangle} className="border-[#F87171]/25">
            <Lista itens={a.itens} /><Fontes fs={a.fontes} />
          </Caixa>
        ))}
      </div>

      <p className="flex gap-2 border-t border-[var(--line)] pt-4 text-[12px] leading-relaxed text-[#8C9AB0]">
        <Library className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Sugestão automática para o profissional ajustar: confirme a liberação clínica, avalie técnica e dor, e progrida pela resposta individual.
        <Link href="/esporte/musculacao" className="ml-auto shrink-0 text-[#6EE7B7]"><ClipboardList className="inline h-3.5 w-3.5" /> Temas</Link>
      </p>
    </div>
  );
}
