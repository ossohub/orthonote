import type { TemaRegiao } from "../types";

// Aba TRAUMA do joelho — fraturas, luxações, aparelho extensor, pediátrico e partes moles.
// Texto em palavras próprias; números apenas quando presentes na fonte citada.

export const JOELHO_TRAUMA: TemaRegiao[] = [
  // ───────────────────────────── 1. FÊMUR DISTAL ─────────────────────────────
  {
    id: "j-fx-femur-distal",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Fraturas",
    titulo: "Fraturas do fêmur distal",
    resumo:
      "Distribuição bimodal: jovem com alta energia e idoso osteopênico com queda da própria altura, este com morbimortalidade semelhante à da fratura do colo do fêmur. Quase todas são cirúrgicas; placa bloqueada lateral e haste retrógrada longa são os cavalos de batalha. O erro mais comum não é a falta de consolidação, e sim o mau alinhamento (valgo, varo, recurvato e rotação) criado na mesa.",
    tags: ["fêmur distal", "supracondiliana", "AO/OTA 33", "Hoffa", "placa bloqueada", "haste retrógrada", "pseudartrose"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Bimodal: homem jovem (acidente de trânsito, queda de altura, atropelamento) e mulher idosa com osso osteoporótico (queda da própria altura, torção).",
          "No idoso, impacto comparável ao da fratura do colo do fêmur: mortalidade de 18% em 1 ano e de 48,8% em 5 anos; em uma série, só 18% voltaram a andar sem auxílio e 23% ficaram restritos ao domicílio (INSALL cap. 108).",
          "Lesões ligamentares e intra-articulares do joelho acompanham 20% a 70% das fraturas femorais ipsilaterais (exame ou RM) — reexaminar o joelho após a fixação.",
          "Grupos especiais: paraplégicos/tetraplégicos (osso osteopênico, contraturas, quedas da cadeira), fraturas periprotéticas e interprotéticas (ver tema próprio).",
        ],
      },
      {
        t: "Anatomia aplicada",
        itens: [
          "Corte axial trapezoidal: a parede medial inclina-se mais (cerca de 25°) que a lateral; um parafuso que parece contido na AP pode estar saliente medialmente — checar com incidências oblíquas/axiais.",
          "A diáfise apoia-se nos dois terços anteriores dos côndilos; ângulo anatômico em valgo de cerca de 9° entre diáfise e linha articular.",
          "Cápsula sobe mais de 2 cm acima do polo superior da patela: traço supracondiliano alto ainda pode comunicar com a articulação.",
          "Artéria femoral cruza do compartimento anterior para o posterior pelo hiato dos adutores (cerca de quatro dedos acima do tubérculo adutor) — risco em fraturas de alta energia e em dissecção/placa medial.",
          "Gastrocnêmios inserem-se nos côndilos e puxam o fragmento distal para extensão (recurvato); adutores levam a varo.",
        ],
        figs: ["INSALL Fig. 108.1", "INSALL Fig. 108.2"],
      },
      {
        t: "Classificação",
        tabela: {
          cab: ["Tipo AO/OTA (33)", "Descrição", "Implicação prática"],
          linhas: [
            ["A — extra-articular", "Supracondiliana simples, em cunha ou cominutiva", "Haste retrógrada longa ou placa bloqueada; prioridade é eixo, comprimento e rotação, não redução anatômica"],
            ["B — articular parcial", "Unicondilar (sagital) ou coronal — fratura de Hoffa (B3)", "Redução anatômica e compressão interfragmentária; placa de suporte se instável"],
            ["C — articular completa", "Bicondilar, com ou sem cominuição metafisária/articular", "Reconstruir primeiro o bloco articular, depois uni-lo à diáfise (placa em ponte)"],
          ],
        },
        itens: [
          "Subgrupos refletem o grau de cominuição. Neer e Seinsheimer são classificações históricas.",
          "Hoffa (plano coronal): em 202 fraturas supra-intercondilianas, 38,1% tinham traço coronal; 76% eram unicondilares e, destas, 85% no côndilo lateral; foram 2,8 vezes mais frequentes nas fraturas expostas (Nork; INSALL cap. 108).",
        ],
        figs: ["INSALL Fig. 108.3"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "História: função e marcha prévias, comorbidades, energia do trauma — orientam conservador × cirúrgico e o implante.",
          "Exame: pele circunferencial (exposta?), quadríceps (laceração), estado neurovascular documentado. Derrame no joelho sugere traço intra-articular oculto, platô, patela ou lesão do LCA.",
          "Alta energia: medir o ITB mesmo com pulsos palpáveis. ITB menor que 0,9 associa-se a alta incidência de lesão arterial → angiografia e cirurgia vascular; acima de 0,9 dispensa intervenção vascular (INSALL cap. 108).",
          "RX: AP e perfil do joelho, fêmur inteiro e quadril (colo ipsilateral muda posicionamento e implante); radiografia sob tração ajuda a entender fragmentos.",
          "TC: indicada na cominuição articular e sempre que houver dúvida; os autores do INSALL a fazem rotineiramente antes da síntese definitiva — na série de Nork, dez traços coronais só foram vistos no intraoperatório, todos em pacientes sem TC.",
          "RM: o traço de Hoffa é frequentemente perdido na RX pela orientação coronal oblíqua; fraturas do platô associadas são comuns (MRIK).",
        ],
        figs: ["INSALL Fig. 108.4"],
      },
      {
        t: "Decisão terapêutica",
        itens: [
          "Conservador (órtese/gesso, sem carga): só para paciente acamado, sem condição clínica ou que recusa cirurgia, ou fratura sem desvio/incompleta de baixa energia — situações raras.",
          "Rigidez costuma tornar-se problema com mais de 6 semanas de imobilização (INSALL cap. 108).",
          "Cirúrgico para a grande maioria: redução articular anatômica, alinhamento diáfise-côndilos, fixação estável para ADM precoce e marcha.",
          "Fratura exposta: antibiótico e antitetânica, desbridamento e lavagem; estabilização temporária (fixador transarticular: dois pinos no fêmur e dois na tíbia, longe da zona da síntese definitiva) no politraumatizado ou quando a TC ainda não foi feita. O fêmur distal tem melhor cobertura que a tíbia: placa aguda é segura, salvo perda de partes moles ou contaminação grosseira.",
          "Não enxertar na fase aguda da fratura exposta; esferas de PMMA com antibiótico em alta energia com perda óssea reduzem espaço morto e facilitam o enxerto posterior.",
        ],
      },
      {
        t: "Princípios da fixação (placa ou haste)",
        itens: [
          "1) Redução articular anatômica com parafusos de compressão.",
          "2) Maximizar a fixação no fragmento distal.",
          "3) Alinhamento coronal (5° a 7° de valgo) e sagital (sem flexo/recurvato).",
          "4) Comprimento correto do membro.",
          "5) Rotação correta.",
          "6) Fixação proximal estável e equilibrada.",
          "7) Preservar a vascularização: sem desnudar periósteo e sem dissecção medial.",
        ],
      },
      {
        t: "Implantes e indicações",
        itens: [
          "Haste retrógrada (longa): fraturas extra-articulares com fragmento distal suficiente; ocasionalmente traço articular simples fixado antes com parafusos. Os autores do INSALL não têm indicação para haste retrógrada curta.",
          "Ponto de entrada: poucos milímetros medial ao centro da incisura na AP e, no perfil, na junção da linha de Blumensaat com a linha da incisura. Ponto central sem direcionar lateralmente → varo ao entrar no istmo. A haste não reduz a fratura: reduzir antes de fresar.",
          "Placa bloqueada lateral: padrão para fraturas articulares e cominutivas; parafusos distais formam 95° com a placa — devem ficar paralelos à linha articular e então a diáfise é trazida à placa. Gera menos força de inserção que a lâmina angulada (não desloca traço intercondiliano reduzido); quatro parafusos bloqueados distais equivalem à lâmina de 95°.",
          "Lâmina angulada/DCS: técnicas consagradas; o DCS é muito rígido e, mal posicionado, gera varo.",
          "Hoffa: parafusos sem cabeça de anterior para posterior; alternativa posterior→anterior ou placa de suporte posterior (mais dissecção e risco de neuropraxia).",
          "Dupla placa (lateral + medial) e cimento: descritos para osteopenia extrema, tumor e cominuição medial; o INSALL considera a necessidade praticamente eliminada com a placa bloqueada (ver divergências).",
          "Artroplastia: ATJ primária descrita para fratura simples em idoso com artrose prévia; substituição femoral distal como opção primária ou de salvamento em destruição óssea maciça com osteopenia grave.",
        ],
        figs: ["INSALL Fig. 108.6", "INSALL Fig. 108.7"],
      },
      {
        t: "Técnica: redução e armadilhas",
        itens: [
          "Coxim sob a fratura e leve flexão relaxam o gastrocnêmio e corrigem a hiperextensão (recurvato) do fragmento distal.",
          "Fixe a placa provisoriamente nas duas extremidades antes dos parafusos definitivos: placa fixada distalmente com mínima angulação no perfil cria flexo ou recurvato crescente à medida que se vai proximalmente.",
          "Truque do INSALL: um único parafuso bloqueado distal sem assentar a cabeça (permite girar a placa) → restaurar comprimento (tração ou distrator femoral) → fixar a placa na diáfise → assentar e travar o parafuso distal. Se precisar corrigir, remove-se um parafuso só.",
          "Na placa percutânea, o desvio típico é o valgo do fragmento distal; com haste, o varo. O guia de pontaria pode esconder o perfil na fluoroscopia — confira o sagital sem ele.",
          "Rotação: compare com o lado sadio antes de travar (perfil verdadeiro do joelho e da diáfise).",
          "Placa longa: o comprimento curto da placa foi o único fator de risco de pseudartrose controlável pelo cirurgião (Ricci, 335 fraturas). Em estudo biomecânico, o parafuso mais próximo do foco é o que define a rigidez de torção da construção.",
          "Placas de titânio, mais flexíveis, produziram 76% e 71% mais calo aos 6 e 12 meses que as de aço (Lujan; INSALL cap. 108). Continuidade da cortical posterior no fim da cirurgia prediz dispensa de enxerto secundário.",
        ],
        figs: ["INSALL Fig. 108.5", "INSALL Fig. 111.11"],
      },
      {
        t: "Complicações",
        itens: [
          "Rigidez: a complicação mais comum das fraturas intra-articulares; artrofibrose patelofemoral e patela baixa pesam nas expostas.",
          "Infecção: taxas iniciais de 20% caíram para menos de 7%; na placa bloqueada percutânea, 0% a 3%. Fatores: exposta, alta energia, dissecção extensa, fixação inadequada.",
          "Pseudartrose: com placa bloqueada as séries mais recentes mostram 0% a 32% (revisão sistemática); Hoffmann: 18% em 111 fraturas — 10% com placa submuscular × 32% com redução aberta. Na série de Ricci, 19% precisaram de reoperação para consolidar. Fatores: tabagismo, diabetes, IMC alto, fratura exposta, placa curta, aço inoxidável.",
          "Toda pseudartrose do fêmur distal deve ser investigada para infecção, mesmo a presumida asséptica.",
          "Tratamento da pseudartrose: nova fixação com fixação distal estável e enxerto autólogo; com lâmina de 95°, consolidação após uma cirurgia de 91,2% nas assépticas e 47,6% nas infectadas (Amorosa). Substituição femoral distal é o último recurso no idoso osteopênico.",
          "Consolidação viciosa acima de 5° no plano frontal: até 26% com placas convencionais; 4,5% a 20% com placas bloqueadas anatômicas.",
        ],
        figs: ["INSALL Fig. 108.8", "INSALL Fig. 108.10"],
      },
      {
        t: "Resultados",
        itens: [
          "Haste retrógrada × placa bloqueada minimamente invasiva: sem diferença estatística em consolidação, pseudartrose ou complicações (coorte de 115 fraturas, Hierholzer).",
          "Placa bloqueada percutânea: Kregor — 93% de consolidação após o procedimento inicial em 103 fraturas, sem perda da fixação distal; enxerto tardio foi necessário em 1 de 68 fechadas e 6 de 35 expostas.",
          "Uma vez consolidada (mesmo após pseudartrose tratada), a função tende a se aproximar da de quem consolidou no tempo esperado.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Dupla placa e fixação medial adjuvante",
        texto:
          "O INSALL (cap. 108) considera a placa medial adjuvante e o cimento praticamente desnecessários com a placa bloqueada lateral. Literatura mais recente, que não está nas fontes enviadas, voltou a usar placa medial (ou combinação haste + placa) em cominuição/defeito medial e osso muito osteoporótico, para evitar colapso em varo e pseudartrose — as próprias taxas de pseudartrose com placa lateral isolada citadas no INSALL (até 32%) sustentam essa revisão. Indicação ainda individualizada.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Haste retrógrada × placa bloqueada",
        texto:
          "No osso nativo, o INSALL cita coorte sem diferença entre os métodos. Nas periprotéticas, o MASTER cita estudos em sentidos opostos: Horneff (mais consolidação e menos reoperação com placa) e Meneghini (pseudartrose/retardo em 9% com haste × 19% com placa). A escolha depende do tamanho do fragmento distal, do padrão e da experiência.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Carga pós-operatória",
        texto:
          "As fontes recomendam carga protegida (toque) até sinais de consolidação — no cap. 111 do INSALL, tipicamente 10 a 12 semanas. Séries geriátricas mais recentes, fora das fontes enviadas, defendem carga conforme tolerância no idoso quando a construção é robusta (haste, dupla placa), para reduzir complicações da imobilidade. Sem consenso.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "concorda",
        tema: "Substituição femoral distal no idoso",
        texto:
          "INSALL (caps. 108 e 111) e MASTER (cap. 33) concordam: substituição femoral distal cimentada é opção para o idoso com osso que não segura fixação, permitindo marcha precoce; reservar para baixa demanda por ser implante muito constrito.",
        fontes: ["INSALL", "MASTER"],
      },
    ],
    manejo: [
      "Perguntar: mecanismo e energia, marcha prévia (com/sem apoio), comorbidades, anticoagulantes, prótese prévia no joelho ou quadril.",
      "Examinar pele circunferencial, pulsos, ITB nas lesões de alta energia, nervo fibular e tibial; registrar.",
      "Pedir RX do joelho, fêmur inteiro e quadril; TC para qualquer traço articular ou dúvida de Hoffa.",
      "Imobilização provisória (tala inguinopodálica ou tração/fixador se politrauma ou exposta).",
      "Definir implante pela TC: extra-articular com fragmento distal suficiente → haste retrógrada longa; articular/cominutiva/osso ruim → placa bloqueada lateral (considerar placa medial se cominuição medial); idoso com destruição articular/osteopenia extrema → considerar substituição femoral distal.",
      "Operar assim que clinicamente otimizado (no idoso, como fratura do quadril).",
      "Conferir no intraoperatório: linha articular paralela aos parafusos distais, valgo de 5° a 7°, perfil sem recurvato, rotação comparada ao lado sadio.",
      "Reavaliar o joelho (ligamentos) após a fixação; RX com 2, 6 e 12 semanas; sem calo em progressão aos 3–6 meses → investigar infecção e planejar revisão.",
    ],
    orientacoes: {
      conservador: [
        "Órtese/gesso longo com o joelho protegido; sem carga até consolidação documentada.",
        "Inspeção da pele frequente — especialmente em acamados e paraplégicos.",
        "Rigidez é esperada após cerca de 6 semanas de imobilização: iniciar ADM assim que houver estabilidade clínica e radiográfica.",
      ],
      posop: [
        "Dia 1: isometria de quadríceps, elevação da perna estendida conforme dor, ADM passiva/ativa-assistida se a fixação permitir.",
        "Carga de toque/protegida com andador até sinais de consolidação (referência de 10–12 semanas nas periprotéticas tratadas com placa — INSALL cap. 111); progredir conforme RX.",
        "Profilaxia de TVP; controle da ferida antes de forçar flexão.",
        "RX seriados para detectar perda de redução (varo/valgo) precocemente.",
      ],
      fisioterapia: [
        "Prioridade: extensão completa e controle do quadríceps; flexão progressiva com meta funcional acima de 90°.",
        "Mobilização patelar (evitar patela baixa e aderências do recesso suprapatelar).",
        "Fortalecimento em cadeia fechada após consolidação inicial; treino de marcha e equilíbrio no idoso.",
      ],
      pode: [
        "Movimentar o joelho e o tornozelo desde cedo.",
        "Sentar e transferir-se com ajuda e andador, sem apoiar o peso além do liberado.",
      ],
      naoPode: [
        "Apoiar o peso total antes da liberação.",
        "Fazer exercícios com carga ou impacto antes da consolidação.",
        "Ignorar febre, secreção da ferida ou dor nova — avisar imediatamente.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 108 (Fraturas do Fêmur Distal), pp. PDF 1799–1826" },
      { f: "INSALL", ref: "cap. 111 (Fraturas Periprotéticas — técnica percutânea e pós-operatório)" },
      { f: "MASTER", ref: "cap. 33 (Periprosthetic Fractures) — comparação haste × placa, substituição femoral distal" },
      { f: "MRIK", ref: "Non-neoplastic bone marrow disorders — fraturas do fêmur distal e Hoffa" },
    ],
  },

  // ───────────────────────────── 2. PLATÔ TIBIAL ─────────────────────────────
  {
    id: "j-fx-plato-tibial",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Fraturas",
    titulo: "Fraturas do platô tibial",
    resumo:
      "Fratura articular em que o envelope de partes moles manda no momento da cirurgia. Schatzker e a TC orientam a tática: parafusos e elevação percutânea nos padrões laterais simples, placas de suporte por vias dirigidas ao fragmento nos padrões medial e bicondilar, fixador transarticular primeiro na alta energia. Lesões meniscais/ligamentares, síndrome compartimental e lesão vascular devem ser ativamente procuradas.",
    tags: ["platô tibial", "Schatzker", "Tscherne", "TC", "fixador externo", "síndrome compartimental", "enxerto ósseo", "artroscopia"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "1% a 2% de todas as fraturas, mas 8% das fraturas do idoso (INSALL cap. 109).",
          "Mecanismo: varo ou valgo com carga axial. Valgo isolado → platô lateral; varo → medial; quanto mais carga axial pura (joelho estendido), mais bicondilar.",
          "Platô lateral em 55% a 70%; medial ou bicondilar em 10% a 30%.",
          "Depressão central pura: idoso osteoporótico, baixa energia. Bicondilares e cisalhamentos: jovem, alta energia.",
          "Objetivos: respeitar partes moles, restaurar a superfície articular congruente e o eixo, fixar de forma estável para ADM precoce.",
        ],
      },
      {
        t: "Anatomia aplicada",
        itens: [
          "Platô lateral convexo e mais alto; medial maior, côncavo e com osso subcondral mais forte — por isso fraturas mediais indicam energia maior.",
          "A superfície articular tem cerca de 3° de varo em relação ao eixo da tíbia: parafuso subcondral lateral→medial paralelo ao platô lateral pode penetrar a cartilagem do platô medial, que é mais baixo.",
          "Meniscos transmitem até 60% da carga; o lateral cobre maior área do platô e é o que mais se interpõe na fratura.",
          "Eminência intercondiliana: mesmo não articular, restaurar sua largura recompõe a largura do bloco proximal.",
          "Feixe poplíteo corre lateral à linha média: cuidado com brocas/parafusos de anterior para posterior. Nervo fibular logo abaixo da cabeça da fíbula.",
        ],
      },
      {
        t: "Classificação de Schatzker",
        tabela: {
          cab: ["Tipo", "Padrão", "Perfil típico", "Conduta usual"],
          linhas: [
            ["I", "Cisalhamento (split) puro do platô lateral, sem depressão", "Jovem, osso bom; menisco lateral pode estar preso no traço", "Redução fechada/percutânea + 2–3 parafusos canulados; placa antideslizante se osso ruim"],
            ["II", "Cisalhamento + depressão lateral", "Valgo + carga axial", "Abrir o traço como livro, elevar, enxertar, placa de suporte lateral"],
            ["III", "Depressão pura do platô lateral", "Idoso osteoporótico; o mais comum na série original (36%)", "Elevação percutânea por janela cortical (fluoroscopia/artroscopia), enxerto/substituto e parafusos em jangada"],
            ["IV", "Platô medial (cisalhamento ou depressão)", "Alta energia; equivalente de fratura-luxação; LCL/CPL e vasos em risco", "Fixação medial/posteromedial com placa de suporte; fixador temporário se partes moles ruins"],
            ["V", "Bicondilar, com metáfise ainda contínua", "Carga axial com joelho estendido", "Fixador transarticular → síntese estagiada"],
            ["VI", "Bicondilar com dissociação metáfise-diáfise", "Alta energia, partes moles graves, síndrome compartimental", "Fixador → duas incisões/duas placas, placa lateral bloqueada isolada ou fixador circular conforme o caso"],
          ],
        },
        itens: [
          "AO/OTA (41-B parcial, 41-C completa) é melhor para pesquisa. Concordância moderada para AO/OTA e Schatzker (kappa interobservador 0,41 e 0,43), que melhora quando se descreve apenas unicondilar × bicondilar e cisalhamento × depressão.",
          "Leitura pela TC em colunas (lateral, medial e posterior) ajuda a escolher vias e posição das placas — conceito não descrito nas fontes enviadas (ver divergências).",
        ],
        figs: ["INSALL Fig. 109.1", "INSALL Fig. 109.2"],
      },
      {
        t: "Partes moles — Tscherne (fraturas fechadas)",
        tabela: {
          cab: ["Grau", "Lesão de partes moles"],
          linhas: [
            ["0", "Trauma indireto; lesão desprezível"],
            ["I", "Escoriações superficiais ou contusão sobre a fratura"],
            ["II", "Contusão muscular significativa, escoriações profundas contaminadas; frequentemente com cominuição acentuada"],
            ["III", "Esmagamento extenso, desenluvamento subcutâneo, possível lesão arterial; toda síndrome compartimental entra aqui"],
          ],
        },
      },
      {
        t: "Diagnóstico clínico",
        itens: [
          "Alta energia: busca terciária de lesões associadas no politraumatizado.",
          "Inspeção circunferencial (exposta, flictenas, contusões) — muda o momento e a via.",
          "Exame ligamentar e meniscal é doloroso no agudo; melhor sob anestesia e com fluoroscopia (diferencia instabilidade óssea de ligamentar).",
          "Schatzker IV a VI: luxações reduzidas espontaneamente podem passar despercebidas. ITB rotineiro nesses tipos; pulsos assimétricos ou ITB menor que 0,9 → angiografia imediata. Perna claramente isquêmica: não atrasar a exploração (angiografia na mesa pela equipe vascular). Após revascularização, fasciotomia profilática é comum.",
          "Nervo fibular: lesão neurológica mais comum; exame motor e sensitivo repetido.",
          "Síndrome compartimental: suspeita alta nos tipos IV–VI, mas possível em padrões simples de alta energia. Vigiar pelo menos 24–48 h após o trauma e por período semelhante após cada redução ou cirurgia; medir pressões e fazer fasciotomia se houver dúvida. Alargamento da tíbia e deslocamento do fêmur sobre a tíbia na RX também se associam ao quadro.",
        ],
      },
      {
        t: "Imagem",
        itens: [
          "RX: AP, perfil e tangencial da patela; oblíquas ajudam em traços pouco desviados. RX de estresse tem valor limitado.",
          "TC: indispensável para planejamento (complementa, não substitui a RX). Padrões em 127 fraturas: cisalhamento lateral 75%, fragmento posteromedial 43%, fragmento da tuberosidade 16%, cominuição das espinhas 28% (Molenaars; INSALL cap. 109).",
          "RM: ligamentos e meniscos; lesões de partes moles em mais de 45% das fraturas; nas de alta energia, 71% com lesão de pelo menos um ligamento principal e 53% com dois. Útil sobretudo quando se planeja tratamento conservador ou percutâneo, para não perder uma lesão cirúrgica.",
          "RM também mostra fraturas ocultas (linha de baixo sinal em T1, alto sinal em sequências com supressão de gordura) e lipo-hemartrose com nível líquido-gordura, sinal de traço intra-articular (MRIK).",
        ],
        figs: ["INSALL Fig. 109.15", "INSALL Fig. 109.18"],
      },
      {
        t: "Tratamento inicial e momento da síntese",
        itens: [
          "Alta energia ou partes moles comprometidas: fixador externo transarticular temporário, com pinos longe das futuras incisões; fixação definitiva só quando a pele permitir.",
          "Sinais de pele pronta: rugas de volta e flictenas epitelizadas — em geral 7 a 10 dias, até 3 semanas nas lesões graves (INSALL cap. 109).",
          "Se o envelope não estará pronto em 3–4 semanas (ou 14–21 dias nos bicondilares), preferir fixação híbrida/circular com parafusos articulares percutâneos.",
          "Fratura-luxação em fixador: se a tíbia continuar subluxada por alargamento metafisário, um parafuso canulado de 6,5 mm temporário une os côndilos até a síntese.",
          "Expostas: antibiótico IV imediato, antitetânica, desbridamentos repetidos se necessário; extensões de incisão e fasciotomias planejadas pensando nas vias de reconstrução e numa futura artroplastia.",
          "Baixa energia no idoso (depressão simples): pode ser fixada de imediato.",
        ],
        figs: ["INSALL Fig. 109.3", "INSALL Fig. 109.16", "INSALL Fig. 109.17"],
      },
      {
        t: "Decisão: conservador × cirúrgico",
        itens: [
          "Conservador aceitável: degrau articular menor que 3 mm ou alargamento condilar menor que 5 mm tendem a ter poucas consequências tardias; varo é mal tolerado, valgo leve até 5° é bem tolerado (INSALL cap. 109).",
          "Contraindica o conservador: instabilidade em varo/valgo com o joelho em extensão completa.",
          "Schatzker III: instabilidade em valgo acima de 5° a 8° em joelho sem artrose prévia indica cirurgia.",
          "Schatzker IV desviada: conservador associa-se a consolidação viciosa em varo — operar, salvo fratura estável sem desvio.",
          "Idade isolada não contraindica cirurgia; pese demanda e comorbidades.",
          "Conservador: tração e/ou gesso curto seguidos de órtese funcional; meta de extensão completa e 120° de flexão; imobilizar mais de 6 semanas leva a rigidez permanente.",
        ],
      },
      {
        t: "Técnica por padrão",
        itens: [
          "Princípio: artrotomia submeniscal para ver a superfície e liberar o menisco — a fluoroscopia não detecta degrau menor que 5 mm e há lesão meniscal em cerca de 30% (INSALL cap. 109). Placas de pequenos fragmentos (3,5 mm) têm desempenho mecânico equivalente às de 4,5 mm e irritam menos.",
          "Tipo I: varo manual, distrator femoral lateral ou pinça grande percutânea; se o traço não fecha com facilidade, o menisco está interposto — liberar por artroscopia ou mini-artrotomia (força excessiva esmaga o menisco no osso e engana a fluoroscopia). Parafusos perpendiculares ao traço; testar varo-valgo na fluoroscopia e acrescentar placa antideslizante se instável/osso ruim.",
          "Tipo II: via anterolateral com artrotomia submeniscal; abrir o fragmento de cisalhamento como livro; elevar a depressão empurrando o osso esponjoso metafisário por baixo com impactor (bater direto no subcondral fragmenta a cartilagem); enxertar o defeito; reduzir o cisalhamento com pinça; placa de suporte. Distrator e flexão do joelho ajudam a ver o platô.",
          "Tipo III: janela cortical na metáfise (medial para depressões anteriores; lateral distal para posterolaterais), guia de LCA para posicionar o túnel, impactores sob visão artroscópica ou fluoroscópica; sobre-reduzir 0,5 a 1 mm (há subsidência); preencher o túnel e colocar parafusos de 3,5 mm logo abaixo do subcondral (jangada).",
          "Tipo IV: tratar como variante de fratura-luxação; via medial ou posteromedial; placa de suporte medial (por baixo do LCM superficial e pata de ganso, ou sobre eles). Fragmento posteromedial separado exige via posteromedial e placa de suporte própria — fragmentos de 10 e 20 mm desviaram com carga e ADM simuladas.",
          "Tipos V/VI: duas incisões (anterolateral + posteromedial, técnica popularizada por Barei) substituíram a incisão anterior única. Placa lateral bloqueada isolada basta se o fragmento medial for grande, simples e com traço sagital (confirmar com estresse sob fluoroscopia); traço medial coronal ou cominutivo → duas placas.",
          "Se for usar via mediana única com duas placas, a placa medial vai por fora do LCM e da pata de ganso para evitar o sanduíche de osso morto.",
          "Alternativas no VI pouco cominutivo com traços sagitais: parafusos em jangada + haste intramedular. Fixador híbrido/circular: fios e meios-pinos a pelo menos 15 mm da linha articular para não entrar no recesso capsular (artrite séptica).",
          "Fragmento da tuberosidade (cerca de 20% nas bicondilares): fixar sempre — continuidade do aparelho extensor e ADM precoce.",
          "Fragmento posterolateral: placas laterais nem sempre o sustentam; aloenxerto de fíbula como escora (11 casos, depressão média final de 0,8 mm) ou via posterolateral dedicada (ver divergências).",
        ],
        figs: ["INSALL Fig. 109.4", "INSALL Fig. 109.6", "INSALL Fig. 109.8", "INSALL Fig. 109.11", "INSALL Fig. 109.19", "INSALL Fig. 109.22"],
      },
      {
        t: "Enxerto, substitutos e artroscopia",
        itens: [
          "Defeito metafisário após elevação: autoenxerto, aloenxerto (cubos/croutons) ou substitutos.",
          "Cimento de sulfato de cálcio injetável: em 8 fraturas, mais de 90% reabsorvido em 3 meses (Watson).",
          "Fosfato de cálcio foi superior à impactação de autoenxerto no suporte subcondral em ensaio randomizado (Russell; INSALL cap. 109), sem morbidade de área doadora.",
          "Aloenxerto estrutural/composto: 77 casos de Schatzker II sem subsidência acima de 2 mm (Berkes).",
          "Redução e fixação assistida por artroscopia: útil nos tipos II/III com cortical lateral pouco desviada e competente; permite tratar menisco no mesmo ato.",
        ],
      },
      {
        t: "Complicações e conversão para ATJ",
        itens: [
          "Infecção: cirurgia através de partes moles ruins. Superficial precoce → antibiótico e limiar baixo para desbridar; profunda → desbridamento com artrotomia; implante estável fica até consolidar (supressão antibiótica), implante solto sai.",
          "Artrofibrose: 14,5% precisaram de tratamento secundário; o tempo em fixador antes da síntese aumentou o risco e o movimento passivo contínuo foi protetor. Manipulação sob anestesia melhorou o arco médio de 59° para 110° em 22 pacientes, com baixo risco de desvio.",
          "Artrose pós-traumática: 44% em média de 7,6 anos (Honkonen); 74% quando houve meniscectomia total do lado fraturado. Melhor prognóstico: leve valgo e menisco preservado. Pouca correlação entre artrose radiográfica e sintomas.",
          "Opções para artrose sintomática: osteotomia, ATJ, AUJ ou artrodese, conforme idade, eixo e demanda.",
          "ATJ após fratura do platô: mais revisão, infecção, rigidez e problema de ferida — aconselhar o paciente e planejar incisões prévias desde a primeira cirurgia.",
          "Pseudartrose: rara (metáfise); ocorre na junção metadiafisária dos bicondilares de alta energia. Excluir infecção antes de qualquer revisão ou artroplastia.",
        ],
      },
      {
        t: "Resultados",
        itens: [
          "Bicondilares com placa bloqueada ou fixador circular (1 ano): sem diferença funcional entre métodos; todos consolidaram, mas 9% tiveram desvio acima de 4 mm.",
          "Mesmo com RX pós-operatória perfeita, a lesão condral do trauma pode levar à artrose.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Conceito de três colunas e via posterolateral",
        texto:
          "O cap. 109 do INSALL organiza a tática por Schatzker e pela TC, sem descrever a classificação em três colunas (lateral, medial, posterior) nem as vias posterolaterais dedicadas. Consenso atual, que conheço com segurança mas não está nas fontes enviadas: a leitura axial da TC em colunas é usada para escolher vias e placas, e fragmentos posterolaterais/posteromediais isolados são abordados por vias posteriores (posterolateral transfibular ou entre o gastrocnêmio lateral e o sóleo; posteromedial) com placas de suporte posteriores. Sem números aqui por falta de fonte.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Placa bloqueada × não bloqueada nos padrões simples",
        texto:
          "O INSALL reserva a placa bloqueada para bicondilares instáveis e osso osteoporótico, citando custo maior e ausência de benefício provado nos padrões unicondilares simples; nos bicondilares com fragmento medial grande, a placa lateral bloqueada isolada pode dispensar a medial, mas faltam dados de longo prazo.",
        fontes: ["INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Estagiamento com fixador externo",
        texto:
          "INSALL (caps. 108 e 109) e a lógica de partes moles do cap. 107 concordam: em alta energia, fixador transarticular primeiro, pinos longe das incisões futuras e síntese só com pele pronta; isso reduziu muito as complicações de ferida.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "RM rotineira",
        texto:
          "O INSALL desaconselha uso indiscriminado da RM, mas reconhece dados crescentes a favor da RM pré-operatória rotineira nas fraturas de alta energia, dada a alta taxa de lesões ligamentares; o MRIK a considera ferramenta valiosa no pré-operatório para depressões, menisco e partes moles.",
        fontes: ["INSALL", "MRIK"],
      },
    ],
    manejo: [
      "Perguntar mecanismo/energia, idade, demanda, artrose prévia, tabagismo e diabetes.",
      "Examinar pele (flictenas, exposta), compartimentos, pulsos, ITB nos Schatzker IV–VI, nervo fibular.",
      "RX AP, perfil e oblíquas; TC sempre que houver indicação cirúrgica possível; RM se planejar conservador/percutâneo ou na alta energia.",
      "Alta energia ou pele ruim → fixador transarticular e reavaliar a pele a cada poucos dias; internar para vigiar compartimentos 24–48 h.",
      "Conservador se degrau menor que 3 mm, alargamento menor que 5 mm, joelho estável em extensão e eixo aceitável (sem varo).",
      "Cirurgia: planejar vias pelo fragmento (lateral, medial, posteromedial, posterolateral) na TC; prever enxerto/substituto e artroscopia se depressão isolada.",
      "Após a síntese: ADM precoce, carga protegida, RX com 2, 6 e 12 semanas para subsidência.",
      "Rigidez aos 6–8 semanas sem progresso → fisioterapia intensiva e considerar manipulação; dor tardia com artrose → discutir osteotomia/ATJ (com risco maior).",
    ],
    orientacoes: {
      conservador: [
        "Órtese articulada com ADM precoce; isometria e controle do edema.",
        "Sem carga (ou carga de toque) até sinais de consolidação, com RX seriados para detectar desvio.",
        "Imobilização rígida prolongada (mais de 6 semanas) leva a rigidez — evitar.",
      ],
      posop: [
        "ADM ativa-assistida desde os primeiros dias (movimento passivo contínuo pode reduzir artrofibrose — INSALL cap. 109).",
        "Carga protegida (toque) por várias semanas, progredindo conforme consolidação e estabilidade da fixação.",
        "Elevação, crioterapia e vigilância da ferida e dos compartimentos.",
      ],
      fisioterapia: [
        "Meta inicial: extensão completa e 90° de flexão; depois 120°.",
        "Mobilização patelar; quadríceps em isometria e cadeia fechada após liberação de carga.",
        "Treino de marcha com andador/muletas; propriocepção e fortalecimento progressivos.",
      ],
      pode: [
        "Mexer o joelho e o tornozelo várias vezes ao dia.",
        "Bicicleta ergométrica sem carga quando a ferida estiver fechada e o cirurgião liberar.",
      ],
      naoPode: [
        "Apoiar o peso antes da liberação (risco de afundamento da superfície).",
        "Ignorar dor desproporcional, dormência ou pé frio — procurar o serviço na hora.",
        "Retomar esportes de impacto antes da consolidação e da recuperação de força.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 109 (Fraturas do Platô Tibial), pp. PDF 1827–1857" },
      { f: "INSALL", ref: "cap. 107 (A Ferida Problemática) — planejamento de incisões" },
      { f: "MRIK", ref: "Non-neoplastic bone marrow disorders — fraturas ocultas, lipo-hemartrose e platô tibial" },
    ],
  },

  // ───────────────────────────── 3. PATELA ─────────────────────────────
  {
    id: "j-fx-patela",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Fraturas",
    titulo: "Fraturas da patela",
    resumo:
      "A pergunta central é se o aparelho extensor está íntegro. Sem desvio e com extensão ativa preservada, o tratamento é conservador; com diástase, degrau articular ou extensão perdida, opera-se com banda de tensão (fios de Kirschner ou parafusos canulados), placas de minifragmento nas cominutivas e patelectomia parcial quando o polo é irreparável. A reoperação por material sintomático é o problema mais frequente.",
    tags: ["patela", "banda de tensão", "parafuso canulado", "patelectomia", "aparelho extensor", "patela bipartida"],
    secoes: [
      {
        t: "Conceitos-chave",
        itens: [
          "Cerca de 1% das lesões ósseas; causas mais comuns: acidente de trânsito e queda (INSALL cap. 110).",
          "Golpe direto → padrões estrelados/cominutivos; contração excêntrica do quadríceps com joelho fletido → transversa com rotura retinacular.",
          "A patela aumenta o braço de momento do extensor e a força de extensão em até 50%; a patelectomia total reduz a força isocinética em até 50%.",
          "Forças patelofemorais chegam a 7,6 vezes o peso corporal; contato varia de 13% a 38% da superfície em qualquer ângulo.",
          "Objetivos: reconstituir o aparelho extensor e a congruência articular.",
        ],
      },
      {
        t: "Anatomia aplicada",
        itens: [
          "Maior sesamoide; sete facetas; os 25% distais não têm cartilagem (polo inferior extra-articular).",
          "Vascularização pelo anel peripatelar (geniculares, genicular descendente, recorrente tibial anterior) com fluxo predominante de distal para proximal — fraturas transversas podem desvascularizar o polo proximal.",
          "LPFM contribui com 53% da contenção lateral da patela.",
          "Patela bipartida: centro acessório superolateral, geralmente bilateral e assintomático; fragmento unilateral muitas vezes é fratura marginal antiga — RX contralateral ajuda.",
        ],
        figs: ["INSALL Fig. 110.2", "INSALL Fig. 110.4", "INSALL Fig. 110.5"],
      },
      {
        t: "Classificação (por padrão)",
        tabela: {
          cab: ["Padrão", "Comentário", "Tendência de tratamento"],
          linhas: [
            ["Sem desvio", "Extensor íntegro", "Conservador"],
            ["Transversa", "A mais típica; pode ter cominuição de um polo", "Banda de tensão (FK ou parafusos canulados)"],
            ["Vertical (longitudinal)", "Forças do extensor perpendiculares ao desvio; melhor vista na axial", "Geralmente conservador; parafusos se desviada"],
            ["Estrelada/cominutiva", "Golpe direto", "Parafusos + cerclagem, placa de minifragmento; excisão parcial de fragmentos irreparáveis"],
            ["Polar/apical (polo inferior)", "Fragmento pequeno extra-articular", "Fixação do polo (placa em cesta) ou patelectomia parcial com avanço do tendão"],
            ["Marginal/osteocondral", "Frequente após luxação patelar", "Conforme tamanho: fixação ou remoção"],
          ],
        },
        itens: [
          "Nenhuma classificação previu resultado de forma eficaz; o resultado se relaciona com o tratamento escolhido e a qualidade da redução e fixação.",
        ],
        figs: ["INSALL Fig. 110.8"],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Dor, derrame grande, incapacidade de elevar a perna estendida ou de manter o joelho estendido.",
          "Aspirar a hemartrose e injetar anestésico permite testar a extensão ativa; perda persistente da extensão = rotura das expansões medial e lateral (indicação cirúrgica).",
          "Suspeita de fratura exposta/artrotomia traumática: teste de injeção intra-articular.",
          "RX: AP, perfil (a 30° de flexão) e axial de Merchant (45°). Insall-Salvati normal cerca de 1,0; acima de 1,2 patela alta; abaixo de 0,8 patela baixa. Blackburne-Pell normal cerca de 0,8; acima de 1,0 patela alta.",
          "TC: fraturas de estresse e osteopenia — detectou 71% contra 30% da cintilografia com RX negativa; útil em pseudartrose e consolidação viciosa.",
          "RM: lesões do tendão quadricipital/patelar e lesões associadas à luxação (edema do côndilo lateral, rotura do retináculo medial).",
        ],
        figs: ["INSALL Fig. 110.7"],
      },
      {
        t: "Decisão terapêutica",
        itens: [
          "Conservador: sem desvio significativo, sem degrau articular e extensor contínuo ao exame cuidadoso; também fraturas verticais.",
          "Cirúrgico: fratura exposta, diástase acima de 3 mm, degrau articular acima de 2 mm ou disfunção do aparelho extensor (INSALL cap. 110).",
          "Baixa demanda/comorbidades graves: o conservador pode ser aceito mesmo com desvio, desde que o paciente entenda o déficit funcional.",
        ],
      },
      {
        t: "Técnica cirúrgica",
        itens: [
          "Decúbito dorsal com coxim sob a nádega; antes de insuflar o garrote, puxar o quadríceps distalmente (flexão) para não prendê-lo encurtado.",
          "Incisão longitudinal mediana (preserva opções futuras); transversa é alternativa estética nas transversas, pensando em cirurgias posteriores.",
          "Inspecionar todo o retináculo e os côndilos; remover fragmentos pequenos sem inserção; reduzir sob palpação da superfície articular pela rotura retinacular e fluoroscopia ortogonal.",
          "Banda de tensão modificada: dois FK paralelos longitudinais + fio em 8 anterior. Para funcionar, o fio tem de estar justo, passar rente aos polos e em contato com a face posterior dos FK, que são dobrados em gancho e impactados no polo proximal.",
          "Variações: 8 em orientação horizontal (desvio permanente 67% menor em biomecânica); banda anterior longitudinal com cerclagem (LABC); cabo trançado (cerca de um terço do desvio do monofilamento sob carga cíclica).",
          "Parafusos canulados com banda de tensão por dentro: a construção mais resistente em biomecânica. Cuidado: a ponta do parafuso não pode ficar saliente além do osso (o fio corta na interface) e o fio deve apoiar-se em osso nas duas extremidades.",
          "Parafusos isolados: verticais, transversas simples em osso bom, ou para converter cominuição em dois fragmentos principais.",
          "Sutura de alta resistência no lugar do fio: sem diferença de falha em modelos de 1.000–2.000 ciclos; poliéster com 75% da força tênsil do aço, sem impacto no teste dinâmico.",
          "Placa bloqueada de minifragmento (medial, lateral ou inferior): cominuição ou revisão de fixação falha.",
          "Fixação externa (pinça de compressão, Ilizarov com fios olivados): partes moles ruins ou exposta contaminada.",
          "Patelectomia parcial: polo irreparável — excisar, preparar calha na patela remanescente, suturas não absorvíveis em bloqueio no tendão passadas por três túneis longitudinais, reparo retinacular; cerclagem de proteção patela-tuberosidade aumenta a resistência. Fixe o tendão perto da superfície articular para não basculhar a patela.",
          "Patelectomia total: salvamento quando nada congruente sobra; obter 90° de flexão na mesa; imbricar para evitar déficit de extensão; tubulização de Compere quando há tecido.",
        ],
        figs: ["INSALL Fig. 110.9", "INSALL Fig. 110.11", "INSALL Fig. 110.14", "INSALL Fig. 110.16", "INSALL Fig. 110.17"],
      },
      {
        t: "Complicações",
        itens: [
          "Perda de flexão terminal: a mais comum; raramente limita o dia a dia. Grave → manipulação, liberação artroscópica ou quadricepsplastia.",
          "Infecção: 3% a 10%; desbridar e manter implante estável até consolidar.",
          "Perda de redução: 0% a 20% (erro técnico, lesão não reconhecida, falta de adesão); com monofilamento, 22% de desvio acima de 2 mm em 51 fraturas com ADM precoce.",
          "Material sintomático: cerca de 15%; remoção relatada em 30% a 50% em algumas séries — eletiva após consolidação.",
          "Pseudartrose: rara (1% a 3%), muitas vezes fibrosa assintomática com extensor contínuo.",
          "Artrose patelofemoral mais frequente que no lado sadio, mesmo com redução anatômica.",
          "Déficit residual: em 6,5 anos, déficit médio de extensão isométrica de 25,5% no lado fraturado.",
        ],
      },
      {
        t: "Resultados",
        itens: [
          "Conservador historicamente com 90% de bons/excelentes; série moderna de 40 fraturas: 80% sem dor e 90% com ADM completa em 30,5 meses.",
          "Patelectomia parcial: até 88% de bons/excelentes; Saltzman — 78% bons/excelentes, ADM 94% e força do quadríceps 85% do normal em 8 anos.",
          "Patelectomia total: força do extensor 49% menor que na parcial; poucos bons resultados a longo prazo.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Patelectomia parcial × fixação do polo inferior",
        texto:
          "O INSALL relata resultados da patelectomia parcial comparáveis à fixação interna, mas também séries em que preservar o polo distal com placa em cesta deu menos dor, mais atividade e melhor ADM (incluindo comparação de 120 pacientes). Tendência atual: preservar osso sempre que possível.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Material da banda de tensão",
        texto:
          "Fio monofilamentar é o clássico; cabo trançado e sutura de alta resistência mostraram estabilidade igual ou maior em biomecânica e podem reduzir a reoperação por material sintomático, mas sem prova clínica de melhor resultado.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Imobilização × movimento precoce",
        texto:
          "Alguns autores não observaram efeito a longo prazo de até 6 semanas de imobilização; a maioria institui movimento precoce para a cartilagem e para reduzir rigidez de curto prazo. Protocolo deve seguir a estabilidade da fixação.",
        fontes: ["INSALL"],
      },
    ],
    manejo: [
      "Perguntar mecanismo (direto × excêntrico), uso de anticoagulante, demanda, cirurgia prévia no joelho.",
      "Testar elevação da perna estendida; se dor impedir, aspirar e infiltrar anestésico e repetir.",
      "RX AP, perfil e axial; comparar com o lado oposto se suspeitar de patela bipartida.",
      "Extensão íntegra + sem desvio/degrau → imobilizador em extensão, carga conforme tolerância, isometria desde a 1ª semana.",
      "Diástase acima de 3 mm, degrau acima de 2 mm, extensão perdida ou exposta → cirurgia em poucos dias (avaliar a pele).",
      "Planejar implante pelo padrão: transversa → banda de tensão; cominutiva → parafusos/placa; polo irreparável → excisão parcial com avanço.",
      "RX com 2 e 6 semanas para perda de redução; desvio grave ou extensor descontínuo → reoperar.",
      "Material incomodando após consolidação → remoção eletiva.",
    ],
    orientacoes: {
      conservador: [
        "Imobilizador bem acolchoado em quase extensão por 4 a 6 semanas, com carga conforme tolerância (INSALL cap. 110).",
        "Isometria de quadríceps e elevação da perna estendida a partir da 1ª semana.",
        "Liberar ADM ativa quando houver consolidação na RX.",
      ],
      posop: [
        "Imobilizador ou órtese travada em extensão para a marcha; carga conforme tolerância se a fixação for estável.",
        "ADM progressiva ajustada à estabilidade da fixação e ao reparo retinacular (protocolo individualizado — INSALL cap. 110).",
        "Após patelectomia total ou reparo frágil: mobilização mais tardia (3 a 6 semanas) e recuperação máxima que pode levar até 2 anos.",
      ],
      fisioterapia: [
        "Mobilização patelar e ganho de flexão progressivo, sem forçar contra dor intensa.",
        "Fortalecimento do quadríceps em cadeia fechada após consolidação inicial.",
        "Evitar patela baixa: fisioterapia oportuna e supervisionada.",
      ],
      pode: [
        "Andar com o joelho travado em extensão e muletas conforme liberado.",
        "Contrair o quadríceps e elevar a perna estendida.",
      ],
      naoPode: [
        "Ajoelhar ou agachar fundo antes da consolidação.",
        "Subir escadas sem apoio ou fazer extensão contra resistência nas primeiras semanas.",
        "Retirar a órtese para andar antes da liberação.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 110 (Fraturas da Patela), pp. PDF 1858–1886" },
    ],
  },

  // ───────────────────────────── 4. PERIPROTÉTICAS ─────────────────────────────
  {
    id: "j-fx-periprotetica",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Fraturas",
    titulo: "Fraturas periprotéticas do joelho (fêmur, tíbia e patela)",
    resumo:
      "A estabilidade do implante decide: componente fixo → osteossíntese (placa bloqueada lateral ou haste retrógrada no fêmur, placa na tíbia); componente solto ou osso insuficiente → revisão com hastes, cones/mangas ou substituição femoral distal. Na patela, o que importa é a continuidade do aparelho extensor e a fixação do componente patelar; o tratamento cirúrgico do tipo com extensor rompido tem muitas complicações.",
    tags: ["periprotética", "Lewis-Rorabeck", "Felix", "Ortiguera-Berry", "Goldberg", "substituição femoral distal", "placa bloqueada", "ATJ"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Supracondilianas: 0,3% a 2,5% das ATJ; tibiais 0,39% a 0,5%; incidência cumulativa em grandes séries de 0,6% a 1,1% na primária e 1,7% a 2,5% na revisão (MASTER cap. 33).",
          "Mortalidade semelhante à da fratura do quadril e muitas complicações (MASTER).",
          "Típica: fratura supracondiliana na altura da borda anterior do componente femoral, acima de ATJ bem fixa, em idosa osteopênica.",
          "Fatores de risco: osteopenia, osteólise, artrite inflamatória, sexo feminino, corticoide, doença neurológica, revisão prévia, implante constrito; idade com risco em U (menor entre 61 e 80 anos).",
          "Intraoperatórias: mais em mulheres (81%) e no fêmur (73%), durante exposição, cortes ou provas; PS com corte da caixa e fêmur estreito aumentam o risco.",
          "Tíbia: rara, geralmente com componente solto e mau alinhamento em varo.",
          "Patela: muito mais comum em patela recapeada (0,05% nas não recapeadas); Ortiguera-Berry: 0,68% em 12.246 ATJ (0,40% mulheres, 1,01% homens); 82% nos 3 primeiros anos (INSALL cap. 176).",
        ],
      },
      {
        t: "Classificações",
        tabela: {
          cab: ["Sistema", "Tipos", "Decisão"],
          linhas: [
            ["Lewis-Rorabeck (fêmur)", "I sem desvio, implante íntegro; II desviada, implante íntegro; III implante solto/falho", "I: conservador ou fixação; II: fixação; III: revisão"],
            ["Felix (tíbia) — local", "I platô; II junto à haste/quilha; III distal à haste; IV tuberosidade", "Local define a tática"],
            ["Felix (tíbia) — subtipo", "A implante fixo; B implante solto; C intraoperatória", "A: princípios de fratura; B: revisão com haste longa; C: geralmente restrição de carga"],
            ["Ortiguera-Berry (patela)", "I extensor íntegro + componente fixo; II extensor rompido; IIIa componente solto com estoque ósseo para revisão; IIIb solto sem estoque", "I conservador; II cirurgia (alta complicação); IIIa revisão do componente; IIIb ressecção do componente/remodelação, patelectomia em último caso"],
            ["Goldberg (patela)", "I marginal sem extensor/implante; II rompe extensor ou interface; IIIa polo inferior com tendão rompido; IIIb polo inferior com tendão competente; IV fratura-luxação", "Baseia-se em extensor e implante"],
          ],
        },
        figs: ["INSALL Fig. 110.19", "INSALL Fig. 176.1", "INSALL Fig. 176.2"],
      },
      {
        t: "Avaliação",
        itens: [
          "Implante fixo e assintomático antes da queda: pesquisa de infecção geralmente dispensável. Implante solto ou dor prévia: hemograma, VHS, PCR e aspiração.",
          "História focada em dor, instabilidade e rigidez antes da fratura; pedir a descrição cirúrgica e o modelo do implante — define compatibilidade com haste (caixa aberta/fechada, tamanhos de polietileno, constrição) e se a revisão isolada de componente é possível.",
          "RX de boa qualidade para julgar fixação e estoque ósseo; TC se precisar quantificar osso remanescente.",
          "Incisões prévias, partes moles e estado neurovascular documentados.",
          "Otimização clínica: são pacientes frágeis.",
        ],
      },
      {
        t: "Fêmur com implante fixo — osteossíntese",
        itens: [
          "Sem desvio/impactada com bom eixo: conservador possível, mas raro — gesso longo (às vezes incluindo o quadril) e RX seriados; operar cedo se instabilizar, pois insistir com gesso erode o osso distal.",
          "Placa bloqueada lateral (preferencialmente percutânea, submuscular extraperiosteal): permite vários parafusos em volta da caixa e atrás do flange anterior; Kregor/LISS — 37 de 38 consolidaram (97%).",
          "Haste retrógrada: exige osso distal suficiente para pelo menos dois parafusos de bloqueio (em geral 2 a 3 cm acima do componente), componente com caixa aberta ou CR com espaço intercondiliano; tróclea profunda de alguns CR desloca o ponto de entrada para posterior → recurvato. Hastes com 3–4 parafusos distais travados têm maior resistência à fadiga (MASTER cap. 33).",
          "Abrir caixa fechada com broca diamantada gera debris metálico — evitar ou limpar meticulosamente.",
          "Haste anterógrada: rara; cria zona de concentração de tensão entre a ponta da haste e o componente.",
          "Placa de suporte condilar não bloqueada, lâmina angulada e DCS: piores no fragmento curto (colapso em varo inaceitável com a placa de suporte).",
          "Cominuição medial: aloenxerto cortical (fêmur/fíbula) com cerclagem pode escorar e evitar varo (MASTER).",
        ],
        figs: ["INSALL Fig. 111.7", "INSALL Fig. 111.8", "INSALL Fig. 111.9", "MASTER Fig. 33-26"],
      },
      {
        t: "Técnica percutânea com placa bloqueada — passos e armadilhas",
        itens: [
          "Mesa radiotransparente, relaxamento muscular, as duas pernas no campo (levantar a sadia facilita o perfil verdadeiro).",
          "Incisão lateral sobre o côndilo; placa deslizada submuscular e extraperiosteal o mais distal possível; primeiro fio-guia paralelo à linha articular.",
          "Ajustar comprimento e rotação; segundo fio na diáfise. Não mexer na cominuição metafisária (placa em ponte).",
          "Coxim sob o foco e leve flexão contra a hiperextensão do fragmento distal (gastrocnêmio); várias tentativas de tamanho/posição do coxim podem ser necessárias.",
          "Com placas de primeira geração, toda a redução deve estar pronta antes do primeiro parafuso bloqueado (não puxa o osso para a placa); placas híbridas permitem parafusos convencionais e poliaxiais.",
          "Desvios típicos da técnica percutânea: valgo e hiperextensão do fragmento distal — vigilância fluoroscópica.",
          "Testar flexão e varo-valgo na fluoroscopia ao fim.",
        ],
        figs: ["INSALL Fig. 111.10", "INSALL Fig. 111.11", "INSALL Fig. 111.16", "INSALL Fig. 111.17"],
      },
      {
        t: "Fêmur com implante solto ou osso insuficiente — revisão",
        itens: [
          "Fragmento distal grande com epicôndilos e inserções ligamentares íntegras: revisão com componente femoral com haste longa que atravessa a fratura (cuidado para o cimento não extravasar no foco); aloenxerto em escora com cerclagem como reforço.",
          "Osso distal que não sustenta prótese convencional: substituição femoral distal (idoso/sedentário; muito constrita) ou composto aloenxerto-prótese (jovem ativo; restaura estoque, mais morbidade perioperatória).",
          "Substituição femoral distal primária pode ser opção até no tipo II com osteopenia grave ou alto risco de pseudartrose — menos complicações que como salvamento após osteossíntese falha (MASTER cap. 33).",
          "Pseudartrose supracondiliana refratária no idoso: megaprótese cimentada permite marcha precoce.",
          "O cirurgião deve estar preparado para revisão com haste longa no mesmo ato: às vezes só se decide com a fratura exposta.",
        ],
        figs: ["MASTER Fig. 33-36"],
      },
      {
        t: "Tíbia",
        itens: [
          "Felix: 102 fraturas (83 pós-operatórias, 19 intraoperatórias); tipo I (platô) foi o mais comum (61), tipo II o segundo (22).",
          "Implante fixo (A): princípios usuais — sem desvio: órtese/gesso e restrição de carga; desviada: placa bloqueada percutânea com parafusos em volta da quilha, preservando o manto de cimento. Diáfise distal à prótese: gesso se alinhada; placa se instável; haste intramedular quando o componente permitir (MASTER).",
          "Implante solto (B): retirar componente e cimento, reduzir e ultrapassar a fratura com haste longa; aumentos, cones ou mangas metafisárias; nos casos extremos, endoprótese tibial proximal ou composto aloenxerto-prótese.",
          "Intraoperatória (C): em geral só restrição de carga; desviada → parafusos, placas ou cerclagem.",
          "Fixação profilática da tuberosidade quando o traço metafisário se estende anteriormente — preservar o aparelho extensor (MASTER).",
          "Fixador externo: desencorajado (infecção do pino contamina a prótese); último recurso.",
        ],
        figs: ["MASTER Fig. 33-40", "MASTER Fig. 33-43"],
      },
      {
        t: "Patela",
        itens: [
          "Fatores de risco: recapeamento, sexo masculino, IMC acima de 30, varo pré-operatório acima de 5°, componente grande ou de pino central, componente patelar não cimentado, ressecção excessiva/remanescente fino, má rotação dos componentes (fêmur em rotação interna acima de 10°), queda do Insall-Salvati pós-operatório, cirurgias prévias (INSALL cap. 176; MASTER cap. 33).",
          "Tipo I (Ortiguera): maioria evolui bem sem cirurgia — 37 de 38 tratadas com sucesso. Fratura antiga achada em RX de rotina e assintomática → só observar; aguda → imobilizador/gesso por cerca de 6 semanas.",
          "Tipo II: complicações em 6 de 11 operados, 5 reoperações; só 1 de 6 osteossínteses consolidou. Fragmentos grandes e vascularizados → banda de tensão (FK ou parafusos canulados); polo pequeno → avanço do tendão com suturas transósseas tipo Krackow ou âncoras, com fio/sutura de proteção até a tuberosidade; proteção pós-operatória generosa mesmo à custa de algum movimento.",
          "Rompimento crônico: aloenxerto de todo o aparelho extensor ou de tendão calcâneo, ou malha sintética (ver tema de ruptura do aparelho extensor).",
          "Tipo IIIa: revisão do componente patelar; fragmentos não essenciais podem ser ignorados ou ressecados.",
          "Tipo IIIb (patela revisada ou osteonecrótica): observar se tolerável; senão, ressecção do componente com remodelação; patelectomia (tubulização de Compere) como último recurso.",
          "Ao reoperar, avaliar má rotação/má posição dos componentes femoral e tibial e trocar polietileno modular (desgaste por terceiro corpo).",
        ],
        figs: ["INSALL Fig. 176.3", "INSALL Fig. 176.4", "INSALL Fig. 176.5", "INSALL Fig. 176.6"],
      },
      {
        t: "Complicações e resultados",
        itens: [
          "Consolidação em fraturas supracondilianas sem desvio tratadas sem cirurgia: 65% a 100% (MASTER).",
          "Desvios em valgo e hiperextensão após placa percutânea; perda de fixação distal com haste quando o fragmento é curto.",
          "Patela operada com extensor rompido: complicação/reoperação de 50% a 71% (MASTER).",
          "Revisão após fratura: trabalhosa, sujeita a complicações; exige experiência em trauma e em revisão.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Entalhe (notching) da cortical anterior",
        texto:
          "O INSALL (cap. 111) cita o entalhe anterior do fêmur como fator técnico implicado. O MASTER (cap. 33) cita dois grandes estudos com entalhe em 29,8% e 41% das ATJ sem diferença na incidência de fratura, embora ainda recomende haste femoral quando o entalhe profundo se soma a osso osteopênico.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Haste retrógrada × placa bloqueada nas periprotéticas",
        texto:
          "INSALL: placa bloqueada percutânea preferida, haste com ótimos resultados quando há fragmento distal; evidência biomecânica sugere haste mais estável com cominuição medial. MASTER: Horneff e Large favorecem placas (mais consolidação, menos reoperação); Meneghini encontrou mais pseudartrose/retardo com placa (19%) que com haste (9%).",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "diverge",
        tema: "Patela tipo II: fixar ou reconstruir",
        texto:
          "O INSALL (cap. 176) ainda propõe banda de tensão ou avanço tendíneo na fratura aguda com extensor rompido. Os autores do MASTER, diante das altas taxas de complicação, apoiam reforçar desde o início com aloenxerto ou malha sintética e, nos subagudos/falhas, patelectomia de salvamento com reconstrução por aloenxerto ou malha.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "concorda",
        tema: "Estabilidade do implante decide",
        texto:
          "INSALL (caps. 110, 111, 176) e MASTER (cap. 33) concordam: implante fixo → osteossíntese; implante solto ou osso insuficiente → revisão. Na patela, extensor íntegro com componente fixo → conservador.",
        fontes: ["INSALL", "MASTER"],
      },
    ],
    manejo: [
      "Perguntar: dor, instabilidade ou rigidez antes da queda; data e modelo da ATJ; infecção prévia.",
      "Examinar pele/incisões, extensão ativa (patela), pulsos e nervos.",
      "RX de boa qualidade (AP, perfil, axial, fêmur e tíbia inteiros); TC se estoque ósseo duvidoso.",
      "Componente solto ou dor prévia → VHS, PCR e aspiração antes de decidir.",
      "Fêmur fixo e desviado → placa bloqueada lateral (ou haste retrógrada se 2–3 cm de osso distal e componente compatível); idoso com osso inviável → substituição femoral distal.",
      "Componente solto → revisão com haste longa/cones/mangas ou megaprótese — encaminhar a centro com experiência em revisão se necessário.",
      "Patela: extensor íntegro → imobilizador cerca de 6 semanas; extensor rompido → cirurgia com expectativa realista (alto índice de complicações).",
      "Pós-operatório: carga protegida até consolidação, RX seriados; vigiar mau alinhamento e infecção.",
    ],
    orientacoes: {
      conservador: [
        "Fêmur sem desvio: gesso/órtese em extensão por cerca de 6 semanas com carga protegida (MASTER), RX seriados.",
        "Patela tipo I aguda: imobilizador ou gesso por cerca de 6 semanas; movimento passivo delicado em casos selecionados (INSALL cap. 176).",
      ],
      posop: [
        "Fêmur com placa: imobilizador articulado, ADM quando a ferida secar, carga de toque até sinais de consolidação — tipicamente 10 a 12 semanas (INSALL cap. 111).",
        "Placas bloqueadas exigem restrição de carga; hastes permitem compartilhar carga (MASTER).",
        "Revisão/megaprótese: em geral permite carga precoce conforme tolerância.",
        "Reparo do extensor associado: proteção prolongada em extensão (ver tema de ruptura do aparelho extensor).",
      ],
      fisioterapia: [
        "Extensão completa e quadríceps primeiro; flexão progressiva.",
        "Treino de marcha com andador e prevenção de quedas (fator de risco principal).",
      ],
      pode: [
        "Movimentar o joelho conforme liberado.",
        "Andar com andador sem apoiar além do permitido.",
      ],
      naoPode: [
        "Apoiar peso total antes da liberação.",
        "Andar sem dispositivo de auxílio ou em ambientes com risco de queda.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 111 (Tratamento de Fraturas Periprotéticas do Joelho), pp. PDF 1887–1909" },
      { f: "INSALL", ref: "cap. 110 (Fraturas da Patela — fraturas da patela na ATJ, Goldberg)" },
      { f: "INSALL", ref: "cap. 176 (Fraturas Patelares na Artroplastia Total do Joelho)" },
      { f: "MASTER", ref: "cap. 33 (Periprosthetic Fractures After TKA)" },
    ],
  },

  // @@PARTE2@@
];
