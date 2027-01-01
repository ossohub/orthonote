import type { Condicao, NotaPS } from "./types";

// Revisão diária do Pronto-Socorro (um capítulo por dia — ver docs/revisao-diaria).
// NOTAS_PS: id da condição → notas de comparação (concorda / diverge / acrescenta).
// NOVOS_PS: condições que as referências trazem e o site ainda não tinha.
// Sempre com palavras próprias; nunca copiar texto dos livros.
// Erros de dose ou conduta são corrigidos direto no arquivo da condição
// (adulto-1..4.ts ou pediatria.ts) e registrados no resumo da fila.

export const NOTAS_PS: Record<string, NotaPS[]> = {
  // PS-01-01 — PS Zerado, arritmias, SCA e início de ICAD/EAP
  tsv: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Se a adenosina provocar BAV (de qualquer grau), não repetir a dose. Raramente pode levar a assistolia ou FV: desfibrilador pronto." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Evitar manobra vagal em paciente com doença pulmonar descompensada. Puncionar veia proximal: a adenosina age em segundos e se perde em acesso distal." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Criança: adenosina 0,05–0,1 mg/kg (máx. 6 mg na 1ª dose); sem reversão em 1–2 min, subir 0,05–0,1 mg/kg por vez até dose única máxima de 12 mg." },
  ],
  tv: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia descreve o ataque como 300 mg em 250 mL de SG 5% em 30 min. O site mantém 150 mg em 10 min (repetível), que é o esquema do ACLS para TV estável; os dois terminam na mesma manutenção de 900 mg/24 h." },
    // PS-04-01 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "A 1ª edição do guia faz o ataque de 150 mg em 30 min e uma manutenção de só 450 mg em 24 h (16 mL/h por 6 h e 8 mL/h por 18 h). O site segue o ACLS: ataque em 10 min e 900 mg em 24 h (1 mg/min por 6 h, depois 0,5 mg/min)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Se a amiodarona falhar, o guia usa lidocaína 1,5 mg/kg EV lenta, com reforço de 0,5 mg/kg. Teto usual: 3 mg/kg no total. Entrou na prescrição do site." },
  ],
  fa: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia usa 24 h como limite seguro para reverter sem anticoagulação prévia (alinhado à ESC 2024); o site falava em 48 h (critério americano antigo). O site passou a usar 24 h." },
    { fonte: "PSZ", tipo: "diverge", texto: "Apixabana: o guia reduz para 2,5 mg 12/12 h pelo ClCr 15–30 mL/min (critério europeu). O site usa a regra dos 2 de 3 (≥ 80 anos, ≤ 60 kg, Cr ≥ 1,5); vale considerar os dois. Rivaroxabana: o guia cita redução com ClCr 30–50; a bula reduz para 15 mg em 15–50." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Edoxabana: contraindicada com TFG < 15; em idoso > 80 anos com alto risco de sangramento, pode-se considerar 15 mg/dia. Interações que pedem 30 mg: dronedarona, ciclosporina, eritromicina, cetoconazol." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Após cardioversão com amiodarona EV, seguir com impregnação oral até cerca de 10 g (esquema 200 mg 8/8 h → 12/12 h → 1x/dia, 10 dias cada fase)." },
    // PS-04-01 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Para reverter FA, o guia calcula o ataque de amiodarona pelo peso: 5–7 mg/kg em SG 5% em 30–60 min (cerca de 350–500 mg em 70 kg). Os 300 mg do site ficam na faixa baixa; em paciente pesado, a dose por peso é mais adequada." },
    { fonte: "PSZ", tipo: "diverge", texto: "Metoprolol EV: o guia vai até 20 mg (4 doses de 5 mg a cada 5 min); o site para em 15 mg, como a maioria dos protocolos. Verapamil: o guia permite até 20 mg EV e mantém 80–160 mg VO 8/8 h; o site começa a manutenção com 40 mg 8/8 h e ajusta." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Para manter o ritmo após a cardioversão, o guia usa propafenona 300 mg 12/12 h em quem não tem doença cardíaca estrutural, e amiodarona em quem tem IC. A propafenona entrou na prescrição do site." },
  ],
  bradi: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Bradicardia estável: monitorizar, observar e chamar o especialista; transferir se preciso. No BAV total, ir direto ao marcapasso sem insistir na atropina." },
  ],
  "iam-supra": [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Clopidogrel de ataque varia pela estratégia: 600 mg se angioplastia; 300 mg se trombólise (< 75 anos) ou supra visto tardiamente; 75 mg só no > 75 anos que vai trombolisar." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Ticagrelor: cuidado em quem já tem bradicardia. Nitrato: evitar se sildenafil/vardenafil < 24 h ou tadalafila < 48 h." },
    // PS-02-01 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "Analgesia: nitrato é a 1ª escolha (dinitrato 5 mg SL a cada 5 min, até 3 doses; depois nitroglicerina EV se dor ou PA alta). Morfina só se dor refratária ao nitrato, em 2 mg a cada 5 min (máx. 25 mg), e nunca no infarto de VD." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia considera hipotensão para contraindicar nitrato com PAS < 110 mmHg; as diretrizes usuais usam PAS < 90 mmHg (ou queda ≥ 30 mmHg do basal). O site segue as diretrizes." },
    { fonte: "PRV", tipo: "acrescenta", texto: "IECA nas primeiras 24 h para quem tem DM, HAS ou IC com FE reduzida (BRA se intolerância). O guia usa enalapril 10 mg 12/12 h; as diretrizes preferem começar baixo (2,5–5 mg 12/12 h) e subir conforme PA e função renal." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Glicemia capilar 6/6 h com alvo 70–180 mg/dL; corrigir com insulina regular SC em escala (ex.: 181–200 → 2 UI, subindo 2 UI a cada faixa de 50 mg/dL até 12 UI se ≥ 400). Estatina alternativa: rosuvastatina 40 mg/dia." },
    // PS-02-02 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "Enoxaparina na trombólise: o guia soma o bolus EV e a 1ª dose SC e não deixa o total passar de 100 mg (ex.: 80 kg → 30 mg EV + 70 mg SC, e 80 mg a partir da 2ª dose). As diretrizes limitam a 100 mg cada uma das 2 primeiras doses SC, sem contar o bolus. O site segue as diretrizes." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Tenecteplase é a 1ª opção por ser bolus único (tabela por peso, de 30 a 50 mg). Acima de 75 anos, considerar metade da dose. A tabela de tenecteplase e a alteplase em dose fixa para > 65 kg entraram na prescrição." },
  ],
  "sca-ssst": [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Prasugrel (60 mg de ataque → 10 mg/dia) só depois de conhecer a anatomia coronária; evitar se < 60 kg, AVC prévio ou > 75 anos. Betabloqueador oral pode ser carvedilol 3,125 mg 12/12 h; O₂ só se SpO₂ < 90%." },
    // PS-02-01 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "Nitrato SL do PS é o dinitrato de isossorbida 5 mg (Isordil®); o mononitrato não existe em forma sublingual. O site foi corrigido." },
    // PS-02-02 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "Clopidogrel: não dar no PS se o cateterismo for acontecer em menos de 24 h (o 2º antiagregante fica para depois da anatomia). Dieta zero se o cateterismo for em menos de 12 h." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Nitroglicerina: o guia usa 50 mg (2 ampolas de 25 mg/5 mL) em SG 5% até 250 mL; começar com 3 mL/h e subir 3 mL/h a cada 5 min até aliviar a dor ou baixar a PA. Indicação: dor que não cedeu ao nitrato SL ou PA elevada." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Betabloqueador oral alternativo: atenolol 25 mg 12/12 h. Não usar se bradicardia, hipotensão ou risco de choque cardiogênico. IECA, glicemia (alvo 70–180) e estatina de alta potência seguem as mesmas regras do IAM com supra." },
    // PS-04-01 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "O Tridil® também existe em ampola de 25 mg/5 mL. Uma ampola em cerca de 245 mL dá 100 mcg/mL, metade da solução feita com a ampola de 50 mg: conferir a ampola antes de usar a velocidade (mL/h) da prescrição." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia escreve metoprolol 5 mg a cada 5 min (até 3 doses), que é o esquema EV. As diretrizes atuais não usam betabloqueador EV de rotina na SCA; o site prefere metoprolol VO 25–50 mg 12/12 h nas primeiras 24 h, se não houver IC, choque ou BAV." },
  ],
  eap: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Separar dois cenários: SCAPE (crise simpática hiperaguda, líquido no lugar errado sem sobrecarga) → VNI + nitroglicerina em bolus; FOSPE (sobrecarga subaguda da IC descompensada) → diurético é a base. O POCUS (linhas B) muda antes do raio-X e ajuda no diagnóstico e no seguimento." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia propõe furosemida de ataque 1–1,5 mg/kg EV; o site usa 0,5–1 mg/kg no paciente virgem de diurético. Em usuário crônico, ambos usam dose EV ao menos igual à oral habitual." },
    // PS-02-01 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia limita o nitroprussiato a 45 mL/h da solução de 200 mcg/mL (cerca de 150 mcg/min, ~2 mcg/kg/min em 70 kg), subindo 2 mL/h a cada 3–5 min, com alvo de PAS 110–130 mmHg. O site cita o teto da bula (10 mcg/kg/min), que no EAP raramente é necessário." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Furosemida: reavaliar em cerca de 20 min e repetir se ainda congesto. Usuário crônico recebe EV de 1 a 2 vezes a dose diária habitual (ex.: 80 mg/dia VO → 40–80 mg EV)." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Nitroprussiato diluído em SG 5% (como manda a bula e o guia), em equipo protegido da luz. O site dizia SF e foi corrigido aqui, na emergência hipertensiva e na tabela de drogas vasoativas." },
    { fonte: "PRV", tipo: "acrescenta", texto: "CPAP com 5–10 cmH₂O se SpO₂ < 90%; alvo de SpO₂ 90–94%. Volume corrente de 6–8 mL/kg quando ventilado." },
    // PS-04-01 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Dobutamina: com 4 ampolas em 170 mL (4 mg/mL), o valor em mL/h fica perto da dose em mcg/kg/min só para quem pesa cerca de 65–70 kg; com 2 ampolas em 210 mL (2 mg/mL), fica perto do dobro. Fora desse peso, calcular: mL/h = dose × peso × 60 ÷ concentração (mcg/mL)." },
    // PS-01-02 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "VNI no SCAPE: começar com pressão de suporte 12 cmH₂O e PEEP 6–7 cmH₂O, FiO₂ pela saturação. Ficar ao lado e segurar a máscara antes de prender, para o paciente se adaptar. Volume baixo ou CO₂ alto: subir a PS. Bem adaptado: tirar a PS de 2 em 2 cmH₂O." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Se dessaturar, subir a PEEP até no máximo 8 cmH₂O; precisando de mais, pensar em IOT. Em quem retém CO₂, evitar PEEP alta." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Após o bolus no SCAPE, o guia mantém a nitroglicerina alta (cerca de 30 mL/h) e sobe 6 mL/h a cada 10 min se a PAS não cair. Isso não vale para quem está hipervolêmico: no FOSPE, começar com 5 mL/h e titular pela PA e pela clínica." },
  ],
  // PS-03-01 — Guia do Plantonista Pediatria (GPP): doses de bolso, antibióticos, anti-histamínicos, asma e convulsão
  "p-febre": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia libera o ibuprofeno a partir de 12 meses; o site usa 6 meses, como a bula. Abaixo de 1 ano, preferir paracetamol ou dipirona quando houver dúvida." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Dipirona IM dói e caiu em desuso: no PS, preferir VO ou EV. Cetoprofeno gotas 20 mg/mL (1 gota = 1 mg) é outra opção a partir de 1 ano: 1 gota/kg/dose de 6/6 a 8/8 h." },
    // PED-01-01 — Manual de Prescrição Pediátrica (MPP): analgésicos
    { fonte: "MPP", tipo: "diverge", texto: "Dipirona VO: o manual escalona pela idade (lactente 10, pré-escolar 15, escolar 25 mg/kg/dose 6/6 h; > 12 anos 500–1.000 mg) e lembra que a SBP prefere 10–12 mg/kg/dose. Como 1 gota da solução de 500 mg/mL tem 25 mg, a regra de 1 gota/kg já é a dose máxima. O site mantém 15–25 mg/kg (faixa da bula); no lactente pequeno, ficar na parte baixa." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Dipirona: não usar em porfiria hepática, deficiência de G6PD e discrasias sanguíneas. Junto com clorpromazina pode causar hipotermia grave. Agranulocitose é rara, mas grave: febre com dor de garganta ou aftas durante o uso pede hemograma." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Paracetamol pode ser dado a cada 4–6 h, sem passar de 5 doses em 24 h (o que dá o teto de 75 mg/kg/dia do site). Adolescente: até 4 g/dia." },
    { fonte: "MPP", tipo: "diverge", texto: "O manual escreve ibuprofeno 5–10 mg/kg por dia, dividido em 3–4 doses. A dose usual é 5–10 mg/kg por dose (máx. 40 mg/kg/dia), como no site; por dia, a criança recebe muito pouco. Adolescente: 200–400 mg por dose." },
    { fonte: "MPP", tipo: "diverge", texto: "O manual ainda lista AAS como analgésico infantil (10–15 mg/kg 4/4–6/6 h). Hoje se evita AAS para dor e febre em menores de 12–16 anos pelo risco de síndrome de Reye, e ele é proibido em dengue, gripe e varicela. Uso pediátrico fica para indicações específicas (ex.: Kawasaki)." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Avaliar a dor antes e depois de medicar: escala de faces a partir de 3–4 anos; nos menores, observar choro, expressão facial, agitação, FC e FR. Dor intensa de crise falciforme ou neoplasia merece analgesia precoce e reavaliação." },
    // Guia do Plantonista 2013 (MedResumos) — conferência das doses pediátricas
    { fonte: "MDR", tipo: "concorda", texto: "Paracetamol 10–15 mg/kg/dose e dipirona 10–25 mg/kg/dose (a partir de 3 meses), como no site. Dipirona supositório 300 mg só a partir de 18 kg." },
    { fonte: "MDR", tipo: "acrescenta", texto: "Ibuprofeno em gotas tem 10 gotas/mL (bula do Alivium®): 1 gota = 5 mg na de 50 mg/mL e 10 mg na de 100 mg/mL. O cálculo de gotas do site usava 20 gotas/mL e dava o dobro de gotas; foi corrigido. A bula limita a 200 mg por dose abaixo de 12 anos." },
    { fonte: "MDR", tipo: "diverge", texto: "O guia escreve cetoprofeno gotas 50 mg/mL; a apresentação é 20 mg/mL (1 gota = 1 mg). A posologia por gota (1 gota/kg; 25 gotas de 7 a 11 anos) está certa." },
    { fonte: "MDR", tipo: "diverge", texto: "Diclofenaco gotas: o guia conta 1 gota = 0,75 mg e usa 2–3 mg/kg/dia. Pela bula do Cataflam®, 1 gota ≈ 0,5 mg, 1–4 gotas/kg/dia (0,5–2 mg/kg/dia) em 2–3 tomadas, a partir de 1 ano. Diclofenaco IM não é para criança." },
    // PED-02-01 — Guia Rápido de Medicamentos em Pediatria (MPP)
    { fonte: "MPP", tipo: "acrescenta", texto: "Ibuprofeno: além do teto de 40 mg/kg/dia, o guia limita a 1.200 mg/dia na criança acima de 30 kg (dose de venda livre). Doses maiores, só com indicação anti-inflamatória e acompanhamento." },
    { fonte: "MPP", tipo: "diverge", texto: "O guia lista tramadol para crianças (1–2 mg/kg/dose de 4/4–6/6 h, máx. 400 mg/dia). Hoje se evita tramadol abaixo de 12 anos e após amigdalectomia até 18 anos (metabolizadores rápidos podem ter depressão respiratória grave). O site não o inclui na pediatria." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "acrescenta", texto: "Cetoprofeno gotas 20 mg/mL (1 gota ≈ 1 mg): 1 gota/kg/dose VO de 8/8 h, a partir de 1 ano. Mesmos cuidados do ibuprofeno (desidratação, dengue, varicela)." },
    // PS-03-02 (GPP) — planos A/B/C, CAD, exantemas, queimadura e recém-nascido
    // PED-01-02 (MPP) — fim do capítulo de anti-inflamatórios
    { fonte: "MPP", tipo: "acrescenta", texto: "Suspeita de alergia a AINE: história detalhada e, quando possível, teste de provocação com especialista (é o padrão-ouro). Confirmada, tratar dor e febre com paracetamol, medidas físicas, corticoide em dose anti-inflamatória, inibidor seletivo da COX-2 (se disponível) ou opioide se preciso." },
    { fonte: "GPP", tipo: "diverge", texto: "O guia escreve paracetamol 750 mg + cafeína (Tylenol®) a 1 gota/kg. A dose de 1 gota/kg vale para as gotas de paracetamol 200 mg/mL, sem cafeína; o comprimido de 750 mg com cafeína é de adulto e não se usa em criança." },
    // PED-01-07 (MPP) — dúvidas frequentes: uso seguro e ibuprofeno no lúpus
    { fonte: "MPP", tipo: "acrescenta", texto: "Ibuprofeno é o remédio que mais causa meningite asséptica por droga, e o risco é maior em lúpus e outras doenças autoimunes. Pode surgir após uma dose ou só depois de meses de uso, e repetir a cada nova exposição. Nesses pacientes, preferir paracetamol ou dipirona e perguntar por AINE quando aparecer febre, cefaleia e rigidez de nuca com cultura do líquor negativa." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Para evitar erro de dose: medir com a seringa dosadora ou o copo da embalagem, nunca com colher de cozinha (a causa mais comum de erro). Prescrever em mg e mL exatos, sem zero depois da vírgula (1 mg, não 1,0 mg, que vira 10 mg) e com zero antes (0,5 mg). O lactente abaixo de 6 meses é o que mais sofre esses erros." },
  ],
  "paracetamol-intox": [
    // PED-01-01 (MPP)
    { fonte: "MPP", tipo: "diverge", texto: "O manual pediátrico cita lavagem gástrica ou indução de vômito na intoxicação por paracetamol. As diretrizes atuais não usam vômito induzido e só raramente lavagem: o site usa carvão ativado (1 g/kg) até 1–2 h e NAC conforme o nível sérico. A NAC VO do manual (140 mg/kg → 70 mg/kg 4/4 h, 17 doses) é igual à do site e funciona melhor se começar até 8 h." },
    // PS-04-04 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia indica NAC a partir de 7,5 g. O consenso EUA/Canadá (2023) usa nível sérico no nomograma e trata sem esperar o exame se > 200 mg/kg ou > 10 g com resultado só depois de 8 h. O site mantém ≥ 150 mg/kg como sinal de risco, mais cauteloso." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "VO e EV funcionam igual. Preferir EV se vômitos, rebaixamento ou sinal de lesão hepática. Começar em até 8 h. Teto de peso (100 kg) e critérios para parar a NAC entraram no site: o erro comum é desligar com 21 h sem reavaliar." },
    // PED-01-06 (MPP)
    { fonte: "MPP", tipo: "diverge", texto: "O capítulo de intoxicação do manual corre o ataque EV de NAC (150 mg/kg) em 15 min. Hoje se corre em 1 h, como no site: a infusão rápida dá mais reação (vermelhidão, broncoespasmo, hipotensão) sem tratar melhor. Na criança pequena, diluir em volume menor para não sobrecarregar de água." },
  ],
  "p-vomitos": [
    { fonte: "GPP", tipo: "diverge", texto: "Para vômitos fora do contexto de quimioterapia, o guia usa ondansetrona EV 0,1 mg/kg; o site usa 0,15 mg/kg (máx. 4 mg). As duas faixas são aceitas." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Dimenidrinato gotas 25 mg/mL (Dramin®): 1 gota/kg/dose até 6/6 h. Dá sono; a bula brasileira libera a partir de 2 anos. Metoclopramida: evitar na criança (risco de distonia), como o site já orienta." },
    { fonte: "MDR", tipo: "diverge", texto: "O guia ainda lista metoclopramida, e o número de dose do resumo do PS está errado (30–40 mg/kg). Se usar, é 0,1–0,15 mg/kg por dose, acima de 1 ano e como 2ª linha; o site prefere ondansetrona." },
    { fonte: "MDR", tipo: "diverge", texto: "Dimenidrinato: o guia libera desde o nascimento e indica a solução 12,5 mg/mL a 0,5 mL/kg (cerca de 6 mg/kg, dose 5 vezes maior que a usual de 1–1,25 mg/kg). A bula do Dramin® B6 libera a partir de 2 anos." },
    { fonte: "MDR", tipo: "concorda", texto: "Bromoprida a partir de 1 ano: gotas 4 mg/mL, 3–5 gotas/kg/dia divididas (cerca de 0,5–0,8 mg/kg/dia), máx. 30 gotas por dose." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "acrescenta", texto: "Bromoprida EV (5 mg/mL): 0,1 mg/kg/dose = 0,02 mL/kg, até de 8/8 h. As gotas (1 gota/kg/dose 8/8 h) dão a mesma faixa do site. Vale o mesmo alerta de distonia; ondansetrona segue como 1ª escolha." },
    // PED-01-02 — Manual de Prescrição Pediátrica (MPP): antieméticos
    { fonte: "MPP", tipo: "diverge", texto: "O manual diz que não há evidência para antiemético na gastroenterite infantil. Estudos mais recentes mostram que uma dose de ondansetrona reduz os vômitos, a necessidade de soro EV e a internação. O site mantém ondansetrona como 1ª escolha para permitir a reidratação oral." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Ondansetrona: a partir de 4 anos pode-se usar dose fixa de 4 mg até de 8/8 h; até 8 mg por dose só em casos especiais (quimioterapia). Evitar em QT longo. O comprimido de dissolver na boca tem fenilalanina: cuidado na fenilcetonúria." },
    { fonte: "MPP", tipo: "diverge", texto: "O manual usa metoclopramida 0,1–0,2 mg/kg/dose até 4 vezes ao dia (com difenidramina). Hoje o teto é 0,1–0,15 mg/kg/dose até 3 vezes ao dia (máx. 0,5 mg/kg/dia), por no máximo 5 dias, proibida abaixo de 1 ano e só como 2ª linha até 18 anos. Na insuficiência renal, dar 75%, 50% ou 25% da dose conforme o ClCr (o texto do manual inverte a conta)." },
    { fonte: "MPP", tipo: "diverge", texto: "Domperidona: o manual aceita 0,25 mg/kg/dose com teto de 1 mg/kg/dia abaixo de 35 kg. As agências reduziram o teto para 0,75 mg/kg/dia (0,25 mg/kg até 3 vezes), por até 7 dias, pelo risco de arritmia. Não usar com QT longo; o próprio manual lembra que a eficácia não foi provada abaixo de 12 anos e 35 kg." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Dimenidrinato: teto de 5 mg/kg/dia; 2–5 anos até 75 mg/dia; 6–12 anos até 150 mg/dia; adolescente 50–100 mg a cada 4–6 h (máx. 400 mg/dia). IM: 1,25 mg/kg (2–12 anos). Não usar em glaucoma de ângulo fechado ou retenção urinária; soma sono com outros sedativos." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Bromoprida: dose igual à do site (0,5–1 mg/kg/dia ÷ 3, antes das refeições). Dar metade da dose se ClCr < 40 mL/min. Não usar com levodopa ou neurolépticos, nem se houver sangramento, obstrução ou perfuração digestiva, feocromocitoma ou epilepsia." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Outros antieméticos: meclizina só a partir de 12 anos (cinetose e vertigem); granisetrona e droperidol são de uso hospitalar (quimioterapia e pós-operatório), e o droperidol é proibido com QT longo. Antes do remédio: porções pequenas, alimentos frios e ambiente sem cheiros fortes." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Ondansetrona VO por faixa no guia: 2 mg de 6 meses a 2 anos, 4 mg de 2 a 10 anos (até 30 kg) e 8 mg acima de 30 kg (0,2–0,4 mg/kg nos menores). O site calcula 0,15 mg/kg com teto de 4 mg, mais conservador. Na gastroenterite, uma dose costuma bastar." },
  ],
  "p-oma": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia usa amoxicilina 50 mg/kg/dia (até 90). O site parte de 80–90 mg/kg/dia (dose alta, pela resistência do pneumococo). Em região de baixa resistência e sem fatores de risco, 50 mg/kg/dia é aceito." },
    { fonte: "GPP", tipo: "diverge", texto: "Para amoxicilina-clavulanato, o guia cita 25 mg/kg/dia ÷ 8/8 h (dose baixa da bula). Na otite, essa dose fica fraca: usar 45 mg/kg/dia ou mais (até 90 mg/kg/dia com a apresentação 400/57)." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Azitromicina pode ser feita em 3 dias: 10 mg/kg/dia 1x/dia (máx. 500 mg). Suspensão 200 mg/5 mL: peso ÷ 4 = mL por dia." },
    // PS-01-03 (PSZ 2ª ed.) — asma/DPOC, pneumonia, TB, pneumotórax, otorrino
    { fonte: "PSZ", tipo: "concorda", texto: "A SBP reserva amoxicilina + clavulanato para a falha ou para quem usou amoxicilina nos últimos 30 dias, como no site. Ceftriaxona 50 mg/kg IM/EV por 3 dias quando não dá para usar a via oral." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia lista levofloxacino na criança (8–10 mg/kg/dose 12/12 h de 6 meses a 5 anos; 10 mg/kg 1x/dia acima). Quinolona em criança fica só para alergia grave sem outra saída, por decisão do especialista." },
    // PED-01-07 (MPP)
    { fonte: "MPP", tipo: "acrescenta", texto: "Alergia à penicilina não grave (exantema tardio, sem urticária imediata, edema ou anafilaxia): a Academia Americana de Pediatria apoia cefalosporina na otite e na sinusite, como a cefuroxima do site. A reação cruzada com as de 2ª e 3ª geração é baixa; deixar de usá-las por medo empurra para antibióticos piores. Reação imediata ou grave: macrolídeo." },
  ],
  "p-faringo": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia troca a dose da penicilina benzatina em 20 kg (até 20 kg: 600.000 UI; acima: 1.200.000 UI), como muitos protocolos brasileiros. O site usa o corte de 27 kg (AHA). Entre 20 e 27 kg, os dois esquemas são aceitos." },
    // PED-02-01 — Guia Rápido de Medicamentos em Pediatria (MPP)
    { fonte: "MPP", tipo: "acrescenta", texto: "Penicilina benzatina na criança pequena: o guia calcula 50.000 UI/kg em dose única até 27 kg, sem passar de 600.000 UI; acima de 27 kg, 1.200.000 UI. Na prática dá o mesmo teto do site, com dose menor no lactente e pré-escolar de baixo peso." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "diverge", texto: "O hospital usa corte de 20 kg para a benzatina (600.000 UI até 20 kg; 1.200.000 UI acima), como a diretriz brasileira de febre reumática. O site segue o corte de 27 kg (AHA). As duas formas são aceitas." },
    // PS-03-02 (GPP) — planos A/B/C, CAD, exantemas, queimadura e recém-nascido
    { fonte: "GPP", tipo: "diverge", texto: "Na escarlatina (mesmo tratamento da faringite), o guia usa azitromicina 10 mg/kg/dia por 5 dias, eritromicina 40 mg/kg/dia por 10 dias ou claritromicina 7,5 mg/kg/dose 12/12 h por 10 dias, e troca a benzatina em 25 kg. O site usa azitromicina 12 mg/kg/dia (AHA, máx. 500 mg) e corte de 27 kg." },
  ],
  "p-itu": [
    { fonte: "GPP", tipo: "acrescenta", texto: "Cistite sem febre (criança maior): nitrofurantoína 5–7 mg/kg/dia ÷ 4 por 7–10 dias. Não serve para ITU febril nem pielonefrite (não atinge o rim)." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Sulfametoxazol-trimetoprima (≥ 6 semanas), se o germe for sensível: suspensão 200+40 mg/5 mL = 1 mL/kg/dia ÷ 2 (cerca de 8 mg/kg/dia de trimetoprima). A resistência da E. coli é alta: não usar às cegas." },
    { fonte: "GPP", tipo: "diverge", texto: "O guia ainda lista ácido nalidíxico. Ele está em desuso (pouca ação e resistência alta); o site não o inclui." },
    // PED-02-01 — Guia Rápido de Medicamentos em Pediatria (MPP)
    { fonte: "MPP", tipo: "diverge", texto: "Cefalexina acima de 20 kg: a tabela do guia traz 500 mg/kg/dia de 6/6 h, o que é erro de digitação. O correto é 500 mg por dose de 6/6 h (máx. 4 g/dia). Abaixo de 20 kg, 50–100 mg/kg/dia ÷ 4, como no site." },
    // PED-01-03 (MPP) — cefalosporinas, carbapenêmicos, glicopeptídeos, aminoglicosídeos e macrolídeos
    { fonte: "MPP", tipo: "diverge", texto: "Cefalexina: o manual usa 25–50 mg/kg/dia ÷ 4 (máx. 4 g/dia), faixa de infecções leves de pele e garganta. Na ITU o site usa 50–100 mg/kg/dia ÷ 4, faixa aceita para infecção urinária; o teto de 4 g/dia (1 g por dose) é o mesmo." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Gentamicina: o manual faz 5–7,5 mg/kg 1x/dia (ou 6–7,5 mg/kg/dia ÷ 8/8 h), igual ao site. Alternativa: amicacina 15–22,5 mg/kg/dia (até 1,5 g/dia), em geral 1x/dia. Os dois lesam rim e ouvido: hidratar, evitar furosemida, vancomicina e outro aminoglicosídeo juntos e checar creatinina se o uso passar de 3–5 dias." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Quinolona na criança fica de reserva. O manual aceita ciprofloxacino quando não há alternativa, como na ITU ou sepse por gram-negativo resistente e na Pseudomonas (20 mg/kg/dia VO ÷ 2, máx. 1,5 g/dia). Pode causar artralgia, que melhora ao suspender. Não tomar junto com antiácido, cálcio ou ferro (corta a absorção)." },
    // PED-01-04 (MPP) — sulfas, tetraciclinas, nitroimidazóis, corticoides e anti-histamínicos
    { fonte: "MPP", tipo: "acrescenta", texto: "Sulfametoxazol-trimetoprima: o manual o põe como alternativa na ITU não complicada e na profilaxia de ITU, e só acima de 2 meses (a sulfa desloca a bilirrubina e pode causar kernicterus no RN). Se o especialista indicar profilaxia, a dose usual é cerca de 2 mg/kg de trimetoprima 1x/dia à noite (0,25 mL/kg da suspensão 200+40 mg/5 mL). Evitar na deficiência de G6PD." },
  ],
  "p-meningite": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia escreve ceftriaxona 50–100 mg/kg por dose de 12/12 h (até 200 mg/kg/dia). O site mantém 100 mg/kg/dia (÷ 1–2; máx. 4 g/dia), que é a dose de meningite das diretrizes." },
    // PED-02-01 — Guia Rápido de Medicamentos em Pediatria (MPP)
    { fonte: "MPP", tipo: "acrescenta", texto: "Ampicilina na meningite (lactente e criança, ou para cobrir Listeria no < 3 meses): 200–400 mg/kg/dia EV ÷ 4 (6/6 h), máx. 12 g/dia. Fora da meningite, o guia usa 100–200 mg/kg/dia ÷ 4." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "acrescenta", texto: "Ceftriaxona EV: reconstituir a 100 mg/mL, rediluir a 10 mg/mL em SF e correr em 30 min. O hospital faz 100 mg/kg/dia em dose única diária." },
    // PS-03-02 (GPP) — planos A/B/C, CAD, exantemas, queimadura e recém-nascido
    { fonte: "GPP", tipo: "diverge", texto: "O guia faz dexametasona 0,1 mg/kg EV 12/12 h. É dose baixa: o site usa 0,15 mg/kg 6/6 h por 2–4 dias (outro esquema aceito é 0,4 mg/kg 12/12 h por 2 dias), começando antes ou junto do antibiótico." },
    { fonte: "GPP", tipo: "diverge", texto: "O guia lista fenitoína 20 mg/kg de 8/8 h como medicação de base. 20 mg/kg é dose de ataque, feita uma vez e só se houver crise; a manutenção é 5–8 mg/kg/dia dividida. Não há indicação de anticonvulsivante profilático de rotina na meningite." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Quimioprofilaxia: alternativas à rifampicina são ceftriaxona IM em dose única (125 mg < 12 anos; 250 mg ≥ 12 anos; útil em gestante) e ciprofloxacino 500 mg VO dose única no adulto. A ceftriaxona entrou na prescrição. Internar em isolamento respiratório (gotículas) nas primeiras 24 h de antibiótico." },
    // PED-01-03 (MPP) — cefalosporinas, carbapenêmicos, glicopeptídeos, aminoglicosídeos e macrolídeos
    { fonte: "MPP", tipo: "diverge", texto: "O manual dá cefotaxima no neonato em dose de infecção comum (≤ 7 dias: 25 mg/kg 12/12 h; 8–29 dias: 50 mg/kg 8/8 h) e 50–200 mg/kg/dia de 6/6 h na criança. Na meningite as diretrizes (IDSA) usam mais: 0–7 dias 100–150 mg/kg/dia ÷ 2–3; 8–28 dias 150–200 mg/kg/dia ÷ 3–4; acima de 1 mês 225–300 mg/kg/dia ÷ 3–4 (máx. 12 g/dia). A cefotaxima entrou na prescrição do site com essas doses." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Ceftriaxona x cefotaxima: o manual prefere a ceftriaxona na criança, mas não no RN com menos de 15 dias, no prematuro, no ictérico (ela desloca a bilirrubina da albumina e pode causar kernicterus) e no abscesso cerebral. Pode formar lama biliar, que some ao suspender. No neonato, não infundir junto com soluções EV que contenham cálcio." },
    { fonte: "MPP", tipo: "diverge", texto: "O manual diz que a cefuroxima é a única cefalosporina de 2ª geração que entra bem no SNC e cita dose de meningite. Ela não é mais usada para meningite: esteriliza o líquor mais devagar e deixa mais surdez que ceftriaxona ou cefotaxima." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Vancomicina: a dose do manual para lactentes e crianças (40–60 mg/kg/dia ÷ 4, até 4 g/dia) bate com a do site. Correr em 60 min ou mais: infusão rápida causa a síndrome do homem vermelho (vermelhidão e prurido, não é alergia; reduzir a velocidade e dar anti-histamínico). Somar com aminoglicosídeo ou furosemida aumenta a lesão renal e auditiva." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Alternativas de uso hospitalar citadas no manual: meropenem 120 mg/kg/dia ÷ 3 (40 mg/kg 8/8 h, até 6 g/dia) serve para meningite; imipenem tende a dar convulsão e ertapenem não serve para meningite. Cefepima 50 mg/kg por dose de 8/8 h é alternativa empírica; o manual escreve teto de 2 g/dia, mas o teto usual é 2 g por dose." },
    // PED-01-04 (MPP) — sulfas, tetraciclinas, nitroimidazóis, corticoides e anti-histamínicos
    { fonte: "MPP", tipo: "concorda", texto: "Dexametasona 0,6 mg/kg/dia em 4 doses (0,15 mg/kg de 6/6 h) na meningite, igual ao site." },
  ],
  "p-pneumonia": [
    { fonte: "GPP", tipo: "acrescenta", texto: "Alternativa à azitromicina na suspeita de atípica: claritromicina 15 mg/kg/dia ÷ 12/12 h (7,5 mg/kg/dose; máx. 500 mg/dose), a partir de 6 meses." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "diverge", texto: "Penicilina cristalina 200.000 UI/kg/dia e oxacilina 200 mg/kg/dia: a tabela divide de 4/4 h (6 doses); o site divide de 6/6 h. Ambos os intervalos são usados; nos casos graves, preferir 4/4 h. Tempo de tratamento da pneumonia: 7–10 dias." },
    { fonte: "HGWA", tipo: "acrescenta", texto: "Diluição da penicilina cristalina: rediluir a 50.000 UI/mL abaixo de 1 ano e a 100.000 UI/mL acima de 1 ano. Sem acesso venoso, a penicilina procaína 50.000 UI/kg/dia IM 1x/dia é opção." },
    // PED-01-02 (MPP) — penicilinas
    { fonte: "MPP", tipo: "acrescenta", texto: "Penicilina cristalina potássica leva cerca de 1,7 mEq de potássio por milhão de UI: atenção em insuficiência renal e hipercalemia. Acima de 20 milhões de UI/dia pode causar convulsões e mioclonias. O manual usa oxacilina 100–150 mg/kg/dia ÷ 4; o site sobe a 150–200 mg/kg/dia quando há suspeita de estafilococo ou empiema." },
    // PS-03-02 (GPP) — planos A/B/C, CAD, exantemas, queimadura e recém-nascido
    { fonte: "GPP", tipo: "acrescenta", texto: "Menor de 2 meses com pneumonia é sempre grave: internar e tratar com ampicilina (ou penicilina cristalina) + aminoglicosídeo (gentamicina ou amicacina). Pneumonia muito grave (cianose, dependente de O₂) acima de 2 meses: oxacilina + ceftriaxona. Ambulatorial: amoxicilina VO ou penicilina procaína IM." },
    // PS-01-03 (PSZ 2ª ed.) — asma/DPOC, pneumonia, TB, pneumotórax, otorrino
    { fonte: "PSZ", tipo: "diverge", texto: "O guia põe amoxicilina + clavulanato (50 mg/kg/dia) como 1ª opção oral na pneumonia sem comorbidade. Na criança, a amoxicilina sozinha é a escolha (SBP/OMS), como no site; o clavulanato fica para falha ou uso recente de antibiótico." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Pneumonia complicada (EV), opções do guia: penicilina cristalina até 250.000 UI/kg/dia de 4/4 ou 6/6 h, ceftriaxona 50–100 mg/kg/dia (pode dividir 12/12 h), amoxicilina + clavulanato 75 mg/kg/dia ÷ 8/8 h e vancomicina 40–60 mg/kg/dia ÷ 6/6–8/8 h se houver suspeita de estafilococo resistente (pneumonia necrotizante, empiema grave). Azitromicina EV: 10 mg/kg nos dias 1 e 2 e 5 mg/kg depois." },
    // PED-01-03 (MPP) — cefalosporinas, carbapenêmicos, glicopeptídeos, aminoglicosídeos e macrolídeos
    { fonte: "MPP", tipo: "diverge", texto: "O manual escreve azitromicina suspensão 200 mg/mL; a apresentação é 200 mg/5 mL (com o número errado, o volume calculado sai 5 vezes menor). Também cita 10–20 mg/kg/dia sem dizer por quanto tempo. O site usa 10 mg/kg/dia 1x/dia (máx. 500 mg) por 5 dias. Azitromicina pode alongar o QT." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Outros macrolídeos do manual: claritromicina 15 mg/kg/dia ÷ 2 (como no site) e eritromicina 30–60 mg/kg/dia ÷ 3–4 (máx. 2 g/dia), que dá mais enjoo e diarreia. No RN com coqueluche, preferir azitromicina: eritromicina aumenta o risco de estenose hipertrófica de piloro." },
    { fonte: "MPP", tipo: "acrescenta", texto: "MRSA grave (pneumonia necrotizante, empiema) sem resposta à vancomicina, ou se ela não puder ser usada: linezolida. Menor de 12 anos: 30 mg/kg/dia ÷ 3 (10 mg/kg 8/8 h, máx. 600 mg por dose); 12 anos ou mais: 600 mg 12/12 h. Pode baixar plaquetas; não associar a antidepressivo serotoninérgico (risco de síndrome serotoninérgica)." },
  ],
  "p-asma": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia propõe adrenalina nebulizada na asma grave. As diretrizes de asma não a recomendam (ela é do crupe): na crise grave, manter beta-2 + ipratrópio, corticoide e sulfato de magnésio. Adrenalina/terbutalina SC 0,01 mg/kg só se não houver como inalar." },
    { fonte: "GPP", tipo: "diverge", texto: "O guia inclui salbutamol em xarope na alta. Beta-2 oral age menos e dá mais tremor e taquicardia; o site prefere o spray com espaçador." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Corticoide EV, se a criança não aceita VO: hidrocortisona (o guia faz ataque de 10 mg/kg e mantém 5 mg/kg 6/6–8/8 h) ou dexametasona 0,3–0,6 mg/kg. Na alta, o guia usa prednisolona 1 mg/kg/dia por 5 dias." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Montelucaste (se indicado pelo seguimento), à noite: 6 meses–5 anos 4 mg (sachê ou mastigável); 6–14 anos 5 mg." },
    { fonte: "MDR", tipo: "concorda", texto: "Nebulização com fenoterol 1 gota a cada 3 kg + ipratrópio (10 gotas < 1 ano; 20 gotas de 1 a 6 anos; 20–40 gotas > 6 anos), a cada 20 min, como no site." },
    { fonte: "MDR", tipo: "diverge", texto: "O guia divide a prednisolona em 12/12 h e aceita até 60 mg/dia. Na crise de asma, dose única diária com teto de 40 mg funciona igual e é o que o site usa." },
    // PED-02-01 — Guia Rápido de Medicamentos em Pediatria (MPP)
    { fonte: "MPP", tipo: "diverge", texto: "Ipratrópio: o guia calcula pelo peso (2 gotas a cada 3 kg, máx. 20 gotas = 0,25 mg). O site usa faixa de idade, chegando a 40 gotas (0,5 mg) acima de 6 anos, como as diretrizes de asma. As duas formas são seguras; acima de 6 anos o teto do site é o usual." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "diverge", texto: "A tabela mantém prednisolona 1–2 mg/kg/dia por 5–7 dias na asma; o site usa 3–5 dias (GINA). Ela também nebuliza o fenoterol com 5 mL de SF e traz beclometasona nebulizada (Clenil A®) 1 mL + 5 mL de SF de 12/12 h como manutenção; o spray com espaçador continua sendo a escolha." },
    // PED-01-04 (MPP) — sulfas, tetraciclinas, nitroimidazóis, corticoides e anti-histamínicos
    { fonte: "MPP", tipo: "diverge", texto: "O manual escreve hidrocortisona 25–50 mg/kg por dose na asma grave. É erro de 10 vezes: a faixa usual é 2–5 mg/kg por dose EV de 6/6 h (máx. 100 mg por dose), ou metilprednisolona 1–2 mg/kg, como no site." },
    // PED-01-05 (MPP) — drogas da emergência pediátrica
    { fonte: "MPP", tipo: "acrescenta", texto: "Ipratrópio também pode ir por spray com espaçador: 4–8 jatos a cada 20 min na 1ª hora, junto com o salbutamol, na crise moderada ou grave. O manual suspende se não houver efeito em 2 h." },
  ],
  "p-convulsao": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia permite até 3 doses de diazepam com 15–30 min entre elas. O site segue as diretrizes de estado de mal: no máximo 2 doses de benzodiazepínico, com 5 min de intervalo, e depois a 2ª linha. Mais doses aumentam a depressão respiratória e atrasam o controle." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Fenobarbital injetável tem mais de uma apresentação no Brasil: 200 mg/mL (ampola de 1 mL) e 100 mg/mL (ampola de 200 mg/2 mL). Confirmar a ampola antes de converter mg em mL; o cálculo do site usa 100 mg/mL." },
    { fonte: "GPP", tipo: "diverge", texto: "Manutenção (se internar): o guia escreve fenitoína 5 mg/kg por dose de 8/8–12/12 h. O total usual é 5–8 mg/kg/dia ÷ 2–3, a partir de 12–24 h do ataque. Fenobarbital: 3–5 mg/kg/dia ÷ 2, 12 h após o ataque." },
    { fonte: "MDR", tipo: "diverge", texto: "A tabela de PS do guia traz fenitoína 5–8 mg/kg EV de 8/8 h (15–24 mg/kg/dia) e velocidade de 1 mg/kg/hora. O ataque é 20 mg/kg a até 1 mg/kg/min (máx. 50 mg/min); a manutenção é 5–8 mg/kg/dia, dividida." },
    { fonte: "MDR", tipo: "diverge", texto: "Diazepam retal: o guia dobra a dose EV (0,6 mg/kg). O site usa 0,5 mg/kg, máx. 20 mg." },
    // PED-02-01 — Guia Rápido de Medicamentos em Pediatria (MPP)
    { fonte: "MPP", tipo: "diverge", texto: "Fenitoína de ataque: o guia aceita até 1.500 mg (20 mg/kg, no máximo 1 mg/kg/min). O site limita a 1 g na criança; no adolescente pesado, o teto de 1.500 mg (o mesmo do adulto) também é usado." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "acrescenta", texto: "Fenobarbital: o ataque vai de 10 a 20 mg/kg EV; a manutenção é 3–4 mg/kg/dia EV ou IM, 1x/dia ou de 12/12 h, começando 12–24 h depois. Midazolam: diluir 1 mL (5 mg) em 4 mL de AD (fica 1 mg/mL) facilita medir a dose de 0,1–0,3 mg/kg." },
    // PS-01-02 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia indica midazolam IM 0,25–0,5 mg/kg (máx. 10 mg) na criança. O site usa 0,2 mg/kg (máx. 10 mg), dose das diretrizes pediátricas; doses maiores somam risco de depressão respiratória." },
    // PED-01-05 (MPP) — drogas da emergência pediátrica
    { fonte: "MPP", tipo: "diverge", texto: "Fenitoína e fenobarbital: o manual imprime a velocidade máxima como 50 mg/kg e 100 mg/kg. O certo é por minuto: fenitoína 1 mg/kg/min até 50 mg/min; fenobarbital 2 mg/kg/min até 100 mg/min." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Se a crise persistir após o ataque, o manual permite um reforço 15 min depois: fenitoína 10 mg/kg ou fenobarbital 20 mg/kg. Só com via aérea pronta: o risco de depressão respiratória soma com o do benzodiazepínico. Sem demora, partir para o esquema refratário." },
    { fonte: "MPP", tipo: "diverge", texto: "Refratário: o manual põe a cetamina a 0,01–0,05 mg/kg por hora. É dose muito baixa, provável troca de unidade (na anestesia, ele mesmo usa 0,01–0,03 mg/kg por minuto). Os estudos variam muito; o site usa 1–5 mg/kg/h após o ataque, em UTI." },
    { fonte: "MPP", tipo: "diverge", texto: "Refratário: o manual aceita propofol a 5–10 mg/kg/h. Na criança, evitar infusão prolongada pelo risco de síndrome da infusão do propofol (acidose, arritmia, rabdomiólise); muitas diretrizes não o indicam abaixo de 16 anos. O site prefere midazolam ou cetamina." },
    { fonte: "MPP", tipo: "diverge", texto: "O manual ainda cita lidocaína (1–2 mg/kg + 6 mg/kg/h) no estado de mal. Tem margem estreita, em excesso causa convulsão e, junto com fenitoína, soma risco cardíaco. Não entrou no site." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Tiopental é opção de UTI no refratário, já intubado e com vasopressor pronto: causa hipotensão importante e pode dar broncoespasmo." },
  ],
  "p-anafilaxia": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia associa a adrenalina IM à anafilaxia com cianose ou estridor. As diretrizes indicam adrenalina IM em toda anafilaxia, logo no início, sem esperar sinais graves: é o que mais reduz a mortalidade." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "diverge", texto: "A tabela permite difenidramina 1–2 mg/kg/dose EV de 6/6 h. O site mantém 1 mg/kg (máx. 50 mg por dose), faixa usual mais segura (sedação e efeito paradoxal)." },
    // PED-01-05 (MPP) — drogas da emergência pediátrica
    { fonte: "MPP", tipo: "diverge", texto: "O manual escreve o teto da adrenalina IM como 0,5 mL/kg. O certo é 0,01 mL/kg com teto de 0,5 mL no total (0,3 mL na criança), como no site. Seguir o número impresso daria uma dose 50 vezes maior." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Não melhorou após 2–3 doses IM e volume: adrenalina em bomba, 0,1 mcg/kg/min e titular (ver Choque na criança), em sala vermelha ou UTI." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Criança que usa betabloqueador pode responder mal à adrenalina: considerar glucagon 20–30 mcg/kg EV em 5 min (máx. 1 mg), com cuidado por causa do vômito." },
  ],
  "p-alergia": [
    { fonte: "GPP", tipo: "acrescenta", texto: "Dexclorfeniramina 0,4 mg/mL (≥ 2 anos): 0,15–0,2 mg/kg/dia ÷ 3 (máx. 3 mg/dia de 2 a 6 anos; 6 mg/dia de 6 a 12). Dá sono, como prometazina e hidroxizina." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Fexofenadina 6 mg/mL (≥ 6 meses), quase sem sedação: 6 meses–2 anos 2,5 mL 12/12 h; 2–11 anos 5 mL 12/12 h; > 11 anos 120 mg 1x/dia." },
    { fonte: "MDR", tipo: "concorda", texto: "Loratadina 5 mL/dia abaixo de 30 kg e 10 mL acima; dexclorfeniramina 0,2 mg/kg/dia de 8/8 h (≥ 2 anos); fexofenadina e desloratadina por faixa de idade; prometazina só IM e só a partir de 2 anos." },
    { fonte: "MDR", tipo: "diverge", texto: "O guia lista dexclorfeniramina com betametasona (Celestamine®) como anti-histamínico. Cada dose leva corticoide: evitar de rotina na urticária leve." },
    // PED-01-04 (MPP) — sulfas, tetraciclinas, nitroimidazóis, corticoides e anti-histamínicos
    { fonte: "MPP", tipo: "acrescenta", texto: "Cetirizina 1 mg/mL (≥ 2 anos), pouco sedativa: 2–6 anos 2,5 mL de 12/12 h; 6–12 anos 5 mL de 12/12 h; > 12 anos 10 mg 1x/dia. Levocetirizina gotas 5 mg/mL (20 gotas = 5 mg): 2–6 anos 5 gotas de 12/12 h; ≥ 6 anos 20 gotas (ou 1 cp de 5 mg) 1x/dia. Ritonavir aumenta o efeito da cetirizina." },
    { fonte: "MPP", tipo: "concorda", texto: "Hidroxizina: o manual usa 0,7 mg/kg 3x/dia (cerca de 2 mg/kg/dia), o topo da faixa do site. Dá sono e boca seca; soma sedação com outros depressores do SNC. Dexclorfeniramina e desloratadina por idade, como no site." },
    // PS-01-09 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "O guia lembra duas opções pouco sedativas que o site não tinha: bilastina (6–11 anos, 10 mg 1x/dia; 12 anos ou mais, 20 mg 1x/dia, em jejum) e ebastina xarope 1 mg/mL (2–5 anos 2,5 mL; 6–11 anos 5 mL; 12 anos ou mais 10 mL, 1x/dia)." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá desloratadina 2 mL de 6 meses a 2 anos. Pela bula, 2 mL é só até 11 meses; de 1 a 5 anos são 2,5 mL, como no site." },
  ],
  "p-impetigo": [
    { fonte: "GPP", tipo: "acrescenta", texto: "Alternativa tópica à mupirocina: ácido fusídico 2% creme 2–3x/dia por 5–7 dias." },
    { fonte: "GPP", tipo: "diverge", texto: "O guia inclui neomicina + bacitracina (Nebacetim®) para impetigo. Essa associação tem eficácia menor e causa dermatite de contato; as diretrizes preferem mupirocina ou ácido fusídico." },
    { fonte: "MDR", tipo: "diverge", texto: "O guia sugere ácido fusídico com betametasona (Verutex® B). No impetigo, o corticoide não ajuda e pode piorar a infecção: usar só o antibiótico tópico." },
    // PS-03-02 (GPP) — planos A/B/C, CAD, exantemas, queimadura e recém-nascido
    { fonte: "GPP", tipo: "diverge", texto: "O guia trata o impetigo crostoso como estreptocócico (penicilina benzatina, penicilina V ou amoxicilina isolada). Hoje o S. aureus é o agente mais comum nas duas formas: essas opções não o cobrem. Preferir tópico (lesões poucas) ou cefalexina 50 mg/kg/dia ÷ 4 por 7 dias, como no site." },
    // PED-01-03 (MPP) — cefalosporinas, carbapenêmicos, glicopeptídeos, aminoglicosídeos e macrolídeos
    { fonte: "MPP", tipo: "acrescenta", texto: "Celulite que precisa de internação: cefazolina EV (o manual usa 40–100 mg/kg/dia ÷ 3–4; usual 50–100 mg/kg/dia de 8/8 h, máx. 6 g/dia) ou oxacilina. Cefalosporina de 1ª geração não cobre MRSA. Cefadroxila 25–30 mg/kg/dia ÷ 2 no manual, como no site; a cefalexina não deve ser usada por via injetável (muita dor)." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Alergia a betalactâmico ou suspeita de MRSA comunitário: clindamicina. VO: o manual aceita 8–40 mg/kg/dia ÷ 3–4 (usual 20–30 mg/kg/dia; máx. 1,8 g/dia). EV (> 1 mês): 10–40 mg/kg/dia ÷ 3–4, sempre diluída, em 30–60 min, sem passar de 30 mg/min (bolus pode causar arritmia). Risco de diarreia por C. difficile." },
  ],
  "p-parasitose": [
    { fonte: "GPP", tipo: "acrescenta", texto: "A suspensão pediátrica de metronidazol é benzoilmetronidazol 40 mg/mL, que equivale a 25 mg/mL de metronidazol. O cálculo do site usava 40 mg/mL e dava volume menor que o devido; foi corrigido." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Nitazoxanida 20 mg/mL (≥ 1 ano): 7,5 mg/kg/dose VO 12/12 h por 3 dias (≈ 0,4 mL/kg/dose), após refeição. Cobre giárdia, criptosporídio e alguns helmintos; pode escurecer a urina." },
    { fonte: "MDR", tipo: "acrescenta", texto: "Mebendazol 100 mg (5 mL) de 12/12 h por 3 dias, a partir de 1 ano e sem depender do peso; repetir em 7–10 dias. Oxiúros: pamoato de pirvínio 10 mg/mL, 1 mL/kg em dose única, repetir em 2–3 semanas (tinge as fezes de vermelho)." },
    { fonte: "MDR", tipo: "concorda", texto: "Secnidazol 30 mg/kg (1 mL/kg da suspensão 30 mg/mL) em dose única, máx. 2 g." },
    // PED-02-01 — Guia Rápido de Medicamentos em Pediatria (MPP)
    { fonte: "MPP", tipo: "acrescenta", texto: "Albendazol (≥ 2 anos) por 3 dias, 400 mg/dia, também para Hymenolepis nana e larva migrans. Giardíase: 400 mg/dia por 5 dias é alternativa ao metronidazol. Opistorquíase: 800 mg/dia por 3 dias." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Benzoilmetronidazol 40 mg/mL em esquema fixo para giárdia: 1–5 anos 5 mL 12/12 h; 5–10 anos 5 mL 8/8 h, por 5 dias. Amebíase: 0,5 mL/kg 6/6 h (cerca de 50 mg/kg/dia de metronidazol), 5–7 dias se intestinal e até 10 dias se abscesso hepático." },
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "diverge", texto: "O hospital não usa albendazol abaixo de 2 anos e faz 400 mg/dia por 3 dias. O site segue a OMS: 200 mg de 1 a 2 anos. Metronidazol: a tabela usa 40 mg/kg/dia ÷ 8/8 h por 5–7 dias para ameba e giárdia; na giárdia, 15 mg/kg/dia já basta (site)." },
    { fonte: "HGWA", tipo: "acrescenta", texto: "Mebendazol (100 mg/5 mL ou cp 100 mg): 100 mg VO de 12/12 h por 3 dias, com novo ciclo após 7 dias. Opção ao albendazol para ascaris, ancilostomo e oxiúros (não trata giárdia)." },
    // PED-01-04 (MPP) — sulfas, tetraciclinas, nitroimidazóis, corticoides e anti-histamínicos
    { fonte: "MPP", tipo: "acrescenta", texto: "Tinidazol (≥ 3 anos): giardíase 50 mg/kg VO em dose única (máx. 2 g); amebíase intestinal 50 mg/kg/dia 1x/dia por 3 dias; abscesso hepático por 3–5 dias. Para o manual, é a 1ª escolha na disenteria amebiana e tolera melhor que o metronidazol. Os dois dão gosto metálico e reação com álcool." },
    { fonte: "MPP", tipo: "diverge", texto: "O manual ainda lista tiabendazol VO (50 mg/kg/dia ÷ 2, máx. 3 g/dia). Ele caiu em desuso pela toxicidade (enjoo, tontura) e saiu do mercado em vários países: estrongiloidíase se trata com ivermectina ou albendazol, e larva migrans com albendazol ou ivermectina. A pomada de tiabendazol ainda serve para larva migrans localizada." },
  ],
  "p-estomatite": [
    { fonte: "GPP", tipo: "acrescenta", texto: "Aftas: tópicos são só para alívio (ex.: pomada bucal com anestésico, 3x/dia por poucos dias). Benzidamina em bochecho só acima de 6 anos (precisa saber cuspir). O guia não indica triancinolona em orabase na criança." },
  ],
  "p-conjuntivite": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia lista colírios com corticoide (dexametasona com tobramicina, ciprofloxacino ou neomicina-polimixina). No PS pediátrico, evitar sem exame oftalmológico: o corticoide piora ceratite herpética e úlcera de córnea. O site usa colírio só de antibiótico." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Opção ao colírio de tobramicina: ciprofloxacino 0,3%, 1 gota de 4/4 h nos primeiros 2 dias e depois de 6/6 h até completar 7 dias." },
  ],
  "p-dermatite-fraldas": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia também usa mometasona creme na área da fralda. Na pele sob oclusão do lactente, preferir corticoide fraco (hidrocortisona 1%) por poucos dias; corticoide médio/potente ali absorve mais e afina a pele." },
  ],
  // PS-04-01 (PSZ 1ª ed.) — neurologia
  convulsao: [
    { fonte: "PSZ", tipo: "diverge", texto: "A 1ª edição do guia usa fenitoína 5–10 mg/kg e fenobarbital 10 mg/kg no estado de mal. São doses baixas: as diretrizes pedem fenitoína 20 mg/kg (até 1.500 mg) e fenobarbital 15–20 mg/kg, como o site. Diluir 2 ampolas de fenitoína em 40 mL (500 mg) não basta para a dose plena." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Tiopental no estado de mal refratário, já intubado: 2 frascos de 500 mg em 40 mL de SF (25 mg/mL), ataque de 100–250 mg EV e manutenção de 3–5 mg/kg/h. Entrou na prescrição do site." },
    // PS-01-02 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "concorda", texto: "A 2ª edição do guia já usa fenitoína 20 mg/kg (ex.: 6 ampolas em 250 mL de SF em 1 h para 68 kg), como o site. O fenobarbital continua em 10 mg/kg no guia; o site mantém 15–20 mg/kg." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dilui o propofol em SF a 1 mg/mL e usa manutenção de 5–10 mg/kg/h. Pela bula, o propofol se usa puro (10 mg/mL) ou diluído só em SG 5%, sem passar de 2 mg/mL. O site usa 2–10 mg/kg/h e começa baixo por causa da hipotensão." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Midazolam em BIC no estado de mal: 3 ampolas de 50 mg/10 mL em 120 mL de SF dão 150 mL a 1 mg/mL; assim o valor em mL/h é igual à dose em mg/h." },
    // PS-02-03 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia repete diazepam 10 mg EV a cada 3–5 min até 30 mg. As diretrizes param após 2 doses (20 mg): passar disso aumenta a depressão respiratória sem ganho; depois disso, ir para a 2ª linha, como no site." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Sem acesso venoso: midazolam 0,2 mg/kg (máx. 10 mg) IM ou pelo nariz, ou diazepam 20 mg via retal. Entraram na prescrição do site." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia faz fenitoína em dose fixa de 1.000 mg (20 mL em 250 mL de SF em 20–30 min). Em adulto de 70 kg isso dá cerca de 14 mg/kg, abaixo dos 20 mg/kg das diretrizes. O site calcula pelo peso (máx. 1.500 mg)." },
  ],
  vertigem: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia prescreve meclizina 50 mg 8/8 h (150 mg/dia). A bula vai até 100 mg/dia, divididos; o site mantém 25–50 mg/dia por poucos dias." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Benzodiazepínico em dose baixa também suprime o vestíbulo e pode ajudar na crise intensa, junto com antiemético. Usar só por 1–3 dias: atrasa a compensação e dá sono e queda em idoso." },
    // PS-02-03 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "A ampola EV de Dramin B6 DL tem 10 mL com 30 mg de dimenidrinato; a IM tem 50 mg em 1 mL. O site trazia 50 mg/10 mL e foi corrigido." },
  ],
  // Guia do Plantonista 2013 (MedResumos) — pediatria
  "p-tsv": [
    // PED-01-05 (MPP) — drogas da emergência pediátrica
    { fonte: "MPP", tipo: "concorda", texto: "Adenosina 0,1 mg/kg (máx. 6 mg) e depois 0,2 mg/kg (máx. 12 mg), em bolus rápido, como no site." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Cafeína e teofilina cortam o efeito da adenosina; dipiridamol aumenta (reduzir a dose). Cuidado no asmático: pode causar broncoespasmo." },
    { fonte: "MPP", tipo: "diverge", texto: "O manual cita amiodarona 5 mg/kg em 20–60 min, até 3 doses, mas a tabela a liga à parada. São dois usos: com pulso, corre em 20–60 min; sem pulso (FV/TV), vai em bolus. O uso com pulso entrou no site, com especialista." },
  ],
  "p-crupe": [
    { fonte: "MDR", tipo: "diverge", texto: "O guia cita dexametasona oral 2 mg/kg/dia. É erro de dose: no crupe, 0,15–0,6 mg/kg em dose única (máx. 10 mg), como no site. Elixir 0,1 mg/mL (0,5 mg/5 mL)." },
    // PED-01-05 (MPP) — drogas da emergência pediátrica
    { fonte: "MPP", tipo: "concorda", texto: "Dexametasona 0,15–0,6 mg/kg em dose única e adrenalina nebulizada 0,5 mL/kg (máx. 5 mL) no crupe moderado ou grave, como no site." },
  ],
  "p-escabiose": [
    { fonte: "MDR", tipo: "diverge", texto: "Ivermectina: o guia dá ½ comprimido de 15 a 30 kg e 1 comprimido de 30 a 45 kg. A bula sobe para 1 comprimido a partir de 25 kg e 1½ a partir de 36 kg (cerca de 200 mcg/kg), como no site." },
  ],
  // PS-02-01 — Prescrevendo (Ficha Verde): analgesia
  analgesia: [
    { fonte: "PRV", tipo: "acrescenta", texto: "Dor moderada no PS: o guia monta dipirona 1 g EV + dexametasona 10 mg EV + diclofenaco 75 mg IM. O corticoide é só dose única no PS, nunca na receita de casa. Dipirona EV pode ser diluída até 20 mL de AD." },
    { fonte: "PRV", tipo: "diverge", texto: "Na receita de alta, o guia usa tramadol 50 mg de 6/6 h só se dor intensa que não cedeu ao esquema inicial; o site usa 8/8 h por até 3 dias. Os dois ficam abaixo de 400 mg/dia; usar pelo menor tempo possível." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Alta para dor leve a moderada: dipirona 500 mg 1–2 cp 6/6 h se dor, e, se preciso, diclofenaco 50 mg 8/8 h por no máximo 5 dias." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "Outros AINE do guia, por até 5 dias: tenoxicam 20 mg 1x/dia (VO ou EV lento) e cetorolaco 10 mg sublingual até 8/8 h. Os 5 dias do cetorolaco contam junto com o que foi feito EV/IM." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia libera paracetamol + codeína 500/30 mg e paracetamol + tramadol 325/37,5 mg de 4/4 h; o site usa 6/6 h. De 4/4 h, somar o paracetamol de outras receitas (máx. 4 g/dia; 2–3 g em hepatopata ou etilista)." },
    // PS-04-04 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Opções VO de alta: naproxeno 500 mg 12/12 h ou cetoprofeno 150 mg de liberação prolongada 12/12 h por até 5 dias. No cetoprofeno, 300 mg/dia é o teto de bula e serve só para o início; depois, 150 mg 1x/dia. Um AINE por vez." },
    { fonte: "PSZ", tipo: "diverge", texto: "Morfina: o guia faz 4–5 mg EV de uma vez. O site titula 2–4 mg a cada 5–10 min, mais seguro em idoso ou em quem nunca usou opioide. Atenção: o guia escreve paracetamol \"750g\"; o certo é 750 mg." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia receita paracetamol 750 mg de 4/4 h: são 4,5 g/dia, acima do teto de 4 g. Com o comprimido de 750 mg, usar no máximo de 6/6 h (3 g/dia), como no site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Nalbufina 10 mg EV, diluída e lenta, é opção para dor moderada a forte; entrou na prescrição. Não misturar com morfina ou outro opioide forte: ela bloqueia parte do efeito e pode provocar abstinência em usuário crônico." },
  ],
  // PED-02-01 (MPP) — reanimação pediátrica
  "p-iot": [
    { fonte: "MPP", tipo: "acrescenta", texto: "Adrenalina por via endotraqueal (só se não houver acesso EV/IO): 0,1 mg/kg = 0,1 mL/kg da ampola 1 mg/mL, sem diluir na seringa, 10 vezes a dose EV. Depois, 3–5 mL de SF pelo tubo e 5 ventilações. Entrou na prescrição do site." },
    { fonte: "MPP", tipo: "concorda", texto: "Adrenalina EV/IO diluída (1 mL + 9 mL de SF, 0,1 mL/kg), amiodarona 5 mg/kg e atropina 0,02 mg/kg (mín. 0,1 mg; máx. 0,5 mg), como no site." },
    // PED-01-05 (MPP) — drogas da emergência pediátrica
    { fonte: "MPP", tipo: "diverge", texto: "O manual descreve a adrenalina 1:10.000 da parada como IM. Na parada ela é EV ou IO (0,1 mL/kg da diluída, a cada 3–5 min). A via IM, com a ampola pura, é só da anafilaxia." },
    { fonte: "MPP", tipo: "diverge", texto: "Atropina: na pré-medicação da intubação, o manual aceita até 1 mg por dose. O site limita a 0,5 mg na criança; 1 mg fica para o adolescente. Não é rotina: reservar para lactente ou risco de bradicardia, sobretudo com succinilcolina." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Midazolam sozinho seda mal para intubar e derruba a pressão: na criança em choque ou com broncoespasmo, preferir cetamina. Propofol e tiopental também causam hipotensão; evitar se instável." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Fentanil: injetar devagar (rigidez torácica em bolus rápido). Depois do tubo, manter 1–2 mcg/kg/h em bomba (neonato 0,5–1), associado a sedação. Não deixar a criança só com o bloqueador: paralisa, mas não seda." },
    { fonte: "MPP", tipo: "acrescenta", texto: "Rocurônio: a faixa do manual é 0,6–1,2 mg/kg; para sequência rápida, usar 1–1,2 mg/kg. A paralisia dura bem mais que a da succinilcolina." },
    { fonte: "MPP", tipo: "diverge", texto: "O manual indica lidocaína 1,5 mg/kg EV antes do tubo no trauma de crânio. O benefício não foi comprovado; o que protege o cérebro é evitar hipóxia e hipotensão. Uso opcional, nunca atrasando a intubação." },
  ],
  "p-desidratacao": [
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "acrescenta", texto: "A expansão de 20 mL/kg de SF 0,9% pode correr em 20–60 min conforme o quadro: mais rápido no choque, mais devagar em cardiopata ou desnutrido grave. Reavaliar após cada bolus." },
    { fonte: "HGWA", tipo: "diverge", texto: "Na hidratação de manutenção, o hospital acrescenta ao soro glicosado NaCl 20% (3,4 mEq/mL) para 3 mEq de Na e KCl 10% (1,34 mEq/mL) para 2–3 mEq de K a cada 100 mL do volume de Holliday-Segar, com teto de 2.000 mL/dia. Isso dá um soro hipotônico (≈ 30 mEq/L de Na). A AAP (2018) prefere soro isotônico (Na 130–154 mEq/L, com glicose e K) de 28 dias a 18 anos, pelo risco de hiponatremia. A calculadora do site não aplica teto: acima de ~45 kg, limitar em 2.000–2.400 mL/dia." },
    // PS-03-02 (GPP) — planos A/B/C, CAD, exantemas, queimadura e recém-nascido
    { fonte: "GPP", tipo: "acrescenta", texto: "Plano A: voltar na hora se piorar a diarreia, vomitar várias vezes, tiver muita sede, recusar comida, aparecer sangue nas fezes ou urinar menos; e também se não melhorar em 2 dias." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Plano B: lactente segue no peito; as demais crianças tomam só SRO até reidratar. Reavaliar com a mesma tabela durante a reidratação. Se seguir desidratada, gastróclise por sonda nasogástrica a 20–30 mL/kg/h (entrou no manejo); se piorar, Plano C." },
    { fonte: "GPP", tipo: "diverge", texto: "Após a fase rápida, o guia faz a manutenção com SG 5% + SF 0,9% na proporção 4:1 (com KCl 10% 2 mL a cada 100 mL) e soma reposição de perdas com SG 5% + SF 1:1, começando em 50 mL/kg/dia e ajustando às perdas. A solução 4:1 é hipotônica: a AAP prefere soro isotônico na manutenção (ver nota HGWA)." },
    { fonte: "GPP", tipo: "diverge", texto: "Disenteria com comprometimento do estado geral: o guia usa ciprofloxacino 15 mg/kg VO 12/12 h por 3 dias (esquema da OMS/Ministério) e, como alternativa, ceftriaxona 50–100 mg/kg IM 1x/dia por 2–5 dias. O site usa azitromicina ou ceftriaxona; as opções são aceitas. Sangue nas fezes após 48 h de antibiótico → internar." },
    { fonte: "GPP", tipo: "diverge", texto: "Outra parte do guia amplia o antibiótico empírico (diarreia > 7 dias, > 8 evacuações/dia ou febre > 38,5 °C) e cita sulfametoxazol-trimetoprima e tetraciclina. A resistência a esses dois é alta, e as diretrizes reservam antibiótico para disenteria com toxemia ou cólera grave, como o site." },
    { fonte: "GPP", tipo: "diverge", texto: "O guia lista loperamida a partir de 2 anos. A OMS e as sociedades de pediatria não indicam antidiarreico ou inibidor do peristaltismo na diarreia aguda da criança (risco de íleo e de esconder a perda de líquido); a bula proíbe abaixo de 2 anos." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Diarreia > 14 dias: internar se < 6 meses ou se houver desidratação; nos demais, investigar no ambulatório. Antiparasitário só em amebíase (trofozoítos com hemácias nas fezes ou falha do tratamento da Shigella) ou giardíase confirmada. Probiótico (ex.: Saccharomyces boulardii por 5 dias) é adjuvante opcional." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Racecadotrila 1,5 mg/kg/dose 3x/dia, a partir de 3 meses, pode encurtar a diarreia. É opcional e nunca substitui o soro oral e o zinco." },
    { fonte: "PSZ", tipo: "diverge", texto: "Azitromicina na disenteria: o guia faz 10 mg/kg no 1º dia e 5 mg/kg por mais 4 dias; o site mantém 10 mg/kg/dia por 3–5 dias. Ceftriaxona 50–100 mg/kg/dia: usar EV em < 3 meses e imunossuprimidos. Acima de 10 anos o guia imprime 500 a 100 mg/kg: é erro de digitação." },
  ],
  "p-bronquiolite": [
    // PED-03-01 — HGWA (tabela de diluição do Hosp. Waldemar Alcântara)
    { fonte: "HGWA", tipo: "acrescenta", texto: "Para fazer salina 3% à beira do leito: 2,8 mL de água destilada + 0,5 mL de NaCl 20%, nebulizar de 8/8 h. O hospital junta fenoterol (1 gota/3 kg, máx. 10) para evitar broncoespasmo pela solução hipertônica. Uso só em internados, como o site já orienta." },
  ],
  // PS-01-02 (PSZ 2ª ed.) — HAS, aorta, TEP, neurologia e asma
  "has-emerg": [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dilui o nitroprussiato em SF 0,9%. A bula do Nipride® pede SG 5%; o site mantém SG 5%, protegido da luz." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Com restrição de volume, pode-se usar 2 ampolas em 246 mL (400 mcg/mL), iniciando a 2–3 mL/h; a faixa de dose é a mesma (0,25–0,5 até 10 mcg/kg/min). Conferir a concentração antes de seguir a velocidade da prescrição." },
  ],
  "has-urg": [
    { fonte: "PSZ", tipo: "acrescenta", texto: "O guia lembra que a AHA desaconselha o termo urgência hipertensiva, porque leva a baixar a PA rápido demais. PA alta sem lesão de órgão-alvo não precisa ser corrigida no PS: tratar dor e ansiedade e, na maioria, só retomar ou ajustar o remédio de uso contínuo e encaminhar." },
  ],
  dissec: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Esmolol é a 1ª opção no guia porque baixa ao mesmo tempo FC e PA, com efeito curto. Chamar a cirurgia cardíaca ou vascular cedo: Stanford A (DeBakey I e II) é cirúrgica." },
  ],
  "tep-tvp": [
    { fonte: "PSZ", tipo: "acrescenta", texto: "O guia traz a profilaxia com enoxaparina 40 mg SC 1x/dia e o alvo de TTPa da heparina (1,5–2,3 vezes o normal); os dois entraram na prescrição do site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Alteplase no TEP: 100 mg em 2 h, mas sem passar de 1,5 mg/kg no paciente com menos de 65 kg. Estreptoquinase tem dois esquemas: 1.500.000 UI em 2 h, ou 250.000 UI em 30 min seguidas de 100.000 UI/h por 24 h." },
    // PS-04-02 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Dose plena de enoxaparina é pelo peso (1 mg/kg 12/12 h). A receita pronta de 2 seringas de 40 mg (80 mg) 12/12 h só acerta para quem pesa cerca de 80 kg. Na profilaxia do obeso grave (IMC ≥ 40), o guia lembra a opção de 0,5 mg/kg 1x/dia." },
  ],
  enxaqueca: [
    { fonte: "PSZ", tipo: "diverge", texto: "Clorpromazina: o guia faz 0,1 mg/kg EV em 3 min e depois 0,7 mg/kg em BIC em 30 min (até 3 vezes). Uma dose de 0,7 mg/kg (cerca de 50 mg em 70 kg) aumenta muito o risco de hipotensão; o site mantém 0,1 mg/kg repetível a cada 15 min (até 3 doses), com hidratação." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Outras opções do guia: cetorolaco 10–30 mg VO/EV; bromoprida 10 mg ou ondansetrona 4–8 mg se não puder usar metoclopramida. Hidratar bem: vômitos, gastroparesia e poliúria da fase inicial desidratam. Clorpromazina 4% em gotas (3–10 gotas até 6/6–8/8 h, só na dor) é opção que não leva a cefaleia por abuso de analgésico." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia reserva a dexametasona para crise com mais de 48 h (estado migranoso). O site a usa também para reduzir a volta da dor nas 72 h seguintes, como mostram estudos no PS; as duas condutas são aceitas." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Melhorou com a 1ª medida: alta com seguimento. Não melhorou: trocar de classe de remédio, pensar em causa secundária e, se preciso, internar." },
    // PS-02-03 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "Na dor refratária, o guia usa clorpromazina 10 mg IM (2 mL da ampola de 25 mg/5 mL); o site usa 25 mg IM ou 0,1 mg/kg EV. A dose menor causa menos hipotensão e sono." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia permite até 3 cp de rizatriptano 10 mg por dia (30 mg, bula americana). O site mantém 20 mg/dia (bula europeia), mais seguro. Sumatriptano 50 mg VO (máx. 200 mg/dia) e zolmitriptano 2,5 mg (máx. 4 cp/dia) são opções; sumatriptano entrou na receita." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Orientar repouso em quarto escuro e silencioso e compressa gelada na têmpora por 20 min. Na alta, ondansetrona 4 mg 8/8 h se náusea." },
  ],
  bell: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá aciclovir 400 mg de 4/4 h (pulando a dose da madrugada) por 10 dias a todos, com prednisona 1 mg/kg/dia por 7–10 dias. O antiviral sozinho não funciona e somado ao corticoide traz pouco ganho; o site o reserva para casos graves ou Ramsay Hunt." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Proteção do olho: colírio lubrificante de 1/1 a 2/2 h, pomada oftálmica (ex.: Epitegel®) à noite e tampão para dormir se o olho não fecha. Encaminhar para fisioterapia facial." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia faz prednisona 60 mg/dia por 5 dias e cai direto para 10 mg/dia por mais 5 dias, ou 60 mg/dia por 7 dias. O site segue os estudos: 60 mg por 5 dias e descida gradual (cerca de 10 mg a menos por dia). Os dois somam até 10 dias." },
    { fonte: "PRV", tipo: "concorda", texto: "Antiviral só no quadro grave e sempre junto com o corticoide: valaciclovir 1 g 8/8 h por 7 dias ou aciclovir 400 mg 5x/dia por 10 dias (ex.: 6, 10, 14, 18 e 22 h). O site trazia 7 dias para o aciclovir e foi corrigido para 10. Revisão da AAFP (2023) propõe oferecer a associação a todos, para reduzir sincinesia." },
  ],
  meningite: [
    { fonte: "PSZ", tipo: "diverge", texto: "Quimioprofilaxia: o guia coloca rifampicina 600 mg 1x/dia por 4 dias (criança 20 mg/kg) sob o meningococo. Esse é o esquema do Haemophilus. Para meningococo, o Ministério da Saúde usa 600 mg de 12/12 h por 2 dias (criança 10 mg/kg; < 1 mês 5 mg/kg), como o site. O esquema do Haemophilus entrou na prescrição." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Meningococo: profilaxia para contatos íntimos sem proteção (casa, escola, profissional de saúde sem EPI). 2ª linha: ceftriaxona 250 mg IM/EV dose única (< 12 anos: 125 mg); 3ª linha: ciprofloxacino 500 mg VO dose única." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Listeria nos extremos de idade: ampicilina 2 g 4/4 h por 14–21 dias. Pós-TCE aberto, neurocirurgia ou DVP: somar vancomicina 15–20 mg/kg (cobrir estafilococo). Encefalite herpética: aciclovir por 14–21 dias." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Neurossífilis: penicilina cristalina 4 milhões UI EV 4/4 h por 14 dias. Neurotuberculose: RIPE por 2 meses e RI depois (o guia fala em 7–11 meses; o Ministério da Saúde usa 10 meses, 12 no total), com dexametasona 0,4 mg/kg/dia reduzida 0,1 mg/kg/dia por semana e retirada em até 8 semanas." },
  ],
  asma: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Opção ao fenoterol na nebulização: salbutamol 5 mg (20 gotas da solução de 5 mg/mL) em 3–4 mL de SF a cada 20 min na 1ª hora. Corticoide de alta no guia: prednisolona 40 mg pela manhã por 5 dias." },
    // PS-04-02 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Na crise grave, o guia faz hidrocortisona 500 mg EV de ataque. A GINA usa 100–200 mg EV (ou corticoide VO equivalente); doses maiores não trazem ganho. O site usa 200–300 mg." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "A crise grave também pode ser tratada só com spray e espaçador: salbutamol 4–10 jatos + ipratrópio 4 jatos de 20/20 min na 1ª hora, de 1/1 h se o broncoespasmo seguir intenso e de 2/2 a 6/6 h após o controle. Conferir o frasco do ipratrópio: no Brasil o spray costuma ter 20 mcg/jato." },
    // PS-01-03 (PSZ 2ª ed.) — asma/DPOC, pneumonia, TB, pneumotórax, otorrino
    { fonte: "PSZ", tipo: "acrescenta", texto: "Com salbutamol em dose alta e repetida, monitorizar e dosar potássio: o beta-2 baixa o K⁺. Na crise grave, o guia lembra que essas doses podem ser ultrapassadas sob monitorização." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia escreve ipratrópio spray 2–3 jatos como 400–600 mcg. O spray vendido no Brasil tem 20 mcg/jato: 2–3 jatos dão só 40–60 mcg. Na crise, usar 4–8 jatos com espaçador ou a nebulização de 500 mcg." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "Na alta, o guia deixa salbutamol 8 jatos a cada 20 min se piorar e só manda manter o remédio de controle. Quem precisa dessa dose deve voltar ao PS. E ninguém deve sair só com salbutamol: a GINA pede corticoide inalatório para todos, de preferência budesonida + formoterol, como no site." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Forma prática do guia para o spray: começar com 4 jatos e somar 2 a cada etapa de 20 min se não melhorar (4, 6, 8), até 10; depois, 4–10 jatos de 1/1 h. Hidrocortisona 200 mg em 50 mL de SF, EV em 15 min, se não aceitar VO." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia só dá oxigênio com SpO₂ < 92%. O site usa alvo de 93–95% no adulto (GINA), sem buscar 100%." },
  ],
  // PS-02-02 (PRV) — alergia, celulite, CAD, hipoglicemia, cólica e constipação
  alergia: [
    { fonte: "PRV", tipo: "acrescenta", texto: "Anti-histamínico não sedante é a 1ª escolha: loratadina 10 mg, desloratadina 5 mg, fexofenadina 120 mg ou bilastina 20 mg, todos 1x/dia. Sedantes (prometazina 25 mg, dexclorfeniramina 2 mg, hidroxizina 25 mg) de 8/8 h, se o sono ou o prurido pedirem." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Quadro moderado no PS: prometazina 50 mg IM profundo (máx. 100 mg/dia) + hidrocortisona 200 mg EV em 15 min, ou metilprednisolona 125 mg EV em 30 min." },
    { fonte: "PRV", tipo: "diverge", texto: "Na alta do quadro moderado, o guia usa prednisona 20 mg 1x/dia por 5 dias (com loratadina 5 dias); o site usa 40 mg/dia por 5 dias. As duas doses são usadas; quadros mais extensos tendem a pedir a dose maior." },
    // PS-04-04 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia manda preferir a via EV no quadro disseminado e também evitar prometazina EV (risco de gangrena se extravasar). Fica a regra do site: prometazina só IM profunda; EV, usar o corticoide. Se o quadro disseminado vier com falta de ar, queda de pressão ou vômitos, é anafilaxia: adrenalina." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia chama a desloratadina de anti-histamínico que menos dá sono. Fexofenadina e bilastina sedam igual ou menos. Dose dobrada (ex.: loratadina 10 mg 2x/dia) é aceita se a dose comum falhar; avisar do sono." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia descreve a hidrocortisona como \"50 mg/2 mL\". No Brasil o frasco é de 100 ou 500 mg em pó: conferir o rótulo. Dose do site: 200 mg EV. Dexametasona IM/EV entrou como opção." },
  ],
  celulite: [
    { fonte: "PRV", tipo: "diverge", texto: "O guia usa cefalexina 500 mg 6/6 h; o site usa 1 g 6/6 h. A dose de 500 mg é a de bula e basta na maioria dos casos; 1 g serve para obesos ou quadros mais extensos." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Outras opções VO por 7 dias: amoxicilina + clavulanato 875/125 mg 12/12 h ou cefadroxila 500 mg 12/12 h. EV: ceftriaxona 1 g 12/12 h ou 2 g 1x/dia (boa para hospital-dia) e clindamicina 600 mg 8/8 h." },
    // PS-01-08 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia trata por 5–7 dias; o site usava 7–10. A IDSA aceita 5 dias se houver melhora clara e só estende quando a resposta é lenta. Na criança grave, o guia escreve ceftriaxona “50 a 100 mg 12/12 h”: falta o “/kg”. O certo é 50–100 mg/kg/dia (1x/dia ou dividido em 12/12 h; máx. 4 g/dia). Oxacilina 150–200 mg/kg/dia ÷ 6/6 h e clindamicina 40 mg/kg/dia ÷ 8/8 h." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Infecção profunda ou necrosante (fasciíte): desbridamento cirúrgico urgente e cobertura ampla. O guia usa vancomicina (ataque 25–30 mg/kg, depois 15–20 mg/kg 12/12 h; ajustar ao rim) ou linezolida 600 mg 12/12 h, somada a piperacilina + tazobactam 4,5 g 6/6 h ou meropeném 1 g 8/8 h, por 10–14 dias. O site acrescenta clindamicina para frear a toxina do estreptococo. Entrou na prescrição." },
  ],
  cad: [
    { fonte: "PRV", tipo: "acrescenta", texto: "Enquanto espera os exames: SF 0,9% 1.500 mL na 1ª hora, depois 500 mL/h, monitor e glicemia 1/1 h. Pedir gasometria, hemograma, PCR, Na/K/Cl, ureia e creatinina, urina e RX de tórax, e procurar o fator desencadeante." },
    { fonte: "PRV", tipo: "acrescenta", texto: "KCl prático: 10 mL de KCl 19,1% (ou 20 mL de KCl 10%) em cada 1 L de soro. Com K < 3,3, correr esse litro em 1 h antes da insulina; com K 3,3–5,0, junto com a insulina em 2 h; com K > 5,0, soro sem potássio." },
    { fonte: "PRV", tipo: "diverge", texto: "Faixas de potássio: o guia usa 3,3 e 5,0 mEq/L (corte antigo da ADA). O consenso internacional de 2024 segura a insulina com K < 3,5, e o site segue esse corte. Na dúvida, repor potássio antes de começar a insulina." },
    // PS-04-02 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Com K < 3,3, o guia repõe 10–30 mEq por litro de soro. O consenso de 2024 usa K < 3,5 como corte e conta por hora: 10 mEq/h, sem insulina até passar de 3,5 (é o que o site usa)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Saída da BIC: o guia aplica 10 U de insulina regular SC e desliga a bomba 1 h depois. Sem esquema prévio, começar basal-bolus com 0,2–0,5 U/kg/dia: metade NPH (2/3 de manhã, 1/3 à noite) e metade regular dividida nas 3 refeições." },
    // PS-01-05 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "concorda", texto: "A 2ª edição do guia já traz as faixas novas de potássio: repor abaixo de 5,0 e só acompanhar acima disso. O site foi atualizado para 3,5 e 5,0 (consenso internacional de 2024)." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia ainda libera insulina com K > 3,3 no início do capítulo, mas usa 3,5 na parte de reposição. Vale o corte mais seguro: não começar com K < 3,5." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia faz bolus de 0,1–0,15 UI/kg antes da bomba. Pelo consenso de 2024, a infusão de 0,1 UI/kg/h basta; o bolus de 0,1 UI/kg fica para quando a bomba vai demorar." },
    { fonte: "PSZ", tipo: "diverge", texto: "Volume: depois da 1ª hora, o guia faz 100 mL/kg em 48 h e troca para NaCl 0,45% se Na corrigido > 150. O consenso de 2024 corre 500–1.000 mL/h nas primeiras 2–4 h, aceita Ringer e deixa o 0,45% para quando a osmolaridade não cai." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia chama HGT de \"hemoglobina glicada\". É a glicemia capilar: é ela que manda reduzir a insulina e entrar com glicose." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Linha só para a insulina, em veia calibrosa. Sódio corrigido, exemplo: Na 132 com glicemia 300 → soma 3,2 = 135,2 mEq/L." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Saída da bomba na 2ª edição: insulina regular SC só 30 min antes de desligar. É pouco tempo; o consenso de 2024 sobrepõe a insulina SC 1–2 h antes (basal, se possível), como no site. No diabetes recém-descoberto, o guia usa só NPH 0,5–1 UI/kg/dia (2/3 de manhã, 1/3 às 21 h); o consenso de 2024 começa com 0,5–0,6 UI/kg/dia em basal-bolus (metade basal, metade nas refeições), com menos em idoso ou renal." },
  ],
  hiperglicemia: [
    { fonte: "PRV", tipo: "diverge", texto: "Para a hiperglicemia sem sintomas (descompensação crônica), o guia não recomenda insulina no PS: ajustar o tratamento de casa, reforçar adesão, orientar sinais de alarme de CAD/EHH e encaminhar para a atenção primária. O site traz escala de insulina SC; reservá-la para o paciente sintomático ou desidratado." },
    // PS-04-02 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "No paciente internado, a meta é glicemia de 140–180 mg/dL; começar insulina quando 2 medidas passam de 180. Insulina EV contínua fica para o paciente grave ou de difícil controle, com glicemia de 1/1 h: abaixo de 100, desligar; abaixo de 70, desligar e dar glicose 50%." },
    // PS-01-05 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Insulina em bomba (1 UI/mL) no guia: 2 mL/h se glicemia > 180, 4 mL/h se > 220, subir 2 mL/h se não cair e desligar abaixo de 100. Os degraus têm falhas (um corte sai como \"189\" e nada é dito entre 100 e 160). Preferir o protocolo do hospital, com glicemia de 1/1 h." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia só dá glicose 50% (40 mL) abaixo de 60 mg/dL. Hipoglicemia é < 70: já desligar a bomba e tratar." },
  ],
  hipoglicemia: [
    { fonte: "PRV", tipo: "acrescenta", texto: "Exemplos de 15 g de carboidrato: 1 colher de sopa rasa de açúcar ou mel, 150 mL de refrigerante comum ou de suco de laranja, ou 3 balas. Depois de reverter (> 70 mg/dL), oferecer um lanche." },
    { fonte: "PRV", tipo: "diverge", texto: "Hipoglicemia grave = glicemia < 54 mg/dL ou sem condição de engolir. O guia mantém SG 5% a 100 mL/h após a glicose 50%, com glicemia de 15/15 min; o site usa SG 10%, preferível quando a causa é sulfonilureia ou insulina de ação longa." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá glicose 50% 4 ampolas (40 mL = 20 g), igual ao site, mas glucagon 1–2 mg IM. A dose de bula no adulto é 1 mg; se não acordar em 15 min, repetir 1 vez e buscar acesso venoso. Tiamina: o guia aceita 100–300 mg." },
  ],
  "colica-abd": [
    { fonte: "PRV", tipo: "acrescenta", texto: "No PS, dá para dar separado: dipirona 1 g + escopolamina 20 mg EV (40 mg se cólica moderada/intensa), cada uma diluída em água destilada até 10–20 mL. Escopolamina: máximo de 100 mg/dia." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Alta para quem não pode usar dipirona: escopolamina 10 mg + paracetamol 500 mg (Buscoduo®) 1–2 cp 3x/dia por até 3 dias." },
  ],
  constipacao: [
    { fonte: "PRV", tipo: "acrescenta", texto: "Outras opções: psyllium 1–2 colheres de sopa em água 2x/dia (fibra, efeito em dias) e microenema de sorbitol (Minilax®) via retal. O guia usa lactulose 15 mL de 8/8 h na receita (faixa de 10–20 mL 3x/dia)." },
  ],
  // PS-03-02 (GPP) — condições sem notas anteriores
  "p-cad": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia começa a insulina com bolus de 0,1 U/kg EV. Na criança, o bolus aumenta o risco de edema cerebral e não é recomendado (ISPAD); o site usa só a infusão de 0,05–0,1 U/kg/h, 1 h após o início dos fluidos." },
    { fonte: "GPP", tipo: "diverge", texto: "Com glicemia de 200–250 mg/dL, o guia entra com SG 5% 5–10 mL/kg/h (máx. 250 mL/h) e corta a insulina pela metade. A ISPAD mantém a insulina até a acidose resolver e sobe a glicose do soro (até 10–12,5%) para segurar a glicemia; reduzir para 0,05 U/kg/h só se a glicemia cair rápido mesmo assim. O guia mira queda de 50–75 mg/dL por hora e dobra a infusão se a glicemia não cair." },
    { fonte: "GPP", tipo: "diverge", texto: "Potássio: o guia repõe 20–30 mEq/L com K de 3,3 a 5,2 e não repõe acima de 5,2 (checar a cada 2 h); com K < 3,3, repõe e adia a insulina. O site segue a ISPAD: 40 mEq/L no soro assim que K < 5,5 com diurese, e adia a insulina se K < 3." },
    { fonte: "GPP", tipo: "diverge", texto: "O guia repõe bicarbonato se pH < 6,9. A ISPAD não indica bicarbonato de rotina (pode piorar o edema cerebral): só em acidose grave com instabilidade cardiovascular ou hipercalemia grave, 1–2 mEq/kg em 60 min." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Saída da CAD: com acidose resolvida e criança comendo, aplicar a insulina SC antes da refeição e desligar a infusão 15–30 min depois (ultrarrápida) ou 1–2 h depois (regular). Dose diária inicial no diagnóstico novo: 0,3–0,5 U/kg/dia; na puberdade pode chegar a 1–1,5 U/kg/dia. Com NPH + regular (SUS): 2/3 da dose de manhã (70% NPH, 30% regular) e 1/3 à noite (50%/50%)." },
    // PS-01-05 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "A classificação de gravidade e o déficit por faixa (5%, 7% e 10%) entraram no site. Atenção: usar o peso para calcular o déficit e descontar o que já correu na expansão." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Sistema de duas bolsas: uma com glicose 10% e outra sem glicose, com os mesmos eletrólitos, correndo juntas. Muda-se a glicose só acertando a velocidade de cada uma, sem trocar o soro." },
    { fonte: "PSZ", tipo: "diverge", texto: "Potássio: o guia repõe antes da insulina se K < 3,5; o site segue a ISPAD (adiar se K < 3). Entre 3,5 e 5,5, os dois usam 40 mEq/L no soro. O corte do guia é mais cauteloso e também pode ser usado." },
    { fonte: "PSZ", tipo: "diverge", texto: "Fósforo: o guia repõe junto com o potássio, como fosfato de potássio. Não é obrigatório de rotina; pesa mais se fósforo muito baixo ou fraqueza. Vigiar o cálcio, que pode cair." },
  ],
  "p-sinusite": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia soma anti-histamínico e corticoide oral ao tratamento da rinossinusite. Na rinossinusite bacteriana aguda sem alergia, nenhum dos dois tem benefício comprovado. Lavagem nasal ajuda; corticoide nasal (budesonida ou mometasona) é opção, sobretudo se houver rinite alérgica associada." },
  ],
  "p-exantemas": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia indica aciclovir na varicela de forma geral, nas primeiras 24–48 h. Na criança saudável < 12 anos, o benefício é pequeno: as diretrizes reservam o aciclovir VO para > 12 anos, doença crônica de pele ou pulmão, uso de corticoide ou salicilato e caso secundário na mesma casa; imunossuprimido recebe EV." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Mononucleose: o rash após amoxicilina/ampicilina é muito comum e não significa alergia à penicilina. Corticoide só se obstrução de via aérea. Escarlatina trata como a faringite estreptocócica (ver essa condição)." },
    // PED-01-04 (MPP) — sulfas, tetraciclinas, nitroimidazóis, corticoides e anti-histamínicos
    { fonte: "MPP", tipo: "diverge", texto: "O manual diz que tetraciclina não se usa em criança (mancha dente e osso). Isso vale para tetraciclina comum e uso longo. A doxiciclina em curso curto (até 21 dias) não mancha os dentes e pode ser usada em qualquer idade quando é a droga certa. Na suspeita de febre maculosa (febre e exantema após contato com carrapato), começar doxiciclina logo, sem esperar exame: < 45 kg, 2,2 mg/kg VO/EV 12/12 h (máx. 100 mg por dose)." },
  ],
  "p-resfriado": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia monta receita de resfriado com antitussígeno (dropropizina), mucolítico (ambroxol, acebrofilina, bromelina), anti-histamínico de 1ª geração e descongestionante (fenilefrina). Em criança, esses remédios não encurtam o quadro e têm risco de sedação, agitação e arritmia: não usar < 2 anos e evitar < 6 anos. O site fica com lavagem nasal, antitérmico e mel (> 1 ano)." },
    { fonte: "GPP", tipo: "concorda", texto: "Mel e xaropes à base de mel são contraindicados abaixo de 1 ano (risco de botulismo)." },
    // PS-02-05 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia de adulto cita xarope com clobutinol (Hytós®). A Anvisa suspendeu venda e uso de todo produto com clobutinol em abril de 2026, por risco de arritmia grave. Perguntar se a família ainda tem o xarope em casa e orientar a não usar." },
  ],
  "p-queimadura": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia usa Parkland (4 mL × kg × % SCQ de Ringer lactato) também na criança. O ATLS 10ª ed. usa 3 mL × kg × % SCQ na criança e soma soro de manutenção com glicose em quem tem < 30 kg. Em ambos, metade nas primeiras 8 h contadas da queimadura e o volume é ajustado pela diurese (1 mL/kg/h na criança)." },
    { fonte: "GPP", tipo: "diverge", texto: "A regra de começar com 2.000 mL de Ringer rápido é de adulto. Na criança, antes de calcular, o ATLS começa com 125 mL/h (≤ 5 anos) ou 250 mL/h (6–13 anos). A cefalexina 500 mg 6/6 h e a cefalotina 1 g do guia também são doses de adulto; antibiótico só se houver infecção." },
    // PED-01-04 (MPP) — sulfas, tetraciclinas, nitroimidazóis, corticoides e anti-histamínicos
    { fonte: "MPP", tipo: "diverge", texto: "O manual chama a sulfadiazina de prata de padrão-ouro tópico na queimadura. Ela segue útil e barata, mas hoje não é mais vista assim: na queimadura superficial pode atrasar a cicatrização. Curativos não aderentes (com prata, hidrocoloide ou gaze com petrolato), trocados com menos frequência, são alternativa. Não usar abaixo de 2 meses." },
  ],
  "p-rn-sala-parto": [
    { fonte: "GPP", tipo: "diverge", texto: "O guia diz que a BCG é subcutânea. A BCG é intradérmica, na inserção inferior do deltoide direito, em RN com ≥ 2.000 g." },
    { fonte: "GPP", tipo: "diverge", texto: "Na VPP do prematuro < 34 semanas, o guia começa com O₂ a 40%. A SBP (2022) começa com 30% e titula pela oximetria; ≥ 34 semanas, ar ambiente (21%), como no guia." },
    { fonte: "GPP", tipo: "diverge", texto: "O guia usa adrenalina 0,01 mg/kg (teto de 0,3 mg). A SBP (2022) usa 0,02 mg/kg EV pela veia umbilical (faixa 0,01–0,03 mg/kg = 0,1–0,3 mL/kg da solução 0,1 mg/mL), repetível a cada 3–5 min, e 0,05–0,1 mg/kg uma única vez pela cânula enquanto não há acesso." },
    { fonte: "GPP", tipo: "acrescenta", texto: "Clampeamento do cordão: 1–3 min no RN a termo com boa vitalidade e 30–60 s no pré-termo. Se o RN não estiver bem (não respira, hipotônico), clampear logo e iniciar a reanimação." },
  ],
  // PS-04-02 (PSZ 1ª ed.) — otorrino, respiratório, gastro, endócrino e urinário
  "oma-adulto": [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Falha do tratamento = febre, otalgia ou otorreia que persistem 48–72 h após o início do antibiótico. Nesse caso, o guia troca para cefuroxima 500 mg 12/12 h por 10 dias. Somar lavagem nasal com SF 2–4x/dia e analgesia." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Outras opções do guia para alergia à penicilina: claritromicina 500 mg 12/12 h por 10 dias ou levofloxacino 750 mg 1x/dia por 5 dias (quinolona fica de reserva)." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá azitromicina 500 mg por 5 dias (2,5 g no total). Os esquemas usuais somam 1,5 g: 500 mg por 3 dias, ou 500 mg no 1º dia e 250 mg do 2º ao 5º. O site passou a escrever assim (também na DPOC e na pneumonia)." },
    // PS-01-03 (PSZ 2ª ed.) — asma/DPOC, pneumonia, TB, pneumotórax, otorrino
    { fonte: "PSZ", tipo: "acrescenta", texto: "Com critério de internação (mastoidite, toxemia), o guia usa ceftriaxona 1 g IM/EV 1x/dia. Ceftazidima, cefepima ou carbapenêmico só se houver suspeita de Pseudomonas (diabético, imunossuprimido, otite externa necrotizante). Doxiciclina 100 mg 12/12 h por 7 dias é mais uma opção oral para alérgicos." },
  ],
  sinusite: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia trata por 10 dias com amoxicilina + clavulanato. No adulto, 5–7 dias bastam (IDSA), como no site. Para alergia, o guia usa levofloxacino de 1ª linha; o site prefere doxiciclina e guarda a quinolona para a falha." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia soma prednisolona 40 mg por 5 dias. Corticoide oral não tem benefício consistente na rinossinusite aguda; se usar, só curto, na dor intensa ou com pólipos, e junto do tratamento principal." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Critério europeu (EPOS) para pensar em bactéria: 3 de 5 — secreção com cor alterada, dor local forte (muitas vezes de um lado), febre > 38 °C, PCR/VHS alta e piora depois de melhora. A budesonida do guia (32 mcg, 2 jatos por narina 12/12 h) dá a mesma dose diária do site." },
    // PS-01-03 (PSZ 2ª ed.) — asma/DPOC, pneumonia, TB, pneumotórax, otorrino
    { fonte: "PSZ", tipo: "acrescenta", texto: "Outras opções orais do guia: cefuroxima 500 mg 12/12 h por 7 dias (alergia não grave à penicilina) e clindamicina 300 mg 8/8 h. A clindamicina sozinha não cobre Haemophilus nem Moraxella: na falha, preferir doxiciclina ou levofloxacino." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia aceita amoxicilina 500 mg 8/8 h sozinha, por 7 dias. Serve para quadro leve, sem antibiótico recente nem comorbidade; nos demais, amoxicilina + clavulanato, como no site." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia lista levofloxacino 500 mg 1x/dia por 7 dias ao lado das penicilinas. O site usa 750 mg por 5 dias e só na falha ou na alergia: quinolona tem risco de lesão de tendão, neuropatia e aneurisma de aorta." },
  ],
  faringo: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia trata com amoxicilina + clavulanato 875/125 mg 12/12 h por 10 dias. O estreptococo do grupo A continua sensível à penicilina: amoxicilina sozinha basta (site); o clavulanato só soma diarreia e custo." },
    { fonte: "PSZ", tipo: "diverge", texto: "Corticoide: o guia usa prednisolona 60 mg por 3 dias; o site usa dexametasona 10 mg em dose única. Os dois aliviam a dor; uma dose costuma bastar." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "concorda", texto: "Penicilina benzatina 1.200.000 UI IM em dose única (600.000 UI até 27 kg) ou amoxicilina 500 mg 8/8 h por 10 dias, como no site." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Preparo da benzatina em pó: o guia usa 4 mL de AD por frasco de 1.200.000 UI. Conferir a bula do produto, pois há apresentação já pronta. Só IM profundo, nunca EV." },
  ],
  dpoc: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia mantém prednisolona 40 mg por 7 dias. A GOLD usa 5 dias (o estudo REDUCE mostrou que 5 dias equivalem a 14), como o site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Alta: broncodilatador de resgate (salbutamol) e, no guia, ipratrópio 2 jatos 6/6 h por 7 dias. Manutenção pela GOLD: grupo A, um broncodilatador; grupo B, LABA + LAMA (ex.: formoterol 12 mcg 12/12 h + tiotrópio 2,5 mcg 2 jatos 1x/dia). Entrou um bloco de alta no site. Com LAMA, suspender o ipratrópio." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Claritromicina 500 mg 12/12 h por 7 dias é outra opção oral do guia. Levofloxacino fica para quem tem risco de Pseudomonas, como no site." },
    // PS-01-03 (PSZ 2ª ed.) — asma/DPOC, pneumonia, TB, pneumotórax, otorrino
    { fonte: "PSZ", tipo: "diverge", texto: "O guia usa na DPOC os mesmos corticoides da asma grave (metilprednisolona 125 mg em bolus, depois 40–60 mg/dia; ou prednisona 40–80 mg/dia). A GOLD usa o equivalente a prednisona 40 mg/dia por 5 dias: dose maior não melhora o desfecho e dá mais hiperglicemia." },
    { fonte: "PSZ", tipo: "diverge", texto: "Na exacerbação grave, o guia faz ceftriaxona 1 g EV 12/12 h por 7–10 dias. O site usa 1–2 g 1x/dia (mesma dose diária, uma aplicação só) e, em geral, 5–7 dias bastam." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Com risco de Pseudomonas, além da piperacilina + tazobactam, o guia aceita cefepima 2 g 8/8 h, ceftazidima 2 g 8/8 h ou meropenem 1 g 8/8 h. A cefepima entrou na prescrição do site, com ajuste renal (o da piperacilina + tazobactam também)." },
  ],
  pac: [
    { fonte: "PSZ", tipo: "diverge", texto: "Com comorbidade, o guia associa amoxicilina + clavulanato a azitromicina 500 mg por 7 dias. No combinado, o macrolídeo precisa só de 3–5 dias (1,5 g no total). Sem comorbidade, amoxicilina 1 g 8/8 h basta; o clavulanato fica para quem tem comorbidade ou usou antibiótico há pouco." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia faz ceftriaxona 1 g EV 12/12 h e claritromicina EV por 7 dias. O site usa 1–2 g 1x/dia (mesma dose diária, uma aplicação só). Se o paciente estiver estável e sem febre, 5 dias costumam bastar." },
    { fonte: "PRV", tipo: "diverge", texto: "Sem comorbidade, o guia também aceita amoxicilina + clavulanato ou levofloxacino 750 mg por 5 dias. O site começa com amoxicilina 1 g 8/8 h e guarda a quinolona para alergia, comorbidade ou falha." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Na internação, outras opções do guia junto com o macrolídeo: cefotaxima 2 g EV 8/8 h ou ampicilina + sulbactam 3 g EV 6/6 h. Sozinho: levofloxacino 750 mg 1x/dia. Entraram na prescrição do site, menos a cefotaxima." },
  ],
  diarreia: [
    { fonte: "PSZ", tipo: "diverge", texto: "Na diarreia infecciosa, o guia soma ciprofloxacino 5 dias + metronidazol 7 dias para todos. O site só usa antibiótico na disenteria com febre ou toxemia (ciprofloxacino 3 dias ou azitromicina). Metronidazol só se suspeita de giárdia, ameba ou C. difficile." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "O guia dilui o soro de reidratação comercial em 500 mL; o envelope do SUS vai em 1 L. Seguir a embalagem: diluir errado deixa a solução concentrada demais. Suspender café, leite e remédios que soltam o intestino; probiótico encurta a diarreia em 1–2 dias." },
    // PS-02-03 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "Loperamida: 4 mg após a 1ª evacuação e 2 mg após cada nova, por até 2 dias (máx. 16 mg/dia). Não usar com sangue ou muco, febre, distensão, mais de 6–10 evacuações/dia ou estado geral ruim, nem em criança. Entrou na receita do site." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia diz que probiótico não tem eficácia comprovada em adultos, e as diretrizes atuais (ACG, AGA) não o recomendam de rotina. O site manteve o Saccharomyces só como opcional." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia dá ciprofloxacino 3 dias diante de qualquer sinal de disenteria (sangue/muco, febre ou distensão). O site reserva o antibiótico para disenteria com febre ou toxemia, pois a maioria melhora sozinha." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Suspeita ou confirmação de giárdia ou ameba: metronidazol 500 mg 8/8 h (5 dias na giardíase, 10 na amebíase). Na giardíase, dose única de tinidazol ou secnidazol 2 g também serve. Entrou na receita do site." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Racecadotrila: 100 mg de 8/8 ou 12/12 h, no máximo 400 mg/dia. Diferente da loperamida, não trava o intestino. O site limita a 7 dias." },
  ],
  hda: [
    { fonte: "PSZ", tipo: "diverge", texto: "Terlipressina: o guia faz 2 mg de ataque e depois 1 mg 4/4 h. O Baveno VII mantém 2 mg 4/4 h nas primeiras 48 h (1 mg se < 50 kg) e só depois reduz para 1 mg, como o site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Octreotide com ampola de 0,5 mg/mL: 1 ampola (500 mcg) em 250 mL de SF dá 2 mcg/mL; bolus de 50 mcg = 25 mL e manutenção de 50 mcg/h = 25 mL/h. Conferir a ampola (há de 0,1 mg/mL)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Profilaxia de PBE: outras opções do guia por 7 dias são ciprofloxacino 400 mg EV 12/12 h ou norfloxacino 400 mg VO 12/12 h; na cirrose avançada, a ceftriaxona é preferida. Lactulose 20–40 mL 12/12 h ajuda a prevenir encefalopatia no cirrótico que sangra. IBP pode parar após a EDA se não houver úlcera." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Na não varicosa, o guia faz só omeprazol 40 mg 12/12 h. O site começa com 80 mg em bolus e mantém 40 mg 12/12 h ou 8 mg/h, como nas diretrizes para úlcera de alto risco." },
    { fonte: "PSZ", tipo: "diverge", texto: "Na varicosa, o guia aceita endoscopia em 12–24 h; o Baveno VII pede em até 12 h, assim que o paciente estiver estável, como no site." },
  ],
  "encef-hep": [
    { fonte: "PSZ", tipo: "acrescenta", texto: "O guia usa metronidazol 400 mg 8/8 h ou rifaximina 550 mg 12/12 h por 14 dias. Metronidazol só por pouco tempo (uso longo causa neuropatia). Casos refratários: L-ornitina L-aspartato 5 g VO 1–2x/dia. Cabeceira elevada, curva térmica e sinais vitais 6/6 h." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Suspender o diurético durante a encefalopatia. Para prevenir no cirrótico com ascite, o guia usa lactulose 20 mL 8/8 h, com meta de 2–4 evacuações por dia. Passar disso desidrata e piora o quadro." },
  ],
  pancreatite: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia hidrata com SF 3 mL/kg/h por 8–12 h, mantém jejum por 48 h e estratifica por Ranson. O estudo WATERFALL (2022) mostrou que hidratação agressiva causa mais sobrecarga sem benefício: o site usa Ringer moderado (1,5 mL/kg/h) e dieta oral assim que tolerar. Ranson só fecha em 48 h; BISAP e falência orgânica ajudam antes." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Antibiótico só se infecção comprovada ou provável: o guia usa meropenem 1 g 8/8 h. Entrou na prescrição do site." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Com hipotensão, o guia corre 20–30 mL/kg de Ringer em 30 min. O site faz 10 mL/kg na hipovolemia e reavalia; volume maior fica para o choque, em etapas e com monitorização." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Morfina: 1 ampola de 10 mg + 10 mL de água destilada ≈ 1 mg/mL; o guia dá 4–5 mg 6/6 h. No idoso e no nefropata, começar com 2 mg. Se não conseguir comer, a via enteral (sonda) vem antes da nutrição parenteral, que o guia cita." },
  ],
  biliar: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia usa ciprofloxacino EV sozinho na colangite. A quinolona não cobre anaeróbios: o Tokyo Guidelines 2018 a associa a metronidazol. Duração: o guia faz 7–10 dias; o TG18 faz 4–7 dias depois de drenar a via biliar. Piperacilina + tazobactam é 4,5 g 6/6 h (o guia escreve 8/8 h)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Colangite grave (choque, confusão — pêntade de Reynolds): cefepima 2 g 8/8 h + metronidazol 500 mg 8/8 h, ou piperacilina + tazobactam, com drenagem biliar urgente. Balanço hídrico e sinais vitais seriados." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Colelitíase sem complicação: o guia dá alta com dipirona 1 g 6/6 h, escopolamina 10 mg 6/6 h, AINE por até 3 dias e antiemético. Entrou como receita de alta no site, com ibuprofeno de 8/8 h (o guia faz 6/6 h)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Colecistite: outra opção do guia é amoxicilina + clavulanato 1.000/200 mg EV em 100 mL de SF, de 8/8 h. Conferir a resistência local da E. coli." },
    { fonte: "PSZ", tipo: "diverge", texto: "Colecistite: o guia usa ceftriaxona 1 g/dia + metronidazol por 7–10 dias; o site usa 2 g/dia. No Tokyo Guidelines 2018, nos casos leves e moderados o antibiótico para até 24 h depois da colecistectomia; nos graves, 4–7 dias após controlar o foco." },
    { fonte: "PSZ", tipo: "diverge", texto: "Soro do jejum: o guia monta SG 5% 500 mL com NaCl 10% e KCl 10% (10 mL, ≈ 13 mEq) de 6/6 h. É hipotônico, dá cerca de 54 mEq de K por dia e o volume de NaCl está escrito de forma contraditória. Preferir Ringer ou SF com glicose; potássio só com exame e diurese conferidos." },
  ],
  dispepsia: [
    { fonte: "PSZ", tipo: "diverge", texto: "Na DRGE, o guia soma domperidona ou bromoprida 10 mg 8/8 h ao IBP. As diretrizes não recomendam procinético de rotina: não melhora o refluxo e traz risco de arritmia (domperidona) e de efeito extrapiramidal (bromoprida)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Tratamento empírico de 4–12 semanas; esomeprazol 20–40 mg é opção ao omeprazol. Medidas sem remédio (cabeceira elevada, não comer antes de deitar, perder peso, parar de fumar) entraram no manejo do site." },
    // PS-02-03 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "Dor em cólica no PS: o guia associa escopolamina + dipirona EV (1 ampola diluída) à bromoprida ou metoclopramida." },
    { fonte: "PRV", tipo: "diverge", texto: "Na alta, o guia junta ao omeprazol (1 mês) um procinético antes das refeições (domperidona 10 mg ou metoclopramida com dimeticona) se plenitude. Pode ajudar na plenitude pós-prandial, mas por poucos dias: domperidona alarga o QT e a metoclopramida causa efeito extrapiramidal." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Pirose: hidróxido de alumínio 10–15 mL em meio copo de água 1 h após as refeições ou hidróxido de magnésio 10–15 mL até 3x/dia. O alumínio prende o intestino e o magnésio solta; evitar os dois na doença renal avançada." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "H. pylori: o guia usa amoxicilina 1 g + claritromicina 500 mg + IBP 12/12 h por 14 dias, sem bismuto. No registro brasileiro esse esquema curou só 78%, pela resistência à claritromicina. O V Consenso Brasileiro (2026) pede bismuto junto ou vonoprazana no lugar do IBP; a ACG (2024) prefere o quádruplo com bismuto. O site traz esses esquemas." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Doença ulcerosa: o guia mantém IBP 40 mg (omeprazol, pantoprazol ou esomeprazol) em jejum por 8–12 semanas, mais tempo que na dispepsia simples. Entrou no manejo do site." },
  ],
  cistite: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia usa ciprofloxacino por 5 dias e levofloxacino 750 mg por 5 dias, doses e tempos de pielonefrite. Na cistite, poupar quinolonas; se precisar, 3 dias (ciprofloxacino 250–500 mg 12/12 h ou levofloxacino 250 mg 1x/dia). Nitrofurantoína: o guia faz 7 dias; 5 dias bastam." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Sulfametoxazol + trimetoprima 800/160 mg 12/12 h por 3 dias, se a resistência local for < 20%, entrou no site. Amoxicilina + clavulanato 500/125 mg 8/8 h é 2ª linha (menos eficaz)." },
    // PS-02-05 (PRV)
    { fonte: "PRV", tipo: "concorda", texto: "Nitrofurantoína 100 mg 6/6 h por 5 dias ou fosfomicina 3 g em dose única como primeiras opções, com fenazopiridina por até 2 dias. Igual ao site." },
    { fonte: "PRV", tipo: "diverge", texto: "O guia põe ciprofloxacino 500 mg 12/12 h por 3 dias ao lado das primeiras opções. O tempo está certo, mas a quinolona deve ficar para quando não houver outra saída: efeitos em tendão e nervo e aumento de resistência." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Alternativa do guia: amoxicilina + clavulanato 875/125 mg 12/12 h por 7 dias. É 2ª linha, útil quando nitrofurantoína e fosfomicina não servem ou a cultura orienta." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "concorda", texto: "A 2ª edição tirou as quinolonas da 1ª linha da cistite (efeitos adversos e resistência), como o site. Sulfametoxazol + trimetoprima 12/12 h por 3–5 dias e fosfomicina em dose única à noite, depois de urinar." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Nitrofurantoína na gestação: o guia libera até a 38ª semana. Perto do parto, evitar (risco de hemólise no recém-nascido); no 1º trimestre, usar só se não houver outra opção. Avisar que a fenazopiridina deixa a urina laranja." },
  ],
  "anemia-ferropriva": [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá sulfato ferroso 300 mg (60 mg de ferro) 3x/dia. Estudos de absorção mostram que 1 tomada ao dia ou em dias alternados aproveita o ferro igual ou melhor, com menos náusea e constipação; o site usa 1x/dia." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dilui 5–10 mL de Noripurum® EV em 250 mL de SF. A bula limita a diluição a 1 mL para 20 mL (até 100 mL para 100 mg; até 200 mL para 200 mg), por estabilidade; o tempo mínimo de 30 min para 200 mg vale nos dois." },
    // PS-01-05 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Carboximaltose férrica (Ferinject®) entrou na prescrição. O guia dilui em 100–250 mL e corre em 10–15 min. Pela bula: até 500 mg em no máximo 100 mL (6 min ou mais); de 500 a 1.000 mg em no máximo 250 mL (15 min ou mais)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Conta do ferro elementar: é 1/5 do peso do sulfato ferroso (300 mg = 60 mg). No guia, gotas têm 1 mg por gota e o xarope tem 5 mg/mL. Criança: 3–6 mg de ferro elementar/kg/dia. Conferir sempre o rótulo." },
  ],
    // PS-01-03 (PSZ 2ª ed.) — asma/DPOC, pneumonia, TB, pneumotórax, otorrino
  pneumotorax: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia faz midazolam 5 mg EV de início. Para sedar a drenagem, o site começa com 1–2 mg e repete conforme a resposta; em idoso ou hipotenso, doses menores." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia escreve escetamina 1 mL (5 mg) da ampola de 50 mg/mL, mas 1 mL dessa ampola tem 50 mg. Usar pelo peso: cetamina 0,25–0,5 mg/kg EV para analgesia (escetamina é cerca de 2x mais potente: metade da dose)." },
    { fonte: "PSZ", tipo: "concorda", texto: "Cefazolina 2 g EV antes da drenagem no trauma e analgesia com dipirona, cetoprofeno e tramadol, como no site." },
  ],
  epistaxe: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia manda suspender anticoagulante e antiplaquetário. As diretrizes (AAO-HNS 2020) não suspendem de rotina: primeiro compressão, vasoconstritor e tampão; parar ou reverter só no sangramento grave ou que não cede, pesando o risco de trombose." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Compressão por 15 min seguidos, sentado e com a cabeça para frente; gelo no dorso do nariz é medida auxiliar." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Ácido tranexâmico: o guia cita 500 mg VO 8/8 h ou 15–20 mg/kg EV 6/6–8/8 h e admite que o uso é discutível. No estudo NoPAC (2021), a forma tópica não reduziu a necessidade de tampão. Tratar como auxiliar, sem atrasar o tamponamento, e não usar com trombose recente." },
    { fonte: "PSZ", tipo: "diverge", texto: "Tampão por mais de 72 h: o guia dá amoxicilina + clavulanato 875/125 mg 12/12 h enquanto ele ficar. A AAO-HNS (2020) não recomenda antibiótico de rotina: reservar para imunossuprimido, risco de endocardite ou tampão prolongado. O melhor é tirar em até 5 dias." },
  ],
  // PS-02-03 (PRV) — gastro, AVC, cefaleia, convulsão e olhos
  nausea: [
    { fonte: "PRV", tipo: "acrescenta", texto: "Metoclopramida em 50 mL de SF correndo em 15 min dá menos acatisia que o bolus rápido. Bromoprida diluída em 18 mL de AD em 3–5 min; ondansetrona 4 mg EV em 2–5 min (8 mg em 50 mL de SF em 15 min)." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Outra opção: dimenidrinato. EV com a ampola DL (30 mg/10 mL) + 10 mL de SF em 2 min; VO 1–2 cp de 50 mg 6/6 h. Dá sono: cuidado em idoso e ao dirigir." },
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Domperidona 10 mg 8/8 h aparece como 1ª opção VO no guia. É útil por não dar sono, mas alarga o QT: no máximo 30 mg/dia e cerca de 1 semana (EMA). Não usar em cardiopata, hepatopata, com QT longo ou junto de azol, claritromicina ou amiodarona." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Vômito por quimioterapia: o guia prefere ondansetrona e soma dexametasona 10 mg EV na admissão. Entrou na prescrição do site." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dilui o dimenidrinato EV em água destilada; a bula manda 10 mL de SF 0,9% em pelo menos 2 min. O site segue a bula." },
  ],
  avc: [
    { fonte: "PRV", tipo: "acrescenta", texto: "PA > 185/110 antes de trombolisar: metoprolol 5 mg EV (repetir a cada 10 min, máx. 20 mg), nitroprussiato em BIC (50 mg em 250 mL de SG 5%, 5–10 mL/h, máx. 45 mL/h) ou hidralazina 5 mg EV a cada 15 min até 3 vezes. Esmolol em bolus + BIC é outra opção. Entrou na prescrição do site." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Suporte na 1ª hora: dieta zero, monitor, PA a cada 15 min, O₂ se SpO₂ < 95%, dipirona se febre, glicemia alvo 140–180 (insulina regular SC em escala se ≥ 180; glicose 50% 20 mL se ≤ 70). Alteplase em acesso exclusivo no braço; em 70 kg: 6,3 mL em bolus + 56,7 mL em 1 h." },
    { fonte: "PRV", tipo: "diverge", texto: "Sem trombólise, o guia usa sinvastatina 40 mg. O site prefere estatina de alta potência (atorvastatina 40–80 mg), como pedem as diretrizes de prevenção secundária do AVC." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Sem trombólise: dieta zero até testar a deglutição e enoxaparina 40 mg SC 1x/dia para prevenir TVP no acamado. Anti-hipertensivo só se PA > 220/120 nas primeiras 48 h. Enoxaparina entrou na prescrição do site." },
  ],
  conjuntivite: [
    { fonte: "PRV", tipo: "diverge", texto: "Bacteriana: o guia usa tobramicina ou ofloxacino 1 gota 6/6 h por 7 dias; o site usa tobramicina de 4/4 h. As duas frequências estão na bula. Ofloxacino entrou como opção." },
    { fonte: "PRV", tipo: "concorda", texto: "Viral: lubrificante (carmelose) guardado na geladeira, compressa gelada 15 min 4x/dia e lavar os olhos com SF gelado." },
    // PS-04-04 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Moxifloxacino 0,5%: o guia usa de 4/4 h por 7–14 dias; a bula é 1 gota 3x/dia por 7 dias, como no site. Gatifloxacino 0,3% é outra opção: de 2/2 h acordado (até 8x/dia) nos 2 primeiros dias e até 4x/dia do 3º ao 7º." },
    { fonte: "PSZ", tipo: "diverge", texto: "Na pseudomembrana, o guia acrescenta dexametasona colírio 6/6 h por 5 dias. O site não libera corticoide sem oftalmologista: piora ceratite herpética e úlcera de córnea. Encaminhar no mesmo dia." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Viral: hialuronato de sódio 0,1%, 1 gota de 4/4 h, é alternativa à carmelose. Compressa gelada 10 min de 6/6 h." },
    // PS-01-08 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Bacteriana: o guia usa ciprofloxacino 0,3% colírio, 1–2 gotas de 2/2 h acordado nos 2 primeiros dias e de 4/4 h por mais 5 dias. Entrou como opção. O guia também proíbe corticoide tópico, como o site." },
  ],
  // PS-04-03 (PSZ 1ª ed.) — genitourinário, lombalgia, psiquiatria e eletrólitos
  pielo: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia usa levofloxacino 500 mg e cefepima 1 g 12/12 h por 10–14 dias. Hoje a pielonefrite pede levofloxacino 750 mg 1x/dia (5–7 dias) e, na sepse, cefepima 2 g. Quinolona bem indicada resolve em 5–7 dias. O site também usava 10–14 dias para os betalactâmicos e passou a 7 dias se há boa resposta (IDSA 2025)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Pielonefrite com sepse: o guia lista piperacilina + tazobactam, cefepima ou meropeném. Cefepima e meropeném entraram na prescrição de internação do site; meropeném fica para ESBL ou choque. Prescrever também hidratação, antitérmico e antiemético." },
    // PS-02-05 (PRV)
    { fonte: "PRV", tipo: "concorda", texto: "Ceftriaxona 1 g/dia por 7 dias ou quinolona por 7 dias. A diretriz americana de 2025 vai na mesma linha: 7 dias para quem melhora, 5–7 com quinolona. O site usava 10–14 dias na internação e foi atualizado." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Outras opções do guia, que entraram ou valem conforme a cultura: levofloxacino 750 mg VO 1x/dia por 7 dias e ciprofloxacino 400 mg EV 12/12 h. A ceftriaxona também pode ser feita IM, útil sem acesso venoso." },
    { fonte: "PRV", tipo: "diverge", texto: "Cuidado: o modelo de receita do guia pede ciprofloxacino 500 mg por 7 dias sem escrever o intervalo. O certo é de 12/12 h (14 comprimidos)." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Na 2ª edição o levofloxacino VO subiu para 750 mg por 7 dias, mas o EV segue 500 mg/dia; na pielonefrite, usar 750 mg nas duas vias. Ciprofloxacino VO segue por 10 dias e os EV por 10–14 dias; o site usa 7 dias se boa resposta (IDSA 2025). Piperacilina + tazobactam 8/8 h só em infusão estendida (4 h); em bolus, 6/6 h, como no site." },
  ],
  candidiase: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia faz miconazol 2% por 14 dias e itraconazol 200 mg em dose única. O protocolo do Ministério da Saúde usa miconazol por 7 dias e itraconazol 200 mg 12/12 h por 1 dia (400 mg no total). O site segue o Ministério." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Clotrimazol creme vaginal 1% (5 g à noite por 6–7 dias) é outra opção tópica e entrou na prescrição do site." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "concorda", texto: "A 2ª edição passou a usar miconazol por 7 dias e itraconazol 200 mg 12/12 h por 1 dia, como o site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Recorrente: fluconazol 150 mg nos dias 1, 4 e 7 e depois 1x/semana por 6 meses. Candida não-albicans ou resistente: ácido bórico 600 mg vaginal por 14 noites (o guia mantém 2–3x/semana por 6 meses); nunca na gestante, que usa nistatina, miconazol ou clotrimazol. Entrou na prescrição do site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Outras opções tópicas do guia: nistatina creme por 14 dias, butoconazol 2% dose única e terconazol 0,8% por 3 dias (os dois últimos são difíceis de achar no Brasil). Orientar roupa íntima de algodão e evitar duchas." },
  ],
  vaginose: [
    { fonte: "PSZ", tipo: "diverge", texto: "Tricomoníase: o guia põe 2 g em dose única e 7 dias lado a lado. Na mulher, 500 mg 12/12 h por 7 dias cura mais (CDC 2021); a dose única fica para o homem ou quando a adesão é duvidosa. O site passou a separar os dois." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Vaginose: clindamicina 300 mg VO 12/12 h por 7 dias é opção ao metronidazol e entrou no site. Na recorrência, o guia estende o metronidazol para 10–14 dias; outra saída é o gel vaginal 2x/semana por 4–6 meses." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Metronidazol 2 g na lactante: o guia manda parar de amamentar 12 h antes da dose. O certo é suspender por 12–24 h depois da dose (CDC 2021), tirando e descartando o leite." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Tricomoníase em dose única, outras opções: tinidazol 2 g (4 cp de 500 mg; a receita do guia pede só 1 cp) ou secnidazol 2 g. Nenhum dos dois na gestante. Com 250 mg de metronidazol, a dose única de 2 g são 8 cp." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Vaginose citolítica (excesso de lactobacilos, pH ácido; parece candidíase, mas não melhora com antifúngico): o guia faz banho de assento com 1–2 colheres de sopa de bicarbonato de sódio em 1–2 L de água, 3x/dia por 7 dias. Sem antibiótico nem antifúngico." },
  ],
  uretrite: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Uretrite sem gonococo (Gram sem diplococos ou NAAT negativo para gonococo): tratar só clamídia/micoplasma, com azitromicina 1 g dose única ou doxiciclina 100 mg 12/12 h por 7 dias, sem ceftriaxona. Doxiciclina é a preferida na clamídia." },
  ],
  "colica-renal": [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia limita a tansulosina a 10 dias e diz que ela funciona melhor em cálculos até 4–5 mm. O benefício maior é nos cálculos distais de 5–10 mm (os menores costumam sair sozinhos); dar até 4 semanas. Nifedipino, também citado, ajuda menos que a tansulosina." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Cálculo > 10 mm raramente sai sozinho: encaminhar ao urologista. Orientar retorno se febre, vômitos que impedem a via oral ou dor que não cede. Ondansetrona EV se vômitos entrou na prescrição." },
    // PS-02-05 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "Além do cetoprofeno, o guia oferece cetorolaco 15–30 mg EV ou diclofenaco 75 mg IM. Os dois entraram na prescrição. Escolher um AINE só, sempre junto com a dipirona." },
    { fonte: "PRV", tipo: "diverge", texto: "Se a dor não cede, o guia dá morfina 2–5 mg EV; o site titula 2–4 mg e repete a cada 5–10 min. O guia não fala de tansulosina nem dos sinais que pedem o urologista: ver o manejo do site." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "concorda", texto: "A 2ª edição passou a dar tansulosina por até 6 semanas (a 1ª limitava a 10 dias); o site usa até 4 semanas. Cálculo > 10 mm vai para procedimento." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Antiemético alternativo do guia: bromoprida 10–20 mg EV ou IM. Morfina: 1 ampola em 10 mL e dar 4–5 mg EV; o site prefere 2–4 mg e repetir conforme a dor." },
  ],
  lombalgia: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia usa ciclobenzaprina 10 mg 12/12 h. A dose de 5 mg alivia igual e dá menos sono; o site mantém 5 mg à noite. O guia também lista Torsilax® (diclofenaco + carisoprodol + paracetamol + cafeína) até 8/8 h por 7 dias: são 4 drogas, com risco de somar AINE ou paracetamol de outras receitas." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia usa ciclobenzaprina 5 mg 8/8 h por até 5 dias. É a dose de bula, mas dá sono de dia; o site prefere 1 cp à noite e sobe para 8/8 h só se for bem tolerada e a pessoa não dirigir nem operar máquina." },
    { fonte: "PRV", tipo: "diverge", texto: "Na dor refratária, o guia usa tramadol ou codeína. O estudo OPAL (Lancet 2023) testou oxicodona por até 6 semanas na dor lombar e cervical aguda: igual ao placebo e com mais constipação. Opioide só como resgate no PS ou por pouquíssimos dias." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Esquema do guia no PS: dipirona 1 g EV + diclofenaco 75 mg IM + tiocolchicosídeo 4 mg IM. Serve quando não há acesso ou bomba para o cetoprofeno EV. Usar um AINE só: não somar diclofenaco e cetoprofeno. O tiocolchicosídeo entrou na prescrição do site." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Combinados com carisoprodol (Tandene®, Trimusk®, Torsilax®, Mioflex A®): o guia usa 1 cp 12/12 h por até 7 dias. Cada comprimido já leva diclofenaco 50 mg e paracetamol 300 mg: não receitar junto com outro AINE." },
    { fonte: "PRV", tipo: "concorda", texto: "Repouso absoluto é contraindicado. Calor local por 20 min, 4x/dia, e correção de postura e ergonomia." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia receita cetoprofeno 150 mg de 12/12 h. O comprimido de 150 mg é de liberação prolongada e se toma 1x/dia (como na cólica renal do site); de 12/12 h, usar o de 100 mg." },
    { fonte: "PSZ", tipo: "diverge", texto: "Doses pediátricas do guia: cetoprofeno EV 1 mg/kg (1–6 anos) ou 25 mg (7–11 anos) 8/8 h e tramadol 1 mg/kg 6/6 h. A bula do cetoprofeno injetável é só para adultos, e a FDA contraindica tramadol abaixo de 12 anos (depressão respiratória). Na criança, preferir dipirona, paracetamol ou ibuprofeno VO." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Regra do guia para dor de coluna, torcicolo e entorse: 1 analgésico EV + 1 AINE; opioide só se a dor persistir, sempre infundido devagar para não dar náusea e vômito. Preferir EV a IM; diclofenaco IM só no glúteo, nunca no braço." },
  ],
  acatisia: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia deixa o propranolol para quando o benzodiazepínico falha. Na acatisia, o propranolol em dose baixa (10–20 mg 2–3x/dia, máx. 60 mg/dia) costuma ser a 1ª escolha; evitar em asma e DPOC. Mirtazapina 15 mg à noite é outra opção e entrou no site." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "concorda", texto: "Na 2ª edição, o guia passa o propranolol a 1ª linha (10 mg 2x/dia), como o site. Ele titula até 40–120 mg/dia; o site para em 60 mg/dia, suficiente na maioria. Em qualquer dose, medir PA e FC deitado e em pé." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Se o propranolol for contraindicado ou não bastar: clonazepam 0,5–1 mg VO 12/12 h (ou lorazepam 0,5 mg 12/12 h) por poucos dias, com retirada planejada. Biperideno 2 mg IM e depois 2 mg VO 2–3x/dia, por pouco tempo, se houver parkinsonismo ou distonia junto. O clonazepam entrou na prescrição." },
  ],
  psicose: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia põe o haloperidol sob \"antipsicóticos atípicos\": ele é típico (1ª geração). Também cita risperidona até 16 mg/dia; na prática, acima de 6–8 mg/dia só aumenta efeito colateral." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Olanzapina 10 mg VO (até 20 mg/dia) é opção se intolerância ao haloperidol ou efeito extrapiramidal; entrou na prescrição do site." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Fazer ECG antes do haloperidol e evitar se QTc > 500 ms. As doses baixas do guia para o quadro misto ou hiperativo (haloperidol 0,5 mg, quetiapina 25 mg, risperidona 0,5 mg à noite) servem ao idoso confuso: ver Delirium." },
  ],
  agitacao: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "O guia associa haloperidol 1–4 mg IM com midazolam 7,5 mg IM no paciente que não aceita abordagem verbal; a prometazina pode ser repetida a cada 30 min até 3 vezes. Associação válida, mas exige oxímetro e observação." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia usa clorpromazina 25 mg VO a cada 30 min no paciente que aceita via oral. Ela derruba a pressão e baixa o limiar de convulsão; o site prefere risperidona ou haloperidol VO, com ou sem benzodiazepínico." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia repete haloperidol 5 mg IM a cada 30 min até 15–30 mg/dia. O site para em 15–20 mg/dia: acima disso aumentam distonia e QT longo, sem sedar mais. Se 2 doses falharem, trocar a estratégia (midazolam) e rever causa orgânica." },
    { fonte: "PRV", tipo: "concorda", texto: "Haloperidol 5 mg + prometazina 50 mg IM é o esquema de escolha; a prometazina entra em dose única. Fazer ECG assim que der e vigiar pressão e sedação." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Tempo para agir por via oral, segundo o guia: risperidona e diazepam em até 1 h; lorazepam em até 2 h; clonazepam em 1–3 h; olanzapina VO em 4–6 h. Na agitação intensa, a olanzapina VO é lenta demais: preferir IM. Midazolam repetido exige oxímetro e sinais vitais seguidos." },
  ],
  abstinencia: [
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "diverge", texto: "O guia limita o diazepam a 40 mg/dia VO e 20 mg/dia EV, e o lorazepam a 10 mg/dia. Na abstinência grave ou no delirium tremens isso pode ser pouco: a ASAM não fixa teto e guia a dose pelos sintomas. O site segue a CIWA-Ar, com monitor, oxímetro e material de via aérea à mão. Precisou de muito? UTI." },
    { fonte: "PRV", tipo: "acrescenta", texto: "O esquema do guia não cita tiamina. Ela é obrigatória: dar antes da glicose a todo paciente em abstinência, como no site." },
    { fonte: "PRV", tipo: "concorda", texto: "Abstinência moderada: diazepam 10 mg VO ou lorazepam 2 mg VO de 1/1 h até melhorar. Grave: diazepam 10–20 mg EV, repetindo a cada 10 min. EV lento (máx. 5 mg/min)." },
    // PS-01-09 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Refratário a doses altas de benzodiazepínico: o guia usa fenobarbital 130 mg EV diluído em 100 mL de SF, ou propofol 1 mg/kg EV lento. O fenobarbital entrou na prescrição. Propofol só com via aérea garantida, em UTI." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dilui o diazepam em 8 mL de água destilada e faz 5 mg EV. O diazepam precipita em pouca água: fazer puro e lento (ver Cocaína). Midazolam 2 mg IM e lorazepam 2 mg VO (hepatopata) são opções válidas." },
  ],
  ansiedade: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia começa com clonazepam 2 mg VO. No PS basta 0,5–1 mg, como no site; doses altas sedam demais, sobretudo em idoso. Lorazepam 0,5–2 mg é opção no idoso e no hepatopata." },
    // PS-02-04 (PRV)
    { fonte: "PRV", tipo: "acrescenta", texto: "Doses do guia, menores e suficientes na maioria: clonazepam 0,25–0,5 mg (3 a 5 gotas), alprazolam 0,25–0,5 mg ou diazepam 5 mg, VO, dose única. O alprazolam age rápido, mas tem mais rebote e dependência: não mandar para casa." },
  ],
  hipercalemia: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "O guia faz a solução polarizante com 10 UI de insulina regular em 100 mL de glicose 50% ou 500 mL de glicose 10%, em 1 h, e repete até de 4/4 h. Furosemida 0,5–1 mg/kg EV. Diálise se refratária ou com indicação dialítica." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá ciclossilicato de zircônio (Lokelma®) 5 g 1x/dia, que é a dose de manutenção. Para baixar o potássio na crise, a bula usa 10 g VO 8/8 h por até 48–72 h, depois 5 g/dia. Entrou na prescrição." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Beta-2 alternativo: salbutamol 5 mg/mL, 40 gotas (10 mg) em 3–5 mL de SF por nebulização, repetível a cada 4 h. Taquicardia é o efeito mais comum." },
  ],
  hipocalemia: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dilui 2 ampolas de KCl 10% (cerca de 27 mEq) em 500 mL e corre em 2–3 h na veia periférica: dá ~54 mEq/L e até 13 mEq/h. O site mantém o limite periférico de 40 mEq/L e 10 mEq/h, que irrita menos a veia e é mais seguro sem monitor." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia chama de leve todo K > 3,0 e trata VO; o site usa VO até 2,5 se não houver sintomas nem ECG alterado. Os dois concordam em ir para EV com sintomas, arritmia ou K muito baixo." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia escreve que o comprimido de KCl 600 mg tem 6 mEq. São 8 mEq por comprimido, como no site; usar 8 mEq na conta da reposição." },
  ],
  hiponatremia: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia aceita subir o sódio 8–12 mEq/L em 24 h na salina 3% contínua. O site usa no máximo 8–10 (8 em alto risco de desmielinização: etilismo, desnutrição, hipocalemia, cirrose). Na conta da água corporal, o guia usa 0,6 (homem), 0,5 (mulher e homem idoso) e 0,45 (mulher idosa)." },
  ],
  "calcio-mg": [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia escreve pamidronato 60–90 mg EV a cada 4 horas. O correto é infundir em 2–4 h, dose única (pode repetir só após 7 dias), como no site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Torsades de pointes: sulfato de magnésio 2 g (20 mL a 10%) em 100 mL de SG 5% EV em 2–5 min, repetível. Tetania/convulsão: mesmo ataque e manutenção de 4 g em 500 mL em 12–24 h. Teto de ~6 g/dia (3 g se ClCr < 30) e corrigir fósforo alto antes do cálcio entraram no manejo." },
    // PS-04-04 (PSZ 1ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Hipermagnesemia ganhou prescrição própria: gluconato de cálcio 10%, furosemida 0,5–1 mg/kg e diálise se refratária." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia corre o gluconato de cálcio em 3–5 min. O site usa 5–10 min com monitor: rápido demais causa bradicardia e queda de pressão. Em PCR ou parada iminente, pode ser mais rápido." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Hipocalcemia sintomática: o guia corre a 1ª ampola de gluconato em 1 h. O site faz 10–20 mL em 10–20 min (tetania, convulsão, QT longo) e deixa a infusão lenta para a manutenção. Manutenção prática do guia: 5 ampolas em 500 mL em 5–10 h (≈ 45–90 mg/h de cálcio elementar); entrou no site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Cuidado com a ampola de magnésio: 10 mL a 50% têm 5 g; 10 mL a 10% têm 1 g. Alguns esquemas do guia (8 ampolas a 10% ou 1 ampola a 50% somadas a outras doses) passam do teto de ~6 g/dia que ele mesmo recomenda: conferir o total do dia." },
  ],
  "hdb": [
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá omeprazol 40 mg EV 12/12 h a todos. O IBP não trata sangramento baixo: o site só usa enquanto houver dúvida de origem alta e suspende quando ela for descartada." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Na chegada: dieta suspensa até definir endoscopia ou cirurgia, e ondansetrona 4 mg em 100 mL de SF em 20 min, de 8/8 h, se náuseas (ajuda a tolerar o preparo do cólon)." },
  ],
  "diverticulite": [
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "concorda", texto: "O guia também diz que a diverticulite não complicada pode ser tratada sem antibiótico. Ele cita recuperação mais rápida com o remédio, mas os estudos randomizados não confirmaram esse ganho em paciente de baixo risco." },
    { fonte: "PSZ", tipo: "diverge", texto: "Duração: o guia faz 7 dias (ciprofloxacino + metronidazol 400 mg) ou 10 dias (amoxicilina + clavulanato). A ACG (2026) usa 4–7 dias. O site foi atualizado de 7–10 para 4–7 dias." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia libera ibuprofeno 400 mg 6/6 h por até 3 dias. O AINE está ligado a perfuração e recorrência; a ACG (2026) pede para evitar o uso regular. O site fica com paracetamol ou dipirona." },
  ],
  "hemorroida": [
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Diosmina + hesperidina 450/50 mg na crise: o guia dá 4 cp/dia por 4 dias e depois 2 cp/dia por 3 dias. A bula usa 6 cp/dia por 4 dias e depois 4 cp/dia por 3 dias, como o site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Dor intensa: o guia soma à dipirona 1 g 6/6 h um AINE por até 3 dias (ibuprofeno 400 mg 6/6 h). Evitar se houver sangramento importante, anticoagulante, úlcera ou doença renal." },
    { fonte: "PSZ", tipo: "diverge", texto: "Óleo mineral 10 mL 8/8 h é opção do guia para amolecer as fezes. Evitar em idoso, acamado ou com disfagia (risco de aspirar e ter pneumonia lipoídica). O site prefere fibra e macrogol." },
  ],
  "ascite-pbe": [
    // PS-01-04 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "PBE: o guia escreve ceftriaxona 2 g EV de 8/8 h (6 g/dia). Passa do teto usual de 4 g/dia; o intervalo de 8/8 h é o da cefotaxima. O correto é ceftriaxona 2 g 1x/dia por 5–7 dias, como no site." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia não cita albumina na PBE. Ela previne lesão renal e entrou no site: 1,5 g/kg no 1º dia e 1 g/kg no 3º dia, sobretudo se creatinina ou bilirrubina altas." },
    { fonte: "PSZ", tipo: "diverge", texto: "Diurético: o guia começa com espironolactona 50 mg + furosemida 40–80 mg. As diretrizes (AASLD 2021, BSG 2020) começam com espironolactona 100 mg e, se associar, furosemida 40 mg. Furosemida em excesso baixa o potássio e favorece encefalopatia." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Profilaxia de PBE: norfloxacino 400 mg ou sulfametoxazol + trimetoprima 800/160 mg, 1 cp pela manhã. Suspender os diuréticos se aparecer encefalopatia." },
    // PS-01-05 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Cirrótico com ascite e ar livre ou abscesso: o guia trata como cirurgia (jejum, cirurgião, ceftriaxona 1 g/dia + metronidazol 500 mg 8/8 h). A conduta combina com peritonite secundária; a dose do site é ceftriaxona 2 g/dia. Mandar o líquido para celularidade, glicose e cultura e pedir TC." },
  ],
  // PS-04-04 (PSZ 1ª ed.) — infecções, alergia, intoxicações e suporte avançado
  "dengue": [
    { fonte: "PSZ", tipo: "diverge", texto: "Cuidado: o guia manda a 2ª fase da manutenção com 2/3 de \"SG 50%\". É erro de escrita (seria SG 5%); glicose a 50% nesse volume é perigosa. O manual do Ministério da Saúde (6ª ed., 2024) usa só soro fisiológico: 25 mL/kg em 6 h e depois 25 mL/kg em 8 h." },
    { fonte: "PSZ", tipo: "concorda", texto: "Grupo C: 10 mL/kg por hora nas 2 primeiras horas (máx. 20 mL/kg em 2 h), até 3 vezes. O site citava só a 1ª hora e foi corrigido. Grupo D: 20 mL/kg em até 20 min, até 3 vezes." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá omeprazol 40 mg EV a todo internado. O manual do Ministério não traz isso como rotina: reservar para quem tem doença péptica ou sangramento digestivo." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Internado: glicemia capilar de 4/4 h, diurese e balanço hídrico. Paracetamol até 4 g/dia é o teto geral; o site fica em 3 g/dia porque a dengue já agride o fígado." },
    // PS-02-05 (PRV)
    { fonte: "PRV", tipo: "concorda", texto: "Mesmos volumes do site: oral 60 mL/kg/dia no adulto (1/3 de soro oral) e, na criança, 130, 100 ou 80 mL/kg/dia conforme o peso; manutenção do grupo C com 25 mL/kg em 6 h e depois em 8 h; grupo D com 20 mL/kg em 20 min." },
    { fonte: "PRV", tipo: "diverge", texto: "Grupo C: o guia prescreve os 20 mL/kg de uma vez, para correr em 2 h. O volume é o mesmo, mas o Ministério divide em 10 mL/kg por hora, com reavaliação ao fim da 1ª hora e Ht em até 2 h. Preferir assim, para não perder piora nem excesso de líquido." },
    { fonte: "PRV", tipo: "diverge", texto: "Albumina a 5%: o guia corre a 3 mL/kg/h (210 mL/h em 70 kg). O fluxograma do Ministério traz a dose e o preparo, mas não fixa a velocidade; os 10 mL/kg/h que aparecem ali são do coloide sintético, usado se faltar albumina. Ajustar pela perfusão, em UTI." },
    { fonte: "PRV", tipo: "acrescenta", texto: "Exemplo para 70 kg: 4.200 mL/dia por boca (1.400 mL de soro oral + 2.800 mL de outros líquidos); no grupo C, 1.750 mL em 6 h (cerca de 97 gotas/min) e depois 1.750 mL em 8 h (cerca de 73 gotas/min)." },
    // PS-01-08 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Grupo D com sangramento e coagulopatia: vitamina K 2–10 mg EV ou IM por dose (máx. 20 mg/dose e 50 mg/dia), plasma fresco 10 mL/kg e crioprecipitado 1 U a cada 5–10 kg. Hemácias 10–15 mL/kg se hemorragia. UTI por pelo menos 48 h." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia receita ciclobenzaprina para a dor muscular nos grupos A/B. O manual do Ministério não traz relaxante muscular: ele dá sono e pode esconder a letargia, que é sinal de alarme. O site fica com dipirona e paracetamol." },
  ],
  "sifilis": [
    { fonte: "PSZ", tipo: "concorda", texto: "Mesmo esquema do site: benzatina 2,4 milhões UI dose única na recente e 3 doses semanais (7,2 milhões) na tardia. Doxiciclina 15 ou 30 dias só para quem não pode usar penicilina, nunca na gestante." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "O guia não fala de dose atrasada. Ministério da Saúde: reiniciar se passar de 14 dias entre as doses; na gestante, se passar de 9 dias (nota técnica de 2023). Isso e a reação de Jarisch-Herxheimer entraram no manejo." },
    // PS-01-08 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Sem benzatina disponível, o guia (pela diretriz europeia de 2020) usa penicilina procaína 600.000 UI IM 1x/dia por 17–21 dias na sífilis tardia. Parceria sexual: testar e tratar com 2,4 milhões UI de benzatina em dose única mesmo com testes não reagentes. Todo paciente com sífilis faz teste de HIV (e o contrário)." },
  ],
  "herpes-genital": [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia oferece supressão com mais de 5 episódios por ano, por 4–6 meses. O Ministério da Saúde usa 6 ou mais por ano, por até 6 meses (pode ir a 2 anos). A dose é a mesma: aciclovir 400 mg 12/12 h. Entrou na prescrição." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Aciclovir 200 mg 5x/dia equivale a 400 mg 8/8 h; a segunda é mais fácil de seguir. Caso grave: 5–10 mg/kg EV 8/8 h." },
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Caso grave ou disseminado: aciclovir EV 5–10 mg/kg 8/8 h por 2–7 dias ou até melhorar, depois 400 mg VO 3x/dia até completar pelo menos 10 dias. HIV ou imunossupressão, recorrência: aciclovir 400 mg 3x/dia, valaciclovir 1 g 12/12 h ou fanciclovir 500 mg 12/12 h por 5–10 dias. Entrou na prescrição do site." },
    { fonte: "PSZ", tipo: "diverge", texto: "Recorrência no imunocompetente: o guia dá fanciclovir 250 mg 12/12 h por 5 dias; a CDC usa 125 mg 12/12 h por 5 dias. Supressão com valaciclovir: o guia faz 500 mg 12/12 h; no imunocompetente, 500 mg 1x/dia basta (12/12 h é para HIV). Gestante, 1º episódio: aciclovir 400 mg 8/8 h por 7–14 dias." },
  ],
  "anafilaxia": [
    { fonte: "PSZ", tipo: "concorda", texto: "Adrenalina IM no vasto lateral, 0,5 mg (meia ampola) acima de 50 kg. Doses práticas por peso: 25–50 kg, 0,3 mg; 10–25 kg, 0,15 mg; < 10 kg, 0,01 mg/kg (0,01 mL/kg da ampola de 1 mg/mL)." },
    // PS-01-09 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia traz adrenalina EV em bolus de 0,1 mg (1 ampola em 9 mL de SF). Fora da parada cardíaca, bolus EV causa arritmia e pico de pressão: quando a IM repetida falhar, preferir a infusão contínua titulada. Bolus só em choque quase parando, por quem tem experiência e com monitor." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia exige acesso central e PAI para a adrenalina em bomba. É o ideal, mas a infusão diluída pode começar em veia periférica calibrosa enquanto se passa o cateter: não atrasar. Ritmo inicial do guia em 70 kg: 4 mL/h da solução de 0,1 mg/mL (cerca de 0,1 mcg/kg/min)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Broncoespasmo que não cede com adrenalina e salbutamol: sulfato de magnésio 2 g EV no adulto (25–50 mg/kg na criança). Entrou na prescrição. Corticoide começa a agir só após 4–6 h: nunca no lugar da adrenalina." },
  ],
  "organofosforado": [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia começa com 1–2 ampolas de atropina (0,5–1 mg) e não diz como subir. É pouco no caso grave: as referências de toxicologia usam 1–3 mg e dobram a cada 3–5 min. O alvo é pulmão seco, não a pupila. O site foi ajustado." },
    { fonte: "PSZ", tipo: "concorda", texto: "Não existe dose máxima de atropina: repetir até controlar os sintomas muscarínicos. Pode consumir muitas ampolas; avisar a farmácia cedo." },
    // PED-01-06 (MPP) — intoxicações na criança
    { fonte: "MPP", tipo: "acrescenta", texto: "Mesmo depois de melhorar, vigiar 24–96 h: o organofosforado pode dar a síndrome intermediária (fraqueza do pescoço e dos músculos proximais, reflexos baixos e até parada respiratória). Carbamato inibe a enzima de forma reversível e costuma durar menos. Caso suspeito de agrotóxico é de notificação compulsória." },
  ],
  "cocaina": [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dilui 1 ampola de diazepam em 8 mL de água destilada. O diazepam precipita em pouca água: a bula manda fazer puro e lento, ou diluir em pelo menos 250 mL de SF ou SG 5%. Quem pode ser diluído na seringa é o midazolam." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia diz que midazolam e diazepam IM têm absorção errática. Vale para o diazepam. O midazolam IM é bem absorvido e é a escolha sem acesso venoso, como no site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Midazolam EV em doses de 3 mg, com pelo menos 5 min entre elas. Conferir a ampola: há de 1 mg/mL e de 5 mg/mL. Entrou na prescrição." },
  ],
  "iot": [
    { fonte: "PSZ", tipo: "diverge", texto: "Erros de conta no guia para 70 kg: rocurônio 1,5 mg/kg dá 10,5 mL, não 7 mL (7 mL = 1 mg/kg); cetamina 1,5 mg/kg dá 2,1 mL, não 3 mL. Usar o cálculo pelo peso do site ou a calculadora de IOT." },
    { fonte: "PSZ", tipo: "diverge", texto: "Midazolam em BIC: o guia inicia 5–8 mL/h da solução de 2 mg/mL, ou seja, 10–16 mg/h (0,14–0,23 mg/kg/h em 70 kg). É sedação profunda. O site começa em 0,02–0,1 mg/kg/h (0,7–3,5 mL/h); doses altas só no estado de mal epiléptico." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia trata cetamina e etomidato como igualmente estáveis. No estudo RSI (NEJM 2025, 2.365 adultos graves), a mortalidade foi igual (28% e 29%), mas a cetamina teve mais colapso circulatório na intubação (22% contra 17%)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Fentanil não faz parte da sequência rápida do guia: demora 2–4 min para agir, baixa a pressão no choque e, em bolus rápido, pode causar tórax rígido (reverte com bloqueador). No site ele é opcional; evitar no paciente chocado." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "A cetamina vendida no Brasil como Ketamin® é escetamina, cerca de 2x mais potente que a mistura comum. A bula aceita 1–4,5 mg/kg (média 2 mg/kg) em 60 s; no choque, ficar no limite baixo." },
  ],
  "vasoativas": [
    { fonte: "PSZ", tipo: "diverge", texto: "Vasopressina: o guia escreve 0,01–0,04 \"mcg/kg/min\". O certo é 0,01–0,04 UI/min, sem peso. A diluição dele (60 UI + 57 mL) dá 1 UI/mL: 0,03 UI/min = 1,8 mL/h. A do site dá 0,2 UI/mL: 9 mL/h. Não misturar as duas." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Noradrenalina mais concentrada: 20 mg (5 amp) + 180 mL = 100 mcg/mL; 32 mg (8 amp) + 218 mL de SG 5% = 128 mcg/mL. Digitar a concentração na calculadora. O guia aceita até 2 mcg/kg/min; acima de 0,25, já pensar em vasopressina." },
    { fonte: "PSZ", tipo: "diverge", texto: "Nitroprussiato: o guia dilui em SF; a bula prefere SG 5%, como o site. A bula brasileira limita o adulto a 8 mcg/kg/min, e o teto de 10 não deve passar de 10 min (cianeto). O alerta entrou no site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Atalho da dobutamina em cerca de 70 kg: na solução de 4 mg/mL, mL/h ≈ mcg/kg/min; na de 2 mg/mL, mL/h ≈ o dobro. Dopamina: o guia escreve ampola de \"50 mcg\"; o certo é 50 mg." },
  ],
  "hemocomponentes": [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia pede plaquetas > 50.000 para cateter central, punção lombar, paracentese e toracocentese. A diretriz AABB/ICTMG (2025) baixou: 10.000 no cateter em local compressível, 20.000 na punção lombar ou procedimento de baixo risco e 50.000 na cirurgia maior. O site foi atualizado." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia usa plasma antes de procedimento com RNI > 1,5. O guia do Ministério da Saúde não recomenda plasma para corrigir exame sem sangramento. Varfarina com sangramento grave: preferir complexo protrombínico + vitamina K, se houver." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Indicações de hemácias irradiadas, lavadas e leucorreduzidas entraram no site. No guia, a reação ligada ao filtro aparece como \"febril hemolítica\"; o certo é febril não hemolítica." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Hemácias: acesso só para elas, sem remédio junto. Crioprecipitado: 1–1,5 U/10 kg; o Ministério da Saúde indica com fibrinogênio < 100 mg/dL, e o corte de 150–200 do site vale para sangramento grave ou obstétrico." },
  ],
  "abd-agudo": [
    // PS-01-05 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Obstrução: o guia prescreve dipirona, antiemético e simeticona por via oral, com dieta zero e sonda aberta. Usar a via EV. Metoclopramida e bromoprida são contraindicadas na obstrução mecânica: preferir ondansetrona." },
    { fonte: "PSZ", tipo: "diverge", texto: "Soro da obstrução: 1 ampola de KCl 19,1% em cada 500 mL de 6/6 h dá cerca de 50 mEq/L e 100 mEq de potássio por dia. É muito sem exame. Repor pelo potássio medido e com diurese; veia periférica até 40 mEq/L e 10 mEq/h." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Aderência sem estrangulamento: a diretriz de Bologna (2013) aceita tratamento clínico por até 72 h. Contraste hidrossolúvel (50–150 mL VO ou pela sonda) ajuda a prever: se chega ao cólon em 24 h, a obstrução tende a resolver sem cirurgia." },
    { fonte: "PSZ", tipo: "diverge", texto: "Apendicite: o guia faz ceftriaxona 1 g/dia + metronidazol por 7–10 dias. Hoje se usa menos: a WSES (edição 2025) limita o pós-operatório da forma complicada a 2–3 dias. Na não complicada, a dose pré-operatória costuma bastar." },
    { fonte: "PSZ", tipo: "diverge", texto: "Perfuração: o guia mantém antibiótico por 7–10 dias. No estudo STOP-IT (2015), cerca de 4 dias após controlar o foco deram resultado igual. O omeprazol 40 mg de 12/12 h do guia entrou no site para a úlcera perfurada." },
    { fonte: "PSZ", tipo: "diverge", texto: "Antiemético e jejum: o guia deixa domperidona ou bromoprida em comprimido para paciente em jejum pré-operatório. Trocar por ondansetrona EV." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Alternativa do guia: amoxicilina + clavulanato 1.000/200 mg EV em 100 mL de SF de 8/8 h. Conferir a resistência local da E. coli." },
    { fonte: "PSZ", tipo: "diverge", texto: "Isquemia mesentérica: o guia anticoagula com enoxaparina 1 mg/kg SC 12/12 h e não cita antibiótico. A WSES (2022) prefere heparina não fracionada, que dá para desligar antes da cirurgia, e manda iniciar antibiótico amplo logo. A heparina EV entrou no site." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Isquemia mesentérica com choque: vasopressor com cautela, porque piora a perfusão da alça. A WSES (2022) prefere noradrenalina com dobutamina e evita vasopressina." },
    { fonte: "PSZ", tipo: "concorda", texto: "Hemorrágico: o guia também limita o cristaloide a 1.000 mL e lembra que a hemoglobina não é confiável no início. O limite entrou no site." },
    { fonte: "PSZ", tipo: "diverge", texto: "Ácido tranexâmico: o guia corre 1 g em 30 min, sem segunda dose. O esquema testado (CRASH-2) é 1 g em 10 min + 1 g em 8 h, em até 3 h do trauma." },
    { fonte: "PSZ", tipo: "diverge", texto: "Noradrenalina no sangramento: o guia começa a 5 mL/h (solução de 100 mcg/mL ≈ 8 mcg/min). Ela só serve de ponte: sangue e controle do foco vêm primeiro." },
  ],
  "neutropenia-febril": [
    // PS-01-05 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Vancomicina: o guia escreve 1–2 g VO de 6/6 h para pele ou cateter. A via está errada: por boca ela não é absorvida. Para pele, cateter ou MRSA é EV, 15–20 mg/kg de 12/12 h, com ajuste pelo nível e pelo rim." },
    { fonte: "PSZ", tipo: "diverge", texto: "C. difficile: o guia usa metronidazol 400 mg VO 8/8 h. Hoje a 1ª escolha é fidaxomicina ou vancomicina VO 125 mg 6/6 h por 10 dias; metronidazol (500 mg 8/8 h) só no caso leve sem outra opção." },
    { fonte: "PSZ", tipo: "diverge", texto: "Duração: o guia fixa 10–14 dias no baixo risco. As diretrizes guiam pela febre, pelas culturas e pela subida dos neutrófilos; 10–14 dias valem para infecção documentada." },
    { fonte: "PSZ", tipo: "concorda", texto: "Escolhas iguais às das diretrizes: ciprofloxacino + amoxicilina-clavulanato no baixo risco; cefepima, piperacilina + tazobactam ou meropenem no alto risco." },
  ],
  "orquiepididimite": [
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia aceita ceftriaxona + azitromicina 1 g em dose única. Para epididimite, a CDC (2021) usa ceftriaxona 500 mg IM + doxiciclina 100 mg 12/12 h por 10 dias, como no site; azitromicina só se não puder usar doxiciclina. Idoso ou causa urinária: levofloxacino 500 mg 1x/dia por 10 dias ou ciprofloxacino 500 mg 12/12 h por 14 dias." },
  ],
  "sua": [
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Estrogênio conjugado EV: o guia dá 20 mg uma vez; o esquema do ACOG é 25 mg EV a cada 4–6 h por até 24 h. VO, o guia usa 0,625 mg 6/6 h por 21–25 dias, dose bem menor que os 1,25–2,5 mg 6/6 h da literatura; seguir com medroxiprogesterona 10 mg/dia por 10 dias. Evitar estrogênio se risco de trombose." },
    { fonte: "PSZ", tipo: "diverge", texto: "Ácido tranexâmico EV: o guia (como o ACOG) usa 10 mg/kg, no máximo 600 mg por dose, 8/8 h por até 5 dias. O site dá 1 g EV, dose usada na hemorragia pós-parto; as duas são usadas. VO, o guia faz 1 g 8/8 h (o site, 1,3 g)." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "AINE junto do hormônio ajuda: naproxeno 500 mg 12/12 h ou ácido mefenâmico 500 mg 8/8 h por até 5 dias (entrou no site). Hb < 7 g/dL: transfundir. Manutenção: medroxiprogesterona 10 mg por 10 dias ao mês por 4 meses, ou ACO combinado." },
  ],
  "gota": [
    // PS-01-06 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Colchicina (vem logo depois, no mesmo guia): 1 mg em dose única no 1º dia e 0,5 mg 12/12 h a partir do 2º dia, por até 7 dias. O site faz 1 mg + 0,5 mg 1 h depois (esquema de dose baixa do ACR 2020) e segue 0,5 mg 12/12 h; os dois ficam abaixo de 1,8 mg no 1º dia. Corticoide: o guia dá prednisona 20 mg/dia por 7–10 dias; o usual é 30–40 mg/dia (0,5 mg/kg) por 5–10 dias." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "AINE na alta, escolher um só por 5–7 dias: naproxeno 500 mg 12/12 h, ibuprofeno 600 mg, meloxicam 15 mg 1x/dia, diclofenaco ou cetoprofeno 50 mg 8/8 h ou etodolaco 400 mg 12/12 h. No PS, dipirona e cetoprofeno EV; tramadol só se a dor for refratária; dimenidrinato se náusea." },
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Alopurinol: manter se já usa; se não usa, começar só depois de a dor ceder, com 100 mg/dia (50 mg na DRC moderada a grave) e subir 50–100 mg a cada 2–5 semanas até ácido úrico < 6 mg/dL. Cobrir os primeiros 3–6 meses com colchicina 0,5 mg 1–2x/dia. Entrou na prescrição." },
  ],
  "fratura-exposta": [
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Nas fraturas Gustilo II e III, o guia usa clindamicina 600 mg + gentamicina 240 mg EV. O site mantém cefazolina como base (com gentamicina no tipo III) e guarda a clindamicina para alergia grave a betalactâmico. Na contaminação rural, o guia soma penicilina 2 milhões UI 4/4 h; o site usa 4–5 milhões UI 4/4 h." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Alternativa à penicilina na contaminação com terra ou fezes: metronidazol 500 mg EV. O guia faz 6/6 h; a dose usual é 8/8 h. Entrou na prescrição." },
  ],
  "hipernatremia": [
    // PS-01-07 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "acrescenta", texto: "Na hipovolemia, repor primeiro com SF 0,9% ou Ringer lactato e tratar a causa (vômito, diarreia); estimular água VO se possível. Para calcular, o guia usa a fórmula de Adrogué-Madias: queda esperada por litro = (Na da solução − Na do paciente) ÷ (ACT + 1), com SG 5% = 0 e SF 0,45% = 77 mEq/L. Crônica ou de início incerto: não passar de 0,5 mEq/L/h." },
  ],
  // PS-01-08 (PSZ 2ª ed.) — infecções: sepse, tétano, leptospirose, pele, zoster
  sepse: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia ainda usa metas antigas: PVC 8–12 mmHg (12–15 se ventilado) e SvcO₂ ≥ 70%. A Surviving Sepsis 2021 não usa mais essas metas: guiar o volume por PAM ≥ 65, diurese > 0,5 mL/kg/h, queda do lactato, enchimento capilar e testes de fluido-responsividade." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Hidrocortisona quando a noradrenalina passa de 0,25 mcg/kg/min por pelo menos 4 h: 50 mg EV 6/6 h ou 200 mg/dia em infusão contínua. Os 30 mL/kg entram em alíquotas de 500 mL, reavaliando a perfusão a cada uma." },
    { fonte: "PSZ", tipo: "diverge", texto: "Vasopressina: o guia titula de 0,01 a 0,04 UI/min pela PAM. A Surviving Sepsis usa dose fixa de cerca de 0,03 UI/min; acima de 0,04 aumenta o risco de isquemia. O site mantém 0,03 UI/min." },
  ],
  tetano: [
    { fonte: "PSZ", tipo: "diverge", texto: "Tétano instalado: o guia usa IGHAT 500 UI IM (dose que OMS e CDC já aceitam) ou SAT 20.000 UI (IM em dois locais ou EV diluído). O site trazia o esquema clássico de 3.000–6.000 UI; as duas faixas são usadas. SAT terapêutico entrou na prescrição." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Antibiótico no tétano: penicilina G cristalina 2 milhões UI EV 4/4 h por 7–10 dias (criança: 50.000–100.000 UI/kg/dia) ou metronidazol. O guia faz metronidazol 500 mg 6/6 h ou 1 g 12/12 h; o site usa 8/8 h. Alternativa: doxiciclina 100 mg EV 12/12 h. Base do tratamento: sedação, neutralizar a toxina, desbridar o foco e suporte." },
  ],
  leptospirose: [
    { fonte: "PSZ", tipo: "acrescenta", texto: "Criança: amoxicilina 25–50 mg/kg/dia ÷ 8/8 h por 7 dias (forma leve); penicilina cristalina 250.000–400.000 UI/kg/dia ÷ 4–6 doses por 7 dias (forma grave). Ceftriaxona do adulto grave: 2 g/dia. Com penicilina, avisar da reação de Jarisch-Herxheimer nas primeiras 24 h." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Profilaxia após exposição de alto risco (ficar submerso, muito tempo na água, água acima da cintura, sem proteção, engolir água de enchente): doxiciclina 200 mg VO dose única (criança 4 mg/kg, máx. 200 mg) ou azitromicina 500 mg (criança 10 mg/kg, máx. 500 mg). Equipes de resgate: repetir 1x/semana enquanto durar a exposição. A evidência é fraca; não é rotina para qualquer contato. Entrou na prescrição." },
  ],
  abscesso: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia indica antibiótico se a lesão passar de 5 cm, não melhorar ou tiver sinais sistêmicos, por 10 dias. A IDSA também trata abscesso menor quando há celulite em volta, imunossupressão ou local difícil de drenar, por 5–10 dias. Clindamicina: o guia faz 600 mg 6/6 h; o site usa 600 mg 8/8 h, suficiente na maioria. Na criança, 40 mg/kg/dia deve ser dividido em 6/6–8/8 h, não 12/12 h." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Doxiciclina 100 mg 12/12 h é outra opção oral contra MRSA comunitário. Entrou na prescrição." },
  ],
  zoster: [
    { fonte: "PSZ", tipo: "diverge", texto: "O guia soma prednisona 40 mg/dia por 5 dias ao antiviral. O corticoide pode aliviar a dor aguda, mas não evita a neuralgia pós-herpética e piora o controle no diabético: não usar de rotina. O guia também lembra gabapentina 8/8 h, pregabalina 12/12 h ou amitriptilina à noite para a dor neuropática." },
  ],
  // PS-01-09 — PS Zerado 2ª ed.: dermatologia, anafilaxia, intoxicações, mordedura e ofídico
  "pe-diabetico": [
    // PS-01-09 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Na infecção leve, o guia usa clindamicina 300–450 mg 8/8 h e ciprofloxacino 750 mg 12/12 h por 10–14 dias. A IWGDF/IDSA 2023 cobre só Gram-positivos na infecção leve (cefalexina, amoxicilina + clavulanato ou clindamicina) por 1–2 semanas; quinolona só se houver risco de Gram-negativo. Clindamicina entrou como opção na alergia." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Grave (infecção extensa, toxicidade, necrose ou risco de amputação): o guia interna com ceftriaxona 1–2 g 1x/dia + clindamicina 600 mg 6/6 h. Entrou na prescrição. Voltou sem melhora: pensar em germe resistente, pedir RM ou TC atrás de osteomielite e chamar a cirurgia para desbridar. Descarga do pé (palmilha, muleta) é parte do tratamento." },
  ],
  descontaminacao: [
    // PS-01-09 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dilui o carvão em catártico (sorbitol ou manitol). As sociedades de toxicologia não usam catártico de rotina: não acelera a melhora e pode causar desidratação e distúrbio de sódio, sobretudo na criança. Diluir em água." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia indica lavagem gástrica até 1 h após grande ingestão de tóxico sem antídoto. Hoje ela é excepcional: só em ingestão com risco de morte, em até 1 h, por equipe treinada. Técnica, se indicada: decúbito lateral esquerdo com a cabeça baixa, sonda calibrosa, ciclos de 100–250 mL de SF até retorno limpo." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Não fazer carvão nem lavagem: via aérea sem proteção (intubar antes), cáusticos, hidrocarbonetos, risco de sangramento ou perfuração, obstrução intestinal ou cirurgia abdominal recente. Carvão não adsorve ferro, lítio, álcoois e metais. Vômito atrapalha: antiemético antes." },
  ],
  "opioide-bzd": [
    // PS-01-09 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia começa a naloxona com 0,4 mg e sobe até 15 mg; o site usa até 10 mg. Sem resposta a 10 mg, o quadro quase nunca é só opioide: rever o diagnóstico. No usuário crônico, começar com 0,04–0,1 mg para não provocar abstinência brusca." },
    { fonte: "PSZ", tipo: "diverge", texto: "O guia mantém o flumazenil em infusão de 0,2–1 mg/h. As bulas e referências usam 0,1–0,4 mg/h, e só para ressedação. Criança: 0,01 mg/kg (máx. 0,2 mg por dose; total 1 mg). Dose de teste do guia no adulto: 0,3 mg, até 3 mg acumulados." },
  ],
  "intox-alcool": [
    // PS-01-09 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "O guia dá glicose 50% (4 ampolas) ou SG 5% a todos. O site só faz glicose se a glicemia estiver baixa, e sempre com tiamina antes. O guia mantém tiamina 100 mg EV 8/8 h: razoável em etilista crônico desnutrido." },
    { fonte: "PSZ", tipo: "diverge", texto: "Para a agitação na embriaguez, o guia começa com benzodiazepínico (diazepam 5 mg EV, midazolam 2 mg IM ou lorazepam 2 mg VO) e deixa haloperidol 5 mg IM para os refratários. Na intoxicação aguda o BZD soma depressão respiratória; o site prefere haloperidol. BZD é a escolha na abstinência, não na embriaguez." },
  ],
  ofidico: [
    // PS-01-09 (PSZ 2ª ed.)
    { fonte: "PSZ", tipo: "diverge", texto: "Botrópico: o guia usa 4 ampolas no leve (edema em 1 segmento), 8 no moderado (2 segmentos) e 12 no grave (3 ou mais, ou sangramento). O Ministério da Saúde dá faixas: leve 2–4, moderado 4–8, grave 12. O guia fica no topo das faixas; a contagem por segmentos ajuda a classificar." },
    { fonte: "PSZ", tipo: "diverge", texto: "Erro do guia: cita soro antibotrópico-laquético como alternativa ao antielapídico no acidente por coral. Ele não neutraliza o veneno da coral. Só o SAE serve (10 frascos EV); sem ele, transferir e garantir a ventilação." },
    { fonte: "PSZ", tipo: "acrescenta", texto: "Diluir o soro 1:4 em SF ou SG 5% e correr em 20–60 min, mais devagar no cardiopata. Crotálico: hidratar antes (SF 10–20 mL/kg) e manter diurese de 30–40 mL/h no adulto e 1–2 mL/kg/h na criança. Antibiótico só se infecção clara após 48 h. Nunca garrote, gelo ou incisão." },
  ],
};

export const NOVOS_PS: Condicao[] = [
  {
    id: "p-dermatite-fraldas", titulo: "Dermatite de fraldas", area: "pediatria", sistema: "Pele",
    tags: ["assadura", "fralda", "óxido de zinco", "candidíase", "hidrocortisona"],
    resumo: "Barreira (óxido de zinco) a cada troca é a base; corticoide fraco por poucos dias se inflamação; antifúngico se lesões satélites.",
    manejo: [
      "Trocas frequentes; limpar com água morna e algodão, secar bem as dobras; deixar um tempo sem fralda.",
      "Pasta/pomada de barreira em camada grossa a cada troca (não precisa remover tudo na troca seguinte).",
      "Placas vermelho-vivo nas dobras com pontos satélites → candidíase: antifúngico tópico.",
      "Inflamação intensa: hidrocortisona 1% por no máximo 5–7 dias, junto com a barreira.",
    ],
    alarme: ["Bolhas, crostas melicéricas (impetigo), febre, lesões fora da área da fralda ou que não melhoram em 1 semana → reavaliar."],
    rx: [
      { t: "Receita", itens: [
        { m: "Óxido de zinco pomada/creme (com ou sem dexpantenol)", p: "Aplicar camada grossa a cada troca de fralda." },
        { m: "Hidrocortisona 1% creme", p: "Fina camada 2x/dia por até 5–7 dias, se inflamação intensa." },
        { m: "Nistatina creme (ou miconazol 2% / clotrimazol 1%)", p: "Aplicar 2–3x/dia por 7–14 dias se candidíase (manter 2–3 dias após melhorar)." },
      ]},
    ],
    fontes: ["GPP"],
  },
  // PS-03-02 (GPP)
  {
    id: "p-exantemas", titulo: "Doenças exantemáticas (sarampo, varicela, rubéola e outras)", area: "pediatria", sistema: "Infecções",
    tags: ["exantema", "sarampo", "varicela", "catapora", "rubéola", "escarlatina", "mononucleose", "roséola", "exantema súbito", "eritema infeccioso", "vitamina a", "aciclovir"],
    resumo: "Reconhecer pelo tipo de lesão e pela história; sintomáticos na maioria; notificar sarampo/rubéola; aciclovir na varicela de risco; vitamina A no sarampo.",
    manejo: [
      "Sarampo: febre alta, tosse, coriza, conjuntivite com fotofobia, manchas na mucosa oral e exantema que desce da face para o corpo. Notificação imediata e isolamento por aerossol.",
      "Rubéola: exantema mais rápido e discreto, gânglios retroauriculares/occipitais, conjuntivite sem fotofobia. Notificar; risco para gestantes contactantes.",
      "Exantema súbito (roséola): < 2 anos, 3–5 dias de febre alta e exantema rosado no tronco quando a febre cede; pode causar convulsão febril.",
      "Eritema infeccioso: face 'esbofeteada' e rendilhado nos membros; em anemia falciforme pode dar crise aplásica (internar/hemograma).",
      "Varicela: lesões em fases diferentes (mácula → vesícula → crosta), muito pruriginosas. Sem AAS (Reye) e evitar ibuprofeno (infecção grave de pele). Afastar da escola até todas virarem crosta.",
      "Mononucleose: febre, faringite exsudativa, gânglios, esplenomegalia; afastar de esporte de contato/colisão por pelo menos 3–4 semanas (risco de ruptura do baço).",
      "Escarlatina: exantema áspero 'em lixa', palidez perioral, língua em framboesa → tratar como faringite estreptocócica.",
      "Profilaxia pós-exposição: sarampo — vacina até 72 h (imunoglobulina até 6 dias em < 6 meses, gestante ou imunossuprimido); varicela — vacina até 3–5 dias (imunoglobulina específica até 10 dias nos grupos de risco).",
    ],
    alarme: ["Dispneia, rebaixamento, convulsão prolongada, lesões hemorrágicas, celulite sobre as vesículas, imunossuprimido ou RN → internar."],
    rx: [
      { t: "Sintomáticos", itens: [
        { m: "Paracetamol gotas 200 mg/mL", p: "10–15 mg/kg/dose VO 6/6 h se febre.", k: { d: [10, 15], max: 750, c: 200, f: "gotas", gpm: 15 } },
        { m: "Hidroxizina 2 mg/mL", p: "1–2 mg/kg/dia VO ÷ 3 se prurido (varicela).", k: { d: [1, 2], por: "dia", n: 3, max: 25, c: 2, f: "mL" } },
      ]},
      { t: "Sarampo — vitamina A", itens: [
        { m: "Vitamina A (palmitato de retinol) VO", p: "< 6 meses: 50.000 UI; 6–11 meses: 100.000 UI; ≥ 12 meses: 200.000 UI — 1 dose por dia em 2 dias seguidos." },
      ]},
      { t: "Varicela — quando indicado", itens: [
        { m: "Aciclovir 200 mg/5 mL", p: "20 mg/kg/dose VO 4x/dia por 5 dias (máx. 800 mg/dose), idealmente nas primeiras 24 h.", k: { d: 20, max: 800, c: 40, f: "mL" }, o: "> 12 anos, doença crônica de pele/pulmão, corticoide ou salicilato, caso secundário em casa." },
        { m: "Aciclovir 250 mg (EV)", p: "10 mg/kg/dose EV 8/8 h por 7–10 dias (imunossuprimido ou varicela grave).", k: { d: 10, max: 800 } },
      ]},
    ],
    fontes: ["GPP"],
  },
  {
    id: "p-resfriado", titulo: "Resfriado comum / gripe (IVAS)", area: "pediatria", sistema: "Respiratório",
    tags: ["resfriado", "gripe", "ivas", "tosse", "coriza", "xarope", "mel", "lavagem nasal"],
    resumo: "Doença viral autolimitada (7–10 dias): lavagem nasal, hidratação e antitérmico. Sem xaropes para tosse, descongestionante ou anti-histamínico em criança pequena.",
    manejo: [
      "Lavagem nasal com SF várias vezes ao dia (antes das mamadas no lactente); manter hidratação e repouso.",
      "Tosse acima de 1 ano: mel ½–1 colher de chá antes de dormir. Nunca mel < 1 ano (botulismo).",
      "Antitussígeno, mucolítico, descongestionante e anti-histamínico: sem benefício em criança; não usar < 2 anos e evitar < 6 anos.",
      "Antibiótico não trata resfriado: secreção amarela/verde por si só não indica bactéria.",
    ],
    alarme: ["Taquipneia ou tiragem, febre > 3 dias, otalgia, sintomas > 10 dias ou piora após melhora (sinusite), prostração, < 3 meses com febre → reavaliar."],
    rx: [
      { t: "Receita", itens: [
        { m: "Soro fisiológico 0,9% nasal", p: "1–2 jatos ou 1–3 mL em cada narina, 4–6x/dia." },
        { m: "Paracetamol gotas 200 mg/mL", p: "10–15 mg/kg/dose VO 6/6 h se febre ou dor.", k: { d: [10, 15], max: 750, c: 200, f: "gotas", gpm: 15 } },
        { m: "Ibuprofeno gotas 50 mg/mL (1 gota = 5 mg)", p: "5–10 mg/kg/dose VO 6/6–8/8 h (≥ 6 meses).", k: { d: [5, 10], max: 400, c: 50, f: "gotas", gpm: 10 } },
      ]},
    ],
    fontes: ["GPP"],
  },
  {
    id: "p-queimadura", titulo: "Queimaduras", area: "pediatria", sistema: "Pele",
    tags: ["queimadura", "parkland", "sulfadiazina", "ringer", "escarotomia", "scq"],
    resumo: "ABCDE, calcular % de superfície corporal queimada (só 2º e 3º graus), Ringer lactato pela fórmula e diurese como guia; analgesia forte; transferir os graves.",
    manejo: [
      "ABCDE; retirar roupas e adornos; prevenir hipotermia. Suspeitar de lesão inalatória (face queimada, rouquidão, fuligem, estridor) → via aérea precoce.",
      "% SCQ: na criança, usar a tabela de Lund-Browder ou a palma da mão do paciente (≈ 1%). Hidratação EV se SCQ ≥ 10% na criança (≥ 20% no adulto).",
      "Ringer lactato (evitar SF em grande volume): metade do total nas primeiras 8 h contadas da hora da queimadura, o resto nas 16 h seguintes.",
      "Ajustar pelo débito urinário: 1 mL/kg/h na criança < 30 kg; 0,5 mL/kg/h (30–50 mL/h) no adulto; queimadura elétrica 1–1,5 mL/kg/h até clarear a urina.",
      "Limpar com SF, retirar pele solta; curativo com sulfadiazina de prata 1% (não usar < 2 meses) trocado a cada 1–2 dias. Sem antibiótico ou corticoide profilático; checar vacina antitetânica.",
      "Queimadura circunferencial de tórax ou membro com restrição: escarotomia.",
      "Transferir para centro de queimados: 2º grau > 10% SCQ em criança (> 20% no adulto), 3º grau > 5%, face/olhos/mãos/pés/períneo/grandes articulações, elétrica, química, inalatória, circunferencial, doença associada, suspeita de maus-tratos. Estabilizar antes e mandar relatório.",
    ],
    alarme: ["Suspeita de maus-tratos (padrão em luva/meia, história incompatível) → notificar e proteger a criança."],
    rx: [
      { t: "Hidratação (ATLS)", itens: [
        { m: "Ringer lactato", p: "Criança: 3 mL × kg × % SCQ em 24 h (½ nas primeiras 8 h); adulto: 2 mL × kg × % SCQ (Parkland clássica: 4 mL). < 30 kg: somar manutenção com soro glicosado." },
        { m: "Ringer lactato — início, antes do cálculo", p: "≤ 5 anos: 125 mL/h; 6–13 anos: 250 mL/h; ≥ 14 anos: 500 mL/h." },
      ]},
      { t: "Analgesia", itens: [
        { m: "Dipirona 500 mg/mL", p: "15–25 mg/kg EV (máx. 1 g) 6/6 h.", k: { d: [15, 25], max: 1000, c: 500, f: "mL" } },
        { m: "Morfina 10 mg/mL — diluir 1 mL + 9 mL SF (1 mg/mL)", p: "0,05–0,1 mg/kg EV lenta, repetir conforme dor (máx. 5 mg por dose).", k: { d: [0.05, 0.1], max: 5, c: 1, f: "mL" } },
      ]},
      { t: "Curativo", itens: [
        { m: "Sulfadiazina de prata 1% creme", p: "Camada fina sob gaze, trocar a cada 1–2 dias (≥ 2 meses)." },
      ]},
    ],
    fontes: ["GPP"],
  },
  {
    id: "p-rn-sala-parto", titulo: "Recém-nascido: sala de parto e reanimação neonatal", area: "pediatria", sistema: "Suporte avançado",
    tags: ["recém-nascido", "rn", "reanimação neonatal", "vpp", "apgar", "vitamina k", "golden minute", "sepse neonatal"],
    resumo: "3 perguntas ao nascer (termo? respira/chora? tônus bom?). Não → passos iniciais em até 30 s, VPP se apneia ou FC < 100 no 1º minuto, massagem 3:1 se FC < 60, depois adrenalina.",
    manejo: [
      "Sala a 23–26 °C. RN a termo, respirando e com bom tônus: clampear o cordão com 1–3 min, contato pele a pele com a mãe.",
      "Se não: clampear, berço aquecido, secar, cabeça em leve extensão, aspirar boca e depois narinas só se houver secreção. < 1.500 g: saco plástico e touca.",
      "Avaliar respiração e FC (ausculta). Apneia, respiração irregular ou FC < 100 → VPP com máscara em até 60 s de vida (Golden Minute), 40–60 ventilações/min.",
      "VPP: ≥ 34 semanas com ar ambiente (21%); < 34 semanas com O₂ 30%. Oxímetro no pulso/palma direita. O melhor sinal de sucesso é a FC subir.",
      "FC < 100 após VPP: corrigir técnica, depois cânula traqueal ou máscara laríngea. FC < 60 após 30 s de VPP eficaz → massagem 3:1 (1/3 do tórax) com O₂ 100%, reavaliar a cada 60 s.",
      "FC < 60 apesar de massagem + ventilação → adrenalina pela veia umbilical; suspeita de perda de sangue → SF 10 mL/kg.",
      "Cuidados de rotina: vitamina K, vacina de hepatite B nas primeiras 12–24 h, BCG intradérmica (≥ 2.000 g), Apgar no 1º e 5º minuto.",
      "Suspeita de sepse precoce: dieta zero, soro (TIG 4–6 mg/kg/min no termo; 6–8 no pré-termo), ampicilina + gentamicina, glicemia seriada (≤ 40 mg/dL → corrigir) e monitorização.",
    ],
    alarme: ["Ventilar bem é a medida mais importante: a maioria dos RN responde só à VPP."],
    rx: [
      { t: "Reanimação", itens: [
        { m: "Adrenalina 1 mg/mL diluída 1 mL + 9 mL SF (0,1 mg/mL)", p: "EV (veia umbilical): 0,02 mg/kg (0,01–0,03) = 0,2 mL/kg; repetir a cada 3–5 min. Cânula: 0,05–0,1 mg/kg (0,5–1 mL/kg), 1 vez, enquanto não há acesso.", k: { d: [0.01, 0.03], c: 0.1, f: "mL" } },
        { m: "Soro fisiológico 0,9%", p: "10 mL/kg EV em 5–10 min se suspeita de hipovolemia; pode repetir.", k: { d: 10, u: "mL" } },
      ]},
      { t: "Rotina ao nascer", itens: [
        { m: "Vitamina K1 10 mg/mL", p: "1 mg (0,1 mL) IM na coxa na 1ª hora; pré-termo de baixo peso: 0,5 mg." },
      ]},
      { t: "Sepse neonatal precoce", itens: [
        { m: "Ampicilina 500 mg", p: "50 mg/kg/dose EV; intervalo pela idade gestacional e dias de vida (12/12 h no pré-termo na 1ª semana; 8/8 h no termo). Dose maior se meningite.", k: { d: 50 } },
        { m: "Gentamicina (conferir a ampola: 10, 20 ou 40 mg/mL)", p: "4–5 mg/kg/dose EV de 24/24 h (termo) a 36–48 h (pré-termo).", k: { d: [4, 5] } },
      ]},
    ],
    fontes: ["GPP"],
  },
  // PS-04-02 (PSZ 1ª ed.)
  {
    id: "anemia-ferropriva", titulo: "Anemia ferropriva — ferro oral e endovenoso", area: "adulto", sistema: "Suporte avançado",
    tags: ["anemia", "ferro", "ferropenia", "sulfato ferroso", "noripurum", "sacarato de hidróxido férrico", "ganzoni"],
    resumo: "Achar a causa (sangramento, dieta, má absorção); ferro VO 1x/dia ou em dias alternados; ferro EV se intolerância, má absorção ou pressa; transfundir só se instável ou Hb < 7.",
    manejo: [
      "Confirmar: Hb baixa com VCM/HCM baixos e ferritina baixa (< 30 ng/mL; até 100 se inflamação). Procurar a causa: perda menstrual, sangramento digestivo (EDA/colonoscopia no homem e na mulher após a menopausa), dieta, cirurgia bariátrica, doença celíaca.",
      "Sintomas graves, instabilidade, isquemia ou Hb < 7 (< 8 em coronariopata) → concentrado de hemácias (ver Hemocomponentes). Fora disso, ferro e não sangue.",
      "Ferro oral: 1x/dia ou em dias alternados absorve tão bem quanto várias tomadas e dá menos efeito no estômago. Tomar longe de leite, café, chá e antiácido; suco cítrico ajuda.",
      "Ferro EV: intolerância ou falha do oral, má absorção (bariátrica, doença inflamatória), perda contínua, gestação avançada ou pré-operatório próximo.",
      "Déficit total de ferro (Ganzoni): peso (kg) × (Hb alvo − Hb atual) × 2,4 + 500 mg de reserva. Dividir em aplicações.",
      "Resposta esperada: reticulócitos sobem em 7–10 dias e Hb sobe cerca de 1–2 g/dL em 3–4 semanas. Manter o ferro oral por cerca de 3 meses após normalizar a Hb, para repor a reserva.",
    ],
    alarme: ["Anemia com sangramento ativo, dor torácica, dispneia em repouso ou síncope → tratar como urgência.", "Ferro EV: observar reação durante a infusão e por 30 min; não aplicar em infecção ativa grave."],
    rx: [
      { t: "Alta — ferro oral", itens: [
        { m: "Sulfato ferroso 40 mg de ferro elementar (cp)", p: "1–2 cp VO 1x/dia (ou em dias alternados), 1 h antes de refeição, com suco cítrico.", o: "Fezes escuras são esperadas. Conferir o ferro elementar do comprimido (há de 40 e de 60 mg)." },
      ]},
      { t: "Ferro endovenoso", itens: [
        { m: "Sacarato de hidróxido férrico 100 mg/5 mL (Noripurum® EV)", p: "100–200 mg (5–10 mL) por aplicação, até 3x/semana, até completar o déficit calculado. Diluir só em SF 0,9% e infundir devagar (200 mg em pelo menos 30 min).", o: "Pela bula, não diluir mais que 1 mL para 20 mL de SF (100 mg em até 100 mL; 200 mg em até 200 mL)." },
        { m: "Carboximaltose férrica 50 mg/mL (Ferinject®)", p: "Até 20 mg/kg por aplicação, máx. 1.000 mg (20 mL) por semana, em SF 0,9%: até 500 mg em no máx. 100 mL (≥ 6 min); 500–1.000 mg em no máx. 250 mL (≥ 15 min).", o: "Observar 30 min. Não usar no 1º trimestre da gestação. Dose repetida: dosar fósforo, que pode cair muito." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  // PS-01-03 (PSZ 2ª ed.)
  {
    id: "tuberculose", titulo: "Tuberculose pulmonar — esquema básico", area: "adulto", sistema: "Infecções",
    tags: ["tuberculose", "tb", "ripe", "rhze", "baar", "bacilífero", "isoniazida", "rifampicina"],
    resumo: "Tosse ≥ 3 semanas (ou qualquer tempo em populações de risco): isolar, colher escarro (TRM-TB/BAAR) e notificar. Esquema RHZE 2 meses + RH 4 meses, com dose pelo peso.",
    manejo: [
      "Suspeita: tosse persistente, febre vespertina, sudorese noturna, emagrecimento, hemoptise. No PS, máscara cirúrgica no paciente e N95 na equipe; isolamento respiratório se internar.",
      "Diagnóstico: teste rápido molecular (TRM-TB) ou baciloscopia (BAAR) no escarro, radiografia de tórax e teste de HIV para todos.",
      "Notificação compulsória. O tratamento segue na Unidade Básica (tratamento diretamente observado); o PS só inicia se o diagnóstico estiver confirmado e o seguimento garantido.",
      "Esquema básico (> 10 anos): fase de ataque com RHZE por 2 meses e fase de manutenção com RH por 4 meses, tomada única em jejum.",
      "Antes de começar: função hepática; avisar que a urina fica alaranjada. Pedir apoio do especialista em gestante, hepatopata, HIV ou TB fora do pulmão.",
    ],
    alarme: ["Hemoptise volumosa, insuficiência respiratória, icterícia ou vômitos com o esquema (hepatite medicamentosa) → internar."],
    rx: [
      { t: "Fase de ataque — 2 meses", itens: [
        { m: "RHZE (rifampicina 150 + isoniazida 75 + pirazinamida 400 + etambutol 275 mg) — comprimido", p: "20–35 kg: 2 cp; 36–50 kg: 3 cp; 51–70 kg: 4 cp; > 70 kg: 5 cp — VO 1x/dia em jejum." },
      ]},
      { t: "Fase de manutenção — 4 meses", itens: [
        { m: "RH (rifampicina + isoniazida) 150/75 mg ou 300/150 mg", p: "Com 150/75 mg: 20–35 kg 2 cp; 36–50 kg 3 cp; 51–70 kg 4 cp; > 70 kg 5 cp — VO 1x/dia em jejum.", o: "20–35 kg pode usar 1 cp de 300/150 mg." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  // PS-02-03 (PRV)
  {
    id: "hordeolo", titulo: "Hordéolo (terçol) e calázio", area: "adulto", sistema: "Infecções",
    tags: ["terçol", "hordéolo", "calázio", "pálpebra", "olho", "compressa morna"],
    resumo: "Nódulo doloroso na borda da pálpebra: compressa morna e massagem são a base; pomada só em casos selecionados.",
    manejo: [
      "Compressa morna (calor úmido) 5–10 min, 3–5x/dia, seguida de massagem leve para drenar; costuma resolver em 1–2 semanas.",
      "Não espremer nem furar. Higiene da borda palpebral; suspender maquiagem e lente de contato até melhorar.",
      "Pomada antibiótica só se secreção ou blefarite associada; o benefício é pequeno.",
      "Nódulo indolor e persistente (calázio) ou que volta sempre no mesmo lugar → oftalmologia.",
    ],
    alarme: ["Edema e vermelhidão que se espalham pela pálpebra, febre, dor ao mexer o olho ou baixa da visão → celulite periorbitária/orbitária: avaliar com urgência."],
    rx: [
      { t: "Alta — receita", itens: [
        { m: "Compressa morna + massagem", p: "Calor úmido no local por 5–10 min, 3–5x/dia; depois, massagem suave." },
        { m: "Tobramicina 0,3% pomada oftálmica (Tobrex®)", p: "Fina camada no saco conjuntival 3x/dia por 5–7 dias, se secreção ou blefarite.", o: "O guia usa pomada com corticoide (tobramicina + dexametasona); evitar corticoide no olho sem avaliação oftalmológica." },
      ]},
    ],
    notas: [
      { fonte: "PRV", tipo: "diverge", texto: "O guia trata todo hordéolo com pomada de antibiótico + corticoide (Tobradex® ou Maxiflox D®) 3x/dia por 5 dias, além de compressa e massagem. O site prefere só compressa e massagem e, se preciso, antibiótico sem corticoide: corticoide no olho sem lâmpada de fenda pode piorar herpes e subir a pressão ocular." },
    ],
    fontes: ["PRV"],
  },
  // PS-04-03 (PSZ 1ª ed.)
  {
    id: "delirium", titulo: "Delirium (estado confusional agudo)", area: "adulto", sistema: "Psiquiatria",
    tags: ["delirium", "confusão mental", "idoso", "haloperidol", "quetiapina", "agitação"],
    resumo: "Confusão aguda e flutuante com desatenção: achar e tratar a causa; medidas sem remédio primeiro; antipsicótico em dose baixa só se agitação com risco.",
    manejo: [
      "Reconhecer: início agudo, curso flutuante, desatenção e pensamento desorganizado ou nível de consciência alterado (CAM). Forma hipoativa é comum e passa despercebida.",
      "Procurar a causa: infecção (urina, pulmão), dor, retenção urinária, fecaloma, hipóxia, distúrbio de glicose ou eletrólitos, remédios (anticolinérgicos, benzodiazepínicos, opioides), abstinência, AVC.",
      "Medidas sem remédio: acompanhante, óculos e aparelho auditivo, relógio e luz natural de dia, sono à noite, mobilizar cedo, hidratar, evitar contenção e sonda sem necessidade.",
      "Antipsicótico só se agitação que coloca o paciente ou a equipe em risco: menor dose, menor tempo. ECG antes: evitar haloperidol se QTc > 500 ms.",
      "Evitar benzodiazepínico (piora o delirium), exceto na abstinência de álcool ou de benzodiazepínico.",
      "Parkinson ou demência por corpos de Lewy: evitar haloperidol e risperidona; preferir quetiapina em dose baixa.",
    ],
    alarme: ["Rebaixamento do nível de consciência, sinal focal, febre com rigidez de nuca ou sinais de sepse → investigar e tratar como emergência."],
    rx: [
      { t: "Se agitação com risco", itens: [
        { m: "Haloperidol 5 mg/mL (ou cp 1 mg / 5 mg)", p: "0,5–1 mg VO, IM ou EV; repetir a cada 30–60 min se preciso.", o: "Idoso: raramente precisa de mais de 3–5 mg no dia. Monitorizar QTc e sinais extrapiramidais." },
        { m: "Quetiapina 25 mg", p: "12,5–25 mg VO à noite; aumentar 25–50 mg se preciso.", o: "Preferir no Parkinson/Lewy. Dá sono e hipotensão postural." },
        { m: "Risperidona 1 mg", p: "0,25–0,5 mg VO à noite (ou 12/12 h se sintomas de dia)." },
        { m: "Olanzapina 5 mg", p: "2,5–5 mg VO à noite.", o: "Opção se intolerância às demais." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "sd-serotoninergica", titulo: "Síndrome serotoninérgica", area: "adulto", sistema: "Psiquiatria",
    tags: ["serotonina", "isrs", "tramadol", "clônus", "hipertermia", "ciproeptadina"],
    resumo: "Uso de serotoninérgicos + clônus, agitação, hiper-reflexia, tremor e hipertermia: suspender as drogas, benzodiazepínico e suporte; ciproeptadina nos moderados.",
    manejo: [
      "Pensar após início, aumento ou associação de ISRS/IRSN, tricíclicos, IMAO, tramadol, ondansetrona, linezolida, triptanos, lítio, MDMA.",
      "Critérios de Hunter: clônus espontâneo; ou clônus induzível/ocular + agitação ou sudorese; ou tremor + hiper-reflexia; ou hipertonia + T > 38 °C + clônus.",
      "Suspender todos os serotoninérgicos: é a base do tratamento. Leves costumam melhorar em 24 h.",
      "Agitação: benzodiazepínico. Evitar contenção mecânica (piora a rigidez, a temperatura e a rabdomiólise).",
      "Moderada/grave: hidratar (RL 20–30 mL/kg), alvo de diurese 50–100 mL/h; monitor, CPK, função renal.",
      "Antitérmico não funciona (a febre é muscular). Hipertermia > 41 °C: sedação, IOT e bloqueador neuromuscular não despolarizante; evitar succinilcolina.",
      "Diferenciar de síndrome neuroléptica maligna (instalação lenta, rigidez em cano de chumbo, bradirreflexia).",
    ],
    alarme: ["T > 41 °C, rigidez intensa, rebaixamento ou instabilidade hemodinâmica → UTI."],
    rx: [
      { t: "No PS", itens: [
        { m: "Diazepam 10 mg/2 mL", p: "5–10 mg EV lento (ou 0,1–0,2 mg/kg); repetir conforme agitação e rigidez." },
        { m: "Ciproeptadina 4 mg (cp)", p: "12 mg VO ou por SNG de ataque; depois 2 mg a cada 2 h enquanto houver sintomas; manutenção 8 mg 6/6 h.", o: "Máx. 32 mg/dia. Só existe VO: triturar na sonda. Dá sono." },
        { m: "Ringer lactato", p: "20–30 mL/kg EV nas formas moderadas/graves; manter diurese 50–100 mL/h." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "snm", titulo: "Síndrome neuroléptica maligna", area: "adulto", sistema: "Psiquiatria",
    tags: ["neuroléptico", "antipsicótico", "rigidez", "hipertermia", "cpk", "dantroleno", "bromocriptina"],
    resumo: "Antipsicótico (ou retirada de antiparkinsoniano) + febre, rigidez em cano de chumbo, confusão e disautonomia com CPK alta: suspender a droga, resfriar, hidratar; bromocriptina e dantroleno nos graves.",
    manejo: [
      "Instala-se em dias, geralmente nas 2 primeiras semanas de antipsicótico ou após aumento de dose; também na retirada brusca de levodopa.",
      "Suspender o antipsicótico (e qualquer antidopaminérgico: metoclopramida, prometazina). Se foi retirada de levodopa, reintroduzir.",
      "Suporte: resfriamento físico, SF/RL para proteger o rim (CPK e mioglobinúria), corrigir eletrólitos, profilaxia de TVP.",
      "Agitação: benzodiazepínico (lorazepam ou diazepam). Não usar antipsicótico para sedar.",
      "Grave (T muito alta, rigidez intensa, instabilidade): UTI, bromocriptina ou amantadina; dantroleno se hipertermia ou rigidez extrema.",
      "Após a melhora, esperar pelo menos 2 semanas antes de voltar com antipsicótico; preferir atípico em dose baixa.",
    ],
    alarme: ["Hipertermia, rigidez com rabdomiólise, insuficiência renal, PA lábil ou rebaixamento → UTI."],
    rx: [
      { t: "Casos moderados a graves", itens: [
        { m: "Bromocriptina 2,5 mg", p: "2,5 mg VO/SNG 8/8 h; subir até 5–10 mg 8/8 h conforme a resposta.", o: "Máx. 40 mg/dia. Manter cerca de 10 dias e reduzir aos poucos. Pode piorar psicose e baixar a PA." },
        { m: "Amantadina 100 mg", p: "100 mg VO/SNG 12/12 h (até 8/8 h).", o: "Alternativa à bromocriptina; máx. 400 mg/dia." },
        { m: "Dantroleno 20 mg (frasco)", p: "1–2,5 mg/kg EV; repetir 1 mg/kg a cada 6 h se preciso.", o: "Máx. 10 mg/kg/dia. Se hipertermia ou rigidez extrema. Contraindicado na doença hepática. Depois passar para VO." },
        { m: "Diazepam 10 mg/2 mL", p: "5–10 mg EV lento se agitação." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "ascite-pbe", titulo: "Ascite e peritonite bacteriana espontânea (PBE)", area: "adulto", sistema: "Gastrointestinal",
    tags: ["cirrose", "ascite", "pbe", "paracentese", "espironolactona", "albumina", "gasa"],
    resumo: "Puncionar toda ascite nova e todo cirrótico com ascite que interna. PMN > 250/mm³ = PBE: ceftriaxona + albumina, sem esperar a cultura.",
    manejo: [
      "Paracentese diagnóstica na ascite nova, na internação do cirrótico com ascite e sempre que houver febre, dor abdominal, encefalopatia, piora renal, sangramento digestivo ou choque. INR alto ou plaqueta baixa não impedem a punção.",
      "Pedir celularidade com diferencial, cultura (semear em frasco de hemocultura na beira do leito), albumina e proteína. GASA (albumina do sangue − da ascite) ≥ 1,1 g/dL indica hipertensão portal.",
      "Vários germes na cultura, glicose baixa ou ar livre: pensar em peritonite secundária → TC e cirurgia.",
      "Ascite: limitar sódio a 2 g/dia (≈ 5 g de sal). Restringir água só se Na < 125.",
      "Diurético: perder no máximo 0,5 kg/dia (1 kg/dia se houver edema de pernas). Conferir Na, K e creatinina.",
      "Suspender diurético se Na < 125, piora da creatinina, encefalopatia ou potássio muito alterado.",
      "Evitar AINE, IECA/BRA e aminoglicosídeo. Betabloqueador: suspender se houver hipotensão.",
      "PBE sem melhora em 48 h: repetir a paracentese; se os PMN não caíram, ampliar o antibiótico e procurar foco secundário.",
      "Após PBE: profilaxia até o transplante ou a ascite sumir. Encaminhar ao hepatologista.",
    ],
    alarme: ["PBE, creatinina subindo, Na < 125, encefalopatia, hipotensão, sangramento digestivo ou ascite tensa com falta de ar → internar."],
    rx: [
      { t: "Ascite — receita", itens: [
        { m: "Espironolactona 100 mg", p: "1 cp VO pela manhã; subir 100 mg a cada 3–4 dias ou mais, se preciso (máx. 400 mg/dia).", o: "Não usar com K alto ou creatinina subindo. Pode causar ginecomastia." },
        { m: "Furosemida 40 mg", p: "1 cp VO pela manhã, junto com a espironolactona (máx. 160 mg/dia).", o: "Associar se edema, K alto ou resposta fraca. Manter a proporção 100 mg : 40 mg." },
      ]},
      { t: "PBE — internação", itens: [
        { m: "Ceftriaxona 1 g", p: "2 g EV 1x/dia por 5–7 dias." },
        { m: "Cefotaxima 1 g", p: "2 g EV 8/8–12/12 h por 5–7 dias.", o: "Alternativa." },
        { m: "Piperacilina + tazobactam 4,5 g", p: "4,5 g EV 6/6 h.", o: "PBE adquirida no hospital, germe resistente prévio ou paciente grave; meropenem conforme a CCIH. Ajustar ao rim." },
        { m: "Albumina humana 20% (frasco 50 mL = 10 g)", p: "1,5 g/kg EV nas primeiras 6 h e 1 g/kg no 3º dia.", o: "Mais benefício se creatinina, ureia ou bilirrubina altas. Vigiar congestão." },
      ]},
      { t: "Paracentese de alívio", itens: [
        { m: "Albumina humana 20% (frasco 50 mL = 10 g)", p: "8 g por litro retirado, quando sair mais de 5 L.", o: "Ex.: 6 L = 48 g ≈ 5 frascos." },
      ]},
      { t: "Profilaxia após PBE", itens: [
        { m: "Norfloxacino 400 mg", p: "1 cp VO 1x/dia, contínuo." },
        { m: "Sulfametoxazol + trimetoprima 800/160 mg", p: "1 cp VO 1x/dia.", o: "Alternativa. Vigiar potássio, sobretudo com espironolactona." },
        { m: "Ciprofloxacino 500 mg", p: "1 cp VO 1x/dia.", o: "Alternativa." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  // PS-02-04 (PRV)
  {
    id: "otite-externa", titulo: "Otite externa aguda", area: "adulto", sistema: "Otorrino",
    tags: ["otite", "ouvido", "otalgia", "otite do nadador", "gotas otológicas", "ciprofloxacino", "otite externa necrotizante"],
    resumo: "Dor ao puxar a orelha ou apertar o trago, com canal inchado: gota otológica com antibiótico por 7 dias e analgésico. Antibiótico oral só em casos selecionados.",
    manejo: [
      "Otoscopia: ver se o tímpano está íntegro antes de escolher a gota. Tímpano que não dá para ver conta como possível perfuração.",
      "Tímpano perfurado, tubo de ventilação ou dúvida: só gota não ototóxica (quinolona sem neomicina). Neomicina e polimixina podem lesar o ouvido interno.",
      "Limpar o canal com aspiração ou algodão seco. Não irrigar com água.",
      "Canal muito fechado: colocar pavio (mecha) embebido na gota por 24–72 h, para o remédio entrar.",
      "Pingar deitado de lado e ficar assim 3–5 min. Manter o ouvido seco: proteger no banho, sem piscina, cotonete ou fone até curar.",
      "Antibiótico oral só se a infecção passou do canal (celulite da orelha ou da face), imunossupressão, diabetes mal controlado ou se a gota não entra.",
      "Reavaliar se não melhorar em 48–72 h: checar uso da gota, pavio, fungo (coceira, hifas) e alergia à neomicina.",
    ],
    alarme: [
      "Idoso, diabético ou imunossuprimido com dor intensa que não cede, tecido de granulação no canal ou paralisia facial → otite externa necrotizante: internar, imagem, antibiótico EV contra Pseudomonas e otorrino.",
      "Dor e inchaço atrás da orelha, com orelha deslocada → pensar em mastoidite.",
    ],
    rx: [
      { t: "Alta — tímpano íntegro", itens: [
        { m: "Ciprofloxacino 2 mg/mL + hidrocortisona 10 mg/mL (Otociriax®)", p: "3 gotas no ouvido afetado 12/12 h por 7 dias.", o: "Agitar antes. Contraindicado com tímpano perfurado, infecção por vírus ou fungo e em < 1 ano." },
        { m: "Fluocinolona + neomicina + polimixina B + lidocaína (Elotin®)", p: "3 gotas no ouvido afetado 8/8 h por 7 dias.", o: "2ª opção: a neomicina causa alergia com frequência. Contraindicado com tímpano perfurado, herpes, varicela ou fungo." },
      ]},
      { t: "Alta — tímpano perfurado, tubo ou dúvida", itens: [
        { m: "Ciprofloxacino 3 mg/mL — solução otológica", p: "3 gotas no ouvido afetado 12/12 h por 7 dias.", o: "Sem neomicina nem corticoide. Conferir a bula do produto e encaminhar ao otorrino." },
      ]},
      { t: "Dor", itens: [
        { m: "Ibuprofeno 600 mg", p: "1 cp VO 8/8 h após refeição por 3 dias." },
        { m: "Dipirona 1 g", p: "1 cp VO 6/6 h se dor." },
      ]},
      { t: "Se passou do canal ou alto risco", itens: [
        { m: "Ciprofloxacino 500 mg", p: "1 cp VO 12/12 h por 7–10 dias, junto com a gota.", o: "Só adulto. Ajustar ao rim. Suspeita de forma necrotizante não é para tratar em casa." },
      ]},
    ],
    notas: [
      { fonte: "PRV", tipo: "diverge", texto: "O guia põe a gota com neomicina (Elotin®) como receita padrão. O site prefere a quinolona: funciona igual, causa menos alergia e, sem corticoide, há opção para tímpano perfurado." },
      { fonte: "PRV", tipo: "acrescenta", texto: "No banho, o guia manda tapar o ouvido com algodão embebido em óleo. Serve para a água não entrar; tirar logo depois." },
    ],
    fontes: ["PRV"],
  },
  {
    id: "cerume", titulo: "Cerume impactado (rolha de cera)", area: "adulto", sistema: "Otorrino",
    tags: ["cera", "cerúmen", "ouvido tampado", "lavagem otológica", "hipoacusia"],
    resumo: "Tratar só se incomoda, abafa a audição ou impede o exame: gota para amolecer por alguns dias e, depois, remoção.",
    manejo: [
      "Cera sem sintoma e que não atrapalha o exame não precisa sair.",
      "Antes de gota ou lavagem, perguntar por: tímpano perfurado, tubo de ventilação, cirurgia de ouvido, dor ou secreção. Se houver, não pingar nem lavar: remoção sob visão pelo otorrino.",
      "Lavagem: soro em temperatura do corpo (frio ou quente dá vertigem), jato para cima e para trás, sem força. Parar se houver dor ou tontura.",
      "Diabético, imunossuprimido e quem usa anticoagulante têm mais risco com a remoção: preferir retirada sob visão e observar otite externa.",
      "Fazer otoscopia depois. Se a audição não voltou com o canal limpo, investigar outra causa.",
      "Nada de cotonete, grampo ou vela de ouvido.",
    ],
    alarme: ["Perda súbita de audição, sobretudo de um lado só e com canal livre → avaliação do otorrino em urgência (surdez súbita)."],
    rx: [
      { t: "Alta — escolher uma gota", itens: [
        { m: "Hidroxiquinolina 0,4 mg/mL + trolamina 140 mg/mL (Cerumin®)", p: "5 gotas no ouvido afetado 8/8 h por 5–7 dias; ficar deitado de lado 5 min." },
        { m: "Peróxido de carbamida 100 mg/mL (Aceratum®)", p: "5 gotas no ouvido afetado 12/12 h por até 4 dias seguidos.", o: "Contraindicado com tímpano perfurado, tubo, dor, infecção, pós-operatório de ouvido e na amamentação. < 12 anos só com orientação médica." },
        { m: "Peróxido de ureia 100 mg/mL (Oticerim®)", p: "5 gotas no ouvido afetado 8/8 h por 3–4 dias.", o: "É a mesma substância do Aceratum®: usar os mesmos cuidados." },
      ]},
      { t: "Retorno", itens: [
        { m: "Reavaliação e lavagem otológica", p: "Após terminar as gotas (4–7 dias), se o ouvido ainda estiver tampado." },
      ]},
    ],
    notas: [
      { fonte: "PRV", tipo: "diverge", texto: "O guia não cita contraindicações das gotas. O site acrescenta: não usar com tímpano perfurado, tubo, dor ou infecção, como manda a bula do Aceratum®." },
      { fonte: "PRV", tipo: "diverge", texto: "O guia marca lavagem para todos após 5–7 dias de gota. Se a cera saiu e a audição voltou, não precisa lavar." },
    ],
    fontes: ["PRV"],
  },
  {
    id: "rinite-alergica", titulo: "Rinite alérgica", area: "adulto", sistema: "Otorrino",
    tags: ["rinite", "alergia", "espirro", "coriza", "bilastina", "mometasona", "corticoide nasal"],
    resumo: "Espirro, coceira, coriza clara e nariz tampado, sem febre. Leve e de vez em quando: anti-histamínico. Persistente ou que atrapalha o dia: corticoide nasal.",
    manejo: [
      "Intermitente: menos de 4 dias por semana ou menos de 4 semanas seguidas. Persistente: 4 ou mais dias por semana e por 4 ou mais semanas.",
      "Corticoide nasal é o que mais funciona, sobretudo para nariz tampado. Leva dias para o efeito pleno: usar todo dia, não só na crise.",
      "Técnica: cabeça um pouco para baixo, jato apontado para fora (lado da orelha), longe do septo. Lavar o nariz antes.",
      "Lavagem com SF 0,9% 3x/dia; reduzir contato com poeira, mofo, pelo e fumaça.",
      "Descongestionante nasal por no máximo 3–5 dias (rinite de rebote).",
      "Evitar anti-histamínico antigo (dexclorfeniramina, prometazina): dá sono e atrapalha dirigir.",
      "Perguntar por chiado e falta de ar: asma costuma vir junto.",
    ],
    alarme: ["Sintoma de um lado só, sangue, secreção com mau cheiro, dor facial forte ou perda de olfato persistente → não é rinite simples: otorrino."],
    rx: [
      { t: "Intermitente leve — receita", itens: [
        { m: "Bilastina 20 mg", p: "1 cp VO 1x/dia, 1 h antes ou 2 h depois de comer ou tomar suco de fruta, enquanto houver sintoma.", o: "A partir de 12 anos. Não dá sono na maioria." },
        { m: "Loratadina 10 mg", p: "1 cp VO 1x/dia.", o: "Alternativa, com ou sem comida." },
        { m: "Soro fisiológico 0,9% nasal", p: "Lavar cada narina com 10–20 mL 3x/dia." },
      ]},
      { t: "Persistente ou moderada a grave — receita", itens: [
        { m: "Mometasona 50 mcg/jato spray nasal", p: "2 jatos em cada narina 1x/dia por 30 dias; ao controlar, 1 jato em cada narina.", o: "Pode sangrar o nariz: rever a técnica." },
        { m: "Bilastina 20 mg", p: "1 cp VO 1x/dia, longe das refeições, se coceira ou espirro persistirem." },
        { m: "Soro fisiológico 0,9% nasal", p: "Lavar cada narina com 20 mL 3x/dia, antes do spray." },
      ]},
    ],
    notas: [
      { fonte: "PRV", tipo: "concorda", texto: "Intermitente: bilastina 20 mg + lavagem nasal. Persistente: somar mometasona 1–2 jatos por narina 1x/dia por 30 dias." },
      { fonte: "PRV", tipo: "acrescenta", texto: "Se o corticoide nasal sozinho não bastar, a diretriz ARIA 2024–2025 sugere a associação de corticoide + anti-histamínico, os dois no mesmo spray (ex.: azelastina + fluticasona)." },
    ],
    fontes: ["PRV"],
  },
  // PS-04-04 (PSZ 1ª ed.)
  {
    id: "herpes-simples", titulo: "Herpes simples labial, oral e formas graves", area: "adulto", sistema: "Infecções",
    tags: ["herpes", "herpes labial", "aciclovir", "valaciclovir", "gengivoestomatite", "encefalite herpética"],
    resumo: "Antiviral VO cedo, de preferência no formigamento. EV só para doença grave, imunossuprimido ou encefalite.",
    manejo: [
      "Crise labial leve no paciente saudável some sozinha; tratar se for dolorosa, extensa ou frequente.",
      "O remédio rende mais nas primeiras 24–48 h. Na 1ª infecção, tratar mesmo depois, se ainda surgem lesões.",
      "Não furar as bolhas; lavar as mãos; não beijar nem dividir copo e batom até secar. Evitar contato com recém-nascido.",
      "Crises muito frequentes: supressão diária, com reavaliação em 4–6 meses.",
      "Aciclovir e valaciclovir são eliminados pelo rim: reduzir a dose na doença renal.",
      "Lesão genital: ver Herpes genital.",
    ],
    alarme: [
      "Febre com confusão, convulsão ou mudança de comportamento → encefalite: começar aciclovir EV sem esperar o exame do líquor.",
      "Olho vermelho, dor ou lesão perto do olho → oftalmologista; não usar colírio com corticoide.",
      "Recém-nascido, imunossuprimido ou eczema com lesões espalhadas → internar.",
    ],
    rx: [
      { t: "Crise labial — receita", itens: [
        { m: "Valaciclovir 500 mg", p: "2 g (4 cp) VO 12/12 h por 1 dia (2 doses), no começo dos sintomas.", o: "Reduzir se ClCr < 50." },
        { m: "Aciclovir 200 mg", p: "1 cp VO 5x/dia (pular a dose da madrugada) por 5 dias.", o: "Alternativa: 400 mg 8/8 h por 5 dias." },
        { m: "Fanciclovir 500 mg", p: "1 g (2 cp) VO 12/12 h por 1 dia (2 doses).", o: "Alternativa de 1 dia; reduzir se ClCr < 60." },
        { m: "Dipirona 1 g", p: "1 cp VO 6/6 h se dor." },
      ]},
      { t: "1ª infecção (boca e gengiva) — receita", itens: [
        { m: "Aciclovir 400 mg", p: "1 cp VO 8/8 h por 7–10 dias.", o: "Ou 200 mg 5x/dia." },
      ]},
      { t: "Supressão", itens: [
        { m: "Aciclovir 400 mg", p: "1 cp VO 12/12 h por 4–6 meses; depois reavaliar." },
      ]},
      { t: "Grave (internação)", itens: [
        { m: "Aciclovir 250 mg (frasco)", p: "Pele e mucosa: 5–10 mg/kg EV 8/8 h até melhorar; depois passar para VO.", o: "Correr em 1 h, com boa hidratação (pode cristalizar no rim).", k: { d: [5, 10] } },
        { m: "Aciclovir 250 mg (frasco) — encefalite", p: "10 mg/kg EV 8/8 h por 14–21 dias.", o: "ClCr 30–49: 12/12 h; 10–29: 1x/dia.", k: { d: 10 } },
      ]},
    ],
    notas: [
      { fonte: "PSZ", tipo: "diverge", texto: "A 1ª edição do guia usa 20 mg/kg EV 8/8 h para herpes neonatal e para encefalite (a 2ª edição corrigiu para 10–12,5 mg/kg na encefalite). Essa dose é a do recém-nascido. No adulto com encefalite são 10 mg/kg 8/8 h: 20 mg/kg aumenta o risco de lesão renal e de confusão pelo remédio." },
      { fonte: "PSZ", tipo: "diverge", texto: "O guia usa aciclovir por 5–10 dias em qualquer crise. Na recorrência, 5 dias bastam; 7–10 dias ficam para a 1ª infecção. Valaciclovir em 1 dia não está no guia e facilita a adesão." },
      { fonte: "PSZ", tipo: "acrescenta", texto: "Supressão: o guia oferece acima de 5 crises por ano, com aciclovir 400 mg 12/12 h por 4–6 meses." },
      // PS-01-08 (PSZ 2ª ed.)
      { fonte: "PSZ", tipo: "acrescenta", texto: "A 2ª edição traz esquemas curtos para a recorrência no imunocompetente: aciclovir 800 mg 8/8 h por 2 dias ou fanciclovir 1 g 12/12 h por 1 dia. Supressão só com mais de 6 crises por ano (aciclovir 400 mg 12/12 h; o mesmo no imunossuprimido). EV: 5 mg/kg 8/8 h por 5–7 dias; encefalite 10–12,5 mg/kg 8/8 h por 14–21 dias; recém-nascido 20 mg/kg 8/8 h. Fanciclovir entrou na prescrição." },
      // PS-01-09 (PSZ 2ª ed.)
      { fonte: "PSZ", tipo: "diverge", texto: "O guia lista aciclovir creme 5x/dia por 5 dias como 1ª opção. O creme encurta a crise em cerca de meio dia: serve para crise leve e isolada. Crise extensa, dolorosa ou frequente: antiviral VO." },
    ],
    fontes: ["PSZ"],
  },
  {
    id: "antimicrobianos", titulo: "Antimicrobianos — doses usuais no adulto e ajuste renal", area: "adulto", sistema: "Infecções",
    tags: ["antibiótico", "atb", "dose", "clearance", "ajuste renal", "amoxicilina", "ceftriaxona", "ciprofloxacino", "levofloxacino", "meropenem", "tazocin"],
    resumo: "Consulta rápida de dose. A escolha e a duração dependem do foco: ver a condição específica.",
    manejo: [
      "Antes de prescrever: alergia, função renal, gestação e antibiótico usado nos últimos 3 meses.",
      "Na sepse, a 1ª dose é sempre cheia; o ajuste renal vale para as seguintes. Usar a calculadora de clearance.",
      "Sem ajuste renal de rotina: ceftriaxona, azitromicina, doxiciclina e metronidazol.",
      "Doses para ClCr baixo valem para quem não faz diálise; na diálise, falar com a farmácia ou a nefrologia.",
      "Quinolona: risco de ruptura de tendão (mais em > 60 anos, com corticoide ou transplante), QT longo e hipoglicemia. Deixar para quando não houver opção mais segura.",
      "Gestante: evitar quinolona e doxiciclina.",
      "Reavaliar em 48–72 h: culturas, passar para VO, encurtar ou suspender.",
    ],
    alarme: ["Anafilaxia prévia a penicilina: não usar amoxicilina, piperacilina nem benzatina sem avaliação."],
    rx: [
      { t: "Via oral", itens: [
        { m: "Amoxicilina + clavulanato 875/125 mg", p: "1 cp 12/12 h (ou 500/125 mg 8/8 h), com comida.", o: "ClCr < 30: não usar o de 875; 500/125 mg 12/12 h." },
        { m: "Cefuroxima 500 mg", p: "1 cp 12/12 h, com comida.", o: "ClCr < 30: 1x/dia." },
        { m: "Azitromicina 500 mg", p: "1 cp 1x/dia por 3–5 dias.", o: "Prolonga o QT." },
        { m: "Claritromicina 500 mg", p: "1 cp 12/12 h.", o: "ClCr < 30: 1x/dia. Muitas interações (sinvastatina, colchicina)." },
        { m: "Ciprofloxacino 500 mg", p: "1 cp 12/12 h.", o: "ClCr < 30: 1x/dia. Longe de leite, cálcio e ferro." },
        { m: "Levofloxacino 750 mg", p: "1 cp 1x/dia.", o: "ClCr 20–49: 750 mg em dias alternados." },
        { m: "Sulfametoxazol + trimetoprima 800/160 mg", p: "1 cp 12/12 h.", o: "ClCr 15–30: metade da dose; < 15: evitar. Sobe o potássio, mais com IECA/BRA ou espironolactona." },
        { m: "Doxiciclina 100 mg", p: "1 cp 12/12 h, com água e sem deitar por 30 min." },
        { m: "Metronidazol 400 mg", p: "1 cp 8/8 h.", o: "Sem álcool durante o uso e por 3 dias." },
        { m: "Fosfomicina 3 g (envelope)", p: "Dose única ao deitar, com a bexiga vazia.", o: "Só para cistite." },
      ]},
      { t: "Endovenosa", itens: [
        { m: "Ceftriaxona 1 g", p: "1–2 g 1x/dia.", o: "Meningite: 2 g 12/12 h." },
        { m: "Cefepima 1 g", p: "1–2 g 12/12 h; grave ou Pseudomonas: 2 g 8/8 h.", o: "Ajustar se ClCr < 60: em excesso causa confusão e convulsão." },
        { m: "Piperacilina + tazobactam 4,5 g", p: "4,5 g 8/8 h; sepse ou Pseudomonas: 6/6 h.", o: "ClCr < 20: 4,5 g 12/12 h." },
        { m: "Meropeném 1 g", p: "1 g 8/8 h.", o: "ClCr 26–50: 1 g 12/12 h; 10–25: 500 mg 12/12 h. Reservar para resistente (ESBL)." },
        { m: "Ciprofloxacino 400 mg/200 mL", p: "400 mg 12/12 h, em 1 h; Pseudomonas: 8/8 h.", o: "ClCr < 30: 1x/dia." },
        { m: "Levofloxacino 500 mg/100 mL", p: "750 mg 1x/dia (500 mg em infecção leve), em 60–90 min.", o: "Mesmo ajuste da via oral." },
      ]},
      { t: "Intramuscular", itens: [
        { m: "Penicilina G benzatina 1.200.000 UI", p: "Faringoamigdalite: 1,2 milhão UI dose única. Sífilis: ver a condição.", o: "IM profunda. Nunca EV (parada cardíaca)." },
      ]},
    ],
    notas: [
      { fonte: "PSZ", tipo: "acrescenta", texto: "A lista de base é a do guia, que só traz dose e intervalo. Ajuste renal, alertas e doses para infecção grave foram somados com tabela hospitalar atual (Vanderbilt, 2025)." },
      { fonte: "PSZ", tipo: "diverge", texto: "O guia usa levofloxacino EV 500 mg 1x/dia e cefepima 1 g 12/12 h. Em pneumonia, pielonefrite ou sepse essas doses são baixas: usar levofloxacino 750 mg e cefepima 2 g." },
    ],
    fontes: ["PSZ"],
  },
  // PS-01-05 (PSZ 2ª ed.)
  {
    id: "neutropenia-febril", titulo: "Neutropenia febril", area: "adulto", sistema: "Infecções",
    tags: ["neutropenia", "quimioterapia", "febre", "mascc", "câncer", "cefepima", "neutrófilos"],
    resumo: "Febre em quem faz quimioterapia é emergência: culturas e antibiótico em até 1 h, sem esperar o hemograma. MASCC separa quem pode tratar em casa.",
    manejo: [
      "Definição: temperatura oral ≥ 38,3 °C, ou ≥ 38 °C por 1 h, com neutrófilos < 500/mm³ (ou queda esperada abaixo disso em 48 h).",
      "Colher antes do antibiótico, sem atrasar: 2 pares de hemocultura (um de cada via do cateter central, se houver, e um periférico), hemograma, função renal e hepática, eletrólitos, lactato e urina. Imagem conforme o quadro.",
      "Procurar foco: boca, pele, cateter, pulmão, abdome e região perianal (só olhar). Pode faltar pus, porque faltam neutrófilos.",
      "Não fazer toque retal, medir temperatura retal nem aplicar injeção IM.",
      "MASCC (soma até 26): sintomas ausentes/leves 5 ou moderados 3; sem hipotensão 5; sem DPOC 4; tumor sólido ou sem infecção fúngica prévia 4; sem desidratação 3; veio de casa 3; idade < 60 anos 2.",
      "Alto risco (internar, ATB EV): MASCC < 21, neutropenia esperada > 7 dias, instabilidade, pneumonia, confusão, dor abdominal nova, leucemia em indução ou transplante de medula.",
      "Baixo risco (MASCC ≥ 21): 1ª dose no PS e observar por pelo menos 4 h. Alta só se come e bebe, mora perto (até 1 h), tem acompanhante 24 h, telefone e reavaliação diária por 3 dias ou mais. Combinar com a oncologia.",
      "Quem já usa quinolona como profilaxia não deve tratar com quinolona oral.",
      "Vancomicina não é de rotina: só se cateter ou pele infectados, pneumonia, instabilidade ou MRSA. Parar em 48–72 h se as culturas não mostrarem gram-positivo.",
      "Febre que persiste após 4–7 dias de antibiótico, com neutropenia longa: investigar e tratar fungo (TC de tórax, galactomanana, infectologista).",
      "Parar o antibiótico: sem foco, quando afebril e com neutrófilos em alta (> 500/mm³). Com infecção documentada, pelo tempo dela (em geral 10–14 dias).",
      "G-CSF não é de rotina no tratamento; discutir com a oncologia no caso grave.",
    ],
    alarme: ["Hipotensão, lactato alto, confusão ou falta de ar → tratar como sepse (ver Sepse e choque séptico).", "Em casa: febre após 2–3 dias de remédio, vômito, calafrio ou piora → voltar na hora e internar."],
    rx: [
      { t: "Alto risco — internação (escolher um)", itens: [
        { m: "Cefepima 2 g", p: "2 g EV 8/8 h.", o: "Ajustar ao rim: em excesso causa confusão e convulsão." },
        { m: "Piperacilina + tazobactam 4,5 g", p: "4,5 g EV 6/6 h.", o: "Boa opção se foco abdominal ou perianal." },
        { m: "Meropenem 1 g", p: "1 g EV 8/8 h.", o: "Germe ESBL prévio, foco abdominal grave ou instabilidade." },
      ]},
      { t: "Acrescentar se houver indicação", itens: [
        { m: "Vancomicina 500 mg", p: "25 mg/kg EV de ataque, depois 15–20 mg/kg EV 12/12 h.", o: "Sempre EV aqui. Ajustar pelo nível e pelo rim." },
        { m: "Vancomicina oral 125 mg", p: "125 mg VO 6/6 h por 10 dias.", o: "Só para C. difficile. Sem cápsula: usar a solução do frasco-ampola por boca." },
      ]},
      { t: "Baixo risco — alta com receita", itens: [
        { m: "Ciprofloxacino 500 mg", p: "1 cp VO 12/12 h.", o: "Alguns protocolos usam 750 mg 12/12 h." },
        { m: "Amoxicilina + clavulanato 875/125 mg", p: "1 cp VO 12/12 h, junto com o ciprofloxacino.", o: "Alérgico a penicilina: trocar por clindamicina 600 mg 8/8 h." },
        { m: "Dipirona 1 g", p: "1 cp VO 6/6 h se febre, depois de medir e anotar a temperatura." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  // PS-02-05 (PRV)
  {
    id: "resfriado", titulo: "Resfriado comum", area: "adulto", sistema: "Respiratório",
    tags: ["resfriado", "ivas", "coriza", "tosse", "congestão nasal", "antigripal", "xarope", "descongestionante", "dor de garganta"],
    resumo: "Virose leve que passa em 7–10 dias. Tratar só o que incomoda, com poucos remédios; antibiótico não ajuda.",
    manejo: [
      "Coriza, espirro, garganta irritada, tosse e pouca ou nenhuma febre. Febre alta de início súbito com dor no corpo: pensar em gripe, covid-19 ou dengue.",
      "Escolher um remédio para cada sintoma que incomoda. Lavagem nasal, líquidos e repouso são a base.",
      "Secreção amarela ou verde não indica bactéria. A tosse pode durar até 3 semanas.",
      "Antes de receitar antigripal, ler a fórmula: quase todos têm paracetamol, dipirona ou AAS. Somar com o que o paciente já toma e não duplicar.",
      "Suspeita de dengue: nada de AAS nem AINE, nem dentro de antigripal.",
      "Anti-histamínico antigo (clorfeniramina, bronfeniramina) dá sono e confunde o idoso; evitar em glaucoma de ângulo fechado e próstata aumentada. Não dirigir.",
      "Descongestionante: evitar em hipertensão descontrolada, doença coronária, arritmia e uso de IMAO. O nasal, no máximo 3 dias (congestão de rebote).",
      "Xarope para tosse (antitussígeno, expectorante ou mucolítico) tem pouca evidência: opcional e por poucos dias.",
      "Não usar clobutinol: suspenso pela Anvisa em abril de 2026 por risco de arritmia grave.",
    ],
    alarme: [
      "Falta de ar, SpO₂ < 95%, dor no peito, confusão ou prostração → reavaliar na hora.",
      "Febre por mais de 3 dias, sintomas por mais de 10 dias ou piora depois de melhorar → pensar em pneumonia ou sinusite bacteriana.",
    ],
    rx: [
      { t: "Alta — receita básica", itens: [
        { m: "Soro fisiológico 0,9% nasal", p: "Lavar cada narina com 10–20 mL, 3–4x/dia." },
        { m: "Dipirona 500 mg", p: "1–2 cp VO 6/6 h se dor ou febre." },
        { m: "Paracetamol 750 mg", p: "1 cp VO 6/6 h se dor ou febre.", o: "Alternativa à dipirona. Contar o paracetamol dos antigripais." },
        { m: "Ibuprofeno 400 mg", p: "1 cp VO 8/8 h após comer, por até 3 dias.", o: "Só se não houver suspeita de dengue, doença renal, úlcera, anticoagulante ou gestação." },
      ]},
      { t: "Se o sintoma incomodar (escolher)", itens: [
        { m: "Oximetazolina 0,05% nasal (adulto)", p: "1–2 jatos em cada narina 12/12 h, por no máximo 3 dias.", o: "Nariz muito tampado. Ver restrições no manejo." },
        { m: "Benzidamina 3 mg (pastilha)", p: "Dissolver 1 na boca se dor de garganta; máx. 10/dia." },
        { m: "Flurbiprofeno 8,75 mg (pastilha)", p: "Dissolver 1 na boca a cada 3–6 h; máx. 5/dia, por até 3 dias.", o: "É AINE: mesmas restrições do ibuprofeno; não usar junto." },
        { m: "Mel", p: "1–2 colheres de chá, puro ou em bebida morna, à noite se tosse.", o: "Cuidado no diabético." },
        { m: "Levodropropizina 30 mg/5 mL xarope", p: "10 mL VO 8/8 h se tosse seca que atrapalha o sono, por até 7 dias.", o: "Opcional: benefício pequeno. Não usar se tosse com muito catarro, na gestação ou na amamentação." },
      ]},
    ],
    notas: [
      { fonte: "PRV", tipo: "diverge", texto: "O guia lista o xarope Hytós®, com clobutinol. A Anvisa suspendeu fabricação, venda e uso de todos os produtos com essa substância em abril de 2026, porque ela pode prolongar o QT e causar arritmia grave. Não prescrever." },
      { fonte: "PRV", tipo: "diverge", texto: "O guia usa comprimidos e xaropes com fenilefrina para nariz tampado. Por via oral, ela não funcionou melhor que placebo: a FDA propôs retirá-la dos antigripais em 2024 por falta de efeito, não por risco. O site prefere lavagem e, se preciso, descongestionante nasal por até 3 dias." },
      { fonte: "PRV", tipo: "diverge", texto: "Cromoglicato nasal e ipratrópio na nebulização aparecem no guia para a coriza. O cromoglicato é remédio de rinite alérgica. O ipratrópio que reduz a coriza do resfriado é o spray nasal; nebulizado, serve para broncoespasmo." },
      { fonte: "PRV", tipo: "acrescenta", texto: "Antigripais por dentro: Benegripe® tem dipirona; Cimegripe® e similares têm paracetamol 400 mg por dose; Coristina D® tem AAS 400 mg. Esta última não serve se houver suspeita de dengue, úlcera, anticoagulante ou alergia a AINE." },
      { fonte: "PRV", tipo: "concorda", texto: "O próprio guia avisa que antitussígenos, expectorantes e mucolíticos têm pouca evidência. Por isso o site os deixa como opcionais e não os põe na receita básica." },
    ],
    fontes: ["PRV"],
  },
  // PED-01-05 (MPP) — drogas da emergência pediátrica
  {
    id: "p-choque", titulo: "Choque na criança — volume e drogas vasoativas", area: "pediatria", sistema: "Suporte avançado",
    tags: ["choque séptico", "sepse", "adrenalina", "noradrenalina", "dobutamina", "dopamina", "vasopressina", "vasoativas", "hipotensão", "bic"],
    resumo: "Reconhecer antes da hipotensão. Volume 10–20 mL/kg com reavaliação, antibiótico na 1ª hora se séptico e adrenalina ou noradrenalina se não responder.",
    manejo: [
      "Sinais: taquicardia, enchimento capilar > 2 s (ou muito rápido), extremidades frias, pulso fino, sonolência ou irritação, pouca urina. Hipotensão é sinal tardio.",
      "Hipotensão (PA sistólica): RN < 60; 1–12 meses < 70; 1–10 anos < 70 + 2 × idade; > 10 anos < 90 mmHg.",
      "A e B: posicionar, aspirar, O₂ em alto fluxo. C: 2 acessos; sem veia em poucos minutos, intraósseo. Glicemia capilar sempre.",
      "Volume: 10–20 mL/kg por bolus e reavaliar após cada um. Onde há UTI, até 40–60 mL/kg na 1ª hora.",
      "Parar o volume se surgir estertor, fígado aumentado ou piora respiratória. Suspeita de choque cardiogênico: 5–10 mL/kg, devagar.",
      "Sem UTI disponível e sem hipotensão: evitar bolus; correr só manutenção e transferir.",
      "Choque séptico: culturas se não atrasar e antibiótico em até 1 h.",
      "Segue em choque após 40–60 mL/kg (ou antes, se houver sobrecarga): iniciar droga vasoativa. Pode começar em veia periférica boa, por pouco tempo, vigiando extravasamento.",
      "Escolha: frio, com coração fraco → adrenalina; quente, com pulso amplo → noradrenalina; coração fraco com pressão mantida → dobutamina; não responde a doses altas → somar vasopressina.",
      "Anafilaxia: a 1ª medida é adrenalina IM. Hemorragia: conter o sangramento e transfundir cedo.",
    ],
    alarme: [
      "Hipotensão, rebaixamento, gemência ou bradicardia → parada próxima: sala vermelha e UTI pediátrica.",
      "Droga vasoativa é em mcg/kg/min. Conferir unidade, ampola e bomba com outro profissional.",
    ],
    rx: [
      { t: "1ª hora", itens: [
        { m: "Soro fisiológico 0,9% ou Ringer lactato", p: "10–20 mL/kg EV/IO em 5–20 min; reavaliar e repetir se preciso.", k: { d: [10, 20], u: "mL", max: 1000 } },
        { m: "Ceftriaxona 1 g (choque séptico, > 1 mês)", p: "100 mg/kg EV (máx. 2 g), 1ª dose na 1ª hora.", k: { d: 100, max: 2000 }, o: "Ajustar ao foco provável. < 1 mês: ampicilina + gentamicina ou cefotaxima (ver Meningite e Recém-nascido)." },
      ]},
      { t: "Drogas vasoativas em BIC (valor calculado = mL/h)", itens: [
        { m: "Adrenalina 1 mg/mL", p: "1 mL (1 mg) + 49 mL de SG 5% = 20 mcg/mL. Dose 0,05–0,3 mcg/kg/min (0,15–0,9 mL/kg/h).", k: { d: [0.15, 0.9], u: "mL" }, o: "Conta: mL/h = dose × peso × 3. Começar baixo e titular; doses maiores só em UTI." },
        { m: "Noradrenalina 4 mg/4 mL", p: "1 mL (1 mg) + 49 mL de SG 5% = 20 mcg/mL. Dose 0,05–0,3 mcg/kg/min (0,15–0,9 mL/kg/h).", k: { d: [0.15, 0.9], u: "mL" }, o: "Conta: mL/h = dose × peso × 3. No adolescente, usar a diluição de adulto." },
        { m: "Dobutamina 250 mg/20 mL (12,5 mg/mL)", p: "4 mL (50 mg) + 46 mL de SG 5% = 1 mg/mL. Dose 5–15 mcg/kg/min (0,3–0,9 mL/kg/h).", k: { d: [0.3, 0.9], u: "mL" }, o: "Pode baixar a pressão: não usar sozinha se houver hipotensão." },
        { m: "Vasopressina 20 UI/mL (refratário, em UTI)", p: "1 mL (20 UI) + 99 mL de SF = 0,2 UI/mL. Dose 0,0005–0,002 UI/kg/min (0,15–0,6 mL/kg/h).", k: { d: [0.15, 0.6], u: "mL", max: 12 }, o: "Somar à noradrenalina, não trocar. Risco de isquemia de dedos e intestino." },
      ]},
      { t: "Refratário a volume e catecolamina", itens: [
        { m: "Hidrocortisona 100 mg", p: "2 mg/kg EV em bolus (máx. 100 mg).", k: { d: 2, max: 100 }, o: "Sobretudo se risco de insuficiência adrenal (corticoide crônico, púrpura, hiperplasia adrenal)." },
      ]},
    ],
    notas: [
      { fonte: "MPP", tipo: "diverge", texto: "O manual imprime dobutamina 5–15 e dopamina neonatal 2,5 em mg/kg/min. O certo é mcg/kg/min: seguir o número impresso daria mil vezes a dose." },
      { fonte: "MPP", tipo: "diverge", texto: "O manual lista a dobutamina como 250 mg/mL. A ampola brasileira tem 250 mg em 20 mL, ou seja, 12,5 mg/mL. O erro muda a diluição em 20 vezes." },
      { fonte: "MPP", tipo: "diverge", texto: "O manual atribui à dopamina em dose baixa proteção do rim. Isso não se confirmou nos estudos. A diretriz de sepse da criança prefere adrenalina ou noradrenalina; dopamina (5–15 mcg/kg/min) só se não houver as outras." },
      { fonte: "MPP", tipo: "diverge", texto: "Vasopressina: o manual sobe até 0,008 UI/kg/min. O site para em 0,002, que o próprio manual chama de dose ideal: acima disso cresce o risco de isquemia sem ganho claro." },
      { fonte: "MPP", tipo: "diverge", texto: "Noradrenalina: o manual aceita 0,01–2 mcg/kg/min. O site mostra a faixa inicial de 0,05–0,3; precisar de mais é sinal de choque refratário, para somar outra droga em UTI." },
      { fonte: "MPP", tipo: "acrescenta", texto: "Levosimendana 0,1–0,2 mcg/kg/min é opção de UTI quando o coração segue fraco apesar da catecolamina. Causa hipotensão e arritmia." },
      { fonte: "MPP", tipo: "acrescenta", texto: "Não correr bicarbonato na mesma via da adrenalina ou das outras catecolaminas: ele as inativa." },
    ],
    fontes: ["MPP"],
  },
  {
    id: "p-crise-hipertensiva", titulo: "Crise hipertensiva na criança", area: "pediatria", sistema: "Cardiovascular",
    tags: ["hipertensão", "pressão alta", "emergência hipertensiva", "nitroprussiato", "nipride", "hidralazina", "esmolol", "clonidina", "glomerulonefrite"],
    resumo: "Pressão muito alta com lesão de órgão (cérebro, coração, rim, olho) = emergência: baixar aos poucos, com droga EV em UTI. Procurar a causa, quase sempre renal.",
    manejo: [
      "Confirmar com manguito do tamanho certo, criança calma, medida repetida. Medir também na perna (coarctação de aorta).",
      "Suspeitar se PA ≥ 30 mmHg acima do percentil 95 para idade, sexo e altura, ou > 180/120 mmHg no adolescente (≥ 13 anos).",
      "Emergência: convulsão, cefaleia forte com confusão, alteração visual, insuficiência cardíaca, edema pulmonar ou lesão renal aguda.",
      "Urgência: pressão muito alta sem lesão de órgão, com pouco ou nenhum sintoma → via oral e observação.",
      "Meta: cair no máximo 25% da redução planejada nas primeiras 8 h; o resto em 24–48 h, até perto do percentil 95. Queda rápida causa isquemia do cérebro.",
      "Procurar a causa: glomerulonefrite (edema, urina escura), doença renal, coarctação, drogas, dor, feocromocitoma. Pedir urina, creatinina, eletrólitos e ECG.",
      "Trauma de crânio ou hipertensão intracraniana: a pressão alta pode estar mantendo o fluxo do cérebro. Não baixar antes de tratar a causa.",
      "Não usar nifedipino sublingual: queda imprevisível.",
    ],
    alarme: ["Convulsão, rebaixamento, perda visual, falta de ar ou pouca urina → emergência: sala vermelha e UTI pediátrica."],
    rx: [
      { t: "Emergência (EV, monitorizado)", itens: [
        { m: "Nitroprussiato 50 mg/2 mL", p: "50 mg + 248 mL de SG 5% (200 mcg/mL), protegido da luz. Iniciar 0,3–0,5 mcg/kg/min (0,09–0,15 mL/kg/h) e subir a cada 3–5 min; usual 3–4.", k: { d: [0.09, 0.15], u: "mL" }, o: "Valor calculado = mL/h inicial. Teto de 10 mcg/kg/min por até 10 min. Risco de cianeto se > 72 h ou doença renal; pode subir a pressão intracraniana." },
        { m: "Hidralazina 20 mg/mL (ampola 1 mL)", p: "1 ampola + 19 mL de SF = 1 mg/mL. 0,1–0,2 mg/kg EV lento, até 0,4 mg/kg por dose, de 4/4–6/6 h (máx. 20 mg por dose).", k: { d: [0.1, 0.2], max: 20, c: 1, f: "mL" }, o: "Quando não há bomba. Resposta variável; causa taquicardia." },
        { m: "Esmolol 10 mg/mL (frasco 10 mL)", p: "Ataque 100–500 mcg/kg EV em 1 min; infusão a partir de 50–100 mcg/kg/min, titular até 500.", k: { d: [100, 500], u: "mcg", c: 10000, f: "mL" }, o: "Valor calculado: ataque. Existe ampola de 250 mg/mL, que é só para diluir: conferir. Evitar em asma, bradicardia, insuficiência cardíaca e feocromocitoma." },
      ]},
      { t: "Se houver sobrecarga de volume (ex.: glomerulonefrite)", itens: [
        { m: "Furosemida 10 mg/mL", p: "1 mg/kg EV (máx. 40 mg); restringir água e sal.", k: { d: 1, max: 40, c: 10, f: "mL" } },
      ]},
      { t: "Urgência (via oral)", itens: [
        { m: "Clonidina 0,1 mg (ou solução manipulada)", p: "< 12 anos: 2–5 mcg/kg VO de 6/6–8/8 h (até 10 mcg/kg por dose). ≥ 12 anos: 0,1 mg 12/12 h.", k: { d: [2, 5], u: "mcg", max: 100 }, o: "Dá sono. Não parar de repente (rebote)." },
        { m: "Anlodipino 5 mg", p: "0,1 mg/kg VO 1x/dia (máx. inicial 5 mg).", k: { d: 0.1, max: 5 }, o: "Efeito lento: serve para manter, não para a queda inicial." },
      ]},
    ],
    notas: [
      { fonte: "MPP", tipo: "diverge", texto: "Hidralazina: o manual usa 0,2–0,6 mg/kg por dose. Referências mais recentes começam com 0,1–0,2 mg/kg e param em 0,4 mg/kg (máx. 20 mg por dose), para evitar queda brusca. O site segue a dose menor." },
      { fonte: "MPP", tipo: "diverge", texto: "Esmolol: o manual troca as unidades (ataque por minuto e infusão sem tempo). O certo é ataque em mcg/kg e infusão em mcg/kg/min." },
      { fonte: "MPP", tipo: "diverge", texto: "O manual aceita baixar a pressão em 25% em 2–8 h. Na criança, a conta é 25% da redução planejada (não da pressão total) nas primeiras 8 h: é mais lento e mais seguro." },
      { fonte: "MPP", tipo: "diverge", texto: "Enalapril injetável (enalaprilato): o manual mistura dose de bolus com infusão contínua. Ele é feito em bolus de 5–10 mcg/kg de 8/8–24/24 h (máx. 1,25 mg). Fica fora da rotina: queda prolongada e risco de lesão renal, pior se estenose da artéria renal." },
      { fonte: "MPP", tipo: "acrescenta", texto: "O nitroprussiato também é usado em UTI na insuficiência cardíaca grave com vasos muito contraídos. Fora da UTI, só como ponte e com PA medida a cada poucos minutos." },
    ],
    fontes: ["MPP"],
  },
  {
    id: "p-hipoglicemia", titulo: "Hipoglicemia na criança", area: "pediatria", sistema: "Endócrino",
    tags: ["glicose", "soro glicosado", "glucagon", "glicemia baixa", "diabetes tipo 1", "convulsão"],
    resumo: "Glicemia < 70 mg/dL com sintomas: açúcar pela boca se acordada; SG 10% 2–3 mL/kg EV se rebaixada; glucagon IM se não houver veia.",
    manejo: [
      "Medir a glicemia em toda criança com convulsão, sonolência, palidez, suor frio, choque ou vômitos e jejum prolongado.",
      "< 70 mg/dL: tratar. < 54 mg/dL: importante. Convulsão ou rebaixamento: grave, qualquer que seja o número.",
      "Acordada e engolindo: 0,3 g/kg de glicose VO (cerca de 9 g com 30 kg; 15 g com 50 kg). Repetir a glicemia em 10–15 min.",
      "Rebaixada: nada pela boca. SG 10% EV; sem veia, glucagon IM.",
      "Depois da correção: lanche com carboidrato se acordada, ou soro com glicose. Repetir a glicemia em 15 min e depois de hora em hora até estabilizar.",
      "Sem diabetes conhecido: se der, colher sangue antes da glicose (insulina, cortisol, GH, cetonas, lactato), sem atrasar o tratamento. Pensar em jejum, sepse, intoxicação (álcool, remédio de diabetes, propranolol), insuficiência adrenal e doença metabólica.",
      "Recém-nascido tem cortes próprios: ver Recém-nascido.",
    ],
    alarme: [
      "Convulsão, coma, hipoglicemia que volta, < 1 ano, ou causa desconhecida → internar.",
      "Ingestão de sulfonilureia ou insulina de ação longa: observar pelo menos 24 h, mesmo que melhore.",
    ],
    rx: [
      { t: "Grave / sem condição de engolir", itens: [
        { m: "Soro glicosado 10%", p: "2–3 mL/kg EV em bolus lento; repetir se a glicemia seguir baixa em 10–15 min.", k: { d: [2, 3], u: "mL" }, o: "Sem SG 10% pronto: 1 parte de glicose 50% + 4 partes de água destilada. Não dar glicose 50% pura à criança: lesa a veia." },
        { m: "Glucagon 1 mg (sem acesso venoso)", p: "< 25 kg: 0,5 mg; ≥ 25 kg: 1 mg IM ou SC, dose única.", o: "Pode causar vômito: deitar de lado. Funciona mal no jejum prolongado, na doença do fígado e após álcool." },
        { m: "Soro glicosado 10% — manutenção", p: "1,2–3 mL/kg/h EV (2–5 mg/kg/min de glicose), ajustando pela glicemia.", k: { d: [1.2, 3], u: "mL" }, o: "Valor calculado = mL/h. Lactente pode precisar de mais. Se passar de algumas horas, acrescentar sódio e potássio." },
      ]},
      { t: "Suspeita de insuficiência adrenal", itens: [
        { m: "Hidrocortisona 100 mg", p: "2 mg/kg EV (máx. 100 mg).", k: { d: 2, max: 100 } },
      ]},
    ],
    notas: [
      { fonte: "MPP", tipo: "diverge", texto: "O manual deixa a dose do glucagon como variável conforme a glicemia. Ela é fixa pelo peso: 0,5 mg abaixo de 25 kg e 1 mg a partir daí." },
      { fonte: "MPP", tipo: "concorda", texto: "Glicose a 10% EV é a primeira escolha na emergência, como no site." },
      { fonte: "MPP", tipo: "acrescenta", texto: "Glucagon interage com varfarina (sangra mais) e indometacina (perde efeito). Quem usa betabloqueador pode ter pulso e pressão mais altos após a dose." },
      { fonte: "PSZ", tipo: "diverge", texto: "O guia varia a glicose pela idade: neonato, SG 10% 2 mL/kg; lactente e criança, glicose 25% 2 mL/kg; adolescente, glicose 50% 1 mL/kg (todos cerca de 0,2–0,5 g/kg). O site usa SG 10% em todas as idades, que lesa menos a veia; glicose 25% ou 50% só em veia calibrosa. Correção VO igual: 0,3 g/kg (10–20 g)." },
    ],
    fontes: ["MPP", "PSZ"],
  },
  {
    id: "p-intoxicacao", titulo: "Intoxicação exógena na criança — abordagem e antídotos", area: "pediatria", sistema: "Toxicologia",
    tags: ["intoxicação", "envenenamento", "carvão ativado", "antídoto", "toxíndrome", "ciatox", "naloxona", "flumazenil", "cáustico", "água sanitária", "cianeto", "nafazolina", "chumbinho"],
    resumo: "ABC, glicemia e toxíndrome; carvão ativado 1 g/kg (máx. 50 g) só se ingestão perigosa há ≤ 1 h e via aérea protegida; antídoto quando houver; ligar para o CIATox e notificar.",
    manejo: [
      "CIATox/Disque-Intoxicação: 0800-722-6001. Notificação compulsória semanal no Sinan (ficha de intoxicação exógena), inclusive nos casos suspeitos.",
      "Primeiro estabilizar: via aérea, sinais vitais, consciência, pupilas, pele (seca ou suada), oximetria, glicemia capilar, acesso venoso. Procurar trauma e marcas de agulha.",
      "Toxíndromes: anticolinérgica (pele seca e quente, midríase, taquicardia, agitação, retenção urinária); colinérgica (miose, suor, saliva, broncorreia, diarreia, bradicardia); simpatomimética (midríase, taquicardia, hipertensão, suor); opioide (miose, depressão respiratória e do SNC); sedativo-hipnótica (BZD, barbitúrico, álcool); extrapiramidal (distonia, trismo, opistótono — metoclopramida, haloperidol).",
      "Menor de 5 anos: em geral acidente doméstico (remédios, produtos de limpeza, agrotóxicos). Adolescente: pensar em tentativa de suicídio e álcool, perguntar sobre outras substâncias e acionar saúde mental.",
      "Exames conforme o caso: ECG (QRS e QT), glicemia, eletrólitos, gasometria e lactato, função renal e hepática; paracetamol sérico se a história não for clara. Exame toxicológico de triagem não deve atrasar o antídoto.",
      "Alto risco mesmo com 1 comprimido ou pouco volume: sulfonilureia, bloqueador de canal de cálcio, betabloqueador, tricíclico, opioide (incl. metadona), salicilato, imidazolina (nafazolina) e álcool.",
      "Carvão ativado: só se acordada, engolindo bem (ou via aérea protegida) e ingestão de dose perigosa há até 1 h. Não usar em cáusticos, hidrocarbonetos, álcool, ferro e lítio. Dose repetida só para poucos tóxicos (carbamazepina, fenobarbital, teofilina, dapsona), com orientação do CIATox.",
      "Lavagem gástrica e vômito induzido: não fazer de rotina. Nunca em cáusticos ou solventes.",
      "Pele: retirar a roupa e lavar com muita água e sabão (cabelos, unhas, dobras); equipe com luvas. Olho: tirar lente, colírio anestésico e irrigar com SF ou água por 30 min ou mais, de dentro para fora; encaminhar ao oftalmologista.",
      "Inalação: tirar do local, ventilar o ambiente e dar O2. Fumaça de incêndio: pensar em monóxido de carbono e cianeto.",
      "Cáusticos (água sanitária, soda, desentupidor, limpador de forno): sem antídoto. Proibido vômito, lavagem, neutralizar e carvão. Sem sintomas: observar 2–4 h e oferecer líquido; aceitando bem, alta sem endoscopia (exceto produto muito forte, como desentupidor ou limpador de forno). Com sintomas (baba, recusa, dor, vômito, estridor): internar, jejum e endoscopia em 12–24 h; não fazer entre o 5º e o 15º dia ou se houver suspeita de perfuração.",
      "Cianeto (fumaça de incêndio, mandioca brava, nitroprussiato): acidose com lactato ≥ 10 mmol/L sem outra causa fala a favor. Antídoto: hidroxocobalamina. Se houver fumaça, evitar nitritos (pioram a oferta de O2 junto com o monóxido).",
      "Organofosforado/carbamato (chumbinho): ver a condição do adulto; dose da criança abaixo.",
      "Paracetamol: ver Intoxicação por paracetamol (NAC pelo peso).",
      "Psicofármaco de uso da criança ou de alguém da casa (tricíclico, lítio, clozapina, estimulante de TDAH): ver Criança em uso de psicofármaco.",
    ],
    alarme: [
      "Rebaixamento, convulsão, arritmia ou QRS > 100 ms, hipotensão ou hipoglicemia → sala de emergência e UTI.",
      "Ingestão de sulfonilureia, metadona, bloqueador de canal de cálcio ou produto de liberação prolongada: observar pelo menos 24 h, mesmo sem sintomas.",
      "Suspeita de maus-tratos ou intoxicação repetida: acionar serviço social e Conselho Tutelar.",
    ],
    rx: [
      { t: "Descontaminação", itens: [
        { m: "Carvão ativado", p: "1 g/kg VO ou por sonda, dose única (máx. 50 g), em água ou suco.", k: { d: 1, u: "g", max: 50 }, o: "Só com via aérea protegida. Não usar com laxante, em RN ou obstrução intestinal." },
      ]},
      { t: "Opioide / benzodiazepínico", itens: [
        { m: "Naloxona 0,4 mg/mL", p: "0,1 mg/kg EV (até 20 kg); acima de 20 kg, 2 mg. Repetir a cada 2–3 min se preciso. IM ou SC se não houver veia.", k: { d: 0.1, max: 2, c: 0.4, f: "mL" }, o: "Usuário crônico de opioide: começar com 0,001–0,01 mg/kg para não precipitar abstinência. O efeito dura menos que o opioide: observar." },
        { m: "Flumazenil 0,1 mg/mL", p: "0,01 mg/kg EV em 15 s (máx. 0,2 mg); repetir a cada 1 min até total de 0,05 mg/kg ou 1 mg.", k: { d: 0.01, max: 0.2, c: 0.1, f: "mL" }, o: "Não usar se epilepsia, uso crônico de BZD ou suspeita de tricíclico (convulsão). Ventilar costuma bastar." },
      ]},
      { t: "Cardiotóxicos", itens: [
        { m: "Bicarbonato de sódio 8,4% (1 mEq/mL) — tricíclico", p: "1–2 mEq/kg EV em bolus se QRS > 100 ms, arritmia ou hipotensão; repetir até estreitar o QRS, com pH 7,45–7,55.", k: { d: [1, 2], u: "mL" }, o: "Valor calculado = mL. No lactente, diluir 1:1 em água destilada (4,2%)." },
        { m: "Gluconato de cálcio 10% — bloqueador de canal de cálcio", p: "0,6 mL/kg (60 mg/kg) EV em 10 min (máx. 30 mL = 3 g); pode repetir.", k: { d: 0.6, u: "mL", max: 30 }, o: "Cloreto de cálcio 10%: 0,2 mL/kg, só em veia central." },
        { m: "Glucagon 1 mg — betabloqueador ou bloqueador de cálcio", p: "0,05–0,15 mg/kg EV em bolus (máx. 10 mg); depois 0,05–0,1 mg/kg/h, ajustando pela resposta.", k: { d: [0.05, 0.15], max: 10 }, o: "Costuma dar vômito: proteger a via aérea." },
        { m: "Atropina 0,5 mg/mL — bradicardia (ex.: nafazolina)", p: "0,02 mg/kg EV; repetir a cada 5 min se preciso.", k: { d: 0.02, max: 0.5, c: 0.5, f: "mL" } },
      ]},
      { t: "Sulfonilureia (hipoglicemia)", itens: [
        { m: "Soro glicosado 10%", p: "2–3 mL/kg EV; depois manutenção — ver Hipoglicemia na criança.", k: { d: [2, 3], u: "mL" } },
        { m: "Octreotida 0,1 mg/mL", p: "1–1,25 mcg/kg SC de 6/6 h (máx. 50 mcg por dose).", k: { d: 1, u: "mcg", max: 50 }, o: "Evita a hipoglicemia de rebote que a glicose provoca." },
      ]},
      { t: "Cianeto", itens: [
        { m: "Hidroxocobalamina 5 g", p: "70 mg/kg EV em 15 min (máx. 5 g); pode repetir 1 vez.", k: { d: 70, max: 5000 }, o: "Deixa pele e urina avermelhadas e interfere em exames colorimétricos." },
        { m: "Tiossulfato de sódio 25%", p: "1,6 mL/kg (400 mg/kg) EV lento, 2,5–5 mL/min (máx. 50 mL).", k: { d: 1.6, u: "mL", max: 50 }, o: "Opção se não houver hidroxocobalamina; nitrito de sódio antes dele só sem fumaça e com metemoglobina monitorada." },
      ]},
      { t: "Organofosforado / carbamato", itens: [
        { m: "Atropina 0,5 mg/mL", p: "0,02–0,05 mg/kg EV; dobrar a cada 5 min até secar as secreções pulmonares.", k: { d: [0.02, 0.05] }, o: "Sem dose máxima: o alvo é pulmão seco, não a pupila." },
        { m: "Pralidoxima", p: "25–50 mg/kg EV em 30 min (máx. 2 g); depois 10–20 mg/kg/h.", k: { d: [25, 50], max: 2000 }, o: "Só no organofosforado, se disponível." },
      ]},
      { t: "Metanol / etilenoglicol", itens: [
        { m: "Fomepizol (se disponível)", p: "15 mg/kg EV em 30 min; depois 10 mg/kg de 12/12 h.", k: { d: 15 } },
        { m: "Etanol 10% EV", p: "8–10 mL/kg em 30–60 min (ataque); manutenção 1–2 mL/kg/h, mirando etanol sérico de 100–150 mg/dL.", k: { d: [8, 10], u: "mL" }, o: "Vigiar glicemia (hipoglicemia na criança). Hemodiálise se acidose grave ou dano visual/renal." },
      ]},
    ],
    notas: [
      { fonte: "MPP", tipo: "diverge", texto: "O manual dá carvão por idade (1 g/kg abaixo de 1 ano; 35–50 g de 1 a 12 anos; 50–100 g acima de 12) e permite repetir a cada 4–6 h. O site usa 1 g/kg com teto de 50 g, em dose única: 35–50 g é muito para uma criança de 1–2 anos, e dose repetida só serve para poucos tóxicos." },
      { fonte: "MPP", tipo: "diverge", texto: "O manual descreve a descontaminação como lavagem gástrica seguida de carvão. As sociedades de toxicologia não recomendam lavagem de rotina (pouco benefício e risco de aspiração); fica para casos raros, até 1 h, com via aérea protegida e orientação do CIATox." },
      { fonte: "MPP", tipo: "diverge", texto: "Etanol no metanol/etilenoglicol: o manual escreve ataque de 10 mg/kg. O correto é cerca de 0,8 g/kg, isto é, 8–10 mL/kg de etanol a 10%, com manutenção de 1–2 mL/kg/h. Fomepizol, quando existe, é preferido." },
      { fonte: "MPP", tipo: "diverge", texto: "Gluconato de cálcio no bloqueador de canal de cálcio: o manual usa 100–200 mg/kg. O site parte de 60 mg/kg (0,6 mL/kg, máx. 3 g) e repete conforme a resposta, como nas referências de reanimação pediátrica." },
      { fonte: "MPP", tipo: "acrescenta", texto: "Imidazolinas (nafazolina de nariz e colírio): poucas gotas intoxicam o lactente. Começa com agitação, palidez e suor e pode evoluir para sonolência, bradicardia, miose, hipotermia e apneia. Não há antídoto: suporte e atropina se bradicardia com instabilidade." },
      { fonte: "MPP", tipo: "concorda", texto: "Naloxona 0,1 mg/kg até 20 kg e 2 mg acima disso; bicarbonato 1–2 mEq/kg no tricíclico; octreotida na sulfonilureia; hidroxocobalamina 70 mg/kg (máx. 5 g) no cianeto." },
      { fonte: "MPP", tipo: "acrescenta", texto: "Adolescente: fazer parte da entrevista sem os pais, num ambiente acolhedor, e explicar o sigilo. O Código de Ética Médica (art. 74) protege o segredo do menor com discernimento, salvo quando calar trouxer dano a ele: risco de suicídio ou de nova intoxicação justifica avisar os responsáveis." },
    ],
    fontes: ["MPP"],
  },
  {
    // PED-01-07 (MPP) — psicofármacos na infância
    id: "p-psicofarmacos", titulo: "Criança ou adolescente em uso de psicofármaco — efeitos adversos e interações", area: "pediatria", sistema: "Psiquiatria",
    tags: ["psicofármaco", "risperidona", "aripiprazol", "haloperidol", "clozapina", "lítio", "metilfenidato", "ritalina", "lisdexanfetamina", "venvanse", "sertralina", "clomipramina", "carbamazepina", "oxcarbazepina", "distonia", "tdah", "autismo", "toc"],
    resumo: "Saber o que a criança usa e o que mudou; distonia por antipsicótico ou antiemético → difenidramina; febre e rigidez → SNM; clônus e agitação → síndrome serotoninérgica; não iniciar nem trocar psicofármaco no PS.",
    manejo: [
      "Perguntar sempre: quais psicofármacos, dose, mudança recente e remédios novos (antibiótico, antiemético, anti-inflamatório). Ver se há remédios de outras pessoas da casa ao alcance.",
      "Distonia aguda (torcicolo, olhos virados para cima, trismo, língua para fora) com risperidona, haloperidol, aripiprazol, metoclopramida ou bromoprida: difenidramina EV ou IM; melhora em minutos. Rever o remédio causador com quem prescreveu.",
      "Febre alta, rigidez, confusão e CPK alta com antipsicótico: pensar em síndrome neuroléptica maligna (ver a condição do adulto). Clônus, tremor, suor, diarreia e agitação com ISRS, clomipramina ou associações (ondansetrona, linezolida, tramadol): síndrome serotoninérgica (ver a condição do adulto).",
      "Estimulantes do TDAH (metilfenidato, lisdexanfetamina): excesso dá taquicardia, hipertensão, agitação, pupila dilatada e febre. Ambiente calmo, benzodiazepínico e resfriar. Nunca associar a IMAO, nem até 14 dias depois de parar (crise hipertensiva).",
      "Clomipramina (tricíclico, usada no TOC): poucos comprimidos podem matar uma criança pequena. ECG: QRS > 100 ms pede bicarbonato (ver Intoxicação exógena na criança).",
      "Lítio: tremor grosseiro, vômito, diarreia, sonolência e marcha instável pedem litemia. Desidratação, ibuprofeno e outros AINE, IECA e tiazídico sobem o nível. O carvão não adsorve lítio: hidratar com SF e falar com o CIATox (diálise nos graves).",
      "Clozapina: febre ou dor de garganta pede hemograma na hora (agranulocitose). Também pode dar convulsão, miocardite (dor no peito, taquicardia), salivação e constipação grave.",
      "Carbamazepina e oxcarbazepina: sono, tontura, visão dupla e desequilíbrio sugerem nível alto; a oxcarbazepina também baixa o sódio. Claritromicina e eritromicina sobem o nível da carbamazepina: preferir outro antibiótico. As duas tiram o efeito do anticoncepcional.",
      "ISRS (sertralina, fluoxetina): nas primeiras semanas ou ao mudar a dose podem surgir inquietação e ideias de suicídio em crianças e jovens: perguntar diretamente. Não parar de uma vez, salvo toxicidade (síndrome de retirada).",
      "Benzodiazepínico na criança pode causar agitação paradoxal e soma sono com outros sedativos. Antipsicóticos atípicos dão ganho de peso e glicemia alta; cuidado ao somar outros que alongam o QT (ondansetrona, azitromicina, domperidona).",
      "No PS, manter a dose que a criança já usa e não iniciar nem trocar psicofármaco: encaminhar ao psiquiatra infantil ou a quem prescreveu. Os remédios tratam sintomas (agitação, irritabilidade, desatenção), não o autismo em si.",
      "Adolescente: parte da entrevista sem os pais e sigilo garantido, salvo risco para ele (ver Intoxicação exógena na criança).",
    ],
    alarme: [
      "Febre com rigidez, temperatura > 39 °C, convulsão, QRS largo ou arritmia → sala de emergência e UTI.",
      "Clozapina com neutrófilos < 500/mm³ → suspender e internar.",
      "Ideia de suicídio com plano, ou ingestão intencional → não liberar sem avaliação da psiquiatria.",
    ],
    rx: [
      { t: "Distonia aguda", itens: [
        { m: "Difenidramina 50 mg/mL (ampola 1 mL)", p: "1 mg/kg EV lento ou IM (máx. 50 mg); se a causa for de longa duração, repetir de 6/6 h por 1–2 dias (máx. 5 mg/kg/dia ou 300 mg/dia).", k: { d: 1, max: 50, c: 50, f: "mL" }, o: "Dá sono. Não usar em menores de 2 anos sem orientação do especialista." },
      ]},
      { t: "Agitação ou rigidez (estimulante, síndrome serotoninérgica)", itens: [
        { m: "Diazepam 5 mg/mL (ampola 2 mL)", p: "0,1–0,2 mg/kg EV lento (máx. 10 mg); repetir conforme a resposta.", k: { d: [0.1, 0.2], max: 10, c: 5, f: "mL" }, o: "Vigiar respiração, sobretudo se houver outros sedativos." },
      ]},
    ],
    notas: [
      { fonte: "MPP", tipo: "acrescenta", texto: "O manual lista apresentações, efeitos e interações dos psicofármacos (antidepressivos, antipsicóticos, estabilizadores de humor, ansiolíticos, TDAH, autismo e TOC), mas não traz doses pediátricas. Por isso o site não monta receita deles: no PS, manter o que a criança já usa." },
      { fonte: "MPP", tipo: "diverge", texto: "O manual chama a clorpromazina de butirofenona; ela é uma fenotiazina (a butirofenona é o haloperidol). Também troca nomes comerciais (Rivotril é clonazepam, Frontal é alprazolam) e descreve o metilfenidato como bloqueador de canal de sódio: ele bloqueia a recaptação de dopamina e noradrenalina." },
      { fonte: "MPP", tipo: "diverge", texto: "TOC: o manual cita sertralina, clomipramina e mirtazapina. As diretrizes começam pela terapia cognitivo-comportamental e, se precisar de remédio, ISRS (sertralina, fluoxetina, fluvoxamina). A clomipramina fica para depois, por ser mais tóxica; a mirtazapina não tem evidência no TOC infantil." },
      { fonte: "MPP", tipo: "diverge", texto: "Autismo: o manual põe risperidona, clozapina e buspirona. Para irritabilidade e agressividade, os aprovados são risperidona (a partir de 5 anos) e aripiprazol (a partir de 6). A clozapina não é de rotina: exige hemogramas pelo risco de agranulocitose." },
      { fonte: "MPP", tipo: "acrescenta", texto: "IMAO (tranilcipromina) e mirtazapina quase não têm uso pediátrico. Quem usa IMAO não pode receber estimulantes, ISRS, tricíclicos, tramadol, meperidina nem descongestionantes; com estimulante, esperar 14 dias após parar o IMAO." },
    ],
    fontes: ["MPP"],
  },
  // PS-01-09 (PSZ 2ª ed.) — condições que o site ainda não tinha
  {
    id: "dermatofitose", titulo: "Micoses de pele — tinea corporis e pitiríase versicolor", area: "adulto", sistema: "Pele e partes moles",
    tags: ["micose", "tinea", "tínea", "dermatofitose", "impinge", "pano branco", "pitiríase versicolor", "terbinafina", "cetoconazol"],
    resumo: "Lesão localizada: antifúngico tópico até 1–2 semanas após sumir. Extensa ou que não responde: via oral.",
    manejo: [
      "Tinea corporis: placa redonda, borda avermelhada e descamativa, centro mais claro, coça. Pitiríase versicolor: manchas claras ou acastanhadas com descamação fina no tronco.",
      "Não usar creme com corticoide (mascara e espalha a micose) nem cetoconazol oral (tóxico ao fígado).",
      "Secar bem a pele e as dobras; não dividir toalha; examinar pés e unhas (foco de reinfecção). Animal com falha de pelo pode ser a fonte.",
      "Pitiríase versicolor: a mancha clara demora meses para repigmentar mesmo curada; volta com facilidade no calor.",
      "Terbinafina oral: evitar na doença hepática; pedir TGO/TGP se o uso passar de 4–6 semanas.",
    ],
    rx: [
      { t: "Tinea corporis — tópico", itens: [
        { m: "Terbinafina 1% creme", p: "Aplicar na lesão e 2 cm em volta 1–2x/dia por 1–2 semanas, e mais 1 semana após sumir." },
        { m: "Miconazol 2% creme", p: "Aplicar 2x/dia por 2–4 semanas, até 1 semana após sumir.", o: "Ou clotrimazol 1% creme." },
      ]},
      { t: "Tinea corporis extensa — via oral", itens: [
        { m: "Terbinafina 250 mg", p: "1 cp VO 1x/dia por 2 semanas (até 4 se lenta).", o: "Criança (≥ 4 anos, pelo guia): < 20 kg 62,5 mg; 20–40 kg 125 mg; > 40 kg 250 mg 1x/dia." },
        { m: "Itraconazol 100 mg", p: "200 mg VO 1x/dia por 7 dias, após a refeição.", o: "Muitas interações (estatinas, antiarrítmicos). Evitar na insuficiência cardíaca." },
        { m: "Fluconazol 150 mg", p: "150–300 mg VO 1x/semana por 2–4 semanas." },
      ]},
      { t: "Pitiríase versicolor", itens: [
        { m: "Cetoconazol 2% xampu", p: "Espalhar na pele molhada, deixar 5 min e enxaguar, 1x/dia por 5 dias.", o: "Prevenir recaída: 1x por mês nos meses quentes." },
        { m: "Cetoconazol 2% creme", p: "Aplicar 1x/dia por 2 semanas (área pequena).", o: "Ou miconazol, clotrimazol ou terbinafina creme." },
        { m: "Fluconazol 150 mg", p: "300 mg VO 1x/semana por 2 semanas (área extensa ou recaída)." },
      ]},
    ],
    notas: [
      { fonte: "PSZ", tipo: "diverge", texto: "O guia dá terbinafina oral por 2 a 6 semanas na tinea corporis. Na pele sem unha, 2 semanas costumam bastar; 6 semanas é tempo de tratar unha da mão. Itraconazol 200 mg/dia por 7 dias, como no guia." },
      { fonte: "PSZ", tipo: "diverge", texto: "O guia aplica cetoconazol creme 3x/dia por 7 a 17 dias na pitiríase versicolor. A bula usa 1x/dia por cerca de 2 semanas: aplicar mais vezes só irrita a pele. O xampu de cetoconazol, prático para área grande, não aparece no guia." },
      { fonte: "PSZ", tipo: "acrescenta", texto: "Segundo o guia, a Sociedade Brasileira de Pediatria reserva o tratamento oral da tinea corporis para casos disseminados; terbinafina por faixa de peso a partir de 4 anos." },
    ],
    fontes: ["PSZ"],
  },
  {
    id: "escabiose", titulo: "Escabiose (sarna) no adulto", area: "adulto", sistema: "Pele e partes moles",
    tags: ["sarna", "escabiose", "ivermectina", "permetrina", "prurido noturno", "sarna crostosa"],
    resumo: "Ivermectina 200 mcg/kg VO ou permetrina 5%, repetindo em 7–14 dias; tratar todos da casa no mesmo dia.",
    manejo: [
      "Coceira pior à noite, lesões entre os dedos, punhos, axilas, cintura e genitais; outras pessoas da casa com coceira.",
      "Tratar todos os contactantes ao mesmo tempo, com ou sem sintomas.",
      "Roupas, toalhas e lençóis dos últimos 3 dias: lavar em água quente ou guardar em saco fechado por 3 dias.",
      "A coceira pode durar 2–4 semanas após a cura: não é falha. Anti-histamínico à noite.",
      "Gestante, lactante e criança < 15 kg: não usar ivermectina (ver Escabiose / pediculose na pediatria).",
      "Sarna crostosa (idoso acamado, imunossuprimido): muito contagiosa — isolamento de contato e ivermectina em várias doses com permetrina.",
    ],
    rx: [
      { t: "Receita", itens: [
        { m: "Ivermectina 6 mg", p: "200 mcg/kg VO (1 cp a cada 30 kg) em dose única, com alimento; repetir em 7–14 dias.", o: "60 kg: 2 cp; 90 kg: 3 cp." },
        { m: "Permetrina 5% loção", p: "Aplicar do pescoço aos pés (unhas, dobras e genitais) à noite e lavar após 8–14 h; repetir em 7 dias.", o: "Idoso e imunossuprimido: incluir couro cabeludo e rosto." },
        { m: "Enxofre precipitado 6–10% em vaselina", p: "Aplicar no corpo todo à noite por 3 noites seguidas.", o: "Opção segura na gestante que não pode usar permetrina." },
        { m: "Hidroxizina 25 mg", p: "1 cp VO à noite enquanto durar a coceira." },
      ]},
      { t: "Sarna crostosa", itens: [
        { m: "Ivermectina 6 mg", p: "200 mcg/kg VO nos dias 1, 2, 8, 9 e 15 (casos graves: também 22 e 29), com permetrina 5% diária por 7 dias e depois 2x/semana." },
      ]},
    ],
    notas: [
      { fonte: "PSZ", tipo: "diverge", texto: "O guia dá ivermectina em dose única e não fala em repetir. Ela não mata os ovos: a segunda dose em 7–14 dias é o que evita a recaída. Permetrina também se repete em 7 dias." },
      { fonte: "PSZ", tipo: "concorda", texto: "Ivermectina de 200 mcg/kg (1 comprimido de 6 mg a cada 30 kg; criança de 15–24 kg ½ cp, 25–35 kg 1 cp, 36–50 kg 1½ cp, 51–65 kg 2 cp). Permetrina para gestantes e abaixo de 15 kg." },
    ],
    fontes: ["PSZ"],
  },
  {
    id: "mordedura", titulo: "Mordedura de cão, gato ou humana", area: "adulto", sistema: "Acidentes por animais",
    tags: ["mordida", "mordedura", "cachorro", "gato", "raiva", "antirrábica", "pasteurella", "mão", "lesão de soco"],
    resumo: "Lavar muito, desbridar, decidir antibiótico, tétano e raiva. Mão, gato e mordida humana infectam mais.",
    manejo: [
      "Lavar com água e sabão em abundância e irrigar com SF; retirar tecido morto. RX se perto de osso ou articulação ou se pode haver dente dentro.",
      "Não fechar ferida na mão, punctiforme (gato) ou com mais de 12 h. Rosto pode ser suturado (estética) após boa limpeza.",
      "Antibiótico preventivo por 3–5 dias se: mão, pé, rosto ou genital; perto de articulação; punctiforme; ferida que precisou de sutura; edema; imunossupressão, diabetes, cirrose ou sem baço.",
      "Corte no nó dos dedos após soco em boca (mordida humana) → explorar, pensar em lesão de tendão e articulação e chamar o cirurgião de mão.",
      "Tétano: ver Profilaxia do tétano (mordedura é ferida de alto risco).",
      "Raiva: conduta pelo animal (cão ou gato que pode ser observado por 10 dias, ou não) e pela gravidade (mão, pé, cabeça, ferida profunda ou múltipla = grave). Morcego e animal silvestre: sempre soro + vacina. Seguir a ficha do Ministério da Saúde e notificar.",
    ],
    alarme: [
      "Dedo inchado por igual, em flexão, com dor ao estender → tenossinovite: antibiótico EV e cirurgia de mão.",
      "Febre, celulite que avança, dor desproporcional ou paciente sem baço/etilista com sinais de sepse → internar.",
    ],
    rx: [
      { t: "Alta — receita", itens: [
        { m: "Amoxicilina + clavulanato 875/125 mg", p: "1 cp VO 12/12 h: 3–5 dias se preventivo; 7–10 dias se já infectada.", o: "1ª escolha para cão, gato e humana." },
        { m: "Doxiciclina 100 mg + metronidazol 400 mg", p: "Doxiciclina 1 cp 12/12 h + metronidazol 1 cp 8/8 h, pelo mesmo tempo.", o: "Alergia à penicilina. Outras bases: sulfametoxazol + trimetoprima 800/160 mg ou ciprofloxacino 500 mg 12/12 h, sempre com metronidazol ou clindamicina." },
        { m: "Dipirona 1 g", p: "1 cp VO 6/6 h se dor." },
      ]},
      { t: "Internação (infecção grave, mão com tenossinovite)", itens: [
        { m: "Ampicilina + sulbactam 3 g", p: "3 g EV 6/6 h." },
        { m: "Ceftriaxona 1 g + metronidazol 500 mg", p: "Ceftriaxona 1–2 g EV 1x/dia + metronidazol 500 mg EV 8/8 h." },
      ]},
      { t: "Raiva — quando indicada", itens: [
        { m: "Vacina antirrábica", p: "1 dose IM nos dias 0, 3, 7 e 14 (esquema do Ministério da Saúde)." },
        { m: "Soro antirrábico (SAR) ou imunoglobulina (IGHAR)", p: "SAR 40 UI/kg ou IGHAR 20 UI/kg, infiltrando ao redor das lesões, junto com a 1ª dose da vacina.", o: "Só nos casos que a ficha do MS indica." },
      ]},
    ],
    notas: [
      { fonte: "PSZ", tipo: "diverge", texto: "O guia trata toda mordedura por 14 dias (EV 7–14 dias). Na ferida sem infecção, a prevenção dura 3–5 dias (IDSA); ferida infectada, 7–10 dias. Prazos longos ficam para osso, articulação ou tendão." },
      { fonte: "PSZ", tipo: "diverge", texto: "O guia usa ceftriaxona 1 g 12/12 h + metronidazol. A ceftriaxona age o dia todo: 1–2 g 1x/dia basta. Amoxicilina + clavulanato EV de 8/8 h ou ampicilina + sulbactam 3 g 6/6 h dispensam o metronidazol, como diz o guia." },
      { fonte: "PSZ", tipo: "acrescenta", texto: "Na via oral para alérgicos, o guia usa ciprofloxacino 500 mg 12/12 h + metronidazol 500 mg 8/8 h por 14 dias. O guia não fala em lavar, desbridar, quando não suturar nem na mão: entraram no manejo. Sempre revisar tétano e raiva." },
    ],
    fontes: ["PSZ"],
  },
  {
    id: "p-dermatite-atopica", titulo: "Dermatite atópica (crise de eczema)", area: "pediatria", sistema: "Pele",
    tags: ["eczema", "dermatite atópica", "atopia", "hidratante", "corticoide tópico", "hidrocortisona", "prurido"],
    resumo: "Hidratar a pele todo dia e corticoide tópico de baixa potência no rosto e média no corpo por até 1–2 semanas na crise.",
    manejo: [
      "Banho morno e curto, sabonete suave só nas dobras; secar sem esfregar e passar hidratante sem perfume logo após (pelo menos 2x/dia).",
      "Corticoide tópico 1–2x/dia só nas lesões ativas; parar ao melhorar. Rosto, dobras e fralda: baixa potência.",
      "Unhas curtas; roupa de algodão; evitar lã e amaciante.",
      "Crostas amarelas ou pus: infecção por estafilococo — tratar como impetigo.",
      "Crises frequentes ou graves: dermatologista (tratamento de manutenção).",
    ],
    alarme: [
      "Bolhas e feridas em saca-bocado agrupadas, com febre, sobre o eczema → eczema herpético: aciclovir e internar.",
      "Pele toda vermelha (eritrodermia), febre ou criança prostrada → internar.",
    ],
    rx: [
      { t: "Receita", itens: [
        { m: "Hidrocortisona 1% creme", p: "Aplicar fino 1–2x/dia nas lesões do rosto e dobras por até 7–14 dias." },
        { m: "Mometasona 0,1% creme", p: "Aplicar fino 1x/dia nas lesões do corpo por até 14 dias (≥ 2 anos).", o: "Não usar no rosto nem na área da fralda." },
        { m: "Hidratante (emoliente) sem perfume", p: "Passar no corpo todo 2x/dia ou mais, todos os dias, mesmo sem crise." },
        { m: "Hidroxizina 2 mg/mL", p: "0,5–1 mg/kg VO à noite se a coceira tirar o sono (máx. 25 mg).", k: { d: [0.5, 1], max: 25, c: 2, f: "mL" }, o: "Age pelo sono; não trata o eczema." },
      ]},
    ],
    notas: [
      { fonte: "PSZ", tipo: "diverge", texto: "O guia usa hidrocortisona creme 2,5% 2x/dia por 2 semanas. No Brasil, a hidrocortisona creme comum é 1%; a potência média no corpo costuma vir de mometasona ou similar 1x/dia. O guia não cita o hidratante, que é a base do tratamento e da prevenção da crise." },
    ],
    fontes: ["PSZ"],
  },
];
