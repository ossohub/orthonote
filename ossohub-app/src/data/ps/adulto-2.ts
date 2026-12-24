import type { Condicao } from "./types";

// Adulto — Gastrointestinal, Endócrino e Genitourinário.
export const ADULTO_2: Condicao[] = [
  // ───────────── GASTROINTESTINAL ─────────────
  {
    id: "nausea", titulo: "Náuseas e vômitos", area: "adulto", sistema: "Gastrointestinal",
    tags: ["vômito", "ondansetrona", "antiemético"],
    resumo: "Hidratar, antiemético e investigar causa (abdome agudo, gestação, CAD, intoxicação).",
    manejo: [
      "Avaliar desidratação e eletrólitos; beta-HCG em mulheres em idade fértil.",
      "Ondansetrona é a opção com menos efeitos extrapiramidais; prolonga QT.",
      "Metoclopramida/bromoprida: risco de acatisia e distonia, sobretudo em jovens. Metoclopramida: máx. 30 mg/dia, por até 5 dias.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Soro fisiológico 0,9%", p: "500–1.000 mL EV aberto se desidratação." },
        { m: "Ondansetrona 4 mg/2 mL", p: "4–8 mg EV lento." },
        { m: "Bromoprida 10 mg/2 mL", p: "10 mg EV lento ou IM." },
        { m: "Metoclopramida 10 mg/2 mL", p: "10 mg EV lento, diluída." },
        { m: "Dimenidrinato + piridoxina (Dramin B6 DL®) 30 mg/10 mL", p: "1 ampola + 10 mL de SF 0,9% EV em no mínimo 2 min; repetir a cada 4–6 h se preciso.", o: "Dá sono. Contém frutose: não usar na intolerância hereditária à frutose." },
        { m: "Dexametasona 4 mg/mL (ampola 2,5 mL)", p: "10 mg EV, dose única, junto com a ondansetrona.", o: "Só em vômitos por quimioterapia." },
      ]},
      { t: "Alta — receita", itens: [
        { m: "Ondansetrona 8 mg (ODT)", p: "1 cp sublingual 8/8 h se náuseas, por até 3 dias." },
        { m: "Bromoprida 10 mg", p: "1 cp VO 8/8 h antes das refeições, por até 3 dias." },
      ]},
    ],
    fontes: ["PSZ", "PRV"],
  },
  {
    id: "diarreia", titulo: "Diarreia aguda / gastroenterite", area: "adulto", sistema: "Gastrointestinal",
    tags: ["geca", "diarreia", "desidratação", "soro de reidratação"],
    resumo: "Reidratação é o tratamento; antibiótico só na disenteria com febre ou toxemia.",
    manejo: [
      "Classificar desidratação; reidratação oral sempre que possível.",
      "Antibiótico se diarreia com sangue + febre, sepse, imunossupressão ou viajante grave.",
      "Antidiarreico (loperamida) só sem febre e sem sangue.",
      "Sinais de alarme: sangue, febre alta, idoso, desidratação grave, > 7 dias.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Soro fisiológico 0,9% ou Ringer lactato", p: "20–30 mL/kg EV em 1–2 h se desidratação; reavaliar." },
        { m: "Ondansetrona 4 mg/2 mL", p: "4–8 mg EV se vômitos." },
        { m: "Escopolamina + dipirona (Buscopan Composto®)", p: "1 ampola EV diluída se cólica." },
      ]},
      { t: "Alta — receita", itens: [
        { m: "Sais de reidratação oral", p: "1 envelope em 1 L de água filtrada; beber após cada evacuação (200–400 mL) e ao longo do dia." },
        { m: "Racecadotrila 100 mg", p: "1 cp VO 8/8 h até 2 evacuações normais (máx. 7 dias)." },
        { m: "Loperamida 2 mg", p: "2 cp VO após a 1ª evacuação líquida e 1 cp após cada nova evacuação, por até 2 dias (máx. 8 cp/dia).", o: "Só sem sangue/muco, sem febre e sem distensão. Não usar em criança." },
        { m: "Saccharomyces boulardii 200 mg", p: "1 cp VO 12/12 h por 5 dias.", o: "Opcional: benefício pouco comprovado em adultos." },
        { m: "Ciprofloxacino 500 mg", p: "1 cp VO 12/12 h por 3 dias.", o: "Só disenteria febril/toxemia. Alternativa: azitromicina 500 mg 1x/dia 3 dias." },
        { m: "Metronidazol 250 mg", p: "2 cp (500 mg) VO 8/8 h: 5 dias na giardíase, 10 dias na amebíase.", o: "Só com suspeita forte ou exame confirmando. Sem álcool durante e até 48 h depois." },
      ]},
    ],
    fontes: ["PSZ", "PRV"],
  },
  {
    id: "colica-abd", titulo: "Cólica abdominal inespecífica", area: "adulto", sistema: "Gastrointestinal",
    tags: ["dor abdominal", "buscopan", "antiespasmódico"],
    resumo: "Antiespasmódico + analgésico após excluir abdome agudo cirúrgico.",
    manejo: [
      "Exame abdominal seriado; sinais de peritonite, febre, vômitos persistentes ou idoso → investigar.",
      "Analgesia não mascara diagnóstico — pode e deve ser feita.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Escopolamina 20 mg + dipirona 2,5 g (Buscopan Composto®)", p: "1 ampola diluída em 100 mL SF EV." },
        { m: "Escopolamina 20 mg/mL", p: "20 mg EV lento (se alergia a dipirona)." },
      ]},
      { t: "Alta — receita", itens: [
        { m: "Escopolamina 10 mg + dipirona 250 mg (Buscopan Composto®)", p: "1–2 cp VO 6/6–8/8 h se cólica, por até 3 dias." },
        { m: "Simeticona 75 mg/mL", p: "40 gotas VO 8/8 h se distensão." },
      ]},
    ],
    fontes: ["PRV"],
  },
  {
    id: "dispepsia", titulo: "Dispepsia, DRGE e doença péptica", area: "adulto", sistema: "Gastrointestinal",
    tags: ["epigastralgia", "pirose", "omeprazol", "gastrite", "úlcera"],
    resumo: "IBP por 4–8 semanas; endoscopia se sinais de alarme ou > 60 anos.",
    manejo: [
      "Excluir causa cardíaca em dor epigástrica (ECG se fator de risco).",
      "Sinais de alarme: perda de peso, disfagia, anemia, sangramento, vômitos persistentes, massa.",
      "Pesquisar H. pylori e tratar sempre que confirmado; suspender AINE. Controle de cura para todos (teste respiratório ou antígeno fecal): pelo menos 4 semanas após o antibiótico e 2 semanas sem IBP.",
      "Úlcera péptica: IBP por 8 semanas (até 12 se grande ou complicada); úlcera gástrica pede nova endoscopia para confirmar a cicatrização e excluir câncer.",
      "DRGE: cabeceira elevada, não comer 2–3 h antes de deitar, evitar refeições volumosas e o que piora (café, chocolate, refrigerante, condimentos), perder peso e parar de fumar.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Omeprazol 40 mg", p: "40 mg EV em bolus." },
        { m: "Hidróxido de alumínio + magnésio (suspensão)", p: "10–20 mL VO." },
        { m: "Bromoprida 10 mg/2 mL", p: "10 mg EV se náuseas." },
      ]},
      { t: "Alta — receita", itens: [
        { m: "Omeprazol 20 mg", p: "1 cp VO em jejum, 30 min antes do café, por 4–8 semanas (40 mg se DRGE erosiva)." },
        { m: "Pantoprazol 40 mg", p: "1 cp VO em jejum por 4–8 semanas.", o: "Alternativa." },
        { m: "Hidróxido de alumínio + magnésio", p: "10 mL VO 1 h após as refeições se pirose." },
      ]},
      { t: "H. pylori confirmado — escolher UM esquema", itens: [
        { m: "Esquema 1 (quádruplo com bismuto): subcitrato de bismuto 240 mg + tetraciclina 500 mg + metronidazol 400–500 mg + omeprazol 40 mg", p: "Bismuto 12/12 h + tetraciclina 6/6 h + metronidazol 6/6 h + omeprazol 12/12 h (antes de comer), por 10–14 dias.", o: "Serve para alérgico à penicilina. Bismuto só em farmácia de manipulação no Brasil. Não trocar tetraciclina por doxiciclina; não usar na gestação. Sem álcool." },
        { m: "Esquema 2: amoxicilina 1 g + claritromicina 500 mg + subcitrato de bismuto 240 mg + omeprazol 40 mg", p: "Os quatro de 12/12 h, por 14 dias.", o: "Claritromicina alarga o QT e interage com sinvastatina, colchicina e anticoagulantes. Não usar se já tomou claritromicina antes." },
        { m: "Esquema 3 (sem bismuto): amoxicilina 1 g + claritromicina 500 mg + vonoprazana 20 mg", p: "Os três de 12/12 h, por 14 dias.", o: "A vonoprazana substitui o IBP: não usar os dois juntos." },
      ]},
    ],
    fontes: ["PSZ", "PRV"],
  },
  {
    id: "hda", titulo: "Hemorragia digestiva alta", area: "adulto", sistema: "Gastrointestinal",
    tags: ["hda", "hematêmese", "melena", "varizes", "omeprazol", "terlipressina"],
    resumo: "Ressuscitar, IBP em alta dose; varicosa: terlipressina + ceftriaxona; EDA em 12–24 h.",
    manejo: [
      "Dois acessos calibrosos, cristaloide criterioso, tipagem; transfundir se Hb < 7 (< 8 em coronariopata).",
      "Escore de Glasgow-Blatchford para estratificar.",
      "Não varicosa: IBP EV em alta dose.",
      "Suspeita de varizes (cirrose): terlipressina/octreotide + antibiótico profilático; EDA ≤ 12 h.",
      "Proteger via aérea se hematêmese volumosa ou rebaixamento.",
    ],
    rx: [
      { t: "Não varicosa", itens: [
        { m: "Omeprazol 40 mg", p: "80 mg EV em bolus; depois 40 mg EV 12/12 h (ou 8 mg/h em BIC)." },
      ]},
      { t: "Varicosa", itens: [
        { m: "Terlipressina 1 mg", p: "2 mg EV 4/4 h nas primeiras 48 h; depois 1 mg 4/4 h (até 5 dias).", o: "Peso < 50 kg: 1 mg; contraindicada em isquemia coronariana/periférica." },
        { m: "Octreotide 100 mcg/mL", p: "50 mcg EV em bolus + 50 mcg/h em BIC por 2–5 dias.", o: "Alternativa à terlipressina." },
        { m: "Ceftriaxona 1 g", p: "1 g EV 1x/dia por 7 dias (profilaxia de PBE)." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "hdb", titulo: "Hemorragia digestiva baixa", area: "adulto", sistema: "Gastrointestinal",
    tags: ["hdb", "hematoquezia", "enterorragia"],
    resumo: "Estabilizar, excluir HDA (enterorragia volumosa com instabilidade), colonoscopia após bom preparo.",
    manejo: [
      "Ressuscitação volêmica e transfusão como na HDA.",
      "Enterorragia com instabilidade: até 15% são HDA — considerar EDA.",
      "Baixo risco (escore de Oakland ≤ 8) e sem outro motivo para internar: alta com investigação ambulatorial.",
      "Angio-TC se sangramento ativo e intenso ou instabilidade; nos demais internados, colonoscopia após bom preparo, sem urgência: fazer em menos de 24 h não reduz ressangramento (ACG 2023).",
      "Suspender antiagregantes/anticoagulantes conforme risco.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Ringer lactato / SF 0,9%", p: "500–1.000 mL EV, reavaliando perfusão." },
        { m: "Concentrado de hemácias", p: "1 unidade por vez se Hb < 7 (< 8 coronariopata) ou instável." },
        { m: "Omeprazol 40 mg", p: "40 mg EV se dúvida de origem alta." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "encef-hep", titulo: "Encefalopatia hepática", area: "adulto", sistema: "Gastrointestinal",
    tags: ["cirrose", "lactulose", "rifaximina", "encefalopatia"],
    resumo: "Tratar o fator precipitante + lactulose até 2–3 evacuações pastosas/dia.",
    manejo: [
      "Buscar precipitante: infecção (PBE), HDA, constipação, distúrbio eletrolítico, sedativos, desidratação.",
      "Lactulose VO/SNG ou enema se incapaz de deglutir.",
      "Suspender diuréticos e sedativos até melhorar.",
      "Proteger via aérea se grau III–IV.",
    ],
    rx: [
      { t: "Tratamento", itens: [
        { m: "Lactulose 667 mg/mL", p: "20–30 mL VO 6/6–8/8 h, titular para 2–3 evacuações pastosas/dia.", o: "Enema: 300 mL lactulose + 700 mL água." },
        { m: "Rifaximina 550 mg", p: "1 cp VO 12/12 h (associar em recorrência).", o: "Alternativa: metronidazol 250 mg 8/8 h." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "pancreatite", titulo: "Pancreatite aguda", area: "adulto", sistema: "Gastrointestinal",
    tags: ["pancreatite", "lipase", "ringer"],
    resumo: "Hidratação com Ringer guiada por metas, analgesia e dieta precoce; sem ATB profilático.",
    manejo: [
      "Diagnóstico: 2 de 3 — dor típica, lipase/amilase ≥ 3x, imagem compatível.",
      "Ringer lactato 1,5 mL/kg/h (com bolus de 10 mL/kg se hipovolemia); reavaliar a cada 3–6 h — evitar hiper-hidratação.",
      "Analgesia multimodal; dieta oral assim que tolerar (em até 24–72 h).",
      "Estratificar gravidade (BISAP, falência orgânica). USG para causa biliar.",
      "Antibiótico só se necrose infectada ou colangite.",
    ],
    rx: [
      { t: "Internação", itens: [
        { m: "Ringer lactato", p: "1,5 mL/kg/h EV, ajustar por diurese (> 0,5 mL/kg/h) e hemodinâmica." },
        { m: "Dipirona 1 g/2 mL", p: "1 g EV 6/6 h." },
        { m: "Tramadol 100 mg/2 mL", p: "50–100 mg em 100 mL SF EV 6/6 h se dor." },
        { m: "Morfina 10 mg/mL", p: "2–4 mg EV 4/4 h se dor intensa." },
        { m: "Ondansetrona 4 mg/2 mL", p: "4–8 mg EV 8/8 h se náuseas." },
        { m: "Enoxaparina 40 mg", p: "40 mg SC 1x/dia (profilaxia de TEV)." },
        { m: "Meropenem 1 g", p: "1 g EV 8/8 h.", o: "Só se necrose infectada (ou colangite associada); não usar como profilaxia." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "biliar", titulo: "Cólica biliar, colecistite e colangite", area: "adulto", sistema: "Gastrointestinal",
    tags: ["colelitíase", "colecistite", "colangite", "charcot", "vesícula"],
    resumo: "Cólica: analgesia e eletiva. Colecistite: ATB + colecistectomia precoce. Colangite: ATB + drenagem.",
    manejo: [
      "USG de abdome; Murphy, febre e leucocitose sugerem colecistite.",
      "Colangite (tríade de Charcot: febre, icterícia, dor) — pêntade de Reynolds é grave: CPRE urgente.",
      "Colecistite: colecistectomia em até 72 h (idealmente).",
    ],
    rx: [
      { t: "Cólica biliar (PS)", itens: [
        { m: "Escopolamina + dipirona (Buscopan Composto®)", p: "1 ampola em 100 mL SF EV." },
        { m: "Cetoprofeno 100 mg", p: "100 mg em 100 mL SF EV." },
        { m: "Ondansetrona 4 mg/2 mL", p: "4–8 mg EV se náuseas." },
      ]},
      { t: "Cólica biliar resolvida — alta", itens: [
        { m: "Dipirona 1 g", p: "1 cp VO 6/6 h se dor." },
        { m: "Escopolamina 10 mg", p: "1 cp VO 6/6 h se cólica." },
        { m: "Ibuprofeno 400–600 mg", p: "1 cp VO 8/8 h se dor forte, por até 3 dias.", o: "Evitar em doença renal, úlcera, uso de anticoagulante ou gestação." },
        { m: "Encaminhar à cirurgia geral", p: "Colecistectomia eletiva. Voltar ao PS se dor > 6 h, febre, icterícia ou vômitos que não param." },
      ]},
      { t: "Colecistite / colangite", itens: [
        { m: "Ceftriaxona 1 g", p: "2 g EV 1x/dia." },
        { m: "Metronidazol 500 mg/100 mL", p: "500 mg EV 8/8 h." },
        { m: "Piperacilina + tazobactam 4,5 g", p: "4,5 g EV 6/6 h.", o: "Grave, idoso frágil ou nosocomial." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "diverticulite", titulo: "Diverticulite aguda não complicada", area: "adulto", sistema: "Gastrointestinal",
    tags: ["diverticulite", "fossa ilíaca esquerda"],
    resumo: "TC confirma; não complicada em imunocompetente pode ser ambulatorial, ATB seletivo.",
    manejo: [
      "Dor em FIE + febre; TC de abdome com contraste (estadiamento de Hinchey).",
      "Sem ATB se tudo isto: imunocompetente, estável, sem sinais sistêmicos, come e bebe, não é frágil e tem retorno garantido (ACG 2026).",
      "ATB indicado se imunossupressão, fragilidade, comorbidade importante, sinais sistêmicos, PCR muito alta, TC com sinais de maior risco, intolerância oral ou piora.",
      "Analgesia com paracetamol ou dipirona; evitar AINE de uso regular (mais risco de complicação e de recorrência).",
      "Depois da crise não complicada, colonoscopia só se sinal de alarme ou rastreio de câncer atrasado; na complicada, em 6–8 semanas.",
      "Abscesso > 3–4 cm: drenagem percutânea; perfuração: cirurgia.",
    ],
    rx: [
      { t: "Ambulatorial (antibiótico só se indicado)", itens: [
        { m: "Amoxicilina + clavulanato 875/125 mg", p: "1 cp VO 12/12 h por 4–7 dias.", o: "1ª escolha quando há indicação de ATB." },
        { m: "Ciprofloxacino 500 mg + metronidazol 500 mg", p: "Cipro 1 cp 12/12 h + metronidazol 1 cp 8/8 h por 4–7 dias.", o: "Alérgicos." },
        { m: "Paracetamol 750 mg", p: "1 cp VO 6/6 h se dor." },
        { m: "Dipirona 1 g", p: "1 cp VO 6/6 h se dor.", o: "Alternativa." },
      ]},
      { t: "Internação", itens: [
        { m: "Ceftriaxona 2 g + metronidazol 500 mg", p: "Ceftriaxona 2 g EV 1x/dia + metronidazol 500 mg EV 8/8 h." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "abd-agudo", titulo: "Abdome agudo — preparo pré-operatório", area: "adulto", sistema: "Gastrointestinal",
    tags: ["apendicite", "obstrução", "perfurativo", "isquemia mesentérica", "cirurgia"],
    resumo: "Jejum, hidratação, analgesia, ATB conforme causa e avaliação cirúrgica precoce.",
    manejo: [
      "Apendicite: ATB assim que houver o diagnóstico e apendicectomia. Se não complicada, a cirurgia pode esperar até 24 h.",
      "Obstrutivo: jejum, SNG aberta, hidratação e correção eletrolítica. Remédio só EV. Suspender opioide, tricíclico e anticolinérgico sempre que der. Não usar metoclopramida nem bromoprida.",
      "Obstrução por aderência sem sofrimento de alça: tratamento clínico por até 72 h, com cirurgião acompanhando.",
      "Perfurativo (pneumoperitônio): ATB amplo, omeprazol, sonda vesical e cirurgia de urgência.",
      "Vascular (dor desproporcional ao exame, FA): angio-TC sem demora, mesmo com creatinina alta; volume, ATB amplo, heparina EV e revascularização (endovascular ou cirurgia).",
      "Hemorrágico (gravidez ectópica, aneurisma roto, trauma): 2 acessos calibrosos, sangue cedo e cirurgia imediata. A Hb inicial pode vir normal: guiar-se pela hemodinâmica, lactato e excesso de base.",
      "Mulher em idade fértil: beta-HCG sempre.",
    ],
    alarme: ["Peritonite, dor contínua, febre, taquicardia, acidose ou lactato alto na obstrução → pensar em estrangulamento e operar, sem esperar 72 h.", "Dor intensa com abdome pouco doloroso à palpação → isquemia mesentérica até prova em contrário. Lactato normal não exclui."],
    rx: [
      { t: "Pré-operatório", itens: [
        { m: "Jejum absoluto + SNG aberta (se obstrução/vômitos)", p: "—" },
        { m: "Ringer lactato", p: "30 mL/kg/dia EV + reposição de perdas; bolus se hipotensão." },
        { m: "Ceftriaxona 2 g + metronidazol 500 mg", p: "Ceftriaxona 2 g EV 1x/dia + metronidazol 500 mg EV 8/8 h." },
        { m: "Dipirona 1 g/2 mL", p: "1 g EV 6/6 h." },
        { m: "Morfina 10 mg/mL", p: "2–4 mg EV se dor intensa." },
        { m: "Ondansetrona 4 mg/2 mL", p: "4 mg EV 8/8 h se náusea.", o: "Evitar se QT longo." },
        { m: "Omeprazol 40 mg", p: "40 mg EV 1x/dia; 12/12 h se suspeita de úlcera perfurada." },
      ]},
      { t: "Vascular — acrescentar", itens: [
        { m: "Heparina não fracionada 5.000 UI/mL", p: "80 UI/kg EV em bolus, depois 18 UI/kg/h em BIC, ajustando pelo TTPa.", k: { d: 80, u: "UI" }, o: "Cálculo = bolus. Combinar com o cirurgião; não usar se sangramento ativo ou aneurisma roto." },
      ]},
      { t: "Hemorrágico — acrescentar", itens: [
        { m: "Ringer lactato ou SF 0,9%", p: "Bolus de 250–500 mL EV, no máximo 1 L, enquanto o sangue não chega." },
        { m: "Concentrado de hemácias", p: "Acionar cedo; se sangramento maciço, protocolo 1:1:1 com plasma e plaquetas." },
        { m: "Ácido tranexâmico 250 mg/5 mL", p: "1 g (4 ampolas) em 100 mL de SF EV em 10 min + 1 g em 8 h.", o: "Só no trauma e em até 3 h." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "hemorroida", titulo: "Doença hemorroidária / fissura", area: "adulto", sistema: "Gastrointestinal",
    tags: ["hemorroida", "trombose hemorroidária", "fissura anal"],
    resumo: "Fibras, água, banho de assento, analgesia; trombose < 72 h pode ser excisada.",
    manejo: [
      "Trombose hemorroidária externa com < 72 h e dor intensa: excisão do trombo sob anestesia local.",
      "Evitar esforço evacuatório; tratar constipação. Beber cerca de 2 L de água por dia e comer mais fibra.",
    ],
    alarme: ["Sangramento com anemia, perda de peso, mudança do hábito intestinal, idade ≥ 45 anos sem rastreio ou história familiar de câncer colorretal → colonoscopia. Febre ou dor com retenção urinária → pensar em infecção perineal."],
    rx: [
      { t: "Alta — receita", itens: [
        { m: "Psyllium 5 g", p: "1 envelope em 200 mL de água 1–2x/dia." },
        { m: "Banho de assento morno", p: "10–15 min, 3x/dia e após evacuar." },
        { m: "Policresuleno + cinchocaína pomada 50 + 10 mg/g (Proctyl®)", p: "Aplicar 2–3x/dia até melhorar; depois 1x/dia à noite. Reavaliar se passar de 7 dias.", o: "Não tem corticoide. O supositório contém soja: não usar em alérgico a soja ou amendoim." },
        { m: "Pomada de anestésico + corticoide (ex.: lidocaína + hidrocortisona — Xyloproct®)", p: "Aplicar 2–3x/dia por até 7 dias.", o: "Alternativa, não associar à anterior. Corticoide por mais tempo afina a pele." },
        { m: "Macrogol (PEG) 17 g", p: "1 envelope em 200 mL de água 1x/dia se fezes duras (faixa de 10–30 g/dia)." },
        { m: "Diosmina + hesperidina 450/50 mg", p: "Crise: 3 cp 2x/dia por 4 dias, depois 2 cp 2x/dia por 3 dias." },
        { m: "Paracetamol 750 mg", p: "1 cp VO 6/6 h se dor." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "constipacao", titulo: "Constipação intestinal", area: "adulto", sistema: "Gastrointestinal",
    tags: ["constipação", "lactulose", "fecaloma", "enema"],
    resumo: "Excluir obstrução; laxativo osmótico e enema se fecaloma.",
    manejo: [
      "Toque retal: fecaloma → enema/desimpactação.",
      "Rever drogas constipantes (opioides, anticolinérgicos, ferro, BCC).",
      "Alarme: perda de peso, sangue, mudança recente de hábito > 50 anos.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Enema de fosfato de sódio (Fleet enema®) 130 mL", p: "1 frasco via retal." },
        { m: "Glicerina 12% (clister)", p: "250–500 mL via retal se fecaloma." },
      ]},
      { t: "Alta — receita", itens: [
        { m: "Lactulose 667 mg/mL", p: "15–30 mL VO 1–2x/dia." },
        { m: "Macrogol 3350 (PEG) 17 g", p: "1 envelope em 200 mL de água 1x/dia." },
        { m: "Bisacodil 5 mg", p: "1–2 cp VO à noite, uso curto." },
      ]},
    ],
    fontes: ["PRV"],
  },

  // ───────────── ENDÓCRINO ─────────────
  {
    id: "cad", titulo: "Cetoacidose diabética / estado hiperosmolar", area: "adulto", sistema: "Endócrino",
    tags: ["cad", "ehh", "insulina", "potássio", "hiperglicemia"],
    resumo: "Volume primeiro, potássio antes da insulina, insulina regular em BIC até fechar o ânion gap.",
    manejo: [
      "Diagnóstico CAD: glicemia ≥ 200 (ou DM conhecido), pH < 7,3 e/ou HCO₃ < 18, e cetose (beta-hidroxibutirato ≥ 3 ou cetonúria ≥ 2+). EHH: glicemia ≥ 600, osm total > 320 (ou efetiva > 300), pH ≥ 7,3 e HCO₃ ≥ 15, pouca cetose.",
      "1ª hora: SF 0,9% ou Ringer 15–20 mL/kg (1–1,5 L). Idoso, cardiopata ou renal crônico: bolus de 250 mL e reavaliar.",
      "Depois: Na corrigido normal/alto → SF 0,45%; baixo → SF 0,9%, 250–500 mL/h.",
      "K < 3,5: NÃO iniciar insulina, repor KCl primeiro. K 3,5–5,0: 20–30 mEq em cada litro (alvo 4–5). K > 5,0: insulina sem K, dosar em 2 h.",
      "Insulina regular 0,1 U/kg/h (ou bolus 0,1 + 0,1/h). Queda esperada de glicemia 50–75 mg/dL/h: caiu > 75 → reduzir a BIC à metade; caiu < 50 → dobrar.",
      "Na corrigido = Na medido + 0,016 × (glicose − 100): é ele que decide entre SF 0,9% e NaCl 0,45%.",
      "Glicemia < 250 (CAD) ou ≤ 300 (EHH): acrescentar SG 5–10% e reduzir insulina para 0,05 U/kg/h, mantendo glicemia perto de 200 até resolver.",
      "EHH com pouca ou nenhuma cetose: insulina a 0,05 U/kg/h, depois do volume inicial.",
      "Resolução da CAD: cetonemia < 0,6 com pH ≥ 7,3 ou HCO₃ ≥ 18 (sem cetonemia: AG ≤ 12). Sobrepor insulina SC 1–2 h antes de desligar a BIC.",
      "Bicarbonato só se pH < 7,0.",
    ],
    alarme: ["Glicemia capilar de 1/1 h; eletrólitos e gasometria venosa de 2/2–4/4 h.", "EHH: baixar devagar (edema cerebral). Osmolaridade 3–8 mOsm/kg/h, glicemia até 90–120 mg/dL/h, sódio até 10 mEq/L em 24 h."],
    rx: [
      { t: "1ª hora", itens: [
        { m: "Soro fisiológico 0,9%", p: "15–20 mL/kg EV (≈ 1.000–1.500 mL) na 1ª hora.", k: { d: [15, 20], u: "mL" } },
      ]},
      { t: "Insulina e potássio", itens: [
        { m: "Insulina regular 100 UI/mL", p: "50 UI em 50 mL SF (1 UI/mL) em BIC a 0,1 UI/kg/h.", k: { d: 0.1, u: "UI", c: 1, f: "mL" }, o: "Valor = mL/h da bomba." },
        { m: "Cloreto de potássio 19,1% (2,5 mEq/mL)", p: "K 3,5–5,0: 20–30 mEq (8–12 mL) em cada 1 L de soro. K < 3,5: 10 mEq/h antes da insulina, até passar de 3,5.", o: "Se K muito baixo ou arritmia: até 20 mEq/h, em acesso central e com monitor. Conferir a diurese." },
      ]},
      { t: "Glicemia < 250", itens: [
        { m: "Soro glicosado 5% + NaCl 0,45%", p: "150–250 mL/h EV.", o: "Sem NaCl 0,45% pronto: SF 0,9% + água destilada em partes iguais (ex.: 250 + 250 mL)." },
        { m: "Insulina regular em BIC", p: "Reduzir para 0,05 UI/kg/h, manter glicemia perto de 200 até resolver a acidose." },
      ]},
    ],
    fontes: ["PSZ", "PRV"],
  },
  {
    id: "hiperglicemia", titulo: "Hiperglicemia sem cetoacidose", area: "adulto", sistema: "Endócrino",
    tags: ["hiperglicemia", "diabetes descompensado", "insulina"],
    resumo: "Sem acidose/cetose: hidratar, insulina regular SC conforme glicemia e ajustar tratamento ambulatorial.",
    manejo: [
      "Excluir CAD/EHH (gasometria, cetonas) e fator desencadeante (infecção, má adesão).",
      "Não buscar normalizar no PS: objetivo é sair dos sintomas e ajustar o esquema.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Soro fisiológico 0,9%", p: "500–1.000 mL EV se desidratado." },
        { m: "Insulina regular 100 UI/mL", p: "SC conforme glicemia: 250–300: 4 UI; 301–350: 6 UI; 351–400: 8 UI; > 400: 10 UI. Reavaliar em 2 h." },
      ]},
      { t: "Alta — receita", itens: [
        { m: "Metformina 850 mg", p: "1 cp VO após o almoço, subir para 2–3x/dia conforme tolerância.", o: "Evitar se TFG < 30." },
      ]},
    ],
    fontes: ["PSZ", "PRV"],
  },
  {
    id: "hipoglicemia", titulo: "Hipoglicemia", area: "adulto", sistema: "Endócrino",
    tags: ["glicose 50%", "glucagon", "hipoglicemia"],
    resumo: "Glicemia < 70 com sintomas: carboidrato VO se consciente; glicose 50% EV se não.",
    manejo: [
      "Regra 15/15: 15 g de carboidrato VO e reavaliar em 15 min.",
      "Rebaixado/sem deglutir: glicose 50% EV; sem acesso: glucagon IM.",
      "Etilista/desnutrido: tiamina antes ou junto da glicose.",
      "Hipoglicemia por sulfonilureia ou insulina de ação longa: observar ≥ 24 h com SG 10%.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Glicose 50%", p: "40–60 mL (20–30 g) EV em bolus; repetir se glicemia < 70 em 15 min." },
        { m: "Tiamina 100 mg/mL", p: "100 mg EV/IM antes da glicose (etilistas/desnutridos)." },
        { m: "Glucagon 1 mg", p: "1 mg IM/SC se sem acesso venoso." },
        { m: "Soro glicosado 10%", p: "100 mL/h EV de manutenção se risco de recorrência." },
      ]},
    ],
    fontes: ["PSZ", "PRV"],
  },

  // ───────────── GENITOURINÁRIO ─────────────
  {
    id: "cistite", titulo: "Cistite não complicada", area: "adulto", sistema: "Genitourinário",
    tags: ["itu", "infecção urinária", "disúria", "fosfomicina"],
    resumo: "Mulher não gestante com disúria e polaciúria sem febre: tratamento curto empírico.",
    manejo: [
      "Clínica basta; EAS/urocultura se recorrente, gestante, homem ou falha.",
      "Febre, dor lombar, náuseas → pielonefrite.",
      "Gestante: tratar também bacteriúria assintomática (cefalexina/amoxicilina/nitrofurantoína).",
    ],
    rx: [
      { t: "Alta — receita", itens: [
        { m: "Fosfomicina 3 g", p: "1 envelope em ½ copo de água à noite, dose única." },
        { m: "Nitrofurantoína 100 mg", p: "1 cp VO 6/6 h por 5 dias.", o: "Evitar se TFG < 30." },
        { m: "Cefalexina 500 mg", p: "1 cp VO 6/6 h por 5–7 dias.", o: "Opção na gestante." },
        { m: "Sulfametoxazol + trimetoprima 800/160 mg", p: "1 cp VO 12/12 h por 3 dias.", o: "Só se a resistência local for < 20%. Evitar no 1º trimestre e no fim da gestação." },
        { m: "Fenazopiridina 200 mg", p: "1 cp VO 8/8 h por 2 dias se disúria intensa.", o: "Urina fica alaranjada." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "pielo", titulo: "Pielonefrite aguda", area: "adulto", sistema: "Genitourinário",
    tags: ["itu", "pielonefrite", "giordano", "ceftriaxona"],
    resumo: "Febre + dor lombar: urocultura, ATB; ambulatorial se estável e tolerando VO.",
    manejo: [
      "Urocultura antes do ATB; imagem se obstrução, sepse ou sem melhora em 48–72 h.",
      "Internar se sepse, vômitos, gestante, obstrução, imunossupressão.",
      "Duração (IDSA 2025): 7 dias bastam se o paciente melhora e o germe é sensível (quinolona: 5–7 dias). Contar os dias EV e VO juntos. Prolongar se resposta lenta, abscesso, obstrução não resolvida ou prostatite; na gestante, manter 14 dias.",
      "Passar para VO quando afebril, estável, aceitando comida e com opção oral sensível na cultura.",
      "Quinolona: não usar na gestante; risco de lesão de tendão. Evitar se usou nos últimos meses ou se a resistência local é alta.",
    ],
    rx: [
      { t: "Ambulatorial", itens: [
        { m: "Ceftriaxona 1 g", p: "1 g IM/EV dose inicial no PS." },
        { m: "Ciprofloxacino 500 mg", p: "1 cp VO 12/12 h por 7 dias." },
        { m: "Levofloxacino 750 mg", p: "1 cp VO 1x/dia por 5–7 dias.", o: "Alternativa ao ciprofloxacino (não somar os dois). Ajustar ao rim." },
        { m: "Amoxicilina + clavulanato 875/125 mg", p: "1 cp VO 12/12 h por 7 dias; 10–14 dias se a melhora for lenta.", o: "Alternativa conforme cultura." },
      ]},
      { t: "Internação", itens: [
        { m: "Ceftriaxona 1 g", p: "1–2 g em 100 mL SF EV em 30 min, 1x/dia. Total de 7 dias se boa resposta, contando a troca para VO conforme cultura." },
        { m: "Piperacilina + tazobactam 4,5 g", p: "4,5 g EV 6/6 h.", o: "Sepse grave/risco de multirresistência." },
        { m: "Cefepima 1 g", p: "2 g EV 8/8 h (ou 12/12 h). Total de 7 dias se boa resposta.", o: "Opção na sepse ou risco de Pseudomonas. Ajustar pela função renal." },
        { m: "Meropeném 1 g", p: "1 g EV 8/8 h. Total de 7 dias se boa resposta.", o: "Reservar para ESBL conhecida, uso recente de ATB amplo ou choque séptico." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "colica-renal", titulo: "Cólica nefrética (ureterolitíase)", area: "adulto", sistema: "Genitourinário",
    tags: ["cálculo renal", "litíase", "cólica renal", "tansulosina"],
    resumo: "AINE é a 1ª escolha; terapia expulsiva com tansulosina se cálculo distal 5–10 mm.",
    manejo: [
      "TC sem contraste (ou USG em gestante/jovem com quadro típico).",
      "Urgência urológica: febre/infecção com obstrução, rim único, anúria, dor refratária, LRA.",
      "Hidratação forçada não ajuda; hidratar só se desidratado.",
      "Começar com dipirona + um AINE só. Opioide fica para a dor que não cede.",
      "AINE: não usar na gestante, na doença renal ou lesão renal aguda, na úlcera ativa ou em anticoagulado; nesses casos, dipirona ou paracetamol e opioide (na gestante, preferir paracetamol).",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Cetoprofeno 100 mg", p: "100 mg em 100 mL SF EV em 20–30 min." },
        { m: "Cetorolaco 30 mg/mL", p: "15–30 mg EV lento, dose única no PS.", o: "No lugar do cetoprofeno, não junto. ≥ 65 anos, < 50 kg ou rim limítrofe: 15 mg." },
        { m: "Diclofenaco 75 mg/3 mL", p: "75 mg IM profundo (glúteo), dose única.", o: "Se não houver acesso venoso. No lugar dos outros AINE." },
        { m: "Dipirona 1 g/2 mL", p: "1–2 g EV lento; diluir cada ampola em 18 mL AD." },
        { m: "Escopolamina 20 mg/mL", p: "20 mg EV (associar se cólica)." },
        { m: "Tramadol 100 mg/2 mL", p: "50–100 mg em 100 mL SF EV se refratária." },
        { m: "Morfina 10 mg/mL", p: "1 ampola + 9 mL SF (1 mg/mL): 2–4 mg EV se dor persistente; repetir a cada 5–10 min conforme a dor." },
        { m: "Ondansetrona 4 mg/2 mL", p: "4 mg EV diluída em 100 mL SF em 15–20 min, se vômitos." },
      ]},
      { t: "Alta — receita", itens: [
        { m: "Tansulosina 0,4 mg", p: "1 cp VO à noite por até 4 semanas (cálculo distal 5–10 mm)." },
        { m: "Cetoprofeno 150 mg (liberação prolongada)", p: "1 cp VO 1x/dia por 5 dias." },
        { m: "Dipirona 1 g", p: "1 cp VO 6/6 h se dor." },
        { m: "Escopolamina + dipirona (Buscopan Composto®)", p: "1 cp VO 8/8 h se cólica." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "candidiase", titulo: "Candidíase vulvovaginal", area: "adulto", sistema: "Genitourinário",
    tags: ["corrimento", "fluconazol", "vulvovaginite"],
    resumo: "Prurido + corrimento grumoso: fluconazol VO dose única ou azólico tópico.",
    manejo: ["Parceiro só trata se sintomático.", "Gestante: apenas tópico (7 dias)."],
    rx: [
      { t: "Alta — receita", itens: [
        { m: "Fluconazol 150 mg", p: "1 cp VO dose única." },
        { m: "Miconazol creme vaginal 2%", p: "1 aplicador à noite por 7 dias." },
        { m: "Clotrimazol creme vaginal 1% (10 mg/g)", p: "1 aplicador (5 g) à noite, o mais fundo possível, por 6–7 dias." },
        { m: "Itraconazol 100 mg", p: "2 cp VO 12/12 h por 1 dia (400 mg no total).", o: "Opção oral ao fluconazol; não usar na gestante." },
      ]},
      { t: "Recorrente (3–4 ou mais episódios no ano)", itens: [
        { m: "Fluconazol 150 mg", p: "Ataque: 1 cp VO nos dias 1, 4 e 7. Manutenção: 1 cp VO 1x/semana por 6 meses.", o: "Confirmar com exame ou cultura antes da manutenção. Não usar na gestante." },
        { m: "Ácido bórico 600 mg (óvulo manipulado)", p: "1 óvulo vaginal à noite por 14 dias.", o: "Para Candida não-albicans, resistente ao fluconazol ou alergia. Proibido na gestação e por via oral (tóxico)." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "vaginose", titulo: "Vaginose bacteriana / tricomoníase", area: "adulto", sistema: "Genitourinário",
    tags: ["corrimento", "metronidazol", "odor"],
    resumo: "Corrimento com odor de peixe (vaginose) ou bolhoso/amarelo-esverdeado (tricomonas): metronidazol.",
    manejo: [
      "Vaginose: parceiro não precisa tratar.",
      "Tricomoníase: é IST — tratar parceiro e rastrear outras ISTs.",
      "Evitar álcool durante e até 24–72 h após metronidazol.",
    ],
    rx: [
      { t: "Vaginose", itens: [
        { m: "Metronidazol 250 mg", p: "2 cp (500 mg) VO 12/12 h por 7 dias." },
        { m: "Metronidazol gel vaginal 100 mg/g", p: "1 aplicador à noite por 5 dias.", o: "Alternativa / gestante." },
        { m: "Clindamicina 300 mg", p: "1 cp VO 12/12 h por 7 dias.", o: "Opção se intolerância ao metronidazol." },
      ]},
      { t: "Tricomoníase", itens: [
        { m: "Metronidazol 250 mg", p: "Mulher: 2 cp (500 mg) VO 12/12 h por 7 dias (esquema preferido, cura mais).", o: "Dose única de 2 g só se a adesão de 7 dias for improvável." },
        { m: "Metronidazol 400 mg", p: "Homem/parceiro: 5 cp (2 g) VO dose única." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "uretrite", titulo: "Uretrite / cervicite (gonococo e clamídia)", area: "adulto", sistema: "Genitourinário",
    tags: ["ist", "gonorreia", "clamídia", "corrimento uretral"],
    resumo: "Corrimento uretral: tratar gonococo + clamídia juntos; parceiros e sorologias.",
    manejo: [
      "Tratar ambos os agentes empiricamente.",
      "Rastrear HIV, sífilis e hepatites; preservativo e abstinência por 7 dias.",
      "Convocar e tratar parcerias dos últimos 60 dias.",
    ],
    rx: [
      { t: "No PS / receita", itens: [
        { m: "Ceftriaxona 500 mg", p: "500 mg IM dose única." },
        { m: "Azitromicina 500 mg", p: "1 g (2 cp) VO dose única.", o: "Ou doxiciclina 100 mg 12/12 h por 7 dias (clamídia isolada)." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "herpes-genital", titulo: "Herpes genital", area: "adulto", sistema: "Genitourinário",
    tags: ["ist", "aciclovir", "úlcera genital"],
    resumo: "Primeiro episódio 7–10 dias; recorrência 5 dias, iniciar nos pródromos.",
    manejo: [
      "Higiene local, analgesia.",
      "Rastrear outras ISTs.",
      "Seis ou mais crises por ano: oferecer supressão diária.",
      "Gestante: tratar o 1º episódio em qualquer trimestre; se foi na gestação ou se recidiva muito, supressão a partir de 36 semanas. Lesão ativa no parto: cesárea.",
    ],
    rx: [
      { t: "Alta — receita", itens: [
        { m: "Aciclovir 400 mg", p: "1º episódio: 1 cp VO 8/8 h por 7–10 dias. Recorrência: 1 cp 8/8 h por 5 dias." },
        { m: "Valaciclovir 500 mg", p: "1º episódio: 1 g 12/12 h por 7–10 dias. Recorrência: 500 mg 12/12 h por 3 dias ou 1 g 1x/dia por 5 dias.", o: "HIV ou imunossupressão: recorrência com 1 g 12/12 h por 5–10 dias." },
      ]},
      { t: "Supressão", itens: [
        { m: "Aciclovir 400 mg", p: "1 cp VO 12/12 h por até 6 meses; depois reavaliar (pode ir a 2 anos).", o: "Gestante a partir de 36 semanas: 400 mg 8/8 h. Controlar função renal." },
      ]},
      { t: "Grave ou imunossuprimido (internação)", itens: [
        { m: "Aciclovir 250 mg", p: "5–10 mg/kg EV 8/8 h, em 1 h, com hidratação, por 2–7 dias ou até melhorar; depois aciclovir 400 mg VO 8/8 h até completar pelo menos 10 dias.", o: "Ajustar ao rim.", k: { d: [5, 10] } },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "orquiepididimite", titulo: "Orquiepididimite", area: "adulto", sistema: "Genitourinário",
    tags: ["escroto", "dor testicular", "torção"],
    resumo: "Sempre excluir torção (USG doppler). < 35 anos: cobrir IST; > 35: cobrir entéricos.",
    manejo: [
      "Torção: dor súbita, testículo alto/horizontalizado, reflexo cremastérico ausente → cirurgia imediata.",
      "Repouso, suspensório escrotal, gelo e AINE.",
    ],
    rx: [
      { t: "< 35 anos (IST)", itens: [
        { m: "Ceftriaxona 500 mg", p: "500 mg IM dose única." },
        { m: "Doxiciclina 100 mg", p: "1 cp VO 12/12 h por 10 dias." },
      ]},
      { t: "> 35 anos / entéricos", itens: [
        { m: "Levofloxacino 500 mg", p: "1 cp VO 1x/dia por 10 dias." },
      ]},
      { t: "Sintomáticos", itens: [
        { m: "Ibuprofeno 600 mg", p: "1 cp VO 8/8 h por 5 dias." },
      ]},
    ],
    fontes: ["PSZ"],
  },
  {
    id: "sua", titulo: "Sangramento uterino anormal agudo", area: "adulto", sistema: "Genitourinário",
    tags: ["menorragia", "ácido tranexâmico", "sangramento vaginal"],
    resumo: "Beta-HCG, estabilizar, ácido tranexâmico e/ou hormônio; curetagem se instável.",
    manejo: [
      "Excluir gravidez (beta-HCG); Hb e coagulação.",
      "Instável: ressuscitação, tamponamento com sonda de Foley/curetagem.",
      "Estável: antifibrinolítico e/ou progestagênio/ACO em dose alta por curto período.",
    ],
    rx: [
      { t: "No PS", itens: [
        { m: "Ácido tranexâmico 250 mg/5 mL", p: "1 g (20 mL) EV em 10 min; repetir 8/8 h se necessário." },
      ]},
      { t: "Alta — receita", itens: [
        { m: "Ácido tranexâmico 250 mg", p: "1,3 g (≈ 5 cp) VO 8/8 h por até 5 dias." },
        { m: "Medroxiprogesterona 10 mg", p: "2 cp VO 8/8 h por 7 dias.", o: "Ou ACO combinado 30 mcg: 1 cp 8/8 h por 7 dias." },
        { m: "Naproxeno 500 mg", p: "1 cp VO 12/12 h por até 5 dias, junto do hormônio.", o: "Não usar se plaquetopenia, coagulopatia ou suspeita de doença de von Willebrand." },
      ]},
    ],
    fontes: ["PSZ"],
  },
];
