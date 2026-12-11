import type { TemaAnat, TesteExame } from "../types";

// Aba ANATOMIA E EXAME FÍSICO — Joelho.
// Texto em palavras próprias. Números (sens./esp./LR, graus, distâncias) somente das fontes citadas.
// figs: "<FONTE> p. <página do PDF>"; o rótulo é a letra citada no texto — "(Fig. A)".
// Referências de página em `fontes`: REIDER e COOK/CLINTEST = página impressa do livro (PDF entre parênteses quando útil);
// NETTEREX, SHULTZ, NETTERMSK e AIDS = página do PDF.

export const TEMAS_JOELHO: TemaAnat[] = [
  // ─────────────────── 1. PONTOS DE REFERÊNCIA E ESTABILIZADORES ───────────────────
  {
    id: "an-joelho-referencias-estabilizadores",
    regiao: "joelho",
    grupo: "Anatomia",
    titulo: "Joelho no exame: pontos de referência palpáveis e estabilizadores",
    resumo:
      "Visão de exame (a anatomia detalhada está em Regiões › Joelho). O que se vê e se palpa em cada face do joelho, e quais estruturas seguram cada direção de instabilidade — o mapa que orienta palpação e testes ligamentares.",
    tags: ["pontos de referência", "palpação", "interlinha", "tubérculo de Gerdy", "pata de ganso", "LCA", "LCP", "LCM", "LCL", "canto posterolateral", "meniscos", "retináculos", "alinhamento"],
    secoes: [
      {
        t: "Articulações e superfícies",
        itens: [
          "Duas articulações num só espaço sinovial: patelofemoral (face posterior da patela sobre a tróclea) e tibiofemoral (côndilos femorais sobre platôs tibiais quase planos), estabilizada sobretudo por partes moles (Fig. 11.5).",
          "As bordas anteriores dos côndilos femorais formam os relevos da tróclea, que contêm a patela; a patela é mantida entre o tendão quadricipital acima e o ligamento patelar abaixo.",
          "Meniscos: discos de fibrocartilagem em C, triangulares no corte, que aprofundam a superfície tibial. Presos à tíbia pelos ligamentos coronários (meniscotibiais); o lateral, mais móvel, tem os ligamentos meniscofemorais anterior e posterior; o transverso une os cornos anteriores (Fig. 11.5).",
          "Bolsas: suprapatelar (comunica com a articulação — derrame a enche), pré-patelar e infrapatelar subcutâneas, infrapatelar profunda, anserina, do semimembranáceo e sob a banda iliotibial (Fig. 11.6).",
        ],
        figs: ["NETTERMSK p. 280 | 11.5", "NETTERMSK p. 281 | 11.6"],
      },
      {
        t: "Face anterior — o que palpar",
        itens: [
          "Patela: bordas, polos superior e inferior e facetas medial e lateral (deslocando a patela para expor cada faceta). Patela bipartida: entalhe superolateral palpável (Fig. 6-1).",
          "Tendão quadricipital acima da patela e ligamento patelar abaixo, até a tuberosidade tibial. Pontos de dor: tuberosidade (Osgood-Schlatter), polo inferior (Sinding-Larsen-Johansson, tendinopatia patelar) e polo superior (tendinopatia quadricipital).",
          "Na elevação da perna estendida o ligamento patelar fica tenso; flácido com falha palpável = ruptura do aparelho extensor.",
          "Retináculos medial e lateral ao lado da patela (expansões do vasto medial e do vasto lateral); ligamento patelofemoral lateral tenso e doloroso na hiperpressão lateral.",
        ],
        figs: ["REIDER p. 210 | 6-1"],
      },
      {
        t: "Faces medial, lateral e posterior — o que palpar",
        itens: [
          "Medial (Fig. 6-9): interlinha medial (palpar com o joelho a 90°, de anterior para posterior); LCM do epicôndilo medial e tubérculo adutor até a tíbia, obliquamente; inserção do semimembranáceo posteromedial logo abaixo da interlinha; pata de ganso (sartório, grácil, semitendíneo) e sua bolsa sobre a tíbia proximal medial.",
          "Lateral (Fig. 6-11): interlinha lateral; LCL como um cordão entre epicôndilo lateral e cabeça da fíbula, bem palpável na posição em “4”; tubérculo de Gerdy (inserção da banda iliotibial) na face anterolateral da tíbia; tendão do bíceps femoral na cabeça da fíbula; n. fibular comum palpável atrás da cabeça e em torno do colo da fíbula.",
          "Posterior (Fig. 6-15): fossa poplítea em losango — limites superiores semimembranáceo/semitendíneo (medial) e bíceps femoral (lateral), inferiores as cabeças do gastrocnêmio. Procure cisto poplíteo (Baker) medial e o pulso poplíteo, mais fácil com o joelho fletido e relaxado.",
          "A fabela (sesamoide na cabeça lateral do gastrocnêmio) existe em cerca de 23% das pessoas — não confundir com corpo livre (NETTERMSK cap. 11).",
        ],
        figs: ["REIDER p. 213 | 6-9", "REIDER p. 215 | 6-11", "REIDER p. 217 | 6-15"],
      },
      {
        t: "Estabilizadores por direção de instabilidade",
        tabela: {
          cab: ["Direção / estresse", "Estabilizador primário", "Secundários", "Teste clínico (id)"],
          linhas: [
            ["Translação anterior da tíbia", "LCA (área intercondilar anterior da tíbia → face posterolateral da fossa intercondilar)", "Menisco medial (corno posterior), cápsula, banda iliotibial", "ef-joelho-lachman, ef-joelho-gaveta-anterior, ef-joelho-pivot-shift"],
            ["Translação posterior da tíbia", "LCP (área intercondilar posterior da tíbia → face anterolateral da fossa intercondilar, no côndilo medial)", "Ligamentos meniscofemorais, canto posterolateral, cápsula posterior", "ef-joelho-afundamento-posterior, ef-joelho-gaveta-posterior, ef-joelho-quadriceps-ativo"],
            ["Valgo", "LCM (intracapsular, ligado ao menisco medial)", "Cápsula posteromedial / ligamento oblíquo posterior, LCA/LCP em extensão", "ef-joelho-valgo-stress"],
            ["Varo", "LCL (extracapsular, separado da cápsula pelo tendão do poplíteo)", "Canto posterolateral, banda iliotibial, cruzados em extensão", "ef-joelho-varo-stress"],
            ["Rotação externa / posterolateral", "Canto posterolateral: tendão do poplíteo, ligamento popliteofibular, ligamento arqueado, LCL", "LCP (sobretudo a 90°)", "ef-joelho-rotacao-externa, ef-joelho-varo-recurvatum, ef-joelho-reverse-pivot-shift"],
            ["Lateralização da patela", "Retináculo medial (ligamento patelofemoral medial), vasto medial, relevo lateral da tróclea", "Altura patelar, posição da tuberosidade tibial", "ef-joelho-apreensao-patelar, ef-joelho-glide-patelar, ef-joelho-sinal-j"],
          ],
        },
        texto:
          "Os cruzados ficam fora do espaço sinovial (a sinovial os contorna). O LCM, intracapsular, cicatriza junto com a cápsula; o LCL, extracapsular, não cicatriza na ruptura completa sem cirurgia (NETTERMSK, correlação clínica 11.5). Tríade “terrível” clássica: LCA + LCM + menisco medial; a de O’Donoghue (LCA + LCM + menisco lateral) é a mais frequente nas séries retrospectivas (Fig. CC11.5).",
        figs: ["NETTERMSK p. 283 | CC11.5"],
      },
      {
        t: "Estabilizadores dinâmicos",
        itens: [
          "Quadríceps: extensor e principal estabilizador dinâmico anterior; o vasto medial (fibras oblíquas) contrapõe a tração lateral sobre a patela.",
          "Isquiotibiais: agonistas do LCA (puxam a tíbia para trás); o semimembranáceo reforça o canto posteromedial e o ligamento poplíteo oblíquo.",
          "Poplíteo: “destrava” o joelho em extensão (roda lateralmente o fêmur sobre a tíbia), roda medialmente a perna com o joelho fletido e ajuda a manter o menisco lateral; impede o deslizamento anterior do fêmur sobre a tíbia.",
          "Banda iliotibial: tensa sobre o epicôndilo lateral; cruza o côndilo por volta de 30° de flexão (síndrome do atrito — ef-joelho-noble).",
        ],
      },
      {
        t: "Alinhamento — valores de referência",
        itens: [
          "Valgo fisiológico femorotibial: média de cerca de 7° nas mulheres e 5° nos homens, medido na radiografia (REIDER cap. 6). Em pé, pés juntos: joelhos e tornozelos devem se tocar ao mesmo tempo (Fig. 6-17).",
          "Ângulo tubérculo-sulco (sentado, joelho a 90°): normalmente < 8° nas mulheres e < 5° nos homens; aumento = tuberosidade lateralizada (REIDER cap. 6).",
          "Patela alta: com o joelho a 90° a patela olha para o teto; patela baixa parece afundada no sulco intercondilar — compare os lados.",
          "Varo é mais comum que valgo patológico; na artrose o colapso medial predomina. Coxas volumosas simulam valgo.",
        ],
        figs: ["REIDER p. 219 | 6-17"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-joelho-referencias-estabilizadores" },
    fontesTexto: [
      "Ward — Netter's Integrated Musculoskeletal System: Clinical Anatomy Explained (2022), cap. 11, pp. 271–275 e 288–289 (PDF 279–283, 296–297)",
      "Reider — The Orthopaedic Physical Examination (2ª ed., 2005), cap. 6, pp. 202–223 (PDF 210–231)",
    ],
  },

  // ─────────────────────────── 2. MÚSCULOS QUE CRUZAM O JOELHO ───────────────────────────
  {
    id: "an-joelho-musculos",
    regiao: "joelho",
    grupo: "Anatomia",
    titulo: "Músculos que cruzam o joelho: inserções, inervação, vascularização e função clínica",
    resumo:
      "Extensores (quadríceps), flexores (isquiotibiais, gastrocnêmio, pata de ganso), rotadores (poplíteo, bíceps femoral, pata de ganso) e a banda iliotibial. Tabela completa com raízes e vascularização e como testar a força de cada grupo.",
    tags: ["quadríceps", "isquiotibiais", "gastrocnêmio", "poplíteo", "pata de ganso", "sartório", "grácil", "semitendíneo", "semimembranáceo", "bíceps femoral", "banda iliotibial", "MRC", "vascularização"],
    secoes: [
      {
        t: "Tabela — músculos do joelho",
        tabela: {
          cab: ["Músculo", "Origem", "Inserção", "Ação no joelho (e outras)", "Inervação (raízes)", "Vascularização"],
          linhas: [
            ["Reto femoral", "Espinha ilíaca anteroinferior e borda superior do acetábulo", "Tendão quadricipital → patela → ligamento patelar → tuberosidade tibial", "Extensão do joelho; flexão do quadril (fraco extensor do joelho com quadril fletido)", "N. femoral (L2–L4)", "Ramos da a. femoral, circunflexas femorais medial e lateral, genicular descendente, geniculares medial e lateral"],
            ["Vasto lateral", "Base do trocanter maior e lábio lateral da linha áspera", "Tendão quadricipital; retináculo patelar lateral", "Extensão do joelho; tração lateral da patela", "N. femoral (L2–L4)", "Idem quadríceps"],
            ["Vasto medial", "Linha intertrocantérica e lábio medial da linha áspera", "Tendão quadricipital; retináculo patelar medial", "Extensão do joelho; estabilização medial da patela", "N. femoral (L2–L4)", "Idem quadríceps"],
            ["Vasto intermédio (+ m. articular do joelho)", "Face anterior da diáfise femoral, sob o reto femoral e o vasto lateral", "Tendão quadricipital; fascículos profundos na cápsula (articular do joelho)", "Extensão; o articular do joelho traciona a cápsula/bolsa suprapatelar para não ser pinçada", "N. femoral (L2–L4)", "Idem quadríceps"],
            ["Sartório", "Espinha ilíaca anterossuperior", "Côndilo medial da tíbia (pata de ganso)", "Auxilia flexão do joelho; flexão e rotação lateral do quadril", "N. femoral (L2–L4)", "Ramos da a. femoral, genicular descendente e genicular medial"],
            ["Grácil", "Corpo do púbis e ramo inferior do púbis", "Côndilo medial da tíbia (pata de ganso)", "Flexão do joelho; adução e leve rotação medial do quadril", "N. obturatório (L2–L4)", "A. obturatória, genicular descendente e genicular medial"],
            ["Semitendíneo", "Túber isquiático (tendão comum com a cabeça longa do bíceps)", "Côndilo medial da tíbia (pata de ganso)", "Flexão do joelho; rotação medial da perna com joelho fletido; extensão do quadril", "Divisão tibial do n. isquiático (L4–S3)", "Perfurantes da a. femoral profunda; geniculares lateral e medial"],
            ["Semimembranáceo", "Face lateral do túber isquiático", "Côndilo medial da tíbia (posteromedial), fáscia do poplíteo e ligamento poplíteo oblíquo", "Flexão do joelho; rotação medial da perna; reforço do canto posteromedial; extensão do quadril", "Divisão tibial do n. isquiático (L4–S3)", "Perfurantes da a. femoral profunda; geniculares lateral e medial"],
            ["Bíceps femoral — cabeça longa", "Túber isquiático (com o semitendíneo)", "Face lateral da cabeça da fíbula (tendão comum às duas cabeças)", "Flexão do joelho; rotação lateral da perna com joelho fletido; extensão do quadril", "Divisão tibial do n. isquiático (L4–S3)", "Perfurantes da a. femoral profunda; geniculares lateral e medial"],
            ["Bíceps femoral — cabeça curta", "Linha áspera (parte inferior) e linha supracondilar lateral", "Cabeça da fíbula", "Flexão do joelho; rotação lateral da perna", "Divisão fibular comum do n. isquiático (L4–S2) — único isquiotibial por ela", "Perfurantes da a. femoral profunda; geniculares"],
            ["Gastrocnêmio", "Cabeça medial: face poplítea do fêmur acima do côndilo medial; lateral: côndilo femoral lateral", "Face posterior do calcâneo (tendão calcâneo)", "Flexão plantar (sobretudo com joelho estendido); auxilia a flexão do joelho, mais com tornozelo dorsifletido", "N. tibial (L4–S3)", "Aa. geniculares e surais (da a. poplítea)"],
            ["Plantar", "Face poplítea do fêmur acima do côndilo lateral", "Face posteromedial da tuberosidade do calcâneo, medial ao tendão calcâneo", "Contribuição desprezível; função proprioceptiva — tendão usado como enxerto", "N. tibial (L4–S3)", "A. genicular superior lateral e aa. surais"],
            ["Poplíteo", "Logo acima do côndilo femoral lateral, abaixo da inserção do LCL (intra-articular); ligações ao menisco lateral e à cabeça da fíbula (lig. popliteofibular)", "Face posterior da tíbia acima da linha solear", "Destrava o joelho estendido (roda o fêmur lateralmente); roda a perna medialmente com joelho fletido; estabiliza o menisco lateral", "N. tibial (ramo para o poplíteo)", "Ramos das aa. poplítea, tibial posterior e fibular"],
            ["Tensor da fáscia lata / banda iliotibial", "Faixa da face glútea do ílio, anterior ao glúteo médio", "Tubérculo anterolateral da tíbia (Gerdy) via trato iliotibial", "Estabilização lateral; a banda passa à frente do eixo em extensão e atrás dele em flexão", "N. glúteo superior (L4–S1)", "Não detalhada na fonte para o TFL (grupo glúteo: vasos glúteos)"],
          ],
        },
        texto:
          "Inervação e vascularização segundo NETTERMSK (quadros musculares do cap. 11). As raízes clínicas para o teste muscular (AIDS) são: quadríceps L2, L3, L4; isquiotibiais L5, S1, S2; gastrocnêmio S1, S2; tensor da fáscia lata L4, L5, S1; adutores/grácil L2, L3, L4.",
      },
      {
        t: "Função clínica — o que a fraqueza produz",
        itens: [
          "Quadríceps: déficit de extensão ativa com extensão passiva normal (lag) = fraqueza ou dor patelofemoral; incapacidade de estender contra a gravidade = ruptura do aparelho extensor (tendão quadricipital, patela, ligamento patelar). Fraqueza com atrofia: dor/derrame (inibição), lesão do n. femoral ou radiculopatia L3–L4. Na marcha, o joelho não sustenta a fase de apoio (o paciente trava o joelho em hiperextensão com a mão ou usa muletas).",
          "Isquiotibiais: fraqueza na flexão do joelho e na fase inicial do balanço; contratura limita a extensão (cuidado ao medir déficit de extensão sentado) e simula “joelho rígido”. Ruptura proximal: equimose e degrau no túber isquiático.",
          "Gastrocnêmio/tríceps sural: perda isolada do gastrocnêmio enfraquece o impulso (toe-off) sem abolir a flexão plantar (sóleo); ruptura do tendão calcâneo abole ambos.",
          "Poplíteo: lesão faz parte da instabilidade posterolateral (rotação externa aumentada a 30°); dor posterolateral à rotação externa resistida sugere tendinopatia.",
          "Pata de ganso: bursite/tendinopatia dói na flexão-extensão e na rotação medial; fraqueza isolada é difícil de demonstrar.",
        ],
      },
      {
        t: "Como testar a força (MRC 0–5)",
        itens: [
          "Quadríceps (Fig. 73): paciente com quadril e joelho fletidos estende a perna contra resistência; para detectar fraqueza leve, comece com o joelho em flexão completa. O ventre do reto femoral é visto e palpado.",
          "Isquiotibiais em decúbito dorsal (Fig. 78): quadril e joelho fletidos, o paciente flete o joelho contra resistência.",
          "Isquiotibiais em decúbito ventral (Fig. 79): flexão do joelho contra resistência; palpe o tendão do bíceps (lateral) e do semitendíneo (medial). Teste com a tíbia em rotação externa (ênfase no bíceps) e interna (ênfase no semimembranáceo/semitendíneo) (SHULTZ tabela 17.2).",
          "Gastrocnêmio (Fig. 80): flexão plantar contra resistência com o joelho estendido; fraqueza leve = incapacidade de sustentar a ponta do pé em apoio monopodal.",
        ],
        figs: ["AIDS p. 58 | 73", "AIDS p. 61 | 78", "AIDS p. 61 | 79", "AIDS p. 62 | 80"],
      },
      {
        t: "Força e trofismo no consultório",
        itens: [
          "Quadríceps sentado (Fig. 6-38): joelho em extensão máxima, o examinador empurra a perna para baixo; normalmente não consegue (ou mal consegue) iniciar a flexão. Dor patelofemoral dá falsa impressão de fraqueza.",
          "Isquiotibiais em decúbito ventral (Fig. 6-40): o examinador vence a flexão com dificuldade no indivíduo normal; inspecione e palpe os três músculos para confirmar que todos contraem.",
          "Perímetro da coxa a 10–15 cm acima da patela, a partir de um ponto simétrico (polo superior da patela ou tuberosidade): diferença ≥ 1 cm costuma indicar atrofia significativa, em geral do quadríceps (REIDER cap. 6).",
          "Teste manual de extensão do joelho vs. dinamômetro (déficit de 15%): sens. 0,63; esp. 0,89; LR+ 5,7; LR− 0,42 (NETTEREX p. 357) — o teste manual deixa passar déficits moderados.",
        ],
        figs: ["REIDER p. 232 | 6-38", "REIDER p. 233 | 6-40"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-joelho-musculos" },
    fontesTexto: [
      "Ward — Netter's Integrated Musculoskeletal System (2022), cap. 11, pp. 288–298 (PDF 296–306)",
      "O'Brien — Aids to the Examination of the Peripheral Nervous System (6ª ed., 2023), pp. 48–52 (PDF 58–62), Figs. 73, 78–80",
      "Reider — The Orthopaedic Physical Examination (2ª ed., 2005), cap. 6, pp. 224–225 (PDF 232–233)",
      "Shultz, Houglum & Perrin — Examination of Musculoskeletal Injuries (4ª ed., 2016), cap. 17, tabela 17.2 (PDF 485)",
      "Cleland et al. — Netter's Orthopaedic Clinical Examination (3ª ed., 2016), cap. 7 (PDF 357)",
    ],
  },

  // ─────────────────────────────── 3. NERVOS E VASOS ───────────────────────────────
  {
    id: "an-joelho-nervos-vasos",
    regiao: "joelho",
    grupo: "Neurovascular",
    titulo: "Nervos e vasos do joelho: fibular comum, tibial, safeno e artéria poplítea",
    resumo:
      "Trajeto, território e riscos das estruturas neurovasculares que passam pelo joelho — o que examinar em toda luxação, lesão multiligamentar, fratura do planalto/fíbula proximal e antes/depois de cirurgia.",
    tags: ["nervo fibular comum", "nervo tibial", "nervo safeno", "ramo infrapatelar", "artéria poplítea", "geniculares", "fossa poplítea", "luxação do joelho", "pé caído"],
    secoes: [
      {
        t: "Nervo fibular comum (L4–S2)",
        itens: [
          "Divisão lateral do n. isquiático; separa-se do tibial no terço distal da coxa/parte superior da fossa poplítea, desce junto à borda medial do bíceps femoral, passa atrás da cabeça da fíbula e contorna lateralmente o colo da fíbula, onde se divide em superficial (L5–S2; fibulares longo e curto, pele da face anterolateral da perna e do dorso do pé) e profundo (compartimento anterior; 1º espaço interdigital) (Fig. 11.27).",
          "Dá o n. cutâneo sural lateral (pele lateral do joelho e da perna proximal) e ramos articulares para o joelho.",
          "Riscos: é o nervo mais superficial e fixo do joelho — fratura da cabeça/colo da fíbula, lesão do LCL/canto posterolateral (estresse em varo), luxação do joelho, gesso ou órtese comprimindo o colo da fíbula, posicionamento cirúrgico, cruzar as pernas.",
          "Lesão: pé caído com marcha escarvante, fraqueza de dorsiflexão do tornozelo e do hálux (fibular profundo) e da eversão (fibular superficial); entorses em inversão; alteração sensitiva na face anterolateral da perna e no dorso do pé (Fig. 67). Se proximal à saída do sural lateral, perde-se também a sensibilidade posterolateral do joelho.",
          "Exame rápido: dorsiflexão do tornozelo e do hálux, eversão, sensibilidade do 1º espaço (profundo) e do dorso do pé (superficial); Tinel atrás da cabeça da fíbula.",
        ],
        figs: ["NETTERMSK p. 324 | 11.27", "AIDS p. 55 | 67"],
      },
      {
        t: "Nervo tibial (L4–S3)",
        itens: [
          "Divisão medial do isquiático; na fossa poplítea é a estrutura mais superficial do feixe, com a artéria e a veia poplíteas profundas a ele; desce entre as cabeças do gastrocnêmio e passa sob o arco tendíneo do sóleo para o compartimento posterior profundo (Fig. 11.28).",
          "Inerva gastrocnêmio, plantar, sóleo, poplíteo e os músculos posteriores profundos; dá o n. cutâneo sural medial (que forma o sural) e ramos articulares ao joelho.",
          "Riscos: trauma penetrante da fossa poplítea, luxação posterior do joelho, aneurisma da a. poplítea (massa pulsátil que o comprime), cisto de Baker volumoso.",
          "Lesão: fraqueza da flexão plantar e da flexão dos dedos, perda do reflexo aquileu, anestesia plantar (Fig. 70); a sensibilidade medial da perna (safeno) é poupada.",
        ],
        figs: ["NETTERMSK p. 325 | 11.28", "AIDS p. 56 | 70"],
      },
      {
        t: "Nervo safeno (L3–L4) e ramo infrapatelar",
        itens: [
          "Ramo sensitivo terminal do n. femoral; acompanha os vasos femorais no canal dos adutores, sai medialmente no joelho entre sartório e grácil e desce com a veia safena magna, inervando a face medial da perna até o maléolo medial (Fig. 11.24).",
          "O ramo infrapatelar cruza a face anteromedial do joelho abaixo da patela; é cortado com frequência em incisões anteriores e anteromediais (artroscopia, retirada de enxerto, artroplastia), deixando área de anestesia/disestesia lateral à incisão, na face anterolateral do joelho (Fig. 6-41).",
          "Território do n. femoral (cutâneos intermédio e medial da coxa + safeno): Fig. 62. Neuroma do infrapatelar pode causar dor anteromedial com Tinel positivo sobre a cicatriz.",
        ],
        figs: ["NETTERMSK p. 320 | 11.24", "REIDER p. 233 | 6-41", "AIDS p. 52 | 62"],
      },
      {
        t: "Artéria poplítea e anastomose genicular",
        itens: [
          "Continuação da a. femoral após o hiato dos adutores; entra na fossa poplítea entre semimembranáceo e bíceps femoral, desce colada à face poplítea do fêmur distal e à cápsula posterior, entre as cabeças do gastrocnêmio, medial ao plantar e posterior ao poplíteo; termina abaixo do arco tendíneo do sóleo em aa. tibial anterior e tibial posterior (Fig. 11.33).",
          "Ramos geniculares: superior lateral, superior medial, médio (cruzados), inferior lateral (sob o LCL) e inferior medial, que com a genicular descendente e a recorrente tibial formam a anastomose genicular e a rede patelar — mantêm o fluxo com o joelho fletido, mas não suprem a perna se a poplítea for ocluída de forma aguda.",
          "Riscos: fixa proximal (hiato dos adutores) e distalmente (arco do sóleo), estira-se e rompe na luxação do joelho e na fratura do fêmur distal/planalto; hemorragia ou oclusão exigem controle rápido para evitar necrose da perna (NETTERMSK correlação clínica 11.28). Na artroplastia e na cirurgia do LCP fica muito próxima da cápsula posterior.",
          "Exame: pulso poplíteo com o joelho fletido e relaxado, dedos alinhados ao eixo do membro pressionando progressivamente o centro da fossa (decúbito dorsal, Fig. 6-37; ou ventral). Na suspeita de luxação, palpe pediosa e tibial posterior e meça o índice tornozelo-braquial — pulso presente não exclui lesão da íntima.",
        ],
        figs: ["NETTERMSK p. 330 | 11.33", "REIDER p. 232 | 6-37"],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-joelho-nervos-vasos" },
    fontesTexto: [
      "Ward — Netter's Integrated Musculoskeletal System (2022), cap. 11, pp. 312–323 (PDF 320–331), Figs. 11.24, 11.27, 11.28 e 11.33",
      "O'Brien — Aids to the Examination of the Peripheral Nervous System (6ª ed., 2023), pp. 42–46 (PDF 52–56), Figs. 62, 67 e 70",
      "Reider — The Orthopaedic Physical Examination (2ª ed., 2005), cap. 6, pp. 223–225 (PDF 231–233)",
    ],
  },

  // ─────────────────────────── 4. EXAME SISTEMÁTICO DO JOELHO ───────────────────────────
  {
    id: "an-joelho-exame-sistematico",
    regiao: "joelho",
    grupo: "Exame sistemático",
    titulo: "Exame físico sistemático do joelho",
    resumo:
      "Sequência prática: inspeção e marcha → derrame → ADM → palpação → força e neurovascular → patela → ligamentos → meniscos. Valores normais com fonte e os ids dos testes por suspeita.",
    tags: ["exame sistemático", "derrame", "ADM", "goniometria", "eixo", "patela", "ligamentos", "meniscos", "MRC", "dermátomos", "reflexo patelar"],
    secoes: [
      {
        t: "1. Inspeção e marcha (em pé e andando)",
        itens: [
          "Em pé, pés juntos e paralelos, de frente: eixo (valgo/varo; varo-valgo assimétrico = deformidade em “ventania”), patelas convergentes (anteversão femoral aumentada com torção tibial externa) ou divergentes, atrofia do quadríceps (Fig. 6-17).",
          "Perfil: recurvato (até cerca de 10° de hiperextensão pode ser fisiológico — REIDER), flexo, tuberosidade proeminente (Osgood-Schlatter).",
          "Marcha: claudicação antálgica; flexo ≥ 10° quase sempre altera a marcha (REIDER); thrust em varo (canto posterolateral/artrose medial); joelho rígido por dor patelofemoral.",
          "Sentado, joelhos a 90°: altura patelar (patela alta olha para o teto) e ângulo tubérculo-sulco (Fig. 6-24).",
          "Pele e partes moles: cicatrizes, equimose, abaulamento pré-patelar (bursite) vs. derrame articular (preenche as goteiras e a bolsa suprapatelar), cisto meniscal lateral, cisto poplíteo.",
        ],
        figs: ["REIDER p. 219 | 6-17", "REIDER p. 223 | 6-24"],
      },
      {
        t: "2. Derrame",
        itens: [
          "Pequeno: onda de líquido visível/stroke test (ef-joelho-onda-fluido-visivel) ou palpável no obeso (ef-joelho-onda-fluido-palpavel).",
          "Moderado/grande: balotamento patelar (ef-joelho-ballotement-patelar).",
          "Tempo de instalação: horas após trauma = hemartrose (LCA, luxação patelar, fratura osteocondral, fratura); instalação lenta = menisco, lesão condral, sinovial; sem trauma = artrose, inflamatória, séptica, cristais.",
        ],
      },
      {
        t: "3. Amplitude de movimento",
        tabela: {
          cab: ["Movimento", "Normal", "Fonte"],
          linhas: [
            ["Flexão", "0–135° (goniômetro, decúbito dorsal; Fig. 17.7)", "SHULTZ tab. 17.1 (PDF 483)"],
            ["Flexão (calcanhar ao glúteo)", "Cerca de 130–150°, conforme o biotipo; 110° bastam para descer escadas e atividades diárias", "REIDER cap. 6, p. 217"],
            ["Extensão", "0°; hiperextensão até −5° (SHULTZ) ou até cerca de 10° (REIDER) pode ser normal", "SHULTZ tab. 17.1; REIDER p. 217"],
            ["Rotação medial da tíbia (joelho a 90°)", "10–20° (SHULTZ); cerca de 10° (CLINTEST)", "SHULTZ p. 481; CLINTEST Fig. 6.1"],
            ["Rotação lateral da tíbia (joelho a 90°)", "20–30° (SHULTZ); até 25° (CLINTEST); não há rotação em extensão", "SHULTZ p. 481; CLINTEST Fig. 6.1"],
          ],
        },
        itens: [
          "Extensão: em decúbito dorsal compare os dois lados levantando o calcanhar; o prone hanging test (decúbito ventral, pernas pendentes fora da maca) mostra déficits pequenos pelo desnível dos calcanhares.",
          "Lag de extensão (ativa < passiva) = aparelho extensor/quadríceps; flexo passivo = dor, derrame, artrose ou bloqueio mecânico (alça de balde, coto de LCA — ef-joelho-extensao-passiva, ef-joelho-perda-extensao).",
          "Flexão: distância calcanhar-glúteo é a forma mais sensível de comparar pequenas perdas (Fig. 6-29). Limitação por derrame, artrose, cisto poplíteo, contratura do quadríceps.",
          "Ponto final: flexão = partes moles (panturrilha contra coxa); extensão e rotações = firme. Goniometria tem boa confiabilidade na maioria dos estudos (flexão mais confiável que extensão) (NETTEREX p. 353-354).",
        ],
        figs: ["SHULTZ p. 482 | 17.7", "CLINTEST p. 216 | 6.1", "REIDER p. 226 | 6-29"],
      },
      {
        t: "4. Palpação (joelho a 90° para as interlinhas)",
        itens: [
          "Anterior: patela e facetas, tendões quadricipital e patelar, tuberosidade, retináculos, plica medial.",
          "Medial: interlinha (ef-joelho-palpacao-interlinha), LCM de proximal a distal, semimembranáceo, pata de ganso.",
          "Lateral: interlinha, LCL em “4”, banda iliotibial no epicôndilo (ef-joelho-noble), bíceps e cabeça da fíbula, n. fibular comum.",
          "Posterior: cisto poplíteo, pulso poplíteo.",
          "Detalhes dos pontos de referência em an-joelho-referencias-estabilizadores.",
        ],
      },
      {
        t: "5. Força, neurológico e vascular",
        itens: [
          "Força MRC 0–5: extensão (quadríceps, n. femoral) e flexão (isquiotibiais, n. isquiático), rotações da tíbia; perímetro da coxa (ver an-joelho-musculos) (Fig. 17.13).",
          "Reflexos: patelar (L3–L4; contribuição de L2), isquiotibial medial (L5), isquiotibial lateral (S1–S2), aquileu (S1) (SHULTZ tab. 8.7).",
          "Miótomos úteis: L3 extensão do joelho; L4 dorsiflexão/inversão; L5 extensão do hálux; S1 flexão plantar/eversão; S1–S2 flexão do joelho (SHULTZ tab. 8.7).",
          "Dermátomos (Fig. 95): L3 face anterior da coxa e medial do joelho; L4 face medial da perna; L5 face lateral da perna e dorso do pé; S1 borda lateral e planta do pé (SHULTZ tab. 8.7; AIDS).",
          "Nervos periféricos e pulsos: fibular comum, tibial, safeno; pulsos poplíteo, pedioso e tibial posterior (ver an-joelho-nervos-vasos). Lesão multiligamentar = examinar sempre e documentar.",
          "Dor referida: sempre examine quadril (dor no joelho por coxartrose/epifisiólise) e coluna lombar.",
        ],
        figs: ["SHULTZ p. 486 | 17.13", "AIDS p. 72 | 95"],
      },
      {
        t: "6. Patela — por suspeita",
        itens: [
          "Instabilidade: ef-joelho-sinal-j → ef-joelho-glide-patelar → ef-joelho-apreensao-patelar → ef-joelho-apreensao-patelar-dinamica (mais acurado).",
          "Dor anterior / condral: palpação das facetas, ef-joelho-grinding-ativo, ef-joelho-grinding-passivo, ef-joelho-step-up-down, ef-joelho-clarke (baixa acurácia).",
        ],
      },
      {
        t: "7. Ligamentos — ordem sugerida",
        itens: [
          "Sempre primeiro: inspecione o afundamento posterior (ef-joelho-afundamento-posterior, ef-joelho-godfrey) para não ler uma tíbia posteriorizada como gaveta anterior.",
          "LCA: ef-joelho-lachman (melhor sensibilidade) → ef-joelho-gaveta-anterior → ef-joelho-flexao-rotacao-gaveta / ef-joelho-pivot-shift (melhor especificidade) / ef-joelho-losse; no agudo, ef-joelho-perda-extensao.",
          "LCP: ef-joelho-gaveta-posterior, ef-joelho-quadriceps-ativo, ef-joelho-shift-posterior-dinamico.",
          "Colaterais: ef-joelho-valgo-stress e ef-joelho-varo-stress, sempre em 0° e 30°.",
          "Canto posterolateral: ef-joelho-rotacao-externa (dial 30°/90°), ef-joelho-varo-recurvatum, ef-joelho-reverse-pivot-shift, ef-joelho-gaveta-posterolateral.",
          "Relaxamento e comparação bilateral são obrigatórios; em dor/derrame tenso, repita depois (ou sob anestesia: pivot e Lachman ganham muita sensibilidade).",
        ],
      },
      {
        t: "8. Meniscos — combinar, não isolar",
        itens: [
          "Base: ef-joelho-palpacao-interlinha. Provocativos: ef-joelho-mcmurray, ef-joelho-thessaly, ef-joelho-apley, ef-joelho-ege, ef-joelho-childress; bloqueio: ef-joelho-extensao-passiva.",
          "Nenhum teste isolado é decisivo; combinações aumentam muito a acurácia: dor na interlinha + McMurray positivos (menisco medial) — sens. 0,91; esp. 0,91; LR+ 10,1; LR− 0,10; dor na interlinha + Thessaly a 20° — sens. 0,93; esp. 0,92; LR+ 11,6; LR− 0,08 (NETTEREX p. 384).",
          "Avaliação clínica global de examinador experiente (698 artroscopias): menisco medial sens. 0,92; esp. 0,79; LCA sens. 0,86; esp. 0,98 (NETTEREX p. 386).",
        ],
      },
      {
        t: "9. Outros",
        itens: [
          "Banda iliotibial: ef-joelho-noble, ef-joelho-renne.",
          "Osteocondrite dissecante: ef-joelho-wilson (baixa sensibilidade — imagem na suspeita).",
          "Trauma agudo: aplique uma regra de decisão para radiografia (Ottawa/Pittsburgh) antes de testes provocativos dolorosos.",
        ],
      },
    ],
    figuras: { regiao: "anatomia", tema: "an-joelho-exame-sistematico" },
    fontesTexto: [
      "Reider — The Orthopaedic Physical Examination (2ª ed., 2005), cap. 6 (PDF 209–252)",
      "Shultz, Houglum & Perrin — Examination of Musculoskeletal Injuries (4ª ed., 2016), cap. 17 (PDF 481–486) e tabela 8.7 (PDF 145)",
      "Cleland et al. — Netter's Orthopaedic Clinical Examination (3ª ed., 2016), cap. 7 (PDF 352–386)",
      "Buckup — Clinical Tests for the Musculoskeletal System (2ª ed., 2008), cap. 6, p. 199 (Fig. 6.1)",
      "O'Brien — Aids to the Examination of the Peripheral Nervous System (6ª ed., 2023), Fig. 95",
    ],
  },
];

/** Testes desta região: mesmo id do Reider (ef-...) substitui o original; ids novos entram como novos. */
export const TESTES_JOELHO: TesteExame[] = [
  // ───────────────────────────── DERRAME ARTICULAR ─────────────────────────────
  {
    id: "ef-joelho-onda-fluido-visivel",
    regiao: "joelho",
    grupo: "Derrame articular",
    nome: "Onda de líquido visível (sinal da onda / stroke test)",
    resumo: "Detecta derrame pequeno, que ainda não produz balotamento: o líquido é ordenhado para um lado e se vê voltar às goteiras parapatelares.",
    tecnica:
      "Decúbito dorsal, joelho estendido e quadríceps relaxado. 1) Com polegar de um lado e indicador/médio do outro, comprima as goteiras medial e lateral da patela, empurrando o líquido para a bolsa suprapatelar. 2) Retire rapidamente essa mão. 3) Com a outra mão, comprima com firmeza a bolsa suprapatelar e observe as goteiras (Fig. A — sequência de três quadros; a seta do último mostra o abaulamento). Variante (stroke test): ordenhe o lado medial de baixo para cima 2–3 vezes e depois deslize a mão de cima para baixo pela face lateral, olhando o lado medial.",
    positivo:
      "Uma onda de líquido reaparece e abaula a goteira parapatelar (em geral medial) logo após a compressão suprapatelar. Indica derrame de pequeno volume. Na graduação do stroke test: zero (sem onda), traço, 1+, 2+ (o líquido volta sozinho) e 3+ (não se consegue deslocar o líquido).",
    negativo: "Goteiras permanecem planas após a compressão.",
    alerta:
      "Repita a manobra — a onda pode não aparecer na primeira tentativa. Pouco útil no obeso, em que a gordura apaga as goteiras; nesse caso use a onda palpável (ef-joelho-onda-fluido-palpavel).",
    acuracia:
      "Stroke test: concordância interexaminador κ = 0,64 (IC 0,54–0,81) em 75 pacientes ambulatoriais (NETTEREX p. 352). Sem estudo de sensibilidade/especificidade nas fontes.",
    figs: [{ ref: "REIDER p. 234", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 225-226 (Fig. 6-43)" },
      { f: "NETTEREX", ref: "cap. 7, p. 352" },
    ],
  },
  {
    id: "ef-joelho-onda-fluido-palpavel",
    regiao: "joelho",
    grupo: "Derrame articular",
    nome: "Onda de líquido palpável",
    resumo: "Versão tátil da onda de líquido; mantém valor quando a inspeção é prejudicada (obesidade, edema).",
    tecnica:
      "Decúbito dorsal, joelho estendido. Uma mão comprime as duas goteiras parapatelares e mantém a pressão (Fig. A, quadro esquerdo). A outra mão comprime firmemente a bolsa suprapatelar (Fig. A, quadro direito), enquanto a primeira sente se o polegar e os dedos são afastados.",
    positivo: "Sensação de o líquido empurrar para fora o polegar e os dedos que estão nas goteiras. Indica derrame articular.",
    negativo: "Nenhum afastamento perceptível dos dedos.",
    alerta:
      "No obeso, comprima onde as goteiras deveriam estar: a informação tátil substitui a visual. Correlacione com a história — derrame rápido (horas) pós-trauma sugere hemartrose (LCA, luxação da patela, fratura osteocondral).",
    figs: [{ ref: "REIDER p. 235", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 226-227 (Fig. 6-44)" }],
  },
  {
    id: "ef-joelho-ballotement-patelar",
    regiao: "joelho",
    grupo: "Derrame articular",
    nome: "Balotamento patelar (choque da patela / “patela flutuante”)",
    resumo: "Teste de derrame moderado a volumoso: a patela, “boiando”, bate na tróclea quando empurrada.",
    tecnica:
      "Decúbito dorsal, joelho estendido e relaxado. Opcional: uma mão ordenha a bolsa suprapatelar para baixo, concentrando o líquido sob a patela. Com dois ou três dedos da outra mão, empurre a patela para trás com um golpe rápido e firme (Fig. A).",
    positivo: "A patela desce, choca-se com a tróclea com um impacto nítido e volta a subir. Indica derrame de volume moderado a grande.",
    negativo: "A patela já está apoiada na tróclea; não há impacto.",
    alerta:
      "Derrame muito grande e tenso pode impedir que a patela desça — o impacto falta mesmo com derrame maciço. Derrame pequeno também não produz balotamento: use as ondas de líquido.",
    acuracia:
      "134 pacientes com queixa traumática, referência RM: sens. 0,83; esp. 0,49; LR+ 1,6; LR− 0,30. Associado ao relato de inchaço percebido pelo paciente: sens. 0,67; esp. 0,82; LR+ 3,6; LR− 0,40 (NETTEREX p. 352). Isolado, tem valor limitado no joelho traumático agudo (< 5 semanas); combinado com o relato de inchaço, ganha relevância (COOK p. 494-495).",
    figs: [{ ref: "REIDER p. 235", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 226 (Fig. 6-45)" },
      { f: "NETTEREX", ref: "cap. 7, p. 352" },
      { f: "COOK", ref: "cap. 13, p. 494-495" },
    ],
  },

  // ─────────────────────────── LIGAMENTOS COLATERAIS ───────────────────────────
  {
    id: "ef-joelho-valgo-stress",
    regiao: "joelho",
    grupo: "Ligamentos colaterais",
    nome: "Estresse em valgo (abdução) — LCM",
    resumo: "Avalia o LCM e o canto posteromedial; testado em extensão total e em 20–30° de flexão.",
    tecnica:
      "Decúbito dorsal, paciente relaxado. O examinador eleva o membro pelo tornozelo, apoia uma mão na face lateral do joelho e aplica força em valgo (joelho para dentro, tornozelo para fora). 1) Em extensão completa (Fig. A, quadro A). 2) Com o joelho fletido 10–15° a 30° (Fig. A, quadro B), posição que isola o LCM. Se o paciente não relaxa, apoie a coxa na maca, deixando a perna pendente pela borda (Fig. A, quadro C). Comparação lado a lado de varo e valgo: Fig. B.",
    positivo:
      "Abertura medial maior que no lado oposto, com ponto final mole e “clunk” ao soltar a força. Só em flexão = lesão predominantemente isolada do LCM. Também em extensão completa = lesão associada de cápsula posteromedial e, com frequência, de cruzado(s) — lesão mais grave.",
    negativo: "Abertura simétrica, ponto final firme e indolor.",
    alerta:
      "O membro deve estar em “peso morto”; contração involuntária mascara frouxidão. Compare sempre com o lado sadio. Dor na interlinha medial sem abertura pode ser menisco, não ligamento.",
    acuracia:
      "Em 134 pacientes com trauma de joelho (referência RM): dor ao valgo em 30° — sens. 0,78; esp. 0,67; LR+ 2,3; LR− 0,30. Frouxidão ao valgo em 30° — sens. 0,91; esp. 0,49; LR+ 1,8; LR− 0,20. Dor + frouxidão + trauma em rotação/força externa: sens. 0,56; esp. 0,91; LR+ 6,4. Confiabilidade interexaminador da frouxidão κ = 0,48 (NETTEREX p. 376 e 383).",
    figs: [
      { ref: "REIDER p. 236", rotulo: "A" },
      { ref: "NETTEREX p. 376", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 227-229 (Fig. 6-46)" },
      { f: "NETTEREX", ref: "cap. 7, p. 376 e 383" },
    ],
  },
  {
    id: "ef-joelho-varo-stress",
    regiao: "joelho",
    grupo: "Ligamentos colaterais",
    nome: "Estresse em varo (adução) — LCL e canto posterolateral",
    resumo: "Avalia o LCL e o complexo posterolateral, em extensão e em 20–30° de flexão.",
    tecnica:
      "Decúbito dorsal, paciente relaxado. O examinador sustenta o tornozelo, apoia a outra mão na face medial do joelho e aplica força em varo (joelho para fora, tornozelo para dentro): primeiro em extensão completa (Fig. A, quadro A), depois com 10–15° a 30° de flexão (Fig. A, quadro B). Palpe a interlinha lateral para sentir a abertura. O LCL é palpado com facilidade na posição em “4” (tornozelo sobre o joelho oposto). Esquema das duas manobras: Fig. B.",
    positivo:
      "Abertura lateral maior que no lado sadio, com “clunk” ao soltar. Positivo em extensão completa sugere lesão extensa do complexo posterolateral, muitas vezes com cruzado(s).",
    negativo: "Abertura simétrica e ponto final firme.",
    alerta:
      "A frouxidão lateral fisiológica é maior que a medial — só a assimetria em relação ao lado sadio tem valor. Lesão do canto posterolateral tem risco de lesão associada do n. fibular comum: examine dorsiflexão do tornozelo e do hálux e a sensibilidade do dorso do pé.",
    acuracia:
      "Sem dados de sensibilidade/especificidade nas fontes. Confiabilidade interexaminador baixa: frouxidão κ = 0,24; dor κ = 0,18 (NETTEREX p. 376).",
    figs: [
      { ref: "REIDER p. 237", rotulo: "A" },
      { ref: "NETTEREX p. 376", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 229 (Fig. 6-47)" },
      { f: "NETTEREX", ref: "cap. 7, p. 376" },
    ],
  },

  // ─────────────────────── LCA / INSTABILIDADE ANTEROLATERAL ───────────────────────
  {
    id: "ef-joelho-gaveta-anterior",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Gaveta anterior (90°)",
    resumo: "Translação anterior da tíbia com o joelho a 90°; menos sensível que o Lachman, sobretudo na lesão aguda.",
    tecnica:
      "Decúbito dorsal, quadril a 45° e joelho a 90°, pé apoiado na maca. O examinador senta-se sobre o antepé para fixá-lo (Fig. A, quadro A), segura a tíbia proximal com as duas mãos (polegares na interlinha, indicadores conferindo o relaxamento dos isquiotibiais) e traciona para a frente (Fig. A, quadro B), estimando a translação e a qualidade do ponto final. Repita em rotação interna e externa da tíbia. Pegada alternativa, com as mãos envolvendo a tíbia: Fig. B.",
    positivo:
      "Translação anterior maior que no lado sadio com ponto final mole ou ausente (Fig. A, quadro C). Nos estudos, considera-se positiva a subluxação anterior > 5 mm (ou > 6 mm de diferença com ponto final mole). Sugere lesão do LCA.",
    negativo: "Translação simétrica com ponto final firme.",
    alerta:
      "Antes de puxar, confira se a tíbia não está posteriorizada (LCP roto): partir de posição subluxada posterior dá falsa gaveta anterior. Isquiotibiais contraídos, hemartrose e dor reduzem a sensibilidade no quadro agudo.",
    acuracia:
      "Metanálise 2006 (20 estudos, 1.809 pacientes), sem anestesia: sens. 0,55; esp. 0,92; LR+ 7,3; LR− 0,50. Sob anestesia: sens. 0,77; esp. 0,87; LR+ 5,9; LR− 0,40. Metanálise 2013: sens. 0,38; esp. 0,81 em um agrupamento e 0,63/0,91 em outro. Confiabilidade interexaminador κ = 0,34 (NETTEREX p. 372-373).",
    figs: [
      { ref: "REIDER p. 238", rotulo: "A" },
      { ref: "NETTEREX p. 372", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 230 (Fig. 6-48)" },
      { f: "NETTEREX", ref: "cap. 7, p. 372-373" },
    ],
  },
  {
    id: "ef-joelho-lachman",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Lachman",
    resumo: "Teste clínico mais sensível para ruptura do LCA: translação anterior da tíbia em 20–30° de flexão.",
    tecnica:
      "Decúbito dorsal, joelho em leve flexão (20–30°; 10–20° na descrição dos estudos). Uma mão segura a coxa logo acima da patela; a outra envolve a tíbia proximal com o polegar sobre a tuberosidade (Fig. A, quadro A). Com o paciente relaxado, puxe a tíbia para a frente enquanto empurra o fêmur para trás. Mãos pequenas/coxa grossa: apoie a coxa do paciente sobre a sua própria coxa ou sobre a maca (Fig. A, quadro B). Variante em decúbito ventral (Lachman prono): coxa sobre um rolo, a mão proximal empurra a tíbia para a frente por trás e a distal palpa a translação na interlinha (Fig. B).",
    positivo:
      "Translação anterior aumentada em relação ao lado sadio com ponto final mole ou ausente. Lesão parcial: translação aumentada, mas com ponto final ainda perceptível. No Lachman prono, positivo = ausência de ponto final ou > 3 mm a mais que o lado sadio.",
    negativo: "Pouca ou nenhuma excursão, ponto final firme e simétrico.",
    alerta:
      "Se sentir os isquiotibiais contraídos, mostre ao paciente o músculo tenso e massageie-o — costuma permitir o relaxamento. Gradue (1+ a 3+) sempre por comparação bilateral; a confiabilidade da graduação é baixa.",
    acuracia:
      "Metanálise 2013 (17 estudos, 1.579 pacientes), sem anestesia: sens. 0,81; esp. 0,81; LR+ 4,26; LR− 0,24. Metanálise 2006 (21 estudos): sens. 0,85; esp. 0,94; LR− 0,20; sob anestesia: sens. 0,97; esp. 0,93; LR+ 12,9; LR− 0,10. Lachman prono: sens. 0,70; esp. 0,80; LR+ 3,5; LR− 0,57; κ interexaminador 0,60. Lachman em decúbito dorsal: κ intra 0,51 e inter 0,19 (NETTEREX p. 369-371).",
    figs: [
      { ref: "REIDER p. 239", rotulo: "A" },
      { ref: "NETTEREX p. 371", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 230-231 (Fig. 6-49)" },
      { f: "NETTEREX", ref: "cap. 7, p. 369-371" },
    ],
  },
  {
    id: "ef-joelho-pivot-shift",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Pivot shift clássico",
    resumo: "Reproduz a subluxação anterolateral do platô tibial lateral e sua redução súbita; muito específico, pouco sensível sem anestesia.",
    tecnica:
      "Decúbito dorsal, paciente relaxado. O examinador eleva o membro pelo pé, com o joelho estendido, e roda internamente a tíbia (Fig. A, quadro A). A outra mão, na face lateral da perna logo abaixo do joelho, aplica valgo; então flexiona-se o joelho lentamente (Fig. A, quadro B). Observe o tubérculo de Gerdy. Variante ilustrada (Fig. B): flexão do quadril a 45° com o joelho estendido, polegar sob a cabeça da fíbula, rotação interna forte da tíbia e valgo, deixando o joelho fletir até cerca de 20°.",
    positivo:
      "Entre cerca de 20° e 30° de flexão a tíbia, subluxada anteriormente em extensão, reduz-se de forma súbita (salto visível/palpável no tubérculo de Gerdy), reproduzindo a sensação de falseio. Sugere ruptura completa do LCA (ou alongamento importante). Gradue pela intensidade do salto.",
    negativo: "Movimento suave de extensão para flexão, sem salto.",
    alerta:
      "Exige relaxamento: dor, derrame tenso, contratura dos isquiotibiais e menisco luxado (alça de balde) impedem o teste. Lesão associada do LCM (sem fulcro medial) ou da banda iliotibial pode tornar o pivot falsamente negativo. No consultório, comece pela gaveta em flexão-rotação, mais suave.",
    acuracia:
      "Metanálise 2006 (15 estudos), sem anestesia: sens. 0,24; esp. 0,98; LR+ 8,5; LR− 0,90; sob anestesia: sens. 0,74; esp. 0,99. Metanálise 2013 sem anestesia: sens. 0,28; esp. 0,81; sob anestesia: sens. 0,73; esp. 0,98; LR+ 36,5; LR− 0,28 (NETTEREX p. 374). Positivo confirma; negativo no consultório não exclui.",
    figs: [
      { ref: "REIDER p. 240", rotulo: "A" },
      { ref: "NETTEREX p. 374", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 231-232 (Fig. 6-50)" },
      { f: "NETTEREX", ref: "cap. 7, p. 374 (Fig. B: técnica ilustrada)" },
    ],
  },
  {
    id: "ef-joelho-flexao-rotacao-gaveta",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Gaveta em flexão-rotação (Noyes)",
    resumo: "Versão suave do pivot shift, controlada pelo tornozelo; bem tolerada pelo paciente.",
    tecnica:
      "Decúbito dorsal. O examinador segura a perna pelo tornozelo/panturrilha com as duas mãos, joelho próximo da extensão (Fig. A, quadro A). Pelo tornozelo aplica-se indiretamente rotação interna, valgo e uma leve força posterior na tíbia enquanto se flexiona o joelho (Fig. A, quadro B); o peso da coxa faz o fêmur rodar externamente sobre a tíbia subluxada.",
    positivo: "Redução perceptível da subluxação anterior do platô lateral durante a flexão, em geral menos brusca que no pivot clássico. Sugere insuficiência do LCA.",
    negativo: "Flexão suave, sem redução perceptível.",
    alerta: "Comece por ele; parta para o pivot shift clássico só se o resultado for duvidoso.",
    acuracia: "Sem dados de acurácia específicos nas fontes consultadas.",
    figs: [{ ref: "REIDER p. 240", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 232-233 (Fig. 6-51)" }],
  },
  {
    id: "ef-joelho-losse",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Teste de Losee",
    resumo: "Variante do pivot que parte da flexão para a extensão; só é positivo se o paciente reconhecer a sensação de falseio.",
    tecnica:
      "O examinador apoia pé e tornozelo do paciente, em rotação externa, contra o próprio abdome, com o joelho a cerca de 30° de flexão para relaxar os isquiotibiais (Fig. A, quadro A). A outra mão fica sobre o joelho — dedos sobre a patela, polegar atrás da cabeça da fíbula. Aplica-se valgo enquanto o joelho é estendido lentamente e o polegar empurra a cabeça da fíbula para a frente (Fig. A, quadro B). Visão alternativa da manobra: Fig. B.",
    positivo:
      "Perto da extensão o platô tibial lateral subluxa para a frente (Fig. A, quadro C) e o paciente reconhece essa sensação como a sua queixa. Sugere insuficiência do LCA.",
    negativo: "Extensão sem subluxação, ou movimento percebido que o paciente não reconhece.",
    alerta: "Sem o reconhecimento do sintoma pelo paciente, o teste não deve ser considerado positivo.",
    acuracia: "Sem dados de acurácia nas fontes consultadas.",
    figs: [
      { ref: "REIDER p. 241", rotulo: "A" },
      { ref: "CLINTEST p. 266", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 233 (Fig. 6-52)" },
      { f: "CLINTEST", ref: "cap. 6, p. 248-249 (Fig. 6.46; Fig. B)" },
    ],
  },

  // ─────────────────────── LCP E CANTO POSTEROLATERAL ───────────────────────
  {
    id: "ef-joelho-gaveta-posterior",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Gaveta posterior e afundamento posterior (dropback)",
    resumo: "Teste-padrão para o LCP: primeiro observar o degrau anterior (afundamento), depois empurrar a tíbia para trás.",
    tecnica:
      "Decúbito dorsal, quadril a 45° e joelho a 90°, pé fixo na maca (examinador sentado sobre o antepé). 1) Antes de qualquer força, olhe os dois joelhos de perfil: na lesão do LCP a gravidade posterioriza a tíbia (Fig. A). 2) Palpe o degrau tibial anterior: normalmente os platôs ficam à frente dos côndilos femorais; compare com o lado sadio. 3) Com as duas mãos na tíbia proximal (polegares na interlinha), empurre-a para trás (Fig. B, quadro A posição inicial; quadro B aplicação da força). Repita com o pé em rotação interna e externa.",
    positivo:
      "Tuberosidade tibial menos proeminente e patela mais saliente no perfil (afundamento); a tíbia recua ainda mais com a força. Graduação pela translação posterior: grau 1+ (0–5 mm), 2+ (6–10 mm) e 3+ (≥ 11 mm), este último com a tíbia atrás dos côndilos — em geral lesão combinada do canto posterolateral (Fig. C).",
    negativo: "Degrau anterior preservado e translação posterior simétrica.",
    alerta:
      "Mesmo com LCP totalmente roto o ponto final pode parecer firme, porque a frouxidão já foi “consumida” pelo afundamento — não confunda com integridade. Na lesão aguda a defesa muscular reduz a sensibilidade. Gaveta posterior que diminui em rotação interna aponta para canto posterolateral; se persiste em rotação interna, o LCP está lesado.",
    acuracia:
      "Rubinstein 1994: sens. 0,90; esp. 0,99; LR+ 90; LR− 0,10 (SHULTZ p. 495). Nos estudos de melhor qualidade é sensível — negativo ajuda a afastar lesão do LCP —, mas vários estudos são pequenos e retrospectivos (COOK p. 452-453).",
    figs: [
      { ref: "REIDER p. 242", rotulo: "A" },
      { ref: "REIDER p. 242", rotulo: "B" },
      { ref: "REIDER p. 243", rotulo: "C" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 233-234 (Figs. 6-53, 6-54 e 6-56)" },
      { f: "SHULTZ", ref: "cap. 17, p. 495" },
      { f: "COOK", ref: "cap. 13, p. 452-453 (graduação 1+ a 3+ em p. 452)" },
    ],
  },
  {
    id: "ef-joelho-godfrey",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Godfrey (afundamento em 90/90)",
    resumo: "Afundamento posterior pela gravidade com quadris e joelhos a 90°; sinal visual simples para LCP.",
    tecnica:
      "Decúbito dorsal. O examinador (ou auxiliar) sustenta as duas pernas pelos calcanhares/tornozelos, com quadris e joelhos a 90° (posição 90/90), e observa o perfil das tuberosidades tibiais (Fig. A). Variante: pedir ao paciente que eleve o pé e ver a tíbia voltar para a frente (Fig. B).",
    positivo: "A tíbia do lado lesado afunda posteriormente em relação ao fêmur, comparada ao lado sadio. Sugere lesão do LCP.",
    negativo: "Perfis simétricos.",
    alerta: "Não aplique força: o achado é só da gravidade. Olhe na altura dos joelhos e compare os dois lados ao mesmo tempo.",
    acuracia:
      "O afundamento posterior (sag) parece útil como triagem quando negativo, pela alta sensibilidade descrita, mas depende da habilidade do examinador e pode falhar nas lesões multiligamentares (COOK p. 453). Números de estudo ilegíveis na fonte digital disponível.",
    figs: [
      { ref: "REIDER p. 243", rotulo: "A" },
      { ref: "CLINTEST p. 277", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 234-235 (Fig. 6-55)" },
      { f: "CLINTEST", ref: "cap. 6, p. 260 (Fig. 6.60; Fig. B — variante com elevação do pé)" },
      { f: "COOK", ref: "cap. 13, p. 453" },
    ],
  },
  {
    id: "ef-joelho-quadriceps-ativo",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Quadríceps ativo (gaveta ativa do quadríceps — Daniel)",
    resumo: "A contração isométrica do quadríceps a 90° traz para a frente a tíbia posteriorizada; muito específico para LCP.",
    tecnica:
      "Decúbito dorsal, joelho a 90°, pé apoiado. O examinador segura o pé e pede ao paciente que tente deslizá-lo para a frente sobre a maca (contração isométrica do quadríceps), resistindo ao movimento; olhe o perfil da tuberosidade tibial na altura do joelho (Fig. A — a seta indica o deslocamento anormal; sequência repouso → contração na Fig. B).",
    positivo: "A tíbia, posteriorizada em repouso, desloca-se para a frente até a posição reduzida quando o quadríceps contrai. Indica lesão do LCP.",
    negativo: "Nenhum deslocamento anterior da tíbia.",
    alerta: "Confirme visualmente ou à palpação que o quadríceps realmente contraiu; sem contração o teste não vale.",
    acuracia:
      "Rubinstein 1994: sens. 0,54; esp. 0,97; LR+ 26,3; LR− 0,47 (SHULTZ p. 496). Positivo ajuda a confirmar lesão do LCP; estudos de qualidade que tornam a conclusão provisória (COOK p. 454).",
    figs: [
      { ref: "REIDER p. 243", rotulo: "A" },
      { ref: "CLINTEST p. 273", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 234 (Fig. 6-57)" },
      { f: "CLINTEST", ref: "cap. 6, p. 256 (Fig. 6.55; Fig. B — sequência da contração)" },
      { f: "SHULTZ", ref: "cap. 17, p. 496" },
      { f: "COOK", ref: "cap. 13, p. 454" },
    ],
  },
  {
    id: "ef-joelho-shift-posterior-dinamico",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Shift posterior dinâmico (Shelbourne)",
    resumo: "Com o quadril a 90°, a extensão passiva do joelho reduz bruscamente a tíbia posteriorizada.",
    tecnica:
      "Decúbito dorsal. O examinador eleva a coxa até 90° de flexão do quadril, com o joelho também a 90° (Fig. A, quadro A); mantendo o quadril a 90°, estende passivamente o joelho (Fig. A, quadro B).",
    positivo: "Perto da extensão a tíbia, subluxada posteriormente pela tensão dos isquiotibiais, reduz-se com um “clunk”. Sugere frouxidão posterior ou posterolateral combinada.",
    negativo: "Extensão suave, sem redução súbita.",
    alerta: "A flexão do quadril tensiona os isquiotibiais e acentua a subluxação; observe o fim da extensão, momento em que a redução costuma acontecer.",
    acuracia:
      "Parece específico para confirmar lesão do LCP quando positivo, com estudos de qualidade moderada (Rubinstein; COOK p. 455). Números ilegíveis na fonte digital disponível.",
    figs: [{ ref: "REIDER p. 244", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 235 (Fig. 6-58)" },
      { f: "COOK", ref: "cap. 13, p. 455" },
    ],
  },
  {
    id: "ef-joelho-rotacao-externa",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Rotação externa a 30° e 90° (dial test)",
    resumo: "Compara a rotação externa da tíbia nos dois lados em 30° e 90° de flexão para separar lesão do canto posterolateral isolada da combinada com LCP.",
    tecnica:
      "Decúbito dorsal (ou ventral, que permite testar os dois lados ao mesmo tempo). Joelhos e tornozelos juntos, joelhos a 30°: o examinador roda passivamente os dois pés para fora e compara o ângulo pé-coxa (Fig. A). Repete a 90°. Observe também, de frente, a tuberosidade tibial: no canto posterolateral lesado o platô lateral roda para trás (Fig. B, quadros A e B).",
    positivo:
      "Diferença perceptível de rotação externa em relação ao lado sadio. Aumentada só a 30° = lesão posterolateral isolada. Aumentada a 30° e a 90° = lesão posterolateral + LCP. Maior a 90° que a 30° no mesmo lado = LCP.",
    negativo: "Rotação externa simétrica nos dois ângulos.",
    alerta:
      "Joelhos frouxos têm muita rotação externa fisiológica: o critério é a assimetria. Em decúbito dorsal, segure a coxa para que a rotação do quadril não simule rotação da tíbia; palpe a tuberosidade para separar subluxação posterolateral de anteromedial.",
    acuracia: "Nenhum estudo de acurácia ou confiabilidade do dial test na revisão de COOK (p. 462).",
    figs: [
      { ref: "REIDER p. 245", rotulo: "A" },
      { ref: "REIDER p. 244", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 236 (Figs. 6-59 e 6-60)" },
      { f: "COOK", ref: "cap. 13, p. 462" },
    ],
  },
  {
    id: "ef-joelho-varo-recurvatum",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Recurvato-rotação externa (Hughston) / recurvato em varo",
    resumo: "Ao elevar o membro pelo hálux, o joelho com lesão posterolateral cai em hiperextensão, varo e rotação externa.",
    tecnica:
      "Decúbito dorsal, relaxado, pernas estendidas. O examinador segura os dois hálux e eleva os membros cerca de 30 cm da maca, comparando os joelhos (Fig. A). Variante de Hughston: segurar o calcanhar a 30° de flexão e estender lentamente o joelho com a outra mão na face posterolateral, sentindo hiperextensão e rotação externa (Fig. B).",
    positivo:
      "O joelho lesado cai em recurvato e varo (tuberosidade tibial roda para fora) em relação ao lado sadio. Sugere lesão complexa do canto posterolateral (LCL, poplíteo, ligamento arqueado), frequentemente com LCP.",
    negativo: "Grau de hiperextensão simétrico.",
    alerta:
      "O paciente costuma ter marcha em recurvato-varo (thrust em varo) e incapacidade importante; procure os outros sinais de instabilidade posterolateral e examine o n. fibular comum.",
    acuracia:
      "Estudos de baixa qualidade; o valor do teste positivo precisa de confirmação (COOK p. 457). Sem números confiáveis nas fontes.",
    figs: [
      { ref: "REIDER p. 245", rotulo: "A" },
      { ref: "CLINTEST p. 276", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 236-237 (Fig. 6-61)" },
      { f: "CLINTEST", ref: "cap. 6, p. 259 (Fig. 6.59)" },
      { f: "COOK", ref: "cap. 13, p. 457" },
    ],
  },
  {
    id: "ef-joelho-reverse-pivot-shift",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Pivot shift reverso (Jakob)",
    resumo: "Redução súbita do platô lateral posteriorizado ao estender o joelho com valgo e rotação externa — instabilidade rotatória posterolateral.",
    tecnica:
      "Decúbito dorsal, relaxado. O examinador apoia o pé do paciente, em rotação externa, contra o próprio corpo e flete o joelho a 70–80° (Fig. A, quadro A). Deixa o joelho estender-se com o peso da perna, aplicando carga axial e valgo pelo pé (crista ilíaca do examinador como fulcro) (Fig. A, quadro B). Versão de Jakob, mesmo princípio: Fig. B.",
    positivo:
      "Perto de 20° de flexão, o platô lateral passa de subluxado posterior e em rotação externa para reduzido, com salto perceptível. Sugere instabilidade rotatória posterolateral.",
    negativo: "Extensão suave, sem salto.",
    alerta:
      "Alguns joelhos frouxos normais apresentam pivot reverso leve — compare com o lado sadio e só valorize se assimétrico. Pode ser feito no sentido inverso (da extensão para a flexão).",
    acuracia: "Achado ocasional na lesão isolada do LCP; dados de estudos de qualidade moderada (COOK p. 454-455). Sem números legíveis nas fontes.",
    figs: [
      { ref: "REIDER p. 246", rotulo: "A" },
      { ref: "CLINTEST p. 272", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 237 (Fig. 6-62)" },
      { f: "CLINTEST", ref: "cap. 6, p. 255 (Fig. 6.54; Fig. B — versão de Jakob)" },
      { f: "COOK", ref: "cap. 13, p. 454-455" },
    ],
  },

  // ──────────────────────────────── PATELOFEMORAL ────────────────────────────────
  {
    id: "ef-joelho-grinding-passivo",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Compressão patelar passiva (grind passivo)",
    resumo: "Pesquisa crepitação da articulação patelofemoral comprimindo a patela durante a flexão passiva.",
    tecnica:
      "Decúbito dorsal, relaxado. Com a palma de uma mão, o examinador comprime levemente a patela contra a tróclea enquanto flexiona e estende passivamente o joelho com a outra (Fig. A).",
    positivo:
      "Atrito/crepitação transmitido pela patela — irregularidade condral da patela ou da tróclea. O ângulo em que aparece orienta a localização: perto da extensão = polo inferior da patela/tróclea proximal; em flexão maior = patela proximal/tróclea distal.",
    negativo: "Deslizamento liso, sem crepitação.",
    alerta: "Use pressão leve: comprimir forte dói até em joelho normal e tira a especificidade.",
    acuracia: "Sem dados específicos para a versão passiva; ver Clarke (ef-joelho-clarke) para a acurácia da compressão patelar.",
    figs: [{ ref: "REIDER p. 246", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 237-238 (Fig. 6-63)" }],
  },
  {
    id: "ef-joelho-grinding-ativo",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Crepitação patelar ativa (grind ativo)",
    resumo: "O paciente estende o joelho contra a mão apoiada na patela; ele próprio controla a carga.",
    tecnica:
      "Paciente sentado na borda da maca, joelho fletido. O examinador apoia suavemente a mão sobre a patela e pede extensão ativa completa, sentindo a crepitação ao longo do arco (Fig. A).",
    positivo: "Atrito/crepitação palpável durante a extensão ativa. Sugere lesão condral patelofemoral.",
    negativo: "Arco liso.",
    alerta: "Preferível à versão passiva no uso rotineiro: o paciente gradua a compressão pela contração e pode parar se doer. Crepitação indolor e simétrica é frequente e tem pouco significado.",
    figs: [{ ref: "REIDER p. 246", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 238 (Fig. 6-64)" }],
  },
  {
    id: "ef-joelho-step-up-down",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Subir e descer degrau (step-up/step-down)",
    resumo: "Carga funcional que revela crepitação e dor patelofemoral não evidentes nos testes em repouso.",
    tecnica:
      "O paciente sobe num banco baixo como num degrau e desce de volta, enquanto o examinador apoia levemente a mão sobre a patela (Fig. A).",
    positivo: "Crepitação palpável (às vezes audível) e/ou dor anterior na subida ou na descida. Sugere lesão condral patelofemoral significativa.",
    negativo: "Movimento indolor e sem crepitação.",
    alerta: "Observe também o controle do quadril e do valgo dinâmico na descida — queda da pelve e valgo excessivo acompanham a dor patelofemoral.",
    figs: [{ ref: "REIDER p. 247", rotulo: "A" }],
    fontes: [{ f: "REIDER", ref: "cap. 6, p. 238-239 (Fig. 6-65)" }],
  },
  {
    id: "ef-joelho-glide-patelar",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Deslizamento (glide) patelar passivo",
    resumo: "Mede a mobilidade medial e lateral da patela, em centímetros ou em quadrantes.",
    tecnica:
      "Decúbito dorsal, joelho estendido (alguns autores preferem leve flexão) e quadríceps relaxado. O examinador desloca a patela lateralmente (Fig. A, quadros A posição inicial e B deslocada) e depois medialmente (Fig. A, quadros C e D), estimando a excursão em relação ao fêmur distal.",
    positivo:
      "Glide lateral muito reduzido (bem menos que a média de cerca de 1 cm) sugere síndrome da hiperpressão lateral (retináculo lateral tenso). Glide lateral aumentado identifica o paciente em risco de instabilidade patelar.",
    negativo: "Excursão simétrica, próxima de 1 cm para cada lado.",
    alerta: "A amplitude normal varia muito: compare sempre com o outro joelho. Glide alterado indica risco, não diagnóstico.",
    acuracia:
      "Mobilidade medial-lateral para síndrome da dor patelofemoral: sens. 0,54; esp. 0,69; LR+ 1,8; LR− 0,70; κ interexaminador 0,59 (NETTEREX p. 364).",
    figs: [{ ref: "REIDER p. 248", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 239 (Fig. 6-67)" },
      { f: "NETTEREX", ref: "cap. 7, p. 364" },
    ],
  },
  {
    id: "ef-joelho-apreensao-patelar",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Apreensão patelar (Fairbank)",
    resumo: "Simula, de forma controlada, um episódio de luxação lateral da patela.",
    tecnica:
      "Decúbito dorsal, relaxado. O examinador segura o tornozelo e abduz o membro para que o joelho possa fletir pela borda da maca. Com o polegar (ou os dois polegares na borda medial), empurra a patela o máximo possível para lateral (Fig. A, quadro A) e então flexiona lentamente o joelho (Fig. A, quadro B). Na forma estática, mantém o joelho em 20–30° de flexão e aplica a força lateral (Fig. B).",
    positivo:
      "Apreensão: expressão verbal de medo, contração reflexa do quadríceps que impede a flexão ou o paciente segura a mão do examinador. Indica instabilidade patelar sintomática (subluxação/luxação recidivante).",
    negativo: "Patela deslocada lateralmente sem apreensão nem dor.",
    alerta: "Faça devagar e pare assim que surgir a resposta — o objetivo é provocar a apreensão, não luxar a patela.",
    acuracia:
      "Forma estática (Nunes 2013): sens. 0,15; esp. 0,89; LR+ 1,3; LR− 1,0 (SHULTZ p. 511). Mais específico que sensível — positivo ajuda a confirmar (COOK p. 469). A forma dinâmica tem acurácia muito superior (ver ef-joelho-apreensao-patelar-dinamica).",
    figs: [
      { ref: "REIDER p. 248", rotulo: "A" },
      { ref: "CLINTEST p. 226", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 239-240 (Fig. 6-68)" },
      { f: "CLINTEST", ref: "cap. 6, p. 208 (Fig. 6.10; Fig. B — forma estática)" },
      { f: "SHULTZ", ref: "cap. 17, p. 511" },
      { f: "COOK", ref: "cap. 13, p. 469" },
    ],
  },

  // ───────────────────────────────── MENISCO ─────────────────────────────────
  {
    id: "ef-joelho-childress",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Childress (marcha de pato / duck walk)",
    resumo: "Carga em agachamento profundo sobre os cornos posteriores dos meniscos.",
    tecnica:
      "O paciente caminha em agachamento profundo (Fig. A). A cada passo, quando o membro contralateral sai do chão, todo o peso comprime o joelho que fica em flexão máxima. Fase de agachamento: Fig. B.",
    positivo: "Dor localizada na interlinha (medial ou lateral) do joelho apoiado, às vezes com estalido ou incapacidade de completar o agachamento. Sugere lesão do corno posterior do menisco.",
    negativo: "Agachamento e marcha sem dor na interlinha.",
    alerta:
      "A localização da dor decide: retropatelar = patelofemoral; fossa poplítea = derrame/cisto; só dor na interlinha sugere menisco. Evite em idosos, artrose avançada ou dor intensa.",
    acuracia: "Na revisão de COOK, dor ao agachar ou na marcha de pato não discrimina lesão meniscal (COOK p. 440).",
    figs: [
      { ref: "REIDER p. 249", rotulo: "A" },
      { ref: "CLINTEST p. 244", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 240-241 (Fig. 6-69)" },
      { f: "CLINTEST", ref: "cap. 6, p. 226 (Fig. 6.28; Fig. B)" },
      { f: "COOK", ref: "cap. 13, p. 440" },
    ],
  },
  {
    id: "ef-joelho-mcmurray",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "McMurray",
    resumo: "Rotação da tíbia em flexão máxima seguida de extensão, para prender o fragmento meniscal entre fêmur e tíbia.",
    tecnica:
      "Decúbito dorsal, joelho em flexão máxima. Menisco medial: segure o calcanhar, rode a tíbia externamente e aplique varo (comprime o compartimento medial) (Fig. A, quadro A); estenda passivamente o joelho até cerca de 90° palpando a interlinha medial (Fig. A, quadro B). Menisco lateral: rotação interna + valgo em hiperflexão (Fig. A, quadro C) e extensão (Fig. A, quadro D), palpando a interlinha lateral. Esquema da rotação interna e externa da tíbia: Fig. B.",
    positivo:
      "Dor na interlinha correspondente, com ou sem estalido (clique) palpável, ao estender a partir da posição rodada. Sugere lesão do menisco daquele lado. O clique verdadeiro é raro, sobretudo no teste lateral.",
    negativo: "Extensão indolor, sem clique na interlinha.",
    alerta:
      "Dor sem clique é comum e já pode indicar lesão; artrose também provoca dor — o teste não é totalmente específico. Combine com a sensibilidade da interlinha (ef-joelho-palpacao-interlinha).",
    acuracia:
      "Metanálise 2010 (13 estudos): sens. 0,51; esp. 0,78; LR+ 2,3; LR− 0,63. Metanálise 2007: sens. 0,71; esp. 0,71; LR+ 2,5; LR− 0,41. Konan (109 pacientes): menisco medial sens. 0,50; esp. 0,77. Confiabilidade interexaminador κ = 0,16 em artrose. Associado à dor na interlinha (ambos positivos): menisco medial sens. 0,91; esp. 0,91; LR+ 10,1; LR− 0,10; lateral sens. 0,75; esp. 0,99; LR+ 75 (NETTEREX p. 377 e 384).",
    figs: [
      { ref: "REIDER p. 249", rotulo: "A" },
      { ref: "NETTEREX p. 377", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 241-242 (Fig. 6-70)" },
      { f: "NETTEREX", ref: "cap. 7, p. 377 e 384 (Fig. B: rotação interna e externa)" },
    ],
  },
  {
    id: "ef-joelho-apley",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Apley (distração e compressão)",
    resumo: "Em decúbito ventral, compara a dor à rotação com tração (ligamentos) e com compressão (menisco).",
    tecnica:
      "Decúbito ventral, joelho a 90°. O examinador estabiliza a coxa do paciente com o próprio joelho. 1) Distração: traciona o pé para cima e roda a tíbia interna e externamente (Fig. A, quadros A e B). 2) Compressão: empurra o pé para baixo, carregando o joelho, e repete as rotações (Fig. A, quadros C e D; esquema da compressão na Fig. B).",
    positivo:
      "Dor na compressão e não na distração. Dor na interlinha medial (em geral com rotação externa) = menisco medial; na lateral (em geral com rotação interna) = menisco lateral. Dor na distração sugere lesão capsuloligamentar.",
    negativo: "Rotações indolores nas duas fases.",
    alerta: "Se a distração já dói, o teste deixa de ser confiável para menisco — interrompa (embora ainda possa haver lesão meniscal).",
    acuracia:
      "Metanálise 2010 (7 estudos): sens. 0,38; esp. 0,84; LR+ 2,4; LR− 0,73. Metanálise 2008 (qualidade ajustada): sens. 0,22; esp. 0,88. Metanálise 2007: sens. 0,61; esp. 0,70; LR+ 2,0; LR− 0,56 (NETTEREX p. 378). Pouco sensível — negativo não exclui.",
    figs: [
      { ref: "REIDER p. 250", rotulo: "A" },
      { ref: "NETTEREX p. 378", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 242 (Fig. 6-71)" },
      { f: "NETTEREX", ref: "cap. 7, p. 378 (Fig. B)" },
    ],
  },
  {
    id: "ef-joelho-extensao-passiva",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Extensão passiva forçada (bounce home)",
    resumo: "Leva o joelho ao fim da extensão para revelar bloqueio mecânico por alça de balde deslocada.",
    tecnica:
      "O paciente estende ativamente o joelho ao máximo; o examinador então completa a extensão passivamente, com leve pressão (Fig. A). Variante bounce home: segurando o calcanhar com o joelho fletido, deixe o joelho cair em extensão e observe se “quica” até o fim.",
    positivo:
      "Dor aguda e localizada na junção côndilo femoral medial–platô tibial medial, ou bloqueio elástico da extensão: sugere ruptura em alça de balde do menisco medial deslocada (no lateral a dor é menos localizada).",
    negativo: "Extensão completa, indolor e simétrica.",
    alerta:
      "Qualifique a dor: central e profunda sugere coto de LCA roto bloqueando a extensão (lesão de ciclope); difusa sugere derrame ou espasmo de isquiotibiais.",
    acuracia:
      "Dor ou bloqueio na extensão não parecem indicar lesão meniscal; não há dados específicos do bounce home (COOK p. 439). Para LCA, o teste de perda de extensão tem bom desempenho (ver ef-joelho-perda-extensao).",
    figs: [{ ref: "REIDER p. 251", rotulo: "A" }],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 243 (Fig. 6-72)" },
      { f: "COOK", ref: "cap. 13, p. 439" },
    ],
  },

  // ──────────────────────────────── OSTEOCONDRAL ────────────────────────────────
  {
    id: "ef-joelho-wilson",
    regiao: "joelho",
    grupo: "Osteocondral",
    nome: "Wilson (osteocondrite dissecante do côndilo medial)",
    resumo: "A rotação interna da tíbia na extensão faz a eminência tibial/LCA tocar a lesão clássica na face lateral do côndilo femoral medial.",
    tecnica:
      "Paciente sentado ou em decúbito dorsal, joelho fletido a 90°. O examinador roda a tíbia internamente (Fig. A, quadro A) e estende o joelho mantendo a rotação (Fig. A, quadro B; mesma sequência na Fig. B). Se doer, desfaz a rotação interna e observa o alívio.",
    positivo: "Dor anterior no joelho ao chegar à extensão com a tíbia em rotação interna, que diminui quando a rotação interna é desfeita. Sugere osteocondrite dissecante na face lateral do côndilo femoral medial.",
    negativo: "Extensão indolor nas duas rotações.",
    alerta: "Sensibilidade baixa; pouco usado hoje. Teste negativo não exclui — na suspeita, radiografia com incidência do túnel (intercondilar).",
    acuracia: "Sem dados de acurácia nas fontes (SHULTZ p. 516: sens./esp. não disponíveis).",
    figs: [
      { ref: "REIDER p. 251", rotulo: "A" },
      { ref: "CLINTEST p. 247", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 243-244 (Fig. 6-73)" },
      { f: "CLINTEST", ref: "cap. 6, p. 230 (Fig. 6.31; Fig. B)" },
      { f: "SHULTZ", ref: "cap. 17, p. 516" },
    ],
  },

  // ─────────────────────────────── TESTES ACRESCENTADOS ───────────────────────────────
  {
    id: "ef-joelho-palpacao-interlinha",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Dor à palpação da interlinha articular",
    resumo: "Achado isolado mais útil na suspeita de lesão meniscal; base sobre a qual se somam os testes provocativos.",
    tecnica:
      "Paciente sentado ou em decúbito dorsal, joelho a 90° — a flexão faz o fêmur rolar para trás e expõe a interlinha anterior. Com a ponta do indicador, localize a interlinha medial junto ao tendão patelar e pressione repetidamente, avançando para trás ao redor do joelho (Fig. A). Repita na interlinha lateral (Fig. B), lembrando que o LCL e o tendão do poplíteo cruzam a parte posterolateral.",
    positivo:
      "Dor reproduzida no terço médio a posterior da interlinha: altamente sugestiva de lesão do compartimento (menisco ou artrose). Tumefação firme na interlinha posterolateral sugere cisto meniscal.",
    negativo: "Palpação indolor em toda a interlinha.",
    alerta:
      "Dor só na interlinha anterior é inespecífica — exceto no joelho bloqueado por alça de balde, em que a dor anteromedial é típica. A dor na inserção do LCM ou na pata de ganso pode ser confundida com a interlinha medial.",
    acuracia:
      "Metanálise 2010 (13 estudos): sens. 0,64; esp. 0,61; LR+ 1,6; LR− 0,59. Metanálise 2008 (qualidade ajustada): sens. 0,76; esp. 0,77; LR+ 3,3; LR− 0,31. Konan (109 pacientes, artroscopia): medial sens. 0,83; esp. 0,76; LR+ 3,5; LR− 0,22; lateral sens. 0,68; esp. 0,97; LR+ 22,7; LR− 0,33. Concordância interexaminador fraca (κ 0,10–0,48) (NETTEREX p. 367-368).",
    figs: [
      { ref: "REIDER p. 229", rotulo: "A" },
      { ref: "REIDER p. 231", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 221-223 (Figs. 6-32 e 6-35)" },
      { f: "NETTEREX", ref: "cap. 7, p. 367-368" },
    ],
  },
  {
    id: "ef-joelho-thessaly",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Thessaly (a 20° de flexão)",
    resumo: "Rotação do corpo em apoio monopodal com o joelho levemente fletido: carga axial dinâmica sobre os meniscos.",
    tecnica:
      "O paciente fica em apoio só no membro examinado, segurando as mãos do examinador para equilíbrio, com o joelho fletido a 5° e depois a 20° (Fig. A). Roda o corpo (e o joelho) interna e externamente três vezes para cada lado. Teste primeiro o joelho sadio, para o paciente aprender a manobra.",
    positivo: "Dor na interlinha medial ou lateral, sensação de travamento ou de prender. Sugere lesão meniscal; a versão a 20° é a mais acurada.",
    negativo: "Rotações sem dor na interlinha e sem travamento.",
    alerta:
      "O estudo original (Karachalios) usou desenho caso-controle e RM como referência, o que superestima a acurácia; estudo posterior com desenho melhor encontrou valores bem menores (COOK p. 431). Evite em joelho agudo, instável ou muito doloroso.",
    acuracia:
      "Estudo original (213 pacientes + 197 voluntários, RM), a 20°: menisco medial sens. 0,89; esp. 0,97; LR+ 29,7; LR− 0,11; lateral sens. 0,92; esp. 0,96; LR+ 23,0; LR− 0,08. A 5°: medial 0,66/0,96; lateral 0,81/0,91. Konan (109 pacientes, artroscopia), a 20°: medial sens. 0,59; esp. 0,67; LR+ 1,79; LR− 0,61; lateral sens. 0,31; esp. 0,95; LR+ 6,2; LR− 0,73. Dor na interlinha + Thessaly a 20°: medial sens. 0,93; esp. 0,92; LR+ 11,6; LR− 0,08 (NETTEREX p. 380-381 e 384).",
    figs: [{ ref: "NETTEREX p. 380", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 7, p. 380-381 e 384" },
      { f: "COOK", ref: "cap. 13, p. 431-432" },
    ],
  },
  {
    id: "ef-joelho-ege",
    regiao: "joelho",
    grupo: "Menisco",
    nome: "Ege (agachamento com rotação)",
    resumo: "Agachamento com os pés em rotação máxima — versão em carga do McMurray.",
    tecnica:
      "Em pé, pés afastados 30–40 cm e joelhos estendidos. Menisco medial: pés em rotação externa máxima; o paciente agacha lentamente até o máximo e levanta (Fig. A). Menisco lateral: pés em rotação interna máxima e o mesmo agachamento.",
    positivo: "Dor e/ou clique na interlinha correspondente durante o agachamento — em geral perto da flexão máxima.",
    negativo: "Agachamento completo sem dor ou clique na interlinha.",
    alerta: "Exige agachamento completo: inviável em artrose avançada, dor patelofemoral importante ou joelho agudo. A rotação interna máxima limita bastante o agachamento mesmo em joelhos normais.",
    acuracia:
      "150 pacientes consecutivos (artroscopia): menisco medial sens. 0,67; esp. 0,81; LR+ 3,5; LR− 0,41; lateral sens. 0,64; esp. 0,90; LR+ 6,4; LR− 0,40 (NETTEREX p. 379; COOK p. 433). Estudo único; precisa de confirmação.",
    figs: [{ ref: "NETTEREX p. 379", rotulo: "A" }],
    fontes: [
      { f: "NETTEREX", ref: "cap. 7, p. 379" },
      { f: "COOK", ref: "cap. 13, p. 433" },
    ],
  },
  {
    id: "ef-joelho-perda-extensao",
    regiao: "joelho",
    grupo: "LCA e instabilidade anterolateral",
    nome: "Perda de extensão (distância calcanhar-maca)",
    resumo: "Déficit de extensão passiva comparado ao lado sadio, medido pela altura do calcanhar; útil no joelho agudo, quando Lachman e pivot são difíceis.",
    tecnica:
      "Decúbito dorsal, patela voltada para cima. Um examinador estabiliza a coxa e leva o joelho à extensão passiva máxima; um segundo mede a distância entre o calcanhar e a maca (Fig. A). Compare com o lado sadio.",
    positivo: "O joelho acometido estende menos que o sadio (calcanhar mais alto). No contexto de trauma, sugere ruptura do LCA (coto interposto, derrame, lesão associada).",
    negativo: "Extensão simétrica.",
    alerta: "Não é específico do LCA: alça de balde, corpo livre, derrame volumoso e dor também tiram a extensão. Diferencie pelo tipo de dor (ver ef-joelho-extensao-passiva) e pelo prone hanging test (desnível dos calcanhares em decúbito ventral).",
    acuracia: "196 pacientes com patologia unilateral (RM ou cirurgia): sens. 0,78; esp. 0,95; LR+ 15,6; LR− 0,23 (NETTEREX p. 375).",
    figs: [{ ref: "NETTEREX p. 375", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 7, p. 375" }],
  },
  {
    id: "ef-joelho-afundamento-posterior",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Afundamento posterior (sag sign / sinal da gravidade)",
    resumo: "Inspeção do degrau tibial anterior com o joelho fletido: primeiro passo antes de qualquer gaveta.",
    tecnica:
      "Decúbito dorsal, quadril a 45° e joelho a 90–110°, pé apoiado e quadríceps totalmente relaxado. O examinador olha os dois joelhos de perfil, na altura deles, sem aplicar força (Fig. A). Variante: quadris e joelhos a 90° com as pernas sustentadas pelos calcanhares (Fig. B), que acentua o efeito da gravidade (ver também ef-joelho-godfrey).",
    positivo: "A tíbia do lado lesado “afunda” em relação ao fêmur: tuberosidade tibial menos saliente, degrau anterior apagado. Indica lesão do LCP (pode haver também cápsula posterior e complexo arqueado).",
    negativo: "Perfis simétricos, degrau tibial anterior preservado.",
    alerta:
      "Se não perceber o afundamento antes de fazer a gaveta anterior, uma tíbia posteriorizada que volta à posição neutra é lida como “gaveta anterior positiva” — erro clássico que leva a diagnosticar LCA em vez de LCP.",
    acuracia: "Útil como triagem quando negativo (alta sensibilidade relatada), mas dependente do examinador e menos confiável em lesões multiligamentares (COOK p. 453). SHULTZ (p. 495) não traz sens./esp. para esta manobra.",
    figs: [
      { ref: "SHULTZ p. 495", rotulo: "A" },
      { ref: "CLINTEST p. 275", rotulo: "B" },
    ],
    fontes: [
      { f: "SHULTZ", ref: "cap. 17, p. 495" },
      { f: "CLINTEST", ref: "cap. 6, p. 258 (Fig. 6.58)" },
      { f: "COOK", ref: "cap. 13, p. 453" },
    ],
  },
  {
    id: "ef-joelho-gaveta-posterolateral",
    regiao: "joelho",
    grupo: "LCP e canto posterolateral",
    nome: "Gaveta posterolateral (Hughston)",
    resumo: "Gaveta posterior feita em rotação neutra, externa e interna para detectar a rotação posterolateral do platô lateral.",
    tecnica:
      "Decúbito dorsal, quadril a 45° e joelho a 90°, pé fixo. Faça a gaveta posterior com a tíbia em rotação neutra, em 15° de rotação externa e em 15° de rotação interna, observando os dois platôs.",
    positivo:
      "Na fase de empurrar, o platô tibial lateral recua mais que o medial (rotação posterolateral), sobretudo em rotação externa. Sugere instabilidade rotatória posterolateral.",
    negativo: "Os dois platôs recuam igualmente e de forma simétrica ao lado sadio.",
    alerta:
      "Em rotação interna as fibras íntegras do LCP se tensionam: qualquer translação posterior nessa posição indica lesão do LCP. Com o LCP roto, a rotação posterolateral pura pode não aparecer, porque some o pivô central.",
    acuracia: "Sem dados de acurácia ou confiabilidade nas modificações descritas (COOK p. 463).",
    fontes: [{ f: "COOK", ref: "cap. 13, p. 463" }],
  },
  {
    id: "ef-joelho-apreensao-patelar-dinamica",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Apreensão patelar dinâmica (moving patellar apprehension test)",
    resumo: "Apreensão provocada com a patela lateralizada durante o arco de flexão e desaparecida com a patela medializada; muito mais acurada que a forma estática.",
    tecnica:
      "Decúbito dorsal, tornozelo para fora da maca, joelho estendido. 1) Segure a patela deslocada lateralmente e flexione o joelho até 90° e volte à extensão (Fig. A). 2) Repita com a patela deslocada medialmente.",
    positivo: "Apreensão e/ou contração do quadríceps na fase com deslize lateral e ausência de apreensão na fase com deslize medial. Indica instabilidade lateral da patela.",
    negativo: "Nenhuma apreensão em nenhuma das fases.",
    alerta: "A segunda fase (medial) funciona como controle e alívio — se também provoca apreensão, pense em ansiedade, dor anterior inespecífica ou instabilidade medial (rara, quase sempre pós-operatória).",
    acuracia: "51 pacientes operados com suspeita de instabilidade (referência: luxação sob anestesia): sens. 1,0; esp. 0,88; LR+ 8,3; LR− 0,00 (NETTEREX p. 382). Estudo pequeno.",
    figs: [{ ref: "NETTEREX p. 382", rotulo: "A" }],
    fontes: [{ f: "NETTEREX", ref: "cap. 7, p. 382" }],
  },
  {
    id: "ef-joelho-sinal-j",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Sinal do J (trajeto patelar dinâmico)",
    resumo: "Observação da trajetória da patela na extensão ativa: desvio lateral brusco no fim da extensão desenha um “J” invertido.",
    tecnica:
      "Paciente sentado na borda da maca. Pede-se extensão ativa de 90° até a extensão completa enquanto o examinador observa a patela de frente; apoiar levemente polegar e indicador de cada lado da patela ajuda a acompanhar o trajeto (Fig. A). Compare com o lado oposto.",
    positivo:
      "Na extensão terminal a patela sai da tróclea e desvia lateralmente (com inclinação) de forma abrupta, desenhando um J invertido (Fig. B). Indica predomínio das forças laterais (VMO insuficiente, retináculo lateral tenso, displasia troclear, patela alta) e risco de instabilidade patelar; no extremo, luxação habitual a cada extensão.",
    negativo: "A patela sobe em linha reta e só desvia/inclina discretamente no fim da extensão — padrão normal.",
    alerta: "Um pequeno desvio lateral terminal é fisiológico; só o desvio marcado e assimétrico tem significado. Correlacione com glide patelar, apreensão e imagem (altura patelar, TA-GT, displasia troclear).",
    acuracia: "Sem dados de acurácia nas fontes consultadas.",
    figs: [
      { ref: "REIDER p. 247", rotulo: "A" },
      { ref: "EXAMDIAG p. 194", rotulo: "B" },
    ],
    fontes: [
      { f: "REIDER", ref: "cap. 6, p. 239 (Fig. 6-66)" },
      { f: "EXAMDIAG", ref: "cap. 5, p. 194 do PDF (Figs. 5.8 e 5.9)" },
    ],
  },
  {
    id: "ef-joelho-clarke",
    regiao: "joelho",
    grupo: "Patelofemoral",
    nome: "Clarke (sinal de Zohlen / compressão suprapatelar)",
    resumo: "Contração do quadríceps contra a patela empurrada distalmente; provoca dor patelofemoral, mas com baixa acurácia.",
    tecnica:
      "Decúbito dorsal, joelho estendido e relaxado (ou sobre um apoio). O examinador apoia a borda da mão (espaço entre polegar e indicador) logo acima do polo superior da patela e a empurra distalmente; então pede contração do quadríceps (Fig. A).",
    positivo: "Dor retropatelar com a contração, reproduzindo a queixa. Sugere condropatia/dor patelofemoral.",
    negativo: "Contração indolor.",
    alerta: "Feito com força, é positivo em quase todos — use pressão moderada e compare com o outro lado. Não use isoladamente para diagnosticar condromalácia.",
    acuracia:
      "Faixa de estudos (Doberstein, Elton, Nijs, Niskanen): sens. 0,29–0,49; esp. 0,67–0,95; LR+ 0,90–7,40; LR− 0,70–1,10 (SHULTZ p. 514). Pouco útil para diagnosticar patologia patelofemoral; estudos de baixa qualidade (COOK p. 474).",
    figs: [{ ref: "CLINTEST p. 224", rotulo: "A" }],
    fontes: [
      { f: "CLINTEST", ref: "cap. 6, p. 206 (Fig. 6.7)" },
      { f: "SHULTZ", ref: "cap. 17, p. 514" },
      { f: "COOK", ref: "cap. 13, p. 474" },
    ],
  },
  {
    id: "ef-joelho-noble",
    regiao: "joelho",
    grupo: "Banda iliotibial",
    nome: "Noble (compressão da banda iliotibial)",
    resumo: "Compressão da banda iliotibial sobre o epicôndilo lateral durante a extensão; reproduz a dor da síndrome do atrito da banda iliotibial.",
    tecnica:
      "Decúbito dorsal, quadril fletido ao menos 45° e joelho a 90°. O examinador controla a perna pelo pé e comprime com o polegar a banda iliotibial logo acima do epicôndilo femoral lateral — o ponto de maior dor à palpação (Fig. A) — enquanto o joelho é estendido passiva ou ativamente.",
    positivo: "Dor no epicôndilo lateral por volta de 30° antes da extensão completa, quando a banda passa sobre o côndilo. Sugere síndrome do atrito da banda iliotibial.",
    negativo: "Extensão indolor sob compressão.",
    alerta: "Diferencie de lesão do menisco lateral (dor na interlinha, abaixo do epicôndilo), tendinopatia do bíceps femoral (cabeça da fíbula) e do poplíteo. Avalie a tensão da banda pelo teste de Ober (quadril).",
    acuracia: "Sem dados de acurácia (SHULTZ p. 508: sens./esp. não disponíveis).",
    figs: [{ ref: "REIDER p. 231", rotulo: "A" }],
    fontes: [
      { f: "SHULTZ", ref: "cap. 17, p. 508" },
      { f: "REIDER", ref: "cap. 6, p. 223 (Fig. 6-36A)" },
    ],
  },
  {
    id: "ef-joelho-renne",
    regiao: "joelho",
    grupo: "Banda iliotibial",
    nome: "Renne (agachamento monopodal)",
    resumo: "Versão em carga da compressão da banda iliotibial: dor lateral ao agachar sobre o membro acometido.",
    tecnica:
      "Em pé, apoio só no membro examinado. O paciente flexiona o joelho lentamente (meio agachamento), enquanto o examinador palpa a banda iliotibial sobre o epicôndilo femoral lateral.",
    positivo: "Dor (às vezes com rangido) sobre o epicôndilo lateral ao passar pela faixa de cerca de 30° de flexão, onde a banda cruza o côndilo. Sugere síndrome do atrito da banda iliotibial.",
    negativo: "Agachamento monopodal indolor na face lateral.",
    alerta: "Teste clássico (Renne, 1975) sem descrição detalhada nem estudo de acurácia nas fontes desta aba; o ângulo citado refere-se ao ponto de atrito descrito para a síndrome (SHULTZ p. 508). Confirme com Noble e palpação.",
    fontes: [
      { f: "SHULTZ", ref: "cap. 17, p. 508 (fisiopatologia do atrito a cerca de 30°)" },
      { f: "REIDER", ref: "cap. 6, p. 223" },
    ],
  },
];
