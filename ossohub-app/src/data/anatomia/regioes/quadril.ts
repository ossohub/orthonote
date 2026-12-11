import type { TemaAnat, TesteExame } from "../types";

// Pelve, quadril e coxa — aba ANATOMIA E EXAME FÍSICO.
// Texto em palavras próprias. Páginas citadas = página do PDF da fonte.
// REIDER cap. 5 (Pelvis, Hip, and Thigh): página do PDF = página impressa + 8.

export const TEMAS_QUADRIL: TemaAnat[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // a) OSTEOLOGIA, ARTICULAÇÃO, LÁBIO E LIGAMENTOS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-quadril-osteologia",
    regiao: "quadril",
    grupo: "Anatomia",
    titulo: "Pelve e fêmur proximal: osteologia, articulação, lábio e ligamentos",
    resumo:
      "O quadril é uma enartrose profunda: cabeça femoral contida pelo acetábulo e aprofundada pelo lábio fibrocartilaginoso. A estabilidade vem sobretudo da forma óssea e da cápsula espiralada (que se tensiona em extensão), não dos músculos. Os pontos palpáveis da pelve orientam exame, medidas de comprimento e vias de acesso.",
    tags: ["osteologia", "pelve", "acetábulo", "lábio acetabular", "ligamento iliofemoral", "Bigelow", "pubofemoral", "isquiofemoral", "zona orbicular", "ligamento redondo", "trocânter maior", "trocânter menor", "colo femoral", "sacroilíaca", "sínfise púbica", "forame isquiático"],
    secoes: [
      {
        t: "Osso do quadril (ílio, ísquio, púbis)",
        itens: [
          "Os três ossos fundem-se no acetábulo (cartilagem trirradiada na criança). Ílio: crista ilíaca, EIAS (origem do sartório e do tensor da fáscia lata; referência do ligamento inguinal), EIAI (cabeça direta do reto femoral e origem do ligamento iliofemoral), EIPS (covinha lombar sobre a sacroilíaca) (Fig. 1).",
          "Face glútea com linhas glúteas anterior, posterior e inferior: delimitam as origens do glúteo máximo (atrás da posterior), médio (entre posterior e anterior) e mínimo (entre anterior e inferior) (Fig. 2).",
          "Ísquio: espinha isquiática (ligamento sacroespinal) e túber isquiático (isquiotibiais; ligamento sacrotuberal). Os dois ligamentos convertem as incisuras em forame isquiático maior (piriforme, nervos glúteos, ciático, cutâneo femoral posterior, pudendo) e menor (tendão do obturador interno).",
          "Púbis: ramos superior e inferior, tubérculo púbico (inserção do ligamento inguinal), sínfise com disco fibrocartilaginoso. O forame obturado é fechado pela membrana obturadora, exceto o canal obturatório anterossuperior (nervo e vasos obturatórios).",
          "Anel pélvico: sacro + dois ossos do quadril; estabilidade posterior pelos ligamentos sacroilíacos (interósseo e posterior, os mais fortes), sacrotuberal e sacroespinal — base das classificações de fratura do anel.",
        ],
        figs: ["NETTERMSK p. 274 | 1", "NETTERMSK p. 275 | 2"],
      },
      {
        t: "Acetábulo e fêmur proximal",
        itens: [
          "Acetábulo: fossa com rebordo (margem) e superfície semilunar articular em ferradura; a fossa central (pulvinar e ligamento da cabeça) não é articular. A incisura acetabular anteroinferior é fechada pelo ligamento transverso.",
          "Cabeça femoral esférica com fóvea (ligamento da cabeça do fêmur, que leva o ramo acetabular da a. obturatória). Colo estreito, angulado em relação à diáfise — ponto de concentração de carga e local frequente de fratura (Fig. 1).",
          "Trocânter maior: inserção do glúteo médio (face lateral) e mínimo (face anterior) e, no ápice, do piriforme; fossa trocantérica medial (obturadores e gêmeos). Trocânter menor: iliopsoas. Linha intertrocantérica (anterior, inserção da cápsula e do iliofemoral) e crista intertrocantérica (posterior, tubérculo quadrado). Tuberosidade glútea e linha áspera (glúteo máximo, adutores, septos intermusculares).",
          "Fraturas: colo = intracapsular (risco à irrigação da cabeça; fixação interna ou artroplastia); intertrocantérica = extracapsular. Nos dois casos o membro fica encurtado e em rotação externa pela tração muscular sobre o fragmento distal.",
          "Anteversão femoral normal no adulto ~8–15° (ver teste de Craig, ef-quadril-craig).",
        ],
        figs: ["NETTERMSK p. 275 | 1", "NETTERMSK p. 278 | 2"],
      },
      {
        t: "Articulação coxofemoral: lábio, cápsula e ligamentos",
        itens: [
          "Lábio acetabular: anel fibrocartilaginoso que aprofunda o encaixe e veda a articulação (efeito de vedação/sucção); é descontínuo na incisura, completado pelo ligamento transverso. Lesões mais comuns na região anterossuperior (zona do impacto cam/pincer) (Fig. 1).",
          "Cápsula fibrosa espiralada: em EXTENSÃO as fibras se torcem e puxam a cabeça para dentro do acetábulo (posição de travamento); em FLEXÃO fica frouxa — por isso a luxação posterior ocorre com quadril fletido e aduzido (painel). A zona orbicular (espessamento circular em torno do colo) ajuda a reter a cabeça.",
          "Ligamento iliofemoral (Y de Bigelow): da EIAI/ílio anterior à linha intertrocantérica, em duas faixas; o mais forte do corpo — limita a extensão e permite a postura ereta 'pendurada' nos ligamentos. Frouxidão → rotação externa aumentada no rolamento (ef-quadril-log-roll).",
          "Ligamento pubofemoral: do ramo púbico superior à parte inferior da cápsula; tensiona em extensão e abdução. Ligamento isquiofemoral: posterior, do ísquio ao trocânter maior; limita rotação interna.",
          "Bolsa iliopectínea (iliopsoas) anterior à cápsula, entre iliofemoral e pubofemoral; pode comunicar-se com a articulação. Bolsas trocantéricas do glúteo máximo, médio e mínimo laterais; bolsa isquiática sob o glúteo máximo.",
        ],
        figs: ["NETTERMSK p. 277 | 1"],
      },
      {
        t: "Pontos de referência palpáveis",
        itens: [
          "Anterior: crista ilíaca, EIAS, EIAI (profunda, abaixo da EIAS), tubérculo púbico e sínfise; trígono femoral (ligamento inguinal, sartório, adutor longo) com pulso femoral no ponto médio inguinal (Fig. 1).",
          "Lateral: trocânter maior (topo ao nível da sínfise; referência da linha de Nélaton — EIAS ao túber isquiático: trocânter acima da linha sugere fratura do colo, luxação ou coxa vara).",
          "Posterior: EIPS (covinhas), sacroilíaca logo abaixo e medial, incisura isquiática, túber isquiático (mais fácil com o quadril fletido, em decúbito lateral), cóccix (Fig. 2).",
        ],
        figs: ["REIDER p. 170 | 1", "REIDER p. 175 | 2"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-quadril-osteologia" },
    fontesTexto: [
      "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), cap. 11, pp. 266–270 (Figs. 11.1–11.3, CC 11.1–11.2)",
      "Reider — The Orthopaedic Physical Examination (2ª ed., 2005), cap. 5, pp. 170–176",
      "Shultz, Houglum & Perrin — Examination of Musculoskeletal Injuries (4ª ed., 2016), cap. 18, pp. 552, 554, 569",
      "Buckup — Clinical Tests for the Musculoskeletal System (2ª ed., Thieme, 2008), cap. 5, p. 202",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // b) MÚSCULOS DA PELVE E DA COXA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-quadril-musculos",
    regiao: "quadril",
    grupo: "Anatomia",
    titulo: "Músculos da pelve e da coxa: origem, inserção, ação, inervação e vascularização",
    resumo:
      "Quatro grupos: glúteo/rotadores (posterolateral), iliopsoas (flexor profundo), compartimento anterior da coxa (quadríceps e sártorio, n. femoral), medial (adutores, n. obturatório) e posterior (isquiotibiais, n. ciático). Os biarticulares (reto femoral, isquiotibiais, grácil, sartório, tensor da fáscia lata) explicam os testes de encurtamento e boa parte das lesões do atleta.",
    tags: ["músculos", "glúteo médio", "glúteo máximo", "iliopsoas", "piriforme", "quadríceps", "reto femoral", "adutores", "grácil", "isquiotibiais", "tensor da fáscia lata", "trato iliotibial", "vascularização", "MRC"],
    secoes: [
      {
        t: "Região glútea e rotadores laterais",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Glúteo máximo", "Crista ilíaca posterior, face posterior do sacro/cóccix, ligamento sacrotuberal", "Tuberosidade glútea e trato iliotibial", "Extensão (levantar da cadeira, subir escada), rotação lateral", "N. glúteo inferior (L5–S2)", "Aa. glúteas superior e inferior"],
            ["Glúteo médio", "Face glútea do ílio entre as linhas glúteas anterior e posterior", "Face lateral do trocânter maior", "Abdução; nivela a pelve no apoio monopodal; fibras anteriores rodam medialmente", "N. glúteo superior (L4, L5, S1)", "A. glútea superior"],
            ["Glúteo mínimo", "Face glútea entre as linhas anterior e inferior", "Face anterior do trocânter maior", "Abdução, rotação medial, estabilização da cabeça", "N. glúteo superior (L4, L5, S1)", "A. glútea superior"],
            ["Tensor da fáscia lata", "EIAS e borda anterior da crista ilíaca", "Tubérculo de Gerdy via trato iliotibial", "Auxilia abdução, flexão e rotação medial; tensiona o trato", "N. glúteo superior (L4, L5, S1)", "A. glútea superior; a. circunflexa femoral lateral"],
            ["Piriforme", "Face anterior do sacro (S2–S4)", "Ápice do trocânter maior", "Rotação lateral do quadril estendido; abdução do quadril fletido", "N. para o piriforme / ramos anteriores S1–S2", "Aa. glúteas superior e inferior"],
            ["Obturador interno + gêmeos superior e inferior", "Face interna da membrana obturadora; espinha isquiática; túber/incisura isquiática menor", "Fossa trocantérica", "Rotação lateral; mantém a cabeça no acetábulo", "N. para o obturador interno (L5–S1); n. para o quadrado femoral (gêmeo inferior)", "Aa. glútea inferior e circunflexa femoral medial"],
            ["Quadrado femoral", "Borda lateral do túber isquiático", "Tubérculo quadrado (crista intertrocantérica)", "Rotação lateral", "N. para o quadrado femoral (L5–S1)", "Aa. glútea inferior e circunflexa femoral medial"],
            ["Obturador externo", "Face externa da membrana obturadora", "Fossa trocantérica", "Rotação lateral; estabiliza a cabeça", "N. obturatório (L2–L4)", "Aa. obturatória e circunflexa femoral medial"],
          ],
        },
        figs: ["NETTERMSK p. 291", "NETTERMSK p. 300"],
      },
      {
        t: "Iliopsoas e compartimento anterior da coxa",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Psoas maior", "Corpos e discos T12–L5, processos transversos lombares", "Trocânter menor (com o ilíaco)", "Flexão do quadril; com o membro fixo, flete o tronco", "Ramos anteriores L1–L3", "Aa. lombares, iliolombar, circunflexa ilíaca profunda, circunflexa femoral medial"],
            ["Ilíaco", "Fossa ilíaca, asa do sacro, ligamento sacroilíaco anterior", "Trocânter menor", "Flexão do quadril", "N. femoral (L2–L3)", "Idem psoas"],
            ["Sartório", "EIAS", "Face medial da tíbia proximal (pata de ganso)", "Flexão, abdução e rotação lateral do quadril; flexão do joelho", "N. femoral (L2–L3)", "Ramos musculares da a. femoral"],
            ["Reto femoral", "EIAI (cabeça direta) e sulco supra-acetabular (cabeça reflexa)", "Patela → tuberosidade da tíbia (tendão quadricipital/ligamento patelar)", "Extensão do joelho e flexão do quadril (biarticular)", "N. femoral (L2, L3, L4)", "Aa. femoral, circunflexas femorais medial e lateral, genicular descendente e geniculares"],
            ["Vasto lateral / intermédio / medial", "Linha intertrocantérica, trocânter maior, linha áspera (lábios lateral e medial), face anterior da diáfise", "Tendão quadricipital, retináculos, patela", "Extensão do joelho; vasto medial oblíquo estabiliza a patela", "N. femoral (L2, L3, L4)", "Idem reto femoral (a. circunflexa femoral lateral, ramo descendente)"],
            ["Pectíneo", "Linha pectínea do púbis", "Linha pectínea do fêmur (abaixo do trocânter menor)", "Adução e flexão", "N. femoral (L2–L4); parte medial às vezes pelo obturatório", "Aa. obturatória, femoral, circunflexa femoral medial"],
          ],
        },
        figs: ["NETTERMSK p. 294", "NETTERMSK p. 295"],
      },
      {
        t: "Compartimentos medial (adutores) e posterior (isquiotibiais)",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Adutor longo", "Corpo do púbis, abaixo do tubérculo", "Terço médio da linha áspera", "Adução; nivela a pelve com o membro em carga", "N. obturatório (L2, L3, L4)", "Aa. femoral profunda, obturatória, circunflexa femoral medial"],
            ["Adutor curto", "Ramo púbico inferior", "Linha pectínea / parte superior da linha áspera", "Adução", "N. obturatório (L2–L4)", "Idem"],
            ["Adutor magno — parte adutora", "Ramos púbico inferior e isquiático", "Linha áspera", "Adução", "N. obturatório (L2–L4)", "Aa. femoral profunda (perfurantes), obturatória, genicular descendente"],
            ["Adutor magno — parte isquiotibial", "Túber isquiático", "Tubérculo do adutor", "Extensão do quadril", "Divisão tibial do ciático (L4)", "Idem"],
            ["Grácil", "Corpo e ramo inferior do púbis", "Pata de ganso (tíbia medial)", "Adução; flexão e rotação medial do joelho", "N. obturatório (L2–L4)", "Aa. obturatória, genicular descendente, genicular medial"],
            ["Semitendíneo", "Túber isquiático (tendão comum com a cabeça longa do bíceps)", "Pata de ganso", "Extensão do quadril; flexão e rotação medial do joelho", "Divisão tibial do ciático (L5, S1, S2)", "Perfurantes da femoral profunda; geniculares"],
            ["Semimembranáceo", "Túber isquiático (lateral)", "Côndilo medial da tíbia, ligamento poplíteo oblíquo", "Idem semitendíneo", "Divisão tibial do ciático (L5, S1, S2)", "Perfurantes da femoral profunda; geniculares"],
            ["Bíceps femoral — cabeça longa / curta", "Túber isquiático / linha áspera e linha supracondilar lateral", "Cabeça da fíbula", "Flexão e rotação lateral do joelho; cabeça longa estende o quadril", "Longa: divisão tibial; curta: divisão fibular comum do ciático (L5, S1, S2)", "Perfurantes da femoral profunda; geniculares lateral"],
          ],
        },
        figs: ["NETTERMSK p. 295", "NETTERMSK p. 300"],
      },
      {
        t: "Função clínica — flexores, quadríceps e adutores",
        itens: [
          "Iliopsoas (L1–L3): fraqueza da flexão do quadril sentado com joelho fletido; teste: paciente flete a coxa contra resistência com quadril e joelho fletidos (Fig. 72). Espasmo do psoas dá dor lombar e postura em flexão; abscesso do psoas positiva o sinal do iliopsoas (FABER). A elevação da perna estendida contra resistência (Stinchfield) carrega a articulação.",
          "Quadríceps (n. femoral; L2–L4): fraqueza = falseio do joelho, dificuldade em subir escadas, reflexo patelar diminuído. Teste: extensão do joelho contra resistência com quadril e joelho fletidos; para fraqueza leve, comece com o joelho totalmente fletido (Fig. 73). A luxação anterior do quadril pode lesar o n. femoral (fraqueza do quadríceps).",
          "Adutores (n. obturatório; L2–L4): fraqueza dá instabilidade pélvica e marcha em abdução; estiramento ('pubalgia/groin pull') causa dor perto da origem púbica. Teste: em decúbito dorsal, aduzir o membro estendido contra resistência, palpando os ventres (Fig. 74).",
        ],
        figs: ["AIDS p. 58 | 72", "AIDS p. 58 | 73", "AIDS p. 59 | 74"],
      },
      {
        t: "Função clínica — glúteos e isquiotibiais",
        itens: [
          "Glúteo médio/mínimo (n. glúteo superior; L4–S1): fraqueza = Trendelenburg/Duchenne e marcha do glúteo médio. Testes: rotação interna da coxa fletida contra resistência (Fig. 75) e abdução do membro estendido contra resistência, palpando os ventres e o tensor da fáscia lata (Fig. 76). Fraqueza de abdução associada a fraqueza da dorsiflexão do hálux sugere radiculopatia L5, e não lesão do n. glúteo superior.",
          "Glúteo máximo (n. glúteo inferior; L5–S2): a marcha plana fica quase normal (isquiotibiais compensam), mas o paciente não sobe escada nem levanta da cadeira sem as mãos; marcha com o tronco jogado para trás (lurch do glúteo máximo). Teste: em decúbito dorsal, estender o quadril com joelho estendido contra resistência (Fig. 77); em ventral, com joelho fletido isola-se o glúteo máximo.",
          "Isquiotibiais (ciático; L5–S2): fraqueza da flexão do joelho. Teste com quadril e joelho fletidos (Fig. 78) ou em ventral, palpando o bíceps (lateral) e o semitendíneo (medial) (Fig. 79). Lesão/avulsão proximal: equimose posterior, defeito palpável, sinal do tripé (ef-quadril-tripod) e restrição da elevação da perna estendida.",
        ],
        figs: ["AIDS p. 59 | 75", "AIDS p. 60 | 76", "AIDS p. 60 | 77", "AIDS p. 61 | 78"],
      },
      {
        t: "Correlação clínica rápida",
        itens: [
          "Tendinopatia/rotura glútea e bursite trocantérica: dor lateral ao subir escada/rampa e ao deitar sobre o lado; dor à palpação do trocânter, abdução resistida dolorosa (ef-quadril-abducao-resistida) e Trendelenburg (ef-quadril-trendelenburg).",
          "Avulsões apofisárias no adolescente: reto femoral (EIAI), sartório (EIAS), iliopsoas (trocânter menor), adutores (ramo púbico), isquiotibiais (túber) — dor localizada após contração explosiva, confundida com estiramento.",
          "Rotadores laterais (piriforme, obturadores, gêmeos, quadrado femoral) mantêm a cabeça no acetábulo; fraqueza dá passo curto e membro rodado externamente no contato do calcanhar.",
          "Injeção intramuscular glútea: no quadrante superolateral, para evitar o ciático e os vasos glúteos inferiores.",
        ],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-quadril-musculos" },
    fontesTexto: [
      "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), cap. 11, pp. 282–293 (Figs. 11.12–11.15; CC 11.10–11.15)",
      "O'Brien — Aids to the Examination of the Peripheral Nervous System (6ª ed., 2023), pp. 48–51 (Figs. 72–79) e p. 64–65 (raízes)",
      "Reider — The Orthopaedic Physical Examination (2ª ed., 2005), cap. 5, pp. 186–187, 198–200, 207",
      "Shultz, Houglum & Perrin — Examination of Musculoskeletal Injuries (4ª ed., 2016), cap. 18, p. 563",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // c) NERVOS E VASOS
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-quadril-nervos-vasos",
    regiao: "quadril",
    grupo: "Anatomia",
    titulo: "Nervos e vasos da pelve, quadril e coxa",
    resumo:
      "Plexo lombar (femoral, obturatório, cutâneo femoral lateral) pela frente e plexo sacral (glúteos, ciático, cutâneo femoral posterior) por trás. A a. femoral comum dá a femoral profunda e as circunflexas; a circunflexa femoral medial é a principal irrigação da cabeça femoral — base do risco de necrose nas fraturas do colo e nas luxações, e das vias cirúrgicas que a preservam.",
    tags: ["nervo femoral", "nervo obturatório", "cutâneo femoral lateral", "meralgia parestésica", "nervo ciático", "nervo glúteo superior", "nervo glúteo inferior", "artéria femoral", "femoral profunda", "circunflexa femoral medial", "circunflexa femoral lateral", "artéria glútea", "trígono femoral", "dermátomos"],
    secoes: [
      {
        t: "Plexo lombar: femoral, obturatório e cutâneo femoral lateral",
        itens: [
          "N. femoral (L2–L4): forma-se no psoas, desce entre psoas e ilíaco e passa SOB o ligamento inguinal lateral à a. femoral (ordem lateral→medial: nervo, artéria, veia, linfáticos). Logo abaixo do ligamento ramifica-se: motor para iliopsoas (ilíaco), sartório, pectíneo e quadríceps; sensitivo pelos nn. cutâneos femorais intermédio e medial e pelo n. safeno (face medial da perna e do pé) (Fig. 1; Fig. 2).",
          "Riscos ao n. femoral: hematoma do iliopsoas (anticoagulado), afastadores na via anterior/anterolateral do quadril, luxação anterior, cateterismo/punção femoral. Déficit: fraqueza do quadríceps (falseio), reflexo patelar abolido, hipoestesia anteromedial da coxa e medial da perna (Fig. 3).",
          "N. obturatório (L2–L4): desce na parede pélvica lateral e sai pelo canal obturatório, dividindo-se em ramo anterior e posterior em torno do adutor curto; motor para adutores, grácil e obturador externo; sensitivo numa pequena área medial da coxa. Riscos: parafusos/afastadores na parede medial do acetábulo, cimento intrapélvico, hérnia obturatória, parto. Dor referida ao joelho medial em doença do quadril trafega em parte por ele (Fig. 4).",
          "N. cutâneo femoral lateral (L2–L3): cruza o ilíaco e sai junto à EIAS, sob ou através do ligamento inguinal — compressão = meralgia parestésica (parestesia/hipoestesia anterolateral da coxa, sem déficit motor). Agravantes: cinto apertado, obesidade, gestação, decúbito ventral prolongado; lesão iatrogênica na via anterior (Smith-Petersen/DAA) e na retirada de enxerto da crista ilíaca. Percussão medial à EIAS reproduz os sintomas.",
        ],
        figs: ["NETTERMSK p. 320 | 1", "AIDS p. 50 | 2", "AIDS p. 52 | 3", "AIDS p. 53 | 4"],
      },
      {
        t: "Plexo sacral: glúteos, ciático e cutâneo femoral posterior",
        itens: [
          "N. glúteo superior (L4–S1): sai pelo forame isquiático maior ACIMA do piriforme com a a. glútea superior; corre entre glúteo médio e mínimo até o tensor da fáscia lata. Na via lateral (Hardinge), dissecar o glúteo médio muito proximalmente ao trocânter lesa seus ramos e o denerva (Trendelenburg pós-operatório) (Fig. 1).",
          "N. glúteo inferior (L5–S2): sai ABAIXO do piriforme e inerva só o glúteo máximo; em risco na via posterior com dissecção distal-medial extensa.",
          "N. ciático (L4–S3): sai abaixo do piriforme (às vezes através dele — ver ef-quadril-piriforme), desce sobre os rotadores curtos, a meio caminho entre o trocânter maior e o túber isquiático, e na coxa posterior sob a cabeça longa do bíceps. Duas divisões no mesmo epineuro: tibial (medial; isquiotibiais e adutor magno) e fibular comum (lateral; cabeça curta do bíceps). Divide-se habitualmente acima da fossa poplítea (Fig. 2).",
          "A divisão FIBULAR é a mais lesada (luxação posterior, fratura da parede posterior do acetábulo, alongamento do membro na artroplastia, retratores na via posterior): fascículos menores, menos tecido conjuntivo e fixação em dois pontos (incisura isquiática e colo da fíbula). Déficit típico: pé caído com sensibilidade alterada no dorso do pé.",
          "N. cutâneo femoral posterior (S1–S3): sai com o ciático; sensibilidade da face posterior da coxa e da prega glútea (Fig. 3). Lesão alta do tronco ciático poupa a coxa posterior; lesão do ciático + cutâneo posterior (região glútea) inclui a coxa (Fig. 4).",
        ],
        figs: ["AIDS p. 51 | 1", "NETTERMSK p. 322 | 2", "AIDS p. 53 | 3", "AIDS p. 54 | 4"],
      },
      {
        t: "Territórios sensitivos (lesões nervosas)",
        itens: [
          "Cutâneo femoral lateral: faixa anterolateral da coxa; área usual menor e área máxima maior (Fig. 1, à esquerda).",
          "Femoral: coxa anterior e medial (cutâneos intermédio e medial) + face medial da perna e borda medial do pé (safeno) (Fig. 1, à direita).",
          "Obturatório: área pequena e variável na face medial da coxa distal; cutâneo femoral posterior: faixa posterior da coxa até a fossa poplítea (Fig. 2).",
          "Tronco do ciático: toda a perna e o pé, exceto a faixa medial do safeno; ciático + cutâneo posterior: soma-se a face posterior da coxa (Fig. 3). Os dermátomos (L1 virilha; L2–L3 coxa anterior; L4 joelho/perna medial; L5 dorso do pé; S1 borda lateral/planta; S2 coxa posterior) aparecem no exame neurológico (an-quadril-exame).",
        ],
        figs: ["AIDS p. 52 | 1", "AIDS p. 53 | 2", "AIDS p. 54 | 3"],
      },
      {
        t: "Artérias: femoral, femoral profunda, circunflexas e glúteas",
        itens: [
          "A. femoral comum: continuação da ilíaca externa abaixo do ligamento inguinal, dentro da bainha femoral (artéria lateral, veia no meio, canal femoral medial — local da hérnia femoral). Pulso palpável no ponto médio inguinal (Fig. 1; Fig. 3). No trígono femoral dá a a. femoral profunda (posterolateral) e segue como femoral (superficial) pelo canal dos adutores até o hiato do adutor magno, onde vira poplítea (Fig. 2).",
          "A. femoral profunda: dá as circunflexas femorais medial e lateral (que podem nascer da femoral comum) e as perfurantes, que atravessam o adutor magno e irrigam o compartimento posterior.",
          "A. circunflexa femoral MEDIAL: passa entre iliopsoas e pectíneo, contorna o colo por trás e seu ramo profundo corre junto ao quadrado femoral e ao obturador externo até a fossa trocantérica, dando os ramos retinaculares posterossuperiores — principal irrigação da cabeça femoral. Por isso: preservar o obturador externo e o quadrado femoral na via posterior/luxação cirúrgica; fratura desviada do colo interrompe esses ramos (necrose avascular). Contribuição menor: a. do ligamento da cabeça (ramo acetabular da obturatória).",
          "A. circunflexa femoral LATERAL: passa sob o sartório e o reto femoral; ramo ascendente (região do colo anterior/trocânter, encontrada na via anterior entre sartório/TFL e glúteo médio — ligadura de rotina), transverso e descendente (vasto lateral; retalho ALT). As duas circunflexas formam o anel extracapsular na base do colo.",
          "Aa. glútea superior (acima do piriforme; ramos superficial e profundo — pode ser lesada na incisura isquiática maior por fratura, parafusos ou abordagens) e glútea inferior (abaixo do piriforme). A. obturatória: pelo canal obturatório; 'corona mortis' = anastomose sobre o ramo púbico superior com a epigástrica inferior/ilíaca externa, em risco na via ilioinguinal e de Stoppa.",
        ],
        figs: ["NETTERMSK p. 328 | 1", "NETTERMSK p. 329 | 2", "REIDER p. 194 | 3"],
      },
      {
        t: "Veias e linfáticos",
        itens: [
          "Veias profundas acompanham as artérias (femoral, femoral profunda, glúteas); a v. safena magna desemboca na v. femoral no hiato safeno, abaixo e lateral ao tubérculo púbico. TVP proximal (femoropoplítea) é a complicação temida após fratura do quadril e artroplastia.",
          "Linfonodos inguinais superficiais e profundos drenam o membro inferior: adenomegalia inguinal entra no diagnóstico diferencial de massa ou dor na virilha.",
        ],
        figs: ["NETTERMSK p. 333", "NETTERMSK p. 327"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-quadril-nervos-vasos" },
    fontesTexto: [
      "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), cap. 11, pp. 309–325 (Figs. 11.23–11.26, 11.30–11.32, 11.34; CC 11.20–11.24)",
      "O'Brien — Aids to the Examination of the Peripheral Nervous System (6ª ed., 2023), pp. 39–44 (Figs. 58–66)",
      "Reider — The Orthopaedic Physical Examination (2ª ed., 2005), cap. 5, pp. 194, 196, 200",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // d) EXAME FÍSICO SISTEMÁTICO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "an-quadril-exame",
    regiao: "quadril",
    grupo: "Exame sistemático",
    titulo: "Exame físico sistemático do quadril, pelve e coxa (inclui marcha)",
    resumo:
      "Sequência em pé → marcha → decúbito dorsal → lateral → ventral, sempre comparando com o lado são e examinando também coluna lombar e joelho (dor referida). A rotação interna em flexão é o movimento que primeiro se perde na doença intra-articular; os testes provocativos isolados têm baixa especificidade — combine-os.",
    tags: ["exame físico", "marcha", "Trendelenburg", "claudicação antálgica", "ADM do quadril", "rotação interna", "palpação", "força MRC", "dermátomos", "miótomos", "artrose", "impacto femoroacetabular", "dor peritrocantérica", "pubalgia"],
    secoes: [
      {
        t: "1. Inspeção e postura",
        itens: [
          "Em pé, de frente, de lado e de costas: nível das cristas ilíacas e das EIAS/EIPS (obliquidade pélvica), lordose lombar (aumentada na contratura em flexão), atrofia glútea/quadricipital, cicatrizes, equimoses (lesão de isquiotibiais, avulsões).",
          "Atitude do membro no trauma: luxação posterior = flexão, adução e rotação interna (verificar ciático); luxação anterior = leve flexão, abdução e rotação externa (verificar femoral); fratura desviada do colo/transtrocantérica = encurtamento e rotação externa (REIDER, tab. 5-1).",
          "Discrepância de comprimento: real × aparente (ef-quadril-comprimento-mmii). Contratura em abdução alonga aparentemente o lado afetado; em adução, encurta (Fig. 1).",
          "Torções: anteversão femoral (ef-quadril-craig) e torção tibial — marcha com pés para dentro/fora.",
        ],
        figs: ["REIDER p. 181 | 1"],
      },
      {
        t: "2. Marcha",
        itens: [
          "Antálgica: fase de apoio encurtada sobre o lado doloroso.",
          "Trendelenburg: a pelve cai para o lado em balanço durante o apoio no lado fraco (insuficiência do glúteo médio) (Fig. 1).",
          "Claudicação do abdutor (Duchenne): o tronco inclina-se sobre o membro de apoio para levar o centro de gravidade sobre o quadril — reduz a força exigida aos abdutores e a carga articular; comum na artrose e na fraqueza glútea grave (Fig. 2).",
          "Lurch do glúteo máximo: o tronco é lançado para trás no contato do calcanhar para estender o quadril passivamente (Fig. 3).",
          "Encurtamento: o tronco pende sobre o membro curto, ou o paciente anda na ponta do pé/flete o joelho do lado longo. Artrodese: sem queda pélvica, mas com báscula sagital da pelve e lordose lombar exagerada (CLINTEST).",
          "Fases da marcha: contato inicial → resposta à carga → apoio médio → apoio terminal → pré-balanço → balanço; os extensores do quadril atuam no início do apoio e os abdutores no apoio médio (Fig. 4).",
        ],
        figs: ["REIDER p. 186 | 1", "REIDER p. 187 | 2", "REIDER p. 187 | 3", "NETTERMSK p. 290 | 4"],
      },
      {
        t: "3. Palpação",
        itens: [
          "Anterior: EIAS (avulsão do sartório; meralgia — percussão medial à EIAS), EIAI (reto femoral), cápsula anterior logo abaixo do ligamento inguinal e lateral ao pulso femoral (dor = artrose, fratura, sinovite) (Fig. 1), pulso femoral, trocânter menor (iliopsoas; palpável com o quadril fletido e em rotação externa), adutor longo e tubérculo púbico (pubalgia, osteíte púbica) (Fig. 2).",
          "Lateral: trocânter maior — face lateral (bolsa trocantérica), logo proximal (glúteo médio), gancho posterossuperior profundo (piriforme) (Fig. 3).",
          "Posterior: EIPS e sacroilíaca, incisura isquiática e ciático (a meio caminho entre trocânter maior e túber), túber isquiático (isquiotibiais, bursite isquiática), cóccix (Fig. 4).",
          "Coxa: quadríceps e isquiotibiais em toda a extensão (defeito palpável na rotura; calor e endurecimento na contusão que evolui para miosite ossificante).",
        ],
        figs: ["REIDER p. 195 | 1", "REIDER p. 194 | 2", "REIDER p. 195 | 3", "REIDER p. 197 | 4"],
      },
      {
        t: "4. Amplitude de movimento (sempre com a pelve fixa)",
        itens: [
          "Flexão: 110–125° com joelho fletido; ~90° com joelho estendido (limitada pelos isquiotibiais) (SHULTZ p. 541–543).",
          "Extensão: 0° é o neutro (coxa na mesa no teste de Thomas); hiperextensão 0–15° em decúbito ventral, fixando a pelve (SHULTZ p. 543; REIDER p. 189–190) (Fig. 1).",
          "Abdução ~45° e adução ~30° em extensão (REIDER p. 190–191); SHULTZ: abdução 45–50°, adução 20–30°. Teste também em flexão (Fig. 2).",
          "Rotações: em flexão a 90° (sentado ou supino) ~45° de rotação externa e ~30° de rotação interna (REIDER p. 193); SHULTZ cita ~45° cada. Meça também em extensão (decúbito ventral) e compare (Fig. 3).",
          "Rotação interna passiva ≤25° tem sens. 0,76, espec. 0,61 e LR+ 1,9 para artrose radiográfica; restrição em 3 planos: espec. 0,93/LR+ 4,71 (OA leve-moderada) e 0,88/LR+ 4,5 (OA grave) (NETTEREX p. 299). O padrão capsular de Cyriax não se confirmou como marcador de artrose (NETTEREX p. 298).",
          "Perda de rotação interna em flexão com dor = intra-articular (artrose, IFA, epifisiólise — ver Drehmann, ef-quadril-drehmann). Rotação externa aumentada = retroversão femoral ou frouxidão capsular.",
        ],
        figs: ["REIDER p. 190 | 1", "REIDER p. 191 | 2", "REIDER p. 193 | 3"],
      },
      {
        t: "5. Força (MRC 0–5) e neurológico",
        itens: [
          "Flexores (iliopsoas, L1–L3; n. femoral para o ilíaco): sentado, elevar a coxa contra resistência; supino com joelho estendido = Stinchfield (ef-quadril-stinchfield) (Fig. 1).",
          "Extensores: decúbito ventral, joelho a 90° isola o glúteo máximo (teste de Yeoman — dói na tendinopatia do glúteo máximo); joelho estendido recruta os isquiotibiais (Fig. 2).",
          "Abdutores (glúteo médio/mínimo, n. glúteo superior L4–S1): decúbito lateral, abdução contra resistência; adutores (n. obturatório L2–L4): decúbito lateral ou supino, adução contra resistência (Fig. 3).",
          "Miótomos úteis: L2 flexão do quadril; L3–L4 extensão do joelho; L4–S1 abdução; L5–S2 extensão do quadril e flexão do joelho; L2–L4 adução. Reflexo patelar (L3–L4) avalia o arco femoral.",
          "Sensibilidade: território do cutâneo femoral lateral (meralgia) (Fig. 4), do femoral, obturatório e ciático (ver an-quadril-nervos-vasos) e dermátomos L1–S2. Sempre examine a coluna lombar (Lasègue, estiramento femoral) — radiculopatia L2–L4 imita dor de quadril/coxa anterior.",
        ],
        figs: ["REIDER p. 199 | 1", "REIDER p. 200 | 2", "AIDS p. 60 | 3", "REIDER p. 200 | 4"],
      },
      {
        t: "6. Testes especiais por suspeita",
        itens: [
          "Doença intra-articular / artrose: rolamento (ef-quadril-log-roll), Stinchfield (ef-quadril-stinchfield), scour (ef-quadril-scour), FABER (ef-quadril-patrick), percussão axial (ef-quadril-percussao-axial). Combinação para artrose: agachamento agrava + dor lateral na flexão ativa + scour com adução dolorosa + dor na extensão ativa + rotação interna passiva ≤25°: ≥3 de 5 → sens. 0,71, espec. 0,86, LR+ 5,2; ≥4 de 5 → LR+ 24,3 (NETTEREX p. 323).",
          "Impacto femoroacetabular / lábio: FADIR (ef-quadril-fadir), FABER, scour, apreensão anterior (ef-quadril-apreensao-anterior). FADIR negativo ajuda a afastar; nenhum confirma isoladamente.",
          "Contraturas: Thomas (ef-quadril-thomas), Ely (ef-quadril-ely), Ober (ef-quadril-ober), tripé (ef-quadril-tripod), Phelps (ef-quadril-phelps).",
          "Dor peritrocantérica (glúteos/bursa): Trendelenburg (ef-quadril-trendelenburg), abdução resistida (ef-quadril-abducao-resistida), Ober.",
          "Glúteo profundo / piriforme: teste do piriforme (ef-quadril-piriforme), FAIR (ef-quadril-fair).",
          "Fratura e fratura por estresse: percussão patelo-púbica (ef-quadril-percussao-patelo-pubica), fulcro (ef-quadril-fulcrum), apoio monopodal/salto (ef-quadril-apoio-monopodal-estresse), Stinchfield.",
          "Anel pélvico e sacroilíaca: Gaenslen (ef-quadril-gaenslen), compressão lateral (ef-quadril-compressao-lateral), compressão AP (ef-quadril-compressao-ap), distração (ef-quadril-distracao-si), estresse da sínfise (ef-quadril-sinfise-stress), FABER com dor posterior.",
          "Criança/adolescente: Drehmann (ef-quadril-drehmann), anteversão (ef-quadril-craig), comprimento (ef-quadril-comprimento-mmii); no lactente, Barlow/Ortolani e Galeazzi (ver aba Criança).",
        ],
      },
      {
        t: "7. Achados típicos por diagnóstico",
        tabela: {
          cab: ["Condição", "Achados-chave"],
          linhas: [
            ["Artrose do quadril", "Dor à palpação da cápsula anterior; rotação passiva dolorosa; perda precoce da rotação interna; Stinchfield positivo; claudicação do abdutor; discrepância funcional se houver contratura em adução"],
            ["Fratura do quadril", "Dor na cápsula anterior/região intertrocantérica; encurtamento e rotação externa (desviada); Stinchfield doloroso ou impossível; percussão patelo-púbica positiva"],
            ["Fratura/disjunção do anel", "Dor na sínfise, crista ilíaca ou sacroilíacas; testes de compressão dolorosos; Patrick/Gaenslen positivos"],
            ["Disfunção sacroilíaca", "Dor à palpação da sacroilíaca; Patrick e Gaenslen reproduzem a dor; combinação de testes provocativos"],
            ["Meralgia parestésica", "Alteração sensitiva anterolateral da coxa; sintomas à percussão medial à EIAS; força normal"],
            ["Tendinopatia do piriforme", "Dor à palpação profunda junto ao gancho do trocânter; teste do piriforme positivo"],
            ["Tendinopatia/rotura do glúteo médio e bursite trocantérica", "Dor logo acima ou sobre o trocânter; abdução resistida dolorosa; Trendelenburg; às vezes estalido; Ober variável"],
            ["Estiramento/contusão do quadríceps", "Dor e edema localizados; fraqueza; flexão do joelho restrita sobretudo com quadril estendido; defeito palpável (grave); calor e endurecimento (miosite ossificante iminente)"],
            ["Lesão dos isquiotibiais", "Dor localizada, equimose, restrição da extensão do joelho e da elevação da perna estendida; defeito palpável; sinal do tripé"],
          ],
        },
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-quadril-exame" },
    fontesTexto: [
      "Reider — The Orthopaedic Physical Examination (2ª ed., 2005), cap. 5, pp. 169–207 (Figs. 5-1 a 5-67; tab. 5-1)",
      "Cleland, Koppenhaver & Su — Netter's Orthopaedic Clinical Examination (3ª ed., 2016), cap. 6, pp. 289–323",
      "Shultz, Houglum & Perrin — Examination of Musculoskeletal Injuries (4ª ed., 2016), cap. 18, pp. 541–571",
      "Buckup — Clinical Tests for the Musculoskeletal System (2ª ed., Thieme, 2008), cap. 5, pp. 168–214",
      "O'Brien — Aids to the Examination of the Peripheral Nervous System (6ª ed., 2023), pp. 48–51, 62",
      "Ward — Netter's Integrated Musculoskeletal System (2022), cap. 11, p. 282 (fases da marcha)",
    ],
  },
];


/** Testes desta região: mesmo id do Reider (ef-...) substitui o original; ids novos entram como novos. */
export const TESTES_QUADRIL: TesteExame[] = [
  // ───────────────────────── Contraturas e encurtamentos ─────────────────────────
  {
    id: "ef-quadril-thomas",
    regiao: "quadril",
    grupo: "Contraturas e encurtamentos",
    nome: "Teste de Thomas",
    resumo: "Quantifica a contratura em flexão do quadril (perda de extensão), anulando a hiperlordose lombar que a mascara.",
    tecnica:
      "Decúbito dorsal. O paciente leva os dois joelhos ao tórax até a lordose lombar desaparecer (confira com a mão sob a coluna) (Fig. A, etapa A do livro). Mantém o quadril contralateral fletido seguro contra o tórax e deixa o membro examinado descer em direção à mesa (Fig. A, etapas B–C). Repete do outro lado. Variante de Kendall/modificada: nádegas na borda da mesa, perna pendente — permite ler também o reto femoral (Fig. B).",
    positivo:
      "A face posterior da coxa não encosta na mesa: o ângulo entre a coxa e a mesa é o grau da contratura em flexão (Fig. A, etapa C; Fig. C). Na variante na borda da mesa, joelho que não flete até ~90° sugere encurtamento do reto femoral; abdução/rotação externa da coxa ao descer sugere trato iliotibial tenso.",
    negativo: "A coxa repousa na mesa (0° de extensão) com a lombar apoiada.",
    alerta:
      "Se o paciente não mantiver o joelho oposto junto ao tórax, a pelve antevertida e a lordose escondem a contratura. Contratura bilateral (espasticidade) é mais bem medida em decúbito ventral (teste de extensão do quadril, CLINTEST p. 191). Causas: artrose, sinovite/infecção, abscesso do psoas, doença lombar.",
    acuracia:
      "Sem estudo de acurácia diagnóstica (COOK p. 416; SHULTZ p. 552). Confiabilidade: κ = 0,60 antes e 0,88 após padronização em 6 pacientes com artrose; versão modificada com goniômetro/inclinômetro ICC 0,92/0,89 em 42 assintomáticos (NETTEREX p. 310).",
    figs: [
      { ref: "REIDER p. 190", rotulo: "A" },
      { ref: "CLINTEST p. 190", rotulo: "B" },
      { ref: "NETTEREX p. 310", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 189–190" },
      { f: "NETTEREX", ref: "cap. 6, p. 310" },
      { f: "CLINTEST", ref: "cap. 5, p. 190, 193–194" },
      { f: "SHULTZ", ref: "cap. 18, p. 552–553" },
      { f: "COOK", ref: "cap. 12, p. 416" },
    ],
  },
  {
    id: "ef-quadril-ober",
    regiao: "quadril",
    grupo: "Contraturas e encurtamentos",
    nome: "Teste de Ober",
    resumo: "Avalia encurtamento do trato iliotibial/tensor da fáscia lata — associado a dor trocantérica, quadril em ressalto externo e síndrome do atrito do trato iliotibial no joelho.",
    tecnica:
      "Decúbito lateral sobre o lado são, quadril e joelho de baixo fletidos para estabilizar a pelve e retificar a lordose. O examinador fixa a crista ilíaca com uma mão; com a outra, abduz o membro de cima e o estende até alinhá-lo com o tronco (joelho fletido a 90° na descrição original) (Fig. A). Mantendo a extensão e a pelve fixa, solta o membro em adução em direção à mesa (Fig. B). Variante modificada: joelho estendido (tensiona mais o trato).",
    positivo:
      "A coxa não ultrapassa a horizontal/linha média e fica 'suspensa' em abdução, ou a pelve inclina antes da adução (Fig. B). Quanto maior o encurtamento, menor a adução.",
    negativo: "A coxa desce além da linha média até perto da mesa.",
    alerta:
      "Sem fixar a pelve, a inclinação pélvica simula adução normal. Com o joelho fletido o nervo femoral é tensionado: parestesia na face anterior da coxa durante o teste aponta para o nervo, não para o trato. Dor à palpação do trocânter maior sugere bursite/tendinopatia glútea associada.",
    acuracia:
      "Sem estudo diagnóstico robusto (COOK p. 418). SHULTZ cita sens. 0,61, espec. 0,95, LR+ 8,20, LR− 0,62 (Fearon et al. 2013) (SHULTZ p. 553). Confiabilidade: κ 0,38→0,80 após padronização; com inclinômetro ICC 0,90–0,97 (NETTEREX p. 309).",
    figs: [
      { ref: "REIDER p. 201", rotulo: "A" },
      { ref: "CLINTEST p. 196", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 201" },
      { f: "NETTEREX", ref: "cap. 6, p. 309" },
      { f: "CLINTEST", ref: "cap. 5, p. 195–196" },
      { f: "SHULTZ", ref: "cap. 18, p. 553" },
      { f: "COOK", ref: "cap. 12, p. 418" },
    ],
  },
  {
    id: "ef-quadril-ely",
    regiao: "quadril",
    grupo: "Contraturas e encurtamentos",
    nome: "Teste de Ely (reto femoral)",
    resumo: "Detecta encurtamento do reto femoral, biarticular (cruza quadril e joelho).",
    tecnica: "Decúbito ventral, joelhos estendidos. O examinador flete passivamente o joelho do lado testado, levando o calcanhar em direção à nádega, enquanto observa a pelve (Fig. A).",
    positivo:
      "Ao fletir o joelho, o quadril flete involuntariamente e a nádega sobe da mesa (Fig. A, parte B do livro): reto femoral encurtado. Dor na origem (EIAI) sugere tendinopatia/avulsão proximal do reto femoral.",
    negativo: "O joelho flete por completo sem elevação da pelve (Fig. A, parte A do livro).",
    alerta: "A elevação da nádega é sutil — olhe para a pelve, não para o joelho. No adolescente atleta, dor na EIAI com este teste lembra apofisite/avulsão do reto femoral.",
    figs: [{ ref: "REIDER p. 202", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 201–202" },
      { f: "SHULTZ", ref: "cap. 18, p. 552–553, 563" },
    ],
  },
  {
    id: "ef-quadril-tripod",
    regiao: "quadril",
    grupo: "Contraturas e encurtamentos",
    nome: "Sinal do tripé (isquiotibiais)",
    resumo: "Sinal de encurtamento dos isquiotibiais (ou de tensão ciática) obtido com o paciente sentado.",
    tecnica: "Sentado na borda da mesa, joelhos a 90°. O examinador segura o tornozelo e estende passivamente o joelho por completo (Fig. A).",
    positivo:
      "Ao estender o joelho, o quadril estende involuntariamente e o tronco cai para trás; o paciente apoia as mãos atrás do corpo, formando um 'tripé' (Fig. A, parte B do livro). Indica isquiotibiais encurtados ou irritação do nervo ciático.",
    negativo: "Extensão completa do joelho com o tronco ereto, sem apoio das mãos (Fig. A, parte A do livro).",
    alerta: "Mesma resposta na radiculopatia L5/S1: diferencie com Lasègue, bowstring e exame neurológico. Lesão de isquiotibial cursa com sinal do tripé anormal e restrição da elevação da perna estendida.",
    figs: [{ ref: "REIDER p. 202", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 5, p. 202, 207 (tab. 5-1)" }],
  },
  {
    id: "ef-quadril-phelps",
    regiao: "quadril",
    grupo: "Contraturas e encurtamentos",
    nome: "Teste de Phelps (grácil)",
    resumo: "Detecta encurtamento do grácil (púbis → pata de ganso), biarticular.",
    tecnica:
      "Decúbito ventral, joelhos estendidos: o examinador abduz passivamente os dois quadris ao máximo (Fig. A, parte A do livro). Em seguida flete os joelhos (afrouxa o grácil) e tenta abduzir mais (Fig. A, parte B do livro).",
    positivo: "A abdução aumenta claramente quando os joelhos são fletidos: grácil encurtado.",
    negativo: "Abdução igual com joelhos estendidos e fletidos.",
    alerta: "A primeira medida precisa ser feita com joelhos totalmente estendidos; útil sobretudo na paralisia cerebral/espasticidade dos adutores.",
    figs: [{ ref: "REIDER p. 203", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 5, p. 202–203" }],
  },

  // ───────────────────────── Glúteo profundo / piriforme ─────────────────────────
  {
    id: "ef-quadril-piriforme",
    regiao: "quadril",
    grupo: "Glúteo profundo e piriforme",
    nome: "Teste do piriforme",
    resumo: "Alonga o piriforme por rotação interna do quadril fletido; reproduz dor na tendinopatia do piriforme e, se irradiada, sugere síndrome do piriforme (ciático no espaço glúteo profundo).",
    tecnica:
      "Decúbito lateral, lado examinado para cima; quadril fletido a 45–60°, joelho a ~90°. Uma mão estabiliza a pelve (impede rotação) (Fig. A, parte A do livro); a outra empurra o joelho em direção ao chão, rodando internamente o quadril (Fig. A, parte B do livro; Fig. B).",
    positivo:
      "Dor profunda na região do piriforme (perto do gancho do trocânter maior): tendinopatia/encurtamento. Dor que irradia pela face posterior da coxa no trajeto do ciático: síndrome do piriforme.",
    negativo: "Rotação interna indolor.",
    alerta:
      "O ciático passa total ou parcialmente através do piriforme em cerca de 15% das pessoas (REIDER, CLINTEST); SHULTZ cita ~12% com a divisão fibular atravessando o músculo. A síndrome do piriforme é diagnóstico de exclusão — afaste antes hérnia discal lombar.",
    acuracia: "SHULTZ (que equipara este teste ao FAIR): sens. 0,88, espec. 0,83, LR+ 5,18, LR− 0,14 (Fishman et al. 2002) (SHULTZ p. 550).",
    figs: [
      { ref: "REIDER p. 203", rotulo: "A" },
      { ref: "CLINTEST p. 197", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 203–204" },
      { f: "CLINTEST", ref: "cap. 5, p. 197" },
      { f: "SHULTZ", ref: "cap. 18, p. 550" },
    ],
  },
  {
    id: "ef-quadril-fair",
    regiao: "quadril",
    grupo: "Glúteo profundo e piriforme",
    nome: "Teste FAIR (flexão–adução–rotação interna)",
    resumo: "Posição de flexão, adução e rotação interna que comprime o ciático sob o piriforme tenso; usado na suspeita de síndrome do piriforme.",
    tecnica:
      "Decúbito lateral sobre o lado são. Quadril a ~90° de flexão com adução máxima e joelho a 90°; as duas cristas ilíacas ficam alinhadas na vertical. O examinador empurra a perna para cima e para fora, rodando internamente a coxa até ~45° ou o tolerado (Fig. A).",
    positivo: "Dor glútea no cruzamento do ciático com o piriforme, eventualmente irradiada para a coxa posterior.",
    negativo: "Sem dor glútea ou irradiação.",
    alerta:
      "Na literatura há variantes em supino ou sentado, e alguns autores chamam esta posição de FADIR — não confunda com o FADIR do impacto femoroacetabular (dor na virilha). Relacione com eletroneuromiografia (prolongamento do reflexo H nessa posição, segundo Fishman).",
    acuracia:
      "COOK: sem dado de confiabilidade/acurácia em seu formato (COOK p. 423). SHULTZ atribui ao teste do piriforme/FAIR sens. 0,88, espec. 0,83, LR+ 5,18, LR− 0,14 (Fishman et al. 2002) (SHULTZ p. 550).",
    figs: [{ ref: "COOK p. 423", rotulo: "A" }],
    fontes: [
      { f: "COOK", ref: "cap. 12, p. 423" },
      { f: "SHULTZ", ref: "cap. 18, p. 550" },
    ],
  },

  // ───────────────────────── Intra-articular / IFA / lábio ─────────────────────────
  {
    id: "ef-quadril-fadir",
    regiao: "quadril",
    grupo: "Intra-articular: impacto e lábio",
    nome: "FADIR (teste do impacto anterior)",
    resumo: "Flexão–adução–rotação interna: leva a junção cabeça-colo contra o rebordo anterossuperior do acetábulo e o lábio. Rastreamento de impacto femoroacetabular (IFA) e lesão labral.",
    tecnica:
      "Decúbito dorsal. O examinador leva o quadril a 90° de flexão (alguns usam flexão máxima) com joelho a 90°, aduz e roda internamente até o fim da amplitude (Fig. A). Compare com o lado oposto.",
    positivo: "Reproduz a dor do paciente na virilha (anteromedial/anterolateral), com rotação interna dolorosa e limitada.",
    negativo: "Movimento completo e indolor.",
    alerta:
      "Muito sensível e pouco específico: positivo também em artrose, sinovite e dor peritrocantérica — use para EXCLUIR (teste negativo afasta). Deformidades que reduzem flexão/rotação interna (retroversão acetabular, sequela de epifisiólise ou Perthes, anteversão femoral diminuída) também o positivam (CLINTEST).",
    acuracia:
      "Dor intra-articular (alívio >50% com infiltração): sens. 0,78, espec. 0,10, LR+ 0,86, LR− 2,3 (NETTEREX p. 320). Revisão de Reiman et al. 2013: sens. 0,94–0,99, espec. 0,07–0,08, LR+ 1,02–1,06, LR− 0,15–0,48 (SHULTZ p. 561). Confiabilidade interexaminador κ = 0,58 (NETTEREX p. 319). A maioria dos estudos incluiu só pacientes com IFA/lesão labral conhecida, então a especificidade é pouco conhecida (COOK p. 400).",
    figs: [{ ref: "CLINTEST p. 212", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 6, p. 319–320" },
      { f: "SHULTZ", ref: "cap. 18, p. 560–561" },
      { f: "COOK", ref: "cap. 12, p. 400" },
      { f: "CLINTEST", ref: "cap. 5, p. 211–212" },
    ],
  },
  {
    id: "ef-quadril-scour",
    regiao: "quadril",
    grupo: "Intra-articular: impacto e lábio",
    nome: "Scour (quadrante do quadril)",
    resumo: "Compressão axial com varredura em flexão-adução e rotação: rastreia artrose, lesão labral, capsulite e IFA.",
    tecnica:
      "Decúbito dorsal. Flexione o quadril e o joelho (~90°), leve o joelho em direção ao ombro oposto (adução) e aplique carga axial pelo fêmur; mantendo a carga, faça arcos de flexão-extensão e de rotação interna/externa, 'varrendo' o rebordo acetabular (Fig. A).",
    positivo: "Dor na virilha ou na face lateral do quadril, travamento ou apreensão durante o arco.",
    negativo: "Arco suave e indolor.",
    alerta: "Positivo em várias doenças intra-articulares — não discrimina a causa. Em combinação com outros achados (ver tema de exame) ganha valor para artrose.",
    acuracia:
      "Artrose radiográfica (Kellgren-Lawrence): sens. 0,62, espec. 0,75, LR+ 2,4, LR− 0,51 (NETTEREX p. 320). Faixa em SHULTZ: sens. 0,50–0,62, espec. 0,29–0,75 (SHULTZ p. 562).",
    figs: [{ ref: "COOK p. 393", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 6, p. 320, 323" },
      { f: "SHULTZ", ref: "cap. 18, p. 562" },
      { f: "COOK", ref: "cap. 12, p. 393" },
    ],
  },
  {
    id: "ef-quadril-log-roll",
    regiao: "quadril",
    grupo: "Intra-articular: impacto e lábio",
    nome: "Rolamento (log roll)",
    resumo: "Rotação passiva do membro estendido: move só a cabeça femoral no acetábulo, sem tensionar músculos ou estruturas extra-articulares. Teste mais específico de irritação intra-articular e de frouxidão capsular.",
    tecnica:
      "Decúbito dorsal, membros estendidos em posição neutra. O examinador apoia as mãos na coxa (ou distal no fêmur) e rola o membro em rotação interna e externa máximas, comparando com o lado oposto (Fig. A).",
    positivo:
      "Dor na virilha (sinovite, fratura oculta, infecção, artrose) ou estalido (lesão labral). Rotação externa maior do lado sintomático sugere frouxidão do ligamento iliofemoral/instabilidade capsular.",
    negativo: "Rotação simétrica e indolor.",
    alerta: "Defesa muscular gera falso-negativo. No quadril doloroso agudo (criança que não apoia, suspeita de fratura) é o primeiro teste — pouco agressivo.",
    acuracia: "Sem dados de acurácia. Confiabilidade interexaminador κ = 0,61 (rotação externa aumentada) em 70 pacientes com dor no quadril (NETTEREX p. 319); ICC 0,63 (COOK p. 413).",
    figs: [{ ref: "COOK p. 413", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 6, p. 319" },
      { f: "COOK", ref: "cap. 12, p. 413" },
    ],
  },
  {
    id: "ef-quadril-patrick",
    regiao: "quadril",
    grupo: "Intra-articular: impacto e lábio",
    nome: "FABER (Patrick)",
    resumo: "Flexão–abdução–rotação externa ('figura de quatro'). Tensiona a articulação do quadril, a sacroilíaca ipsilateral e o iliopsoas; a localização da dor orienta a origem.",
    tecnica:
      "Decúbito dorsal. O tornozelo do lado examinado repousa sobre a coxa oposta, logo acima do joelho (figura de quatro). O examinador fixa a EIAS contralateral e empurra o joelho examinado para baixo até o fim da amplitude (Fig. A; Fig. B). Pode-se medir a distância joelho–mesa ou o ângulo com inclinômetro e comparar os lados.",
    positivo:
      "Dor na virilha: doença do quadril (artrose, sinovite; na criança, Perthes). Dor posterior/sacroilíaca: disfunção sacroilíaca. Dor no trajeto do iliopsoas (sinal do iliopsoas): processo do próprio músculo, p. ex. abscesso. Joelho que não desce até ficar paralelo ao lado oposto: mobilidade reduzida.",
    negativo: "Joelho quase toca a mesa, sem dor e simétrico.",
    alerta: "A mesma manobra é positiva por causas distintas — pergunte ONDE dói. Acurácia isolada para dor intra-articular é baixa.",
    acuracia:
      "Dor intra-articular (alívio com infiltração): sens. 0,60, espec. 0,18, LR+ 0,73, LR− 2,2. Artrose (ângulo <60° ao inclinômetro): sens. 0,57, espec. 0,71, LR+ 1,9, LR− 0,61 (NETTEREX p. 318). Faixa em SHULTZ: sens. 0,58–0,77, espec. 0,22–1,00 (SHULTZ p. 557). Confiabilidade intraexaminador κ = 0,63 (NETTEREX p. 317).",
    figs: [
      { ref: "REIDER p. 204", rotulo: "A" },
      { ref: "CLINTEST p. 203", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 204" },
      { f: "NETTEREX", ref: "cap. 6, p. 317–318" },
      { f: "CLINTEST", ref: "cap. 5, p. 203–204" },
      { f: "SHULTZ", ref: "cap. 18, p. 557" },
    ],
  },
  {
    id: "ef-quadril-apreensao-anterior",
    regiao: "quadril",
    grupo: "Intra-articular: impacto e lábio",
    nome: "Apreensão anterior (hiperextensão–rotação externa)",
    resumo: "Leva a cabeça femoral contra a cápsula/lábio anteriores em hiperextensão e rotação externa: instabilidade anterior, displasia com cobertura anterior deficiente, frouxidão capsular.",
    tecnica:
      "Decúbito dorsal na borda da mesa (ou lateral, lado afetado para cima). O examinador estende o quadril além do neutro, com leve abdução, e roda externamente, empurrando o trocânter maior para a frente. Variante de Kalchschmidt (displasia): em pé sobre o membro doloroso, o examinador gira o tronco do paciente para levar o quadril à rotação externa máxima e inclina-o para trás, hiperestendendo o quadril (Fig. A, partes a–b).",
    positivo: "Apreensão (sensação de que o quadril vai sair) ou dor anterior na virilha; na variante em pé, a dor some quando o tronco é inclinado para a frente e o quadril volta à rotação interna.",
    negativo: "Sem dor ou apreensão.",
    alerta:
      "Dor posterior/posterolateral nesta posição sugere impacto posteroinferior (contragolpe) ou lesão labral posterior — ver teste da margem posterior (CLINTEST p. 210–211). Pense em displasia e hiperfrouxidão (bailarinas, ginastas).",
    acuracia: "Sem dados de confiabilidade ou acurácia publicados para a versão em abdução–extensão–rotação externa (COOK p. 414).",
    figs: [{ ref: "CLINTEST p. 213", rotulo: "A" }],
    fontes: [
      { f: "COOK", ref: "cap. 12, p. 401, 414" },
      { f: "CLINTEST", ref: "cap. 5, p. 210–214" },
    ],
  },
  {
    id: "ef-quadril-stinchfield",
    regiao: "quadril",
    grupo: "Intra-articular: impacto e lábio",
    nome: "Stinchfield (elevação da perna estendida contra resistência)",
    resumo: "A elevação ativa da perna estendida contra resistência carrega a articulação com força de cerca de 1,8–2 vezes o peso corporal — rastreamento de doença intra-articular.",
    tecnica:
      "Decúbito dorsal, joelho travado em extensão. O paciente eleva a perna da mesa; o examinador empurra a perna para baixo enquanto o paciente resiste (Fig. A, parte B do livro). O quadril oposto pode ser fletido para proteger a lombar.",
    positivo: "Reproduz a dor na virilha/coxa anterior: artrose, fratura (inclusive oculta ou por estresse), sinovite/infecção, afrouxamento de prótese.",
    negativo: "Resistência firme, sem dor.",
    alerta:
      "Lesão dos flexores (avulsão da EIAI/trocânter menor, tendinopatia do iliopsoas) também dói — não é exclusivo da articulação. Na fratura do colo, o teste é doloroso ou impossível.",
    acuracia: "Estudado isoladamente e em combinação com FABER e scour (Maslowski et al.) em estudo de desenho fraco; a combinação melhorou rastreamento e diagnóstico em relação a cada teste isolado (COOK p. 399).",
    figs: [{ ref: "REIDER p. 199", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 199–200, 205, 207" },
      { f: "COOK", ref: "cap. 12, p. 399" },
    ],
  },

  // ───────────────────────── Abdutores / peritrocantérico ─────────────────────────
  {
    id: "ef-quadril-trendelenburg",
    regiao: "quadril",
    grupo: "Abdutores e dor peritrocantérica",
    nome: "Trendelenburg (e sinal de Duchenne)",
    resumo: "Rastreamento de insuficiência dos abdutores (glúteo médio e mínimo) no apoio monopodal; também sugere tendinopatia/rotura glútea.",
    tecnica:
      "Examinador atrás do paciente em pé (Fig. A, parte A do livro). O paciente eleva um pé do chão (flexão de quadril e joelho), depois o outro: ao erguer o pé esquerdo, testam-se os abdutores direitos. Observe o nível das cristas ilíacas por até 30 s.",
    positivo:
      "A pelve cai para o lado sem apoio (Fig. B, parte C do livro). Na fraqueza maior, o paciente só consegue erguer o pé inclinando o tronco sobre o membro de apoio — sinal de Duchenne (Fig. B, parte D do livro; Fig. C). Graduação (Hoppenfeld): fracamente positivo = mantém o nível mas não eleva a pelve; positivo = queda visível (CLINTEST).",
    negativo: "Pelve nivelada ou o lado sem apoio sobe levemente (Fig. A, parte B do livro).",
    alerta:
      "Causas além da paresia: braço de alavanca curto (luxação, trocânter alto, osteotomia em varo, Perthes, colo curto), anteversão aumentada e dor. Confirme na marcha (claudicação do glúteo médio).",
    acuracia:
      "Patologia tendínea lateral (RM): sens. 0,23, espec. 0,94, LR+ 3,64, LR− 0,82; rotura do glúteo médio (RM; inclinação no apoio + marcha): sens. 0,73, espec. 0,77, LR+ 3,17, LR− 0,35 (NETTEREX p. 308). Reiman 2013: sens. 0,61, espec. 0,92 (SHULTZ p. 551; as LR estão invertidas na tabela do livro). Confiabilidade κ = 0,67 (NETTEREX p. 307).",
    figs: [
      { ref: "REIDER p. 206", rotulo: "A" },
      { ref: "REIDER p. 207", rotulo: "B" },
      { ref: "CLINTEST p. 201", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 186–187, 206–207" },
      { f: "NETTEREX", ref: "cap. 6, p. 307–308" },
      { f: "CLINTEST", ref: "cap. 5, p. 200–202" },
      { f: "SHULTZ", ref: "cap. 18, p. 550–551" },
      { f: "COOK", ref: "cap. 12, p. 419" },
    ],
  },
  {
    id: "ef-quadril-abducao-resistida",
    regiao: "quadril",
    grupo: "Abdutores e dor peritrocantérica",
    nome: "Abdução resistida e derrotação (glúteo médio/mínimo)",
    resumo: "Provoca a dor da tendinopatia/rotura dos abdutores (síndrome dolorosa do grande trocânter) e mede a força do glúteo médio.",
    tecnica:
      "Decúbito lateral, membro de cima estendido e levemente estendido no quadril; o paciente abduz ~45° e o examinador resiste na face lateral distal da coxa (Fig. A). Variante em supino: quadril a 45° de flexão, resistir à abdução; ou partir da rotação externa máxima e resistir à rotação interna (derrotação).",
    positivo: "Dor sobre o trocânter maior reproduzindo a queixa; fraqueza indica insuficiência do glúteo médio.",
    negativo: "Força simétrica, sem dor.",
    alerta: "Dor sem fraqueza é o critério de positividade da versão provocativa; bursite e tendinopatia doem de forma parecida (baixa especificidade).",
    acuracia:
      "Patologia tendínea lateral (RM): dor na resistência do glúteo mínimo/médio sens. 0,47, espec. 0,86, LR+ 3,27; fraqueza sens. 0,80, espec. 0,71, LR+ 2,80, LR− 0,28. Rotura do glúteo médio: dor na abdução resistida sens. 0,73, espec. 0,46; na rotação interna resistida sens. 0,55, espec. 0,69 (NETTEREX p. 306).",
    figs: [{ ref: "REIDER p. 199", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 198–199" },
      { f: "NETTEREX", ref: "cap. 6, p. 305–306" },
      { f: "COOK", ref: "cap. 12, p. 419–420" },
    ],
  },

  // ───────────────────────── Fratura e fratura por estresse ─────────────────────────
  {
    id: "ef-quadril-fulcrum",
    regiao: "quadril",
    grupo: "Fratura e fratura por estresse",
    nome: "Teste do fulcro",
    resumo: "Aplica flexão na diáfise femoral sobre um ponto de apoio — rastreia fratura por estresse do fêmur, osso não palpável sob a musculatura.",
    tecnica:
      "Paciente sentado na borda da mesa, pernas pendentes. O examinador põe o antebraço sob a coxa como fulcro e pressiona o dorso do joelho para baixo (Fig. A). Desloca o fulcro de distal para proximal e compara com o outro lado.",
    positivo: "Dor aguda localizada na diáfise, muitas vezes com apreensão: suspeita de fratura por estresse.",
    negativo: "Sem dor em nenhum nível do fulcro.",
    alerta: "Teste positivo pede imagem (RM/cintilografia) e restrição de carga. Corredores, militares, mulheres com baixa disponibilidade energética e osteopenia são o grupo de risco.",
    acuracia: "Sens. 0,88–0,93, espec. 0,13–0,75, LR+ 1,0–3,7, LR− 0,09–0,92 (Johnson 1994; Kang 2005; Reiman 2013) (SHULTZ p. 564). Estudos de desenho fraco (COOK p. 429).",
    figs: [{ ref: "REIDER p. 206", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 205–206" },
      { f: "SHULTZ", ref: "cap. 18, p. 563–564" },
      { f: "COOK", ref: "cap. 12, p. 429" },
    ],
  },
  {
    id: "ef-quadril-apoio-monopodal-estresse",
    regiao: "quadril",
    grupo: "Fratura e fratura por estresse",
    nome: "Apoio monopodal / salto unipodal (fratura por estresse)",
    resumo: "Carga axial funcional sobre um membro: reproduz a dor da fratura por estresse do colo femoral ou do ramo púbico.",
    tecnica: "O paciente fica em apoio monopodal sobre o lado doloroso e, se tolerar, dá pequenos saltos sobre esse pé. Compare com o lado são.",
    positivo: "Dor na virilha (colo femoral) ou na região púbica/medial da coxa (ramo púbico) com a carga unipodal ou o salto; incapacidade de saltar.",
    negativo: "Apoio e saltos indolores e simétricos.",
    alerta:
      "Não faça o salto se a dor em repouso ou no apoio já for importante — risco de completar a fratura do colo. Fratura do ramo púbico também dói na adução ativa/resistida e na abdução passiva (SHULTZ).",
    fontes: [{ f: "SHULTZ", ref: "cap. 18, p. 563" }],
  },
  {
    id: "ef-quadril-percussao-patelo-pubica",
    regiao: "quadril",
    grupo: "Fratura e fratura por estresse",
    nome: "Percussão patelo-púbica",
    resumo: "Auscultação da condução óssea do som entre a patela e a sínfise púbica: fratura do colo/região trocantérica diminui o som do lado afetado.",
    tecnica:
      "Decúbito dorsal, membros estendidos. Estetoscópio sobre a sínfise púbica. O examinador percute uma patela de cada vez (ou usa diapasão) e compara a intensidade do som (Fig. A).",
    positivo: "Som diminuído do lado doloroso.",
    negativo: "Som igual dos dois lados.",
    alerta: "Útil na fratura radiograficamente oculta (pede RM/TC se positivo). Lesões no trajeto (fratura da diáfise) também atenuam o som.",
    acuracia:
      "Fratura do quadril radiologicamente oculta (290 pacientes): sens. 0,96, espec. 0,86, LR+ 6,73, LR− 0,14; trauma na emergência (41 pacientes): sens. 0,94, espec. 0,96, LR+ 21,6, LR− 0,07 (NETTEREX p. 321). SHULTZ: sens. 0,95, espec. 0,86 (SHULTZ p. 564).",
    figs: [{ ref: "NETTEREX p. 321", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 6, p. 321" },
      { f: "SHULTZ", ref: "cap. 18, p. 564" },
      { f: "COOK", ref: "cap. 12, p. 428" },
    ],
  },
  {
    id: "ef-quadril-percussao-axial",
    regiao: "quadril",
    grupo: "Fratura e fratura por estresse",
    nome: "Percussão axial do calcanhar (anvil)",
    resumo: "Golpe axial no calcanhar transmitido ao quadril: dor sugere doença articular, fratura ou afrouxamento de prótese.",
    tecnica: "Decúbito dorsal, membro estendido levemente elevado. O examinador golpeia o calcanhar com o punho no eixo do membro (Fig. A).",
    positivo:
      "Dor na virilha ou na coxa proximal: artrose/sinovite, fratura femoral. Na artroplastia: dor inguinal sugere afrouxamento acetabular; dor lateral na coxa, afrouxamento da haste.",
    negativo: "Sem dor.",
    alerta: "Dor lombar com a percussão aponta para a coluna. Pouco específico; não substitui a radiografia.",
    figs: [{ ref: "CLINTEST p. 199", rotulo: "A" }],
    fontes: [{ f: "CLINTEST", ref: "cap. 5, p. 199–200" }],
  },

  // ───────────────────────── Criança / adolescente ─────────────────────────
  {
    id: "ef-quadril-drehmann",
    regiao: "quadril",
    grupo: "Criança e adolescente",
    nome: "Sinal de Drehmann",
    resumo: "Rotação externa obrigatória ao fletir o quadril — sinal clássico de epifisiólise proximal do fêmur.",
    tecnica: "Decúbito dorsal. O examinador segura pé e joelho e flete passivamente quadril e joelho, sem controlar a rotação (Fig. A).",
    positivo: "A coxa roda externamente (e abduz) à medida que o quadril flete; pode ser indolor.",
    negativo: "Flexão em plano sagital sem rotação compensatória.",
    alerta: "Em adolescente com dor no joelho ou na coxa, sempre examine o quadril. Também pode ser positivo em infecção, artrose incipiente e tumor.",
    figs: [{ ref: "CLINTEST p. 198", rotulo: "A" }],
    fontes: [{ f: "CLINTEST", ref: "cap. 5, p. 198–199" }],
  },
  {
    id: "ef-quadril-craig",
    regiao: "quadril",
    grupo: "Alinhamento e comprimento",
    nome: "Teste de Craig (anteversão femoral)",
    resumo: "Estimativa clínica da torção (anteversão) do colo femoral pela palpação do trocânter maior em decúbito ventral.",
    tecnica:
      "Decúbito ventral, joelho a 90°. O examinador palpa o trocânter maior e roda o quadril (pela perna) até que o trocânter fique mais lateral, paralelo à mesa (Fig. A; Fig. B). Mede o ângulo entre a tíbia e a vertical com goniômetro.",
    positivo: "Anteversão >15° (marcha com pés para dentro, patela 'estrábica', rotação interna excessiva); retroversão <8° no adulto (SHULTZ).",
    negativo: "Faixa normal no adulto: ~8–15° (CLINTEST); 10–15° (COOK, SHULTZ).",
    alerta: "Na criança a anteversão é maior (~30° ao nascimento) e diminui com o crescimento (CLINTEST). Confirme por TC/RM no planejamento cirúrgico.",
    acuracia: "Sem acurácia diagnóstica; confiabilidade ICC 0,77–0,97 intraexaminador e 0,47–0,99 interexaminador; concordância com TC R = 0,86 e intraoperatória R = 0,88–0,93 (COOK p. 387).",
    figs: [
      { ref: "REIDER p. 184", rotulo: "A" },
      { ref: "CLINTEST p. 202", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 184" },
      { f: "CLINTEST", ref: "cap. 5, p. 202" },
      { f: "SHULTZ", ref: "cap. 18, p. 569" },
      { f: "COOK", ref: "cap. 12, p. 387" },
    ],
  },
  {
    id: "ef-quadril-comprimento-mmii",
    regiao: "quadril",
    grupo: "Alinhamento e comprimento",
    nome: "Discrepância de comprimento dos membros (real × aparente)",
    resumo: "Separa encurtamento ósseo real de encurtamento funcional por obliquidade pélvica ou contratura em adução/abdução.",
    tecnica:
      "Real: decúbito dorsal, pelve nivelada, membros na mesma posição; fita da EIAS ao maléolo medial (Fig. A). Aparente/funcional: do umbigo ao maléolo medial (Fig. B). Em pé: calços sob o pé curto até nivelar as cristas ilíacas — a altura dos calços estima a diferença (Fig. C).",
    positivo:
      "Diferença real >1,5 cm entre os lados (SHULTZ). Diferença só na medida umbigo–maléolo = discrepância funcional (contratura em abdução alonga aparentemente o lado afetado; contratura em adução encurta).",
    negativo: "Medidas simétricas.",
    alerta: "A palpação das cristas ilíacas por trás é imprecisa (CLINTEST). Compare fêmur e tíbia separadamente (Galeazzi, joelhos fletidos) para localizar o segmento curto.",
    figs: [
      { ref: "REIDER p. 179", rotulo: "A" },
      { ref: "REIDER p. 180", rotulo: "B" },
      { ref: "CLINTEST p. 208", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 179–182" },
      { f: "CLINTEST", ref: "cap. 5, p. 207–208" },
      { f: "SHULTZ", ref: "cap. 18, p. 569–571" },
    ],
  },

  // ───────────────────────── Anel pélvico e sacroilíaca ─────────────────────────
  {
    id: "ef-quadril-gaenslen",
    regiao: "quadril",
    grupo: "Anel pélvico e sacroilíaca",
    nome: "Teste de Gaenslen",
    resumo: "Torção pélvica: extensão de um quadril com o outro fletido estressa a sacroilíaca ipsilateral.",
    tecnica:
      "Decúbito dorsal com a nádega do lado examinado projetada para fora da borda da mesa. O paciente abraça os dois joelhos contra o tórax (Fig. A, parte A do livro). O examinador estabiliza o paciente e deixa a coxa ipsilateral cair para fora da mesa, em extensão completa do quadril (Fig. A, parte B do livro). Alternativa em decúbito lateral: estender passivamente o quadril de cima.",
    positivo: "Dor na região sacroilíaca do lado estendido.",
    negativo: "Sem dor sacroilíaca.",
    alerta: "Também pode doer por doença do quadril ou tensão da raiz L4 (estiramento femoral) — localize a dor. Estabilize bem para não derrubar o paciente.",
    acuracia: "Sens. 0,44–0,68, espec. 0,35–0,80, LR+ 1,05–2,20, LR− 0,35–0,80 (Dreyfuss 1996; Laslett 2005; Ozgocmen 2008) (SHULTZ p. 558). Ganha valor em conjunto com outros testes provocativos da sacroilíaca.",
    figs: [{ ref: "REIDER p. 204", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 204" },
      { f: "SHULTZ", ref: "cap. 18, p. 557–558" },
    ],
  },
  {
    id: "ef-quadril-compressao-lateral",
    regiao: "quadril",
    grupo: "Anel pélvico e sacroilíaca",
    nome: "Compressão pélvica lateral (compressão da crista ilíaca)",
    resumo: "Comprime o anel pélvico no plano coronal: rastreia dor sacroilíaca ou da sínfise e lesões do anel.",
    tecnica: "Decúbito lateral. O examinador pressiona a crista ilíaca de cima, comprimindo a pelve contra a mesa (Fig. A).",
    positivo: "Dor localizada pelo paciente numa sacroilíaca ou na sínfise púbica.",
    negativo: "Sem dor localizada.",
    alerta: "No politraumatizado com suspeita de fratura do anel, NÃO repita compressões — uma palpação suave basta; manipular pode aumentar o sangramento.",
    acuracia:
      "SHULTZ descreve esta manobra como 'teste de distração sacroilíaca (compressão da crista ilíaca)': sens. 0,22–0,69, espec. 0,69–0,83, LR+ 1,29–2,23, LR− 0,45–0,94 (Laslett 2005; Ozgocmen 2008) (SHULTZ p. 559–560).",
    figs: [{ ref: "REIDER p. 205", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 204–205" },
      { f: "SHULTZ", ref: "cap. 18, p. 559–560" },
    ],
  },
  {
    id: "ef-quadril-compressao-ap",
    regiao: "quadril",
    grupo: "Anel pélvico e sacroilíaca",
    nome: "Compressão pélvica anteroposterior",
    resumo: "Compressão do anel no plano sagital, pela sínfise púbica.",
    tecnica: "Decúbito dorsal. O examinador pressiona a sínfise púbica para baixo (Fig. A).",
    positivo: "Dor localizada numa sacroilíaca ou na sínfise.",
    negativo: "Apenas desconforto leve e difuso (esperado no normal).",
    alerta: "Só dor localizada e reprodutível conta. Mesmo cuidado no trauma agudo.",
    figs: [{ ref: "REIDER p. 205", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 5, p. 205" }],
  },
  {
    id: "ef-quadril-distracao-si",
    regiao: "quadril",
    grupo: "Anel pélvico e sacroilíaca",
    nome: "Distração (gapping) da sacroilíaca",
    resumo: "Pressão posterolateral sobre as duas EIAS 'abre' as sacroilíacas na frente e tensiona os ligamentos sacroilíacos anteriores.",
    tecnica: "Decúbito dorsal. O examinador cruza os braços e apoia as mãos nas duas EIAS, empurrando-as para baixo e para fora ao mesmo tempo, sustentando a pressão alguns segundos.",
    positivo: "Dor glútea profunda/sacroilíaca (unilateral ou bilateral), às vezes referida à coxa posterior.",
    negativo: "Apenas pressão nas EIAS, sem dor posterior.",
    alerta: "Dor anterior só no ponto de apoio das mãos não conta. Melhor desempenho quando combinado a outros testes provocativos (compressão, thigh thrust, Gaenslen, sacral thrust).",
    acuracia: "SHULTZ chama esta manobra de 'teste de compressão sacroilíaca (distração anterior, gapping)': sens. 0,23–0,60, espec. 0,81, LR+ 1,21–3,16, LR− 0,49–0,95 (Laslett 2005; Ozgocmen 2008) (SHULTZ p. 559).",
    fontes: [{ f: "SHULTZ", ref: "cap. 18, p. 559" }],
  },
  {
    id: "ef-quadril-sinfise-stress",
    regiao: "quadril",
    grupo: "Anel pélvico e sacroilíaca",
    nome: "Estresse da sínfise púbica",
    resumo: "Cisalhamento vertical da sínfise: instabilidade ou inflamação (osteíte púbica, lesão da sínfise).",
    tecnica: "Decúbito dorsal. Uma mão na face superior de um ramo púbico e a outra na face inferior do ramo oposto; empurre uma contra a outra, cisalhando a sínfise (Fig. A).",
    positivo: "Dor ou movimento perceptível na sínfise.",
    negativo: "Sem dor nem mobilidade.",
    alerta: "Na fratura/disjunção aguda a palpação suave já basta — não aplique força. Osteíte púbica: dor à palpação da sínfise, na abdução passiva e na adução ativa (SHULTZ).",
    figs: [{ ref: "REIDER p. 205", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 5, p. 205" },
      { f: "SHULTZ", ref: "cap. 18, p. 563" },
    ],
  },
];
