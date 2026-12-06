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

  // ───────────────────────────── 5. LUXAÇÃO DO JOELHO ─────────────────────────────
  {
    id: "j-luxacao-joelho",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Luxações e ligamentos",
    titulo: "Luxação do joelho e lesão multiligamentar",
    resumo:
      "Lesão rara e grave que ameaça o membro: a prioridade é reduzir, documentar o estado neurovascular e excluir lesão da artéria poplítea (exame seriado, ITB, angio-TC/arteriografia seletiva). Toda lesão de dois ou mais ligamentos principais deve ser tratada como luxação reduzida espontaneamente. O tratamento cirúrgico precoce (cerca de 2 semanas) supera o conservador; reparo/reconstrução em um ou dois tempos segue o padrão de lesão (Schenck).",
    tags: ["luxação do joelho", "multiligamentar", "Schenck", "artéria poplítea", "ITB", "nervo fibular comum", "fixador externo", "LCA", "LCP", "CPL"],
    secoes: [
      {
        t: "Conceitos-chave e epidemiologia",
        itens: [
          "Definição: perda completa do contato tibiofemoral, com rotura de múltiplos ligamentos. Lesão multiligamentar = rotura de pelo menos duas das quatro estruturas principais (LCA, LCP, CPL/LCL, LCM).",
          "Incidência anual de 1/10.000 a 1/100.000 (0,02% a 0,1% das lesões ortopédicas), provavelmente subestimada porque muitas reduzem sozinhas (INSALL cap. 63).",
          "Mecanismos: alta energia (trânsito), esporte (baixa velocidade) e ultrabaixa velocidade no obeso — até 40% em alguns estudos (queda ao andar em piso plano).",
          "Lesão vascular associada em cerca de 18% e nervosa em cerca de 25% (revisão de Medina); paralisia do fibular comum em 5% a 40%.",
          "Atraso na revascularização além de 6–8 h aumenta muito a amputação: de 13% para 86% quando passou de 8 h; no LEAP, 20% de amputação com lesão vascular.",
          "Uma luxação que reduziu sozinha tem o mesmo risco vascular que a não reduzida.",
        ],
      },
      {
        t: "Anatomia e fisiopatologia vascular e nervosa",
        itens: [
          "Artéria poplítea presa proximalmente no hiato dos adutores e distalmente pelo arco do sóleo: não escapa do estiramento.",
          "Luxação anterior tende a estirar e lesar a íntima; posterior tende a transeccionar (estudo cadavérico de Kennedy). A taxa de lesão arterial é equivalente nas duas direções.",
          "Lesão intimal pode trombosar horas depois: pulso presente na chegada não encerra a vigilância.",
          "Nervo fibular comum preso em volta do colo da fíbula — mais lesado nas luxações posterolaterais; nervo tibial raramente.",
          "Fatores associados a lesão nervosa: IMC alto, fratura da cabeça da fíbula e lesão vascular; jovens recuperam melhor (Peskun).",
        ],
        figs: ["INSALL Fig. 63.1", "INSALL Fig. 63.2", "INSALL Fig. 63.3"],
      },
      {
        t: "Classificação anatômica de Schenck",
        tabela: {
          cab: ["Tipo", "Estruturas lesadas", "Observação"],
          linhas: [
            ["KD-I", "Um cruzado rompido (o outro íntegro) + colateral(is)", "Luxação com um cruzado preservado"],
            ["KD-II", "LCA + LCP, colaterais funcionalmente íntegros", "Bicruzada"],
            ["KD-III M / L", "LCA + LCP + LCM (M) ou LCL/CPL (L)", "O tipo mais comum; o L é o de maior risco ao nervo fibular"],
            ["KD-IV", "Os quatro ligamentos principais", "Maior risco vascular"],
            ["KD-V", "Luxação com fratura periarticular importante", "Fratura-luxação (ex.: Schatzker IV–VI)"],
          ],
        },
        itens: [
          "Sufixos: C = lesão arterial; N = lesão nervosa.",
          "Classificação descritiva (direção da tíbia: anterior, posterior, medial, lateral, rotatória) orienta a manobra de redução, mas não prevê as lesões.",
        ],
      },
      {
        t: "Avaliação de urgência",
        itens: [
          "ATLS; inspeção do membro (pele, cor, temperatura, enchimento capilar); reduzir sem demora após exame neurovascular documentado; repetir RX após a redução (fraturas, congruência).",
          "Pulsos pedioso e tibial posterior comparados ao lado sadio; ITB de base. ITB menor que 0,9 → arteriografia/angio-TC: na série de Mills todos os ITB abaixo de 0,9 tinham lesão cirúrgica e nenhum acima de 0,9 tinha lesão.",
          "Exame físico seriado isolado é seguro em centros que o fazem de forma sistemática: Stannard — 134 joelhos, 7% de lesão arterial, nenhuma complicação nos exames normais. Klineberg — 48% de lesão nos submetidos à arteriografia por exame anormal; nenhuma lesão nos exames normais.",
          "Na dúvida: angio-TC ou arteriografia. Ultrassom venoso antes da cirurgia para excluir TVP.",
          "Indicações cirúrgicas de emergência: lesão arterial, luxação exposta, irredutível ou síndrome compartimental.",
          "Irredutível clássica: posterolateral com o côndilo femoral medial em botoeira pela cápsula medial (cápsula invaginada na articulação) — redução aberta.",
          "Joelho que não se mantém reduzido em tala, exposto ou com reparo vascular → fixador externo transarticular (permite vigiar pele, compartimentos e pulsos).",
          "Nervo fibular: documentar sensibilidade (fibular superficial e profundo) e força; EMG pouco útil nas primeiras 2–3 semanas.",
        ],
      },
      {
        t: "Avaliação ligamentar e imagem",
        itens: [
          "Agudo: exame limitado pela dor; arco de 0° a 30° permite Lachman (LCA), estresse em varo/valgo em extensão e a 30° (abertura em extensão = colateral + cruzado), gaveta posterior/queda posterior (LCP), dial a 30° e 90° (CPL), integridade do extensor.",
          "Aspirar hemartrose ajuda o exame. Lesão do CPL não reconhecida é causa clássica de falha da reconstrução dos cruzados.",
          "RX: direção da luxação, avulsões (cabeça da fíbula, Segond, côndilo medial), alargamento do espaço, subluxação residual; axial para subluxação lateral da patela.",
          "RX sob estresse: gaveta posterior com diferença acima de 12 mm em relação ao lado sadio indica LCP + CPL; varo/valgo quantifica colaterais (OPTEC proc. 25).",
          "RM quando estável: localização da lesão (avulsão × substância média) define reparo × reconstrução; menisco, cartilagem, tendão poplíteo; pode superestimar lesões de canto. Angio-RM é alternativa diagnóstica vascular.",
          "Padrões de edema ósseo de hiperextensão (beijo anterior fêmur-tíbia) com lesão capsular posterior, CPL e risco ao feixe poplíteo (MRIK).",
        ],
        figs: ["OPTEC Fig. 25.1", "OPTEC Fig. 25.3"],
      },
      {
        t: "Decisão terapêutica e momento",
        itens: [
          "Conservador (imobilização prolongada) dá resultados inferiores: reservar a quem não pode operar; nesse caso, órtese articulada até ADM completa antes de qualquer decisão.",
          "Lesão vascular: revascularização primeiro (ressecção e interposição de veia safena reversa; stent coberto só em lesão incompleta), com fasciotomia dos quatro compartimentos; ligamentos não no mesmo ato — reparo definitivo em geral 10 a 14 dias depois.",
          "Momento ideal para lesões com CPL e certos LCM: 10 a 14 dias; aceitável até 3 semanas; depois disso a cicatriz dificulta a reinserção anatômica dos colaterais (os cruzados toleram melhor o atraso) (INSALL cap. 63).",
          "OPTEC: cirurgia em até 2 semanas quando há lesão lateral (reparo das avulsões e dissecção do nervo); LCM e bicruzadas isoladas têm menos urgência; alguns esperam 4–6 semanas para reduzir rigidez.",
          "Cruzados: reconstruir (exceto avulsão do LCP passível de reparo). LCL/CPL: reparo + reconstrução (menos falha). LCM: reparo costuma bastar no agudo; aumentar se tecido ruim.",
          "Um tempo × estagiado: um tempo restaura o pivô central e protege o reparo colateral; estagiado (ex.: LCP e lados primeiro, LCA depois) pode reduzir artrofibrose.",
          "Enxertos: nenhum provou superioridade; autoenxerto dos isquiotibiais/OTPO e aloenxertos são usados — aloenxertos irradiados com 2,5 Mrad ou mais perdem propriedades.",
        ],
      },
      {
        t: "Técnica — sequência sugerida (OPTEC/INSALL)",
        itens: [
          "Exame sob anestesia + fluoroscopia de estresse para fechar o plano; posicionamento que permita flexão estática de 80–90° e acesso a todo o joelho; mesa radiotransparente.",
          "Garrote: pouco ou nenhum uso; não usar após reparo vascular/stent; se usar, não passar de 2 h. Cirurgião vascular de sobreaviso.",
          "Incisão de escape do líquido artroscópico na via colateral planejada (evita síndrome compartimental iatrogênica); bomba com pressão baixa; ponte de pele adequada entre incisões.",
          "Ordem: túneis do LCP e LCA → passar e fixar os enxertos de um lado → dissecar lateral (isolar e proteger o nervo fibular antes de tudo) → reparar/reconstruir CPL → medial → tensionar LCP a 90° (com gaveta anterior), LCA em extensão → testar isometria dos colaterais → fixar CPL/LCL (a 30°, rotação interna) e LCM (a 30°; LOP perto da extensão).",
          "Ao fim, o joelho deve ir de 0° a 90° sem tensão excessiva nos enxertos.",
        ],
        figs: ["OPTEC Fig. 25.15", "INSALL Fig. 63.6"],
      },
      {
        t: "Lesão do nervo fibular comum",
        itens: [
          "Não é emergência cirúrgica. Paralisia incompleta: a maioria recupera totalmente; completa: menos de 40% recuperam a dorsiflexão (revisão de Woodmass).",
          "Krych: 27 pacientes; 18 recuperaram dorsiflexão contra a gravidade (3 com paralisia completa, 15 parcial).",
          "Conduta inicial: órtese tornozelo-pé e fisioterapia para evitar equino.",
          "Exploração e neurólise: alguns fazem no ato da reconstrução (autores do INSALL); a maioria observa 3 meses. Kim: 88% de recuperação motora grau 3 ou mais após neurólise em lesões em continuidade.",
          "Sem recuperação: transferência do tibial posterior (bons resultados em força e marcha, Molund); enxerto de nervo com resultados pobres na experiência dos autores.",
        ],
      },
      {
        t: "Complicações e resultados",
        itens: [
          "Artrofibrose e rigidez: Whelan — 25% precisaram de nova cirurgia por rigidez; ossificação heterotópica em 34%, associada à reconstrução do LCP.",
          "Fanelli (10 anos): instabilidade residual em cerca de 16%, artrose radiográfica em 23%, perda média de flexão de 12,5°.",
          "Manipulação sob anestesia entre 8 e 12 semanas se não atingir 90° de flexão (autores do INSALL).",
          "Precoce × tardio: Liow — Lysholm 87 (agudo, menos de 2 semanas) × 75 (tardio), sem mais artrofibrose no agudo; Mook — agudo com mais instabilidade residual e déficit de flexão, estagiado com mais bons/excelentes.",
          "Fixador externo suplementar na lesão crônica: 73% bons/excelentes × 35% com órtese (Angelini).",
          "Outras: fraturas despercebidas, TVP/TEP, infecção, problemas de ferida, artrose.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Arteriografia rotineira × seletiva",
        texto:
          "O INSALL reúne séries em que exame físico seriado + ITB permitem arteriografia seletiva com segurança (Stannard, Mills, Klineberg) e recomenda angio-TC/arteriografia na dúvida; os autores obtêm angio-RM como padrão antes da reconstrução. Protocolos seletivos dependem de vigilância seriada confiável — em serviço sem essa rotina, a imagem vascular liberal é mais segura.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Momento e estagiamento",
        texto:
          "INSALL: preferência por cirurgia em 10–14 dias (até 3 semanas), reconstrução em tempo único e reparo das avulsões laterais. OPTEC: até 2 semanas se houver lesão lateral, mas reconhece quem espera 4–6 semanas e que o estagiamento pode reduzir artrofibrose. A revisão de Mook (no INSALL) favoreceu o estagiado em bons/excelentes.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Escolha do enxerto",
        texto:
          "INSALL: nenhum enxerto superior; aloenxertos reduzem morbidade da área doadora. OPTEC: prefere autoenxerto, sobretudo para os cruzados (inclusive do joelho contralateral), aceitando aloenxerto pelo número de enxertos necessários.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Carga pós-operatória",
        texto:
          "Autores do INSALL: carga parcial progredindo a total nas primeiras 4 semanas (salvo reconstrução lateral, quando a carga parcial vai até bom controle do quadríceps). OPTEC: carga protegida em geral por 6 semanas, depois progressão.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Definição do KD-I",
        texto:
          "O OPTEC define KD-I como lesão de um cruzado + um colateral; o texto traduzido do INSALL descreve KD-I como luxação com cruzado íntegro. Ambas convergem para luxação em que um dos cruzados está preservado.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "concorda",
        tema: "Reconstrução lateral × reparo medial",
        texto:
          "INSALL e OPTEC concordam: LCL/CPL devem ser reconstruídos (com reparo das avulsões), enquanto o LCM agudo geralmente cicatriza com reparo; cirurgia supera o conservador.",
        fontes: ["INSALL", "OPTEC"],
      },
    ],
    manejo: [
      "Suspeitar de luxação em toda lesão de dois ou mais ligamentos, mesmo com joelho reduzido e trauma de baixa energia no obeso.",
      "Exame neurovascular documentado antes e depois da redução; ITB; pulsos alterados ou ITB menor que 0,9 → angio-TC/arteriografia e cirurgião vascular imediatamente.",
      "Exame normal → internar para exame seriado (pulsos e ITB) por pelo menos 24–48 h.",
      "Reduzir e imobilizar; instável, exposta, irredutível ou com reparo vascular → fixador externo transarticular.",
      "Vigiar síndrome compartimental; ultrassom venoso antes da cirurgia.",
      "RM após estabilização; RX de estresse se dúvida funcional.",
      "Órtese articulada e ADM/quadríceps até a cirurgia; planejar reconstrução em 10–14 dias (até 3 semanas) quando há CPL/LCM.",
      "Nervo fibular: órtese tornozelo-pé e reavaliação seriada; sem recuperação aos 3 meses → discutir transferência tendínea.",
    ],
    orientacoes: {
      conservador: [
        "Somente quem não pode operar: órtese articulada de perna inteira, ADM progressiva até restaurar o movimento.",
        "Esperar instabilidade residual e resultado inferior; reavaliar indicação cirúrgica tardia.",
      ],
      posop: [
        "Órtese articulada travada em extensão completa nas primeiras 4 semanas; isometria e extensão passiva desde o início (INSALL cap. 63).",
        "A partir de 2 semanas: flexão passiva até 90° (em prono, com força anterior na tíbia para proteger o LCP).",
        "Flexão ativa evitada por 6 semanas; órtese retirada em 6 semanas; meta de 0° a 120°.",
        "Quadríceps em cadeia aberta só no arco de 60° a 75° após 4 semanas; isquiotibiais em cadeia aberta proibidos por 12 semanas.",
        "Corrida aos 6 meses se 80% da força do quadríceps; trabalho sedentário em 2–3 semanas, pesado em 6–9 meses; esporte em 9–12 meses.",
      ],
      fisioterapia: [
        "Prioridade: proteger o LCP, recuperar quadríceps e extensão passiva completa.",
        "Movimento passivo contínuo precoce pode ser considerado; bicicleta sem carga e com banco alto (OPTEC).",
        "Manipulação sob anestesia se menos de 90° de flexão entre 8 e 12 semanas.",
      ],
      pode: [
        "Contrair o quadríceps e fazer extensão passiva desde o início.",
        "Andar com muletas e órtese travada conforme carga liberada.",
      ],
      naoPode: [
        "Hiperestender o joelho ou contrair isquiotibiais contra resistência nas primeiras semanas.",
        "Agachar profundamente ou fazer pivô/corrida antes dos prazos.",
        "Ignorar pé frio, dormência ou dor crescente na perna — urgência.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 63 (O Joelho Deslocado), pp. PDF 1353–1382" },
      { f: "OPTEC", ref: "proc. 25 (Multiple-Ligament Knee Injury)" },
      { f: "MRIK", ref: "Non-neoplastic bone marrow disorders — padrões de contusão óssea (hiperextensão)" },
    ],
  },

  // ───────────────────────────── 6. TIBIOFIBULAR PROXIMAL ─────────────────────────────
  {
    id: "j-luxacao-tibiofibular",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Luxações e ligamentos",
    titulo: "Luxação da articulação tibiofibular proximal",
    resumo:
      "Lesão rara e muitas vezes despercebida, típica de queda com joelho fletido e tornozelo invertido. A luxação anterolateral é a mais comum e costuma reduzir de forma fechada com o joelho fletido; instabilidade crônica é tratada com reconstrução ligamentar, preferível à artrodese ou à ressecção da cabeça da fíbula. Sempre examinar o nervo fibular comum.",
    tags: ["tibiofibular proximal", "cabeça da fíbula", "Ogden", "nervo fibular comum", "instabilidade"],
    secoes: [
      {
        t: "Conceitos-chave",
        itens: [
          "Articulação sinovial entre a cabeça da fíbula e a faceta posterolateral da tíbia, estabilizada pelos ligamentos tibiofibulares anterior e posterior e, dinamicamente, pelo bíceps femoral e pelo LCL, que se inserem na cabeça da fíbula.",
          "Mecanismo típico: queda com o joelho fletido, pé invertido e em flexão plantar (paraquedismo, saltos, esportes de giro) — com o joelho fletido, o bíceps e o LCL relaxam e a cabeça da fíbula fica vulnerável.",
          "Pode associar-se a fraturas da tíbia, do tornozelo e a lesões do CPL; em alta energia, rever o complexo lateral.",
          "Frequentemente confundida com lesão meniscal lateral ou do CPL.",
        ],
      },
      {
        t: "Tipos (Ogden)",
        tabela: {
          cab: ["Tipo", "Desvio da cabeça da fíbula", "Comentário"],
          linhas: [
            ["Subluxação", "Hipermobilidade sem luxação", "Frouxidão constitucional, jovens; dor e estalido lateral"],
            ["Anterolateral", "Anterior e lateral", "A mais comum; queda com joelho fletido"],
            ["Posteromedial", "Posterior e medial", "Trauma direto; maior risco ao nervo fibular"],
            ["Superior", "Proximal", "Associada a fratura da tíbia/encurtamento ou lesão da membrana interóssea"],
          ],
        },
      },
      {
        t: "Diagnóstico",
        itens: [
          "Dor lateral, proeminência anormal (anterolateral) ou depressão (posteromedial) da cabeça da fíbula; dor que piora ao mover o tornozelo.",
          "Exame do nervo fibular comum (dorsiflexão do tornozelo e do hálux, sensibilidade dorsal do pé).",
          "Instabilidade crônica: teste de translação anteroposterior da cabeça da fíbula com o joelho fletido, comparando com o lado sadio.",
          "RX AP e perfil comparativos: alteração da sobreposição tibiofibular; a TC axial comparativa confirma o desvio.",
          "RM: lesões ligamentares associadas (CPL, LCL, bíceps) e diagnóstico diferencial com cisto/ganglion da tibiofibular proximal, que pode comunicar com o joelho (MRIK).",
        ],
      },
      {
        t: "Tratamento",
        itens: [
          "Aguda (anterolateral/posteromedial): redução fechada sob analgesia/sedação com o joelho fletido (relaxa bíceps e LCL), pressão direta sobre a cabeça da fíbula, às vezes com rotação do pé; um estalido costuma confirmar a redução.",
          "Após a redução: proteção curta (imobilizador/órtese) e retorno progressivo; evitar flexão profunda com carga no início.",
          "Irredutível ou instável após redução: redução aberta (expor e proteger o nervo fibular) com fixação temporária (parafuso tibiofibular ou dispositivo de sutura com botão) e reparo ligamentar.",
          "Superior associada a fratura da tíbia: tratar a fratura; a articulação costuma se reduzir com o comprimento restaurado.",
          "Instabilidade crônica sintomática: reconstrução ligamentar anatômica (enxerto tendíneo ou parte do bíceps) preferível; artrodese tibiofibular pode transferir dor ao tornozelo; ressecção da cabeça da fíbula exige reinserir LCL e bíceps.",
        ],
      },
      {
        t: "Complicações",
        itens: [
          "Lesão do nervo fibular comum (na lesão ou na cirurgia).",
          "Instabilidade recorrente/dor lateral crônica; artrose da articulação.",
          "Diagnóstico perdido por ser confundido com lesão meniscal ou ligamentar.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Base deste tema",
        texto:
          "O capítulo 64 do INSALL (Dislocation of the Proximal Tibiofibular Joint) existe apenas como título na edição enviada (conteúdo on-line, em inglês), e as demais fontes não têm texto sobre a lesão — o MRIK só aborda os cistos da articulação. Este tema foi escrito com conhecimento consolidado (classificação de Ogden, redução fechada com joelho fletido, reconstrução na instabilidade crônica) e não traz números por falta de fonte confirmada. Revisar com o capítulo on-line quando disponível.",
        fontes: ["INSALL", "MRIK"],
      },
    ],
    manejo: [
      "Perguntar mecanismo (queda com joelho fletido e pé invertido), estalido, sintomas de falseio lateral.",
      "Palpar a cabeça da fíbula e comparar com o lado sadio; testar translação anteroposterior com o joelho fletido.",
      "Examinar e documentar o nervo fibular comum.",
      "RX AP e perfil comparativos; TC axial se dúvida.",
      "Aguda → redução fechada com joelho fletido e pressão direta; RX de controle; reexaminar o nervo.",
      "Irredutível, instável ou com lesão do CPL → cirurgia (redução aberta, fixação temporária, reparo).",
      "Dor/instabilidade crônica → RM para lesões associadas e planejar reconstrução ligamentar.",
    ],
    orientacoes: {
      conservador: [
        "Após redução estável: imobilizador por curto período e retorno progressivo à carga.",
        "Subluxação atraumática: fortalecimento e, às vezes, faixa/tira abaixo da cabeça da fíbula para alívio sintomático.",
      ],
      posop: [
        "Após fixação/reconstrução: órtese, carga protegida no início e evitar flexão profunda com carga até a liberação.",
        "Remoção do parafuso tibiofibular temporário, quando usado, antes de liberar atividades plenas.",
      ],
      fisioterapia: [
        "ADM progressiva, quadríceps e isquiotibiais (sem flexão resistida intensa no início).",
        "Propriocepção e retorno gradual a giros e saltos.",
      ],
      pode: ["Andar com proteção conforme liberado.", "Exercícios de quadríceps e ADM leve."],
      naoPode: [
        "Agachar fundo ou saltar nas primeiras semanas.",
        "Ignorar fraqueza para levantar o pé ou formigamento no dorso do pé.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 64 (Dislocation of the Proximal Tibiofibular Joint) — apenas título na edição enviada" },
      { f: "MRIK", ref: "Cystic lesions around the knee — cistos da tibiofibular proximal (diagnóstico diferencial)" },
    ],
  },

  // ───────────────────────────── 7. APARELHO EXTENSOR ─────────────────────────────
  {
    id: "j-ruptura-extensor",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Aparelho extensor",
    titulo: "Ruptura dos tendões quadricipital e patelar",
    resumo:
      "Quadricipital: homem de meia-idade, doença sistêmica, rotura junto ao polo superior e patela baixa. Patelar: menos de 40 anos, tendinopatia prévia, rotura no polo inferior e patela alta. Rotura completa = cirurgia precoce (transóssea ou âncoras); o atraso piora o resultado. Após ATJ, o reparo primário falha com frequência e a regra é reconstruir com aloenxerto bem tensionado ou malha sintética.",
    tags: ["tendão quadricipital", "tendão patelar", "aparelho extensor", "reparo transósseo", "âncoras", "Codivilla", "malha sintética", "aloenxerto", "ATJ"],
    secoes: [
      {
        t: "Conceitos-chave",
        itens: [
          "Mecanismo: contração excêntrica do quadríceps com o joelho fletido e pé apoiado; o aparelho extensor normal suporta até 17,5 vezes o peso corporal — rotura de baixa energia indica tendão degenerado.",
          "Quadricipital: cerca de 1,37/100.000 por ano, predomínio em homens de meia-idade; quedas simples em 61,5% (meta-análise de 319 casos).",
          "Patelar: cerca de seis vezes mais rara que a quadricipital, em geral abaixo de 40 anos; tendinopatia/microtrauma, corticoide local, anabolizantes, doenças inflamatórias.",
          "Fatores sistêmicos (sobretudo nas bilaterais): doença renal crônica/hemodiálise, diabetes, hiperparatireoidismo, AR, LES, gota, obesidade, corticoide, fluoroquinolona; ATJ e liberação lateral prévias.",
          "Diagnóstico ainda é perdido em 10% a 50% dos casos (INSALL cap. 70).",
        ],
      },
      {
        t: "Anatomia aplicada",
        itens: [
          "Tendão quadricipital trilaminar: reto femoral (superficial), vastos medial e lateral (média), vasto intermédio (profunda).",
          "Zona hipovascular a 1–2 cm do polo superior: local mais comum da rotura espontânea; acima de 40 anos predomina na junção osteotendínea, abaixo de 40 na substância média.",
          "Zonas da rotura quadricipital: 1 (0–1 cm do polo) em 35,6%, 2 (1–2 cm) em 41,4%, 3 (mais de 2 cm) em 12,1%.",
          "Tendão patelar: comprimento médio de 4,6 cm (3,5–5,5); espessura de cerca de 4–7 mm; inserções fibrocartilaginosas pouco vascularizadas (polo inferior é o local típico).",
          "Retináculos medial e lateral transmitem força: se íntegros, o paciente pode ainda elevar a perna estendida.",
          "Maior força no tendão patelar perto de 60° de flexão.",
        ],
      },
      {
        t: "Diagnóstico",
        itens: [
          "Dor, derrame e perda da extensão ativa após tropeço/queda; defeito palpável acima (quadricipital) ou abaixo (patelar) da patela.",
          "Elevação da perna estendida impossível ou com déficit de extensão; rotura parcial em jovem atleta pode manter alguma função.",
          "RX perfil: patela baixa (quadricipital) ou alta (patelar; patela alta em 90% e avulsão do polo inferior em 37% em 38 casos); calcificações; apagamento da sombra tendínea ou do coxim de Hoffa.",
          "US: sensibilidade 100% e especificidade 67% para rotura quadricipital (Perfitt) — operador-dependente.",
          "RM: exame de escolha na dúvida (100% de sensibilidade e especificidade na mesma série); diferencia parcial × completa, localiza a rotura e mostra lesões intra-articulares associadas.",
        ],
        figs: ["INSALL Fig. 70.1"],
      },
      {
        t: "Decisão terapêutica",
        itens: [
          "Parcial com extensão ativa preservada: conservador. Quadricipital — imobilização em extensão por pelo menos 6 semanas (gesso ou órtese articulada travada), depois ADM progressiva. Patelar — extensão por 2 semanas, ADM progressiva por 4 semanas, fortalecimento após 6 semanas (INSALL cap. 70).",
          "Completa ou parcial com déficit funcional: cirurgia, independentemente da idade.",
          "Operar cedo: atraso de 1 a 2 semanas piorou o resultado em várias séries (Rougraff, Siwek, Wenzl); Negrin associou os melhores resultados ao reparo em até 5 dias. OPTEC: tendão patelar idealmente em até 3 semanas para evitar retração da patela.",
        ],
      },
      {
        t: "Técnica — tendão quadricipital",
        itens: [
          "Incisão mediana; retalhos de espessura total para avaliar toda a extensão da rotura retinacular; drenar hematoma e desbridar até tecido sadio.",
          "Substância média com tecido bom: sutura término-terminal com fio não absorvível nº 2/5 (Krackow); técnica de Scuderi (retalho triangular do tendão proximal dobrado sobre o reparo).",
          "Junção osteotendínea (a mais comum): suturas transósseas = padrão. Calha transversa no polo superior o mais posterior possível (perto da cartilagem, para não basculhar a patela); três túneis longitudinais com 1–1,5 cm de distância (fio de Beath ou guia de LCA); Krackow nº 5 nas bordas do tendão; nós com o joelho em extensão total; retináculos com absorvível nº 0; testar 20–30° de flexão sem abrir.",
          "Âncoras (2–3 no polo superior): menos afastamento sob carga cíclica e maior carga de falha em biomecânica, menos dissecção do polo inferior e sem nós palpáveis no tendão patelar; custo maior.",
          "Reforço (fio, fita de poliéster) se houver dúvida sobre a resistência.",
          "Crônica: liberar o quadríceps do fêmur para ganhar excursão; se não aproxima, alongamento em V invertido de Codivilla protegido por cerclagem; casos extremos: isquiotibiais + malha de polipropileno.",
        ],
        figs: ["INSALL Fig. 70.3", "INSALL Fig. 70.4", "INSALL Fig. 70.6"],
      },
      {
        t: "Técnica — tendão patelar",
        itens: [
          "Incisão mediana ao lado (não sobre) da tuberosidade — pele fina, mais problema de ferida; abrir e preservar o paratendão.",
          "Avulsão do polo inferior: calha horizontal na metade posterior do polo inferior, perto da cartilagem; Krackow nº 5 (duas a três suturas) nas metades medial e lateral; três túneis longitudinais; nós no polo superior sobre osso.",
          "Antes de amarrar: testar altura — a 45° de flexão, o polo inferior deve ficar acima do teto da incisura intercondilar; RX intraoperatória para não criar patela baixa.",
          "Proteção opcional com sutura forte ou fita circunferencial pela patela e cortical anterior da tíbia; testar 90° de flexão.",
          "Âncoras no polo inferior: alternativa (evita lesão condral dos túneis), mas uma série teve 21% de falha (Bushnell).",
          "Substância média: suturas entrelaçadas com fixação em túneis patelares e na tuberosidade.",
          "Tecido ruim: reforço com semitendíneo (e grácil), mantendo a inserção distal e passando em quadro pela patela e tuberosidade.",
          "Crônica: mobilizar patela e quadríceps (calhas, vasto intermédio, liberação lateral); reconstrução com isquiotibiais e cerclagem, plastia em Z ou aloenxerto de tendão calcâneo com bloco ósseo encaixado na tuberosidade (OPTEC). Planejar altura pela RX do lado sadio; tendão frouxo em extensão total.",
        ],
        figs: ["INSALL Fig. 70.7", "INSALL Fig. 70.9", "INSALL Fig. 70.10", "OPTEC Fig. 26.27"],
      },
      {
        t: "Ruptura do aparelho extensor após ATJ",
        itens: [
          "Incidência das complicações do extensor após ATJ de 1% a 12%; quadricipital 0,1% a 1,1% (na Mayo, menos de 1% em 23.800 ATJ, parciais duas vezes mais comuns que completas); patelar 0,17% a 1,4% (INSALL cap. 177).",
          "Fatores: AR, diabetes, doença renal, múltiplas cirurgias, OTA ou realinhamento prévios, patelectomia, joelho rígido; corte do quadríceps mal feito (transeccionar em vez de estender pelo músculo) e eversão forçada na revisão. Em exposição difícil, preferir o corte do quadríceps (quadriceps snip) correto ou a osteotomia da TAT.",
          "Excluir infecção sempre (VHS, PCR, aspiração).",
          "Parciais/déficit de extensão leve: conservador (extensão por 4–6 semanas, fortalecimento, órtese).",
          "Reparo primário completo falha: quadricipital — re-ruptura de 40% e complicações em 55% (Dobbs); patelar — 11 de 13 (85%) falharam (Rand).",
          "Reconstrução: aloenxerto de todo o aparelho extensor ou de tendão calcâneo, congelado fresco (o liofilizado falhou mais), tensionado firmemente em extensão completa — com tensão frouxa todos falharam (Burnett); retalho do gastrocnêmio medial (com ou sem aloenxerto) quando falta cobertura.",
          "Malha sintética de polipropileno (preferência dos autores do cap. 177): malha dobrada em 8–10 camadas formando tubo; 3–4 cm cimentados em canal na tíbia proximal entre a tuberosidade e o componente, com parafuso esponjoso transfixante; passada de profundo para superficial; vasto lateral trazido distalmente e suturado à malha; vasto medial avançado por cima (jaquetão); a flexão intraoperatória não deve passar de 30–40°; cobertura completa com tecido do paciente.",
          "Resultado da malha (Browne-Hanssen, 13 rupturas do tendão patelar): déficit de extensão de 36° para 10° (2,8° excluindo complicações); 4 complicações, todas em joelhos com falha prévia de cirurgia do extensor.",
        ],
        figs: ["INSALL Fig. 177.1", "INSALL Fig. 177.2", "INSALL Fig. 177.4", "INSALL Fig. 177.8"],
      },
      {
        t: "Complicações e resultados",
        itens: [
          "Joelho nativo, reparo agudo da quadricipital: Negrin — 93 pacientes, 8% de re-ruptura e 8% de complicação de ferida; Boudissa — flexão ativa média de 133°, 97% voltaram ao trabalho.",
          "Tendão patelar agudo (meta-análise de 354 reparos): reparo primário reforçado (cerclagem, cabo ou suturas) com a menor falha (2%); reparo agudo com aloenxerto + cerclagem com a maior (50%). Crônicos: autoenxerto sem falhas e 6% de complicações.",
          "Re-ruptura geralmente ligada a retorno vigoroso antes do fim da reabilitação.",
          "Outras: patela baixa (reparo patelar), rigidez, sintomas patelofemorais, problemas de ferida.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Pós-operatório: imobilização × movimento precoce",
        texto:
          "INSALL (cap. 70): gesso/órtese em extensão por 6 semanas com carga conforme tolerância, depois órtese articulada até 90° e força suficiente. OPTEC (procs. 26 e 27): órtese travada em extensão, fisioterapia a partir da 1ª semana, flexão iniciando cerca de 10° abaixo do limite seguro testado na cirurgia e aumentando 10° por semana, com cerca de 90° em 6 semanas. O INSALL cita autores que também usam ADM precoce (Bhargava, Marder, West).",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Transóssea × âncoras",
        texto:
          "Biomecânica favorece âncoras (menos afastamento, maior carga de falha), mas a clínica não confirma superioridade e uma série de âncoras no tendão patelar teve 21% de falha. Transóssea segue como padrão no INSALL; o OPTEC aceita ambas.",
        fontes: ["INSALL", "OPTEC"],
      },
      {
        tipo: "diverge",
        tema: "Efeito do atraso",
        texto:
          "Konrath não encontrou prejuízo com o atraso do reparo quadricipital; Rougraff, Siwek, Scuderi e Wenzl encontraram piores resultados após poucos dias a 2 semanas. Na prática: operar o mais cedo possível.",
        fontes: ["INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Após ATJ, reconstruir em vez de reparar",
        texto:
          "INSALL (caps. 70, 176 e 177) e MASTER (cap. 33) concordam: reparo primário isolado falha muito após ATJ; usar aloenxerto do aparelho extensor/calcâneo bem tensionado ou malha sintética. O cap. 177 do INSALL prefere a malha pela simplicidade, custo e confiabilidade.",
        fontes: ["INSALL", "MASTER"],
      },
    ],
    manejo: [
      "Perguntar mecanismo, doenças sistêmicas (renal, diabetes, AR), corticoide/anabolizante/fluoroquinolona, tendinopatia prévia, ATJ.",
      "Palpar defeito; testar elevação da perna estendida e extensão contra gravidade; comparar altura da patela.",
      "RX perfil (Insall-Salvati); US ou RM se dúvida entre parcial e completa.",
      "Parcial com extensão preservada → imobilização em extensão e reavaliação seriada.",
      "Completa → cirurgia o mais cedo possível (idealmente na primeira semana).",
      "Crônica (retração) → planejar mobilização, Codivilla/enxerto/aloenxerto e RX do lado sadio para a altura patelar.",
      "Após ATJ → excluir infecção; não fazer reparo primário isolado; planejar aloenxerto ou malha.",
      "Seguimento: RX pós-operatória (patela baixa?), proteção até força suficiente; re-ruptura geralmente vem de retorno precoce.",
    ],
    orientacoes: {
      conservador: [
        "Rotura parcial quadricipital: imobilização em extensão por pelo menos 6 semanas, depois órtese articulada liberando flexão gradualmente.",
        "Rotura parcial patelar: extensão por 2 semanas, ADM progressiva por 4 semanas, fortalecimento após 6 semanas.",
      ],
      posop: [
        "Joelho nativo (INSALL): gesso/órtese em extensão por 6 semanas com carga conforme tolerância e muletas; depois órtese articulada até 90° e força suficiente.",
        "Alternativa de movimento precoce (OPTEC): fisioterapia na 1ª semana, flexão progressiva de 10° por semana a partir do limite seguro testado na cirurgia; cerca de 90° em 6 semanas; retirar a órtese quando o quadríceps controlar o membro (em geral por volta de 8 semanas).",
        "Malha após ATJ (INSALL cap. 177): imobilizador por 10–12 semanas; depois órtese com flexão limitada: 0–45° no 1º mês, 0–60° no 2º, 0–75° no 3º, 0–90° no 4º, com carga parcial.",
      ],
      fisioterapia: [
        "Isometria de quadríceps e elevação da perna estendida desde o início (com órtese travada).",
        "Flexão progressiva dentro dos limites; fortalecimento após a cicatrização tendínea.",
        "Retorno ao esporte só com força e ADM recuperadas.",
      ],
      pode: [
        "Andar com a órtese travada em extensão e muletas.",
        "Contrair o quadríceps.",
      ],
      naoPode: [
        "Dobrar o joelho além do liberado ou andar sem a órtese nas primeiras semanas.",
        "Agachar, saltar ou subir escadas sem apoio antes da liberação.",
        "Receber injeção de corticoide no tendão.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 70 (Rompimento dos Tendões Quadríceps e Patelar), pp. PDF 1682–1717" },
      { f: "INSALL", ref: "cap. 177 (Ruptura do Mecanismo Extensor após ATJ)" },
      { f: "INSALL", ref: "cap. 176 (Fraturas Patelares na ATJ — reconstrução do extensor crônico)" },
      { f: "OPTEC", ref: "proc. 26 (Acute and Chronic Patellar Tendon Ruptures) e proc. 27 (Quadriceps Tendon Repair)" },
      { f: "MASTER", ref: "cap. 33 (reforço com aloenxerto/malha)" },
    ],
  },

  // ───────────────────────────── 8. PEDIÁTRICO ─────────────────────────────
  {
    id: "j-fx-espinha-fisarias",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Pediátrico",
    titulo: "Fraturas da espinha tibial e fraturas fisárias do joelho",
    resumo:
      "Na criança, a avulsão da espinha tibial é o equivalente da lesão do LCA: Meyers-McKeever define a conduta, e o menisco aprisionado é o principal obstáculo à redução. As fraturas fisárias do fêmur distal e da tíbia proximal são de alta energia, ameaçam a artéria poplítea e causam distúrbio de crescimento com frequência, mesmo sem desvio — exigem redução delicada e seguimento até a maturidade.",
    tags: ["espinha tibial", "eminência", "Meyers-McKeever", "Salter-Harris", "fise", "tuberosidade tibial", "sleeve fracture", "criança"],
    secoes: [
      {
        t: "Espinha tibial — conceitos",
        itens: [
          "Avulsão condroepifisária da inserção do LCA na espinha anteromedial; 8 a 14 anos; cerca de 2% das lesões do joelho ou 3 por 100 mil crianças por ano (INSALL cap. 117).",
          "Mecanismo: rotação externa + valgo (também hiperextensão, hiperflexão); clássico em queda de bicicleta e, cada vez mais, no esporte.",
          "Incisura mais larga favorece avulsão; incisura estreita favorece rotura intrassubstancial do LCA (Kocher).",
          "O LCA estira antes de o osso falhar: frouxidão residual é comum mesmo com redução anatômica.",
          "Variante puramente cartilaginosa abaixo de 9 anos — a RX subestima o fragmento.",
        ],
      },
      {
        t: "Espinha tibial — classificação de Meyers-McKeever (modificada por Zaricznyj)",
        tabela: {
          cab: ["Tipo", "Desvio", "Conduta usual"],
          linhas: [
            ["1", "Mínimo", "Imobilização"],
            ["2", "Terço/metade anterior elevado, dobradiça posterior íntegra", "Tentar redução fechada (aspirar, extensão); se não reduz → cirurgia"],
            ["3", "Separação completa, geralmente rodado", "Cirurgia (redução fechada quase sempre falha)"],
            ["4", "Cominutivo", "Cirurgia (sutura preferível)"],
          ],
        },
        itens: [
          "Boa concordância entre tipo 1 e 2/3; difícil separar 2 de 3.",
          "Edmonds: tratamento cirúrgico recomendado para desvio acima de 5 mm (INSALL cap. 118).",
        ],
        figs: ["INSALL Fig. 117.3"],
      },
      {
        t: "Espinha tibial — avaliação e lesões associadas",
        itens: [
          "Hemartrose volumosa, joelho fletido por espasmo, bloqueio da extensão se fragmento elevado; Lachman positivo; examinar colaterais e o joelho contralateral (frouxidão fisiológica).",
          "RX AP, perfil e túnel (incisura); TC para medir desvio quando incerto. É uma fratura funcional do LCA: o essencial é a inserção do LCA reduzida.",
          "RM: casos de fragmento pouco ossificado e para menisco/colaterais/fise; arteriografia se pulsos anormais ou suspeita de luxação.",
          "Aprisionamento (corno anterior do menisco medial, ligamento intermeniscal, raramente menisco lateral): 26% no tipo 2 e 65% no tipo 3 (Kocher, 80 casos); Mitchell — tipo 2: 29% aprisionamento, 33% lesão meniscal; tipo 3: 48% aprisionamento.",
          "Redução fechada funcionou em cerca de metade dos tipo 2 (26/49) e em nenhum dos 57 tipo 3 (Kocher).",
          "Associação com outras lesões (menisco, cápsula, colaterais, osteocondrais) em quase 40% (INSALL cap. 118).",
        ],
        figs: ["INSALL Fig. 117.1", "INSALL Fig. 117.5"],
      },
      {
        t: "Espinha tibial — técnica",
        itens: [
          "Fechado (tipo 1 e 2 redutível): aspirar e infiltrar anestésico; gesso/órtese longa em 0–20° (extensão total ajuda quando o fragmento se estende aos platôs); RX em 1–2 semanas; imobilização por cerca de 6 semanas.",
          "Artroscopia (ou artrotomia parapatelar medial): esvaziar hematoma, bomba a cerca de 35 mmHg, garrote; ressecar parte do coxim; retirar o menisco aprisionado com probe e sutura de reparo de fora para dentro; desbridar o leito.",
          "Leve sobre-redução (1–2 mm, rebaixando o fragmento) para compensar o estiramento do LCA.",
          "Parafuso: fragmento maior que 1 cm²; parafusos canulados de 3,5 mm parcialmente rosqueados com arruela, por portais superomedial/superolateral, sob fluoroscopia — sem cruzar a fise proximal da tíbia (risco de parada de crescimento e recurvato). Conferir que a cabeça não impacta em extensão.",
          "Sutura (preferida em fragmentos pequenos/cominutivos; sem remoção de material): guia de LCA a 55–60°, dois túneis com ponte óssea de pelo menos 1 cm na tíbia medial, suturas passadas pela base do LCA (não precisa atravessar o fragmento), amarradas com o joelho a 30°. Fios lisos podem atravessar a fise sem relato de parada de crescimento.",
          "FiberWire teve maior carga de falha; PDS II foi inferior (cadáver).",
        ],
        figs: ["INSALL Fig. 117.8", "INSALL Fig. 117.10"],
      },
      {
        t: "Espinha tibial — prognóstico e complicações",
        itens: [
          "Bom prognóstico com redução satisfatória; frouxidão residual frequente sem déficit funcional (Lachman positivo em 51% e 64% em séries clássicas; KT-1000 com 3,5 mm no tipo 2 e 4,5 mm no tipo 3).",
          "Sem evidência de superioridade entre artroscopia × aberta ou parafuso × sutura.",
          "Artrofibrose e perda de extensão: Wiley — perda objetiva de extensão em 100%; ADM precoce (dentro de 4 semanas) acelera retorno e reduz artrofibrose (Patel).",
          "Consolidação viciosa (impacto em extensão → ressecção/reinserção ou reconstrução do LCA), pseudartrose (mais nas tratadas com imobilização), distúrbio de crescimento por síntese transfisária.",
        ],
      },
      {
        t: "Fise distal do fêmur",
        itens: [
          "Criança mais velha, alta energia; Salter-Harris II a mais comum; quatro vezes mais em meninos; valgo abre a fise medial com cunha metafisária lateral (Thurston-Holland). Hiperextensão → risco neurovascular.",
          "Lesão da artéria poplítea em cerca de 3%; angiografia como padrão diante de suspeita.",
          "Distúrbio de crescimento em 52% (revisão sistemática); maior no SH IV, menor no SH I; 31% mesmo sem desvio. Pelo menos 20% evoluem com deformidade angular/parada exigindo correção; geralmente evidente entre 6 meses e 1 ano.",
          "Evitar RX sob estresse (agride a fise); usar RM se RX inconclusiva.",
          "SH I/II: redução fechada delicada — 90% tração e 10% manipulação, poucas tentativas; flexão relaxa o gastrocnêmio (difícil julgar o coronal fletido). Periósteo interposto → mini-incisão. Fixar: sem fixação, 43% desviaram no gesso contra nenhum com fixação (Thompson). Parafusos na cunha metafisária (paralelos à fise) ou fios lisos cruzando a fise.",
          "SH III/IV: redução aberta anatômica com visão articular; parafusos epifisários/metafisários sem cruzar a fise; titânio facilita RM futura.",
          "Pós-operatório: gesso/órtese em 0–30° (incluir pelve em coxas curtas e grossas), sem carga por 3 semanas, fios retirados em 4 semanas (risco de joelho séptico), imobilização até 6 semanas.",
        ],
        figs: ["INSALL Fig. 118.2", "INSALL Fig. 118.3"],
      },
      {
        t: "Fise proximal da tíbia e tuberosidade",
        itens: [
          "Tíbia proximal: rara (protegida por LCM, LCL e isquiotibiais), pico entre 10 e 12 anos, hiperextensão; SH I/II nos mais jovens, III/IV por volta de 14 anos.",
          "Desvio posterior da metáfise ameaça a artéria poplítea (2 de 39 com insuficiência vascular, Shelton-Canale); considerar internar mesmo as pouco desviadas (compartimento).",
          "Redução anatômica (fise e articulação); parafusos se houver cunha metafisária; fios lisos se precisar cruzar a fise, retirados cedo. RX panorâmica dos membros aos 6 meses e 1 ano.",
          "Fratura de Cozen (metáfise proximal): valgo progressivo por até 2 anos mesmo com bom alinhamento inicial; tratar com gesso longo moldado em varo e observar — osteotomia raramente indicada.",
          "Tuberosidade: 11–12 anos (fise fechando), meninos, salto com contração excêntrica. Watson-Jones modificada por Ogden (I pequena porção, II toda a tuberosidade, III extensão intra-articular; A sem cominuição, B cominutiva) + tipo IV de Ryu (avulsão que se estende à cortical posterior da tíbia).",
          "Testar extensão ativa; TC/RM se suspeita de extensão articular (RX subestima). Desvio ou extensão articular → redução e parafusos (fise já fechando); tipo IV tratar como tuberosidade, não com fios lisos isolados (risco de pseudartrose da tuberosidade).",
          "Complicação: síndrome compartimental (artéria recorrente tibial anterior); recurvato raro, só em menores de 11–12 anos.",
        ],
        figs: ["INSALL Fig. 118.6", "INSALL Fig. 118.11", "INSALL Fig. 118.12"],
      },
      {
        t: "Fratura em manga (sleeve) da patela",
        itens: [
          "A fratura de patela mais comum na criança: avulsão de grande manga cartilaginosa do polo inferior (raramente superior) com pequena lasca óssea — fácil de não ver na RX.",
          "Suspeitar após contração excêntrica com perda da extensão ativa e defeito palpável; RM ou US confirmam.",
          "Sem desvio: gesso em extensão. Desviada: redução aberta e banda de tensão; sem tratamento oportuno → patela alongada e falha do aparelho extensor.",
        ],
        figs: ["INSALL Fig. 118.14", "INSALL Fig. 118.15"],
      },
      {
        t: "Diagnóstico diferencial: edema perifisário focal (FOPE)",
        itens: [
          "Adolescente com dor vaga de esforço; RM com edema em estrela centrado na fise em fechamento (fêmur, tíbia ou fíbula). Não é fratura; tratar com AINE, fisioterapia e/ou órtese.",
        ],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Posição de imobilização e redução da espinha tibial",
        texto:
          "Cap. 117 do INSALL: redução em extensão total ou 20–30° e gesso em 0–20°; cap. 118: fraturas sem desvio em gesso com o membro em extensão e redução do tipo 2 em extensão ou a 30°. Meyers e McKeever usavam 20° de flexão. Ambos os capítulos concordam em leve sobre-redução na cirurgia.",
        fontes: ["INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Parafuso × sutura, artroscopia × aberta",
        texto:
          "Os caps. 117 e 118 do INSALL concordam: não há evidência de superioridade clínica entre os métodos; sutura é preferível em fragmentos pequenos/cominutivos e evita material e risco fisário; parafuso nunca deve cruzar a fise.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Cirurgia × artrofibrose",
        texto:
          "Edmonds (INSALL cap. 118): cirurgia dá melhor redução, mas mais artrofibrose; tratamento fechado tem menos artrofibrose, porém mais frouxidão/aprisionamento com nova cirurgia. Vander Have descreveu artrofibrose pós-operatória que exigiu nova cirurgia na maioria. Movimento precoce (até 4 semanas) mitiga o problema.",
        fontes: ["INSALL"],
      },
    ],
    manejo: [
      "Criança com hemartrose pós-trauma: RX AP, perfil e túnel; examinar pulsos e extensão ativa.",
      "Espinha tibial tipo 1 → gesso/órtese em 0–20°, RX em 1–2 semanas.",
      "Tipo 2 → aspirar, infiltrar e tentar reduzir em extensão; não reduziu ou redesviou → cirurgia.",
      "Tipo 3/4 → artroscopia (menisco aprisionado é a regra) com sutura ou parafuso epifisário.",
      "Fise distal do fêmur/proximal da tíbia → exame vascular seriado, considerar internar; nada de RX de estresse (RM se dúvida).",
      "Redução delicada (tração), fixar sempre que desviada; SH III/IV → redução aberta anatômica.",
      "Tuberosidade/sleeve com perda de extensão → cirurgia; TC/RM se suspeita articular.",
      "Seguir até 1 ano (ou maturidade) com RX panorâmica para barra fisária, discrepância e deformidade angular; avisar a família desde o início.",
    ],
    orientacoes: {
      conservador: [
        "Espinha tibial: imobilização por cerca de 6 semanas até consolidar; depois órtese articulada/de LCA e fisioterapia; retorno ao esporte em torno de 3 meses, órtese esportiva por 6–12 meses (INSALL cap. 117).",
        "Fratura de Cozen: gesso longo moldado em varo e observação do valgo por até 2 anos.",
        "Elevar a perna e controlar o edema; RX em 1–2 semanas para detectar desvio.",
      ],
      posop: [
        "Espinha tibial operada: órtese articulada, carga parcial por 6 semanas; ADM 0–30° nas 2 primeiras semanas, 0–90° nas 2 seguintes, depois livre; órtese em extensão à noite; RX com 2 e 6 semanas; esporte em 12–16 semanas (INSALL cap. 117). Criança pequena que não colabora: gesso em 20–30° por 4 semanas.",
        "Fise distal do fêmur: gesso/órtese em 0–30°, sem carga por 3 semanas, fios retirados em 4 semanas, imobilização até 6 semanas (INSALL cap. 118).",
        "Tuberosidade/sleeve: proteção em extensão até consolidação, depois ADM progressiva.",
      ],
      fisioterapia: [
        "ADM precoce (dentro de 4 semanas) para prevenir artrofibrose e perda de extensão.",
        "Quadríceps, propriocepção e treino específico do esporte na fase final.",
      ],
      pode: [
        "Movimentar dentro dos limites da órtese.",
        "Atividades escolares sem carga no membro conforme liberado.",
      ],
      naoPode: [
        "Esportes, saltos e pivô antes da liberação.",
        "Retirar gesso/órtese por conta própria (crianças menores precisam de supervisão).",
        "Faltar às consultas de seguimento do crescimento.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 117 (Fraturas da Espinha Tibial), pp. PDF 2000–2016" },
      { f: "INSALL", ref: "cap. 118 (Fraturas Fisárias no Joelho), pp. PDF 2017–2044" },
      { f: "MRIK", ref: "Non-neoplastic bone marrow disorders — avulsões ocultas da eminência e da tuberosidade" },
    ],
  },

  // ───────────────────────────── 9. PARTES MOLES ─────────────────────────────
  {
    id: "j-partes-moles",
    regiao: "joelho",
    aba: "trauma",
    grupo: "Partes moles",
    titulo: "Partes moles e ferida problemática no joelho",
    resumo:
      "O joelho tem envelope fino, sem músculo sobre a face anterior: a ferida é a porta da infecção profunda. Planeje a incisão respeitando cicatrizes (a mais lateral quando há várias paralelas), trate a drenagem persistente e o hematoma cedo (desbridamento com troca do polietileno) e use a escada reconstrutiva — enxerto, retalho fasciocutâneo, gastrocnêmio medial e retalho livre — sem atrasar a cobertura de prótese exposta.",
    tags: ["ferida", "partes moles", "incisão", "necrose de pele", "gastrocnêmio medial", "pressão negativa", "expansor", "retalho livre", "ATJ"],
    secoes: [
      {
        t: "Conceitos-chave",
        itens: [
          "Complicações de ferida (cicatrização precária, necrose, infecção superficial) em até 20% das ATJ (INSALL cap. 107).",
          "Fatores sistêmicos: tabagismo, diabetes, obesidade, desnutrição, anemia, corticoide, imunossupressão, radioterapia, doença vascular periférica e venosa, quimioterapia, idade.",
          "Fatores locais: cicatriz que não pode ser incorporada, ponte de pele estreita, radiação/queimadura, pele aderida, correção de deformidade grave (falta de pele distal na tíbia ao corrigir varo/rotação), trauma prévio.",
          "Oxigênio tecidual adequado é indispensável para síntese de colágeno; edema e hematoma reduzem a perfusão.",
          "Caso complexo: otimização clínica e avaliação prévia pela cirurgia plástica.",
        ],
      },
      {
        t: "Cicatrização — fases e fatores modificáveis",
        itens: [
          "Inflamatória → proliferativa → remodelação: a proliferação só começa quando a inflamação termina — trauma cirúrgico prolonga a inflamação.",
          "Tabagismo, diabetes descompensado, anemia, hipotermia e hipotensão reduzem a oferta de oxigênio à pele.",
          "Preparo: clorexidina com álcool superior ao iodopovidona na infecção de sítio cirúrgico; tricotomia com aparador imediatamente antes (lâmina corta e contamina); cefazolina dentro de 1 hora antes da incisão (vancomicina isolada é inferior — associar outro agente).",
          "Uma única sutura de seda reduz em dez vezes o inóculo necessário para infecção; fios trançados abrigam bactérias; suturas com antibiótico reduzem infecção (INSALL cap. 106).",
        ],
      },
      {
        t: "Planejamento da incisão em joelho com cicatrizes",
        itens: [
          "Incisão mediana é a ideal; descolar pouco e sempre abaixo da fáscia subcutânea (o plexo subdérmico vem do anel peripatelar; a pele lateral tem menor tensão de oxigênio).",
          "Incisões longitudinais prévias podem ser reutilizadas; paramedianas podem ser incorporadas com pequena modificação.",
          "Várias longitudinais paralelas: usar a mais lateral, porque o suprimento predominante vem de medial (INSALL cap. 169; MASTER cap. 36). Incisões paralelas próximas isquemiam a ponte entre elas.",
          "Transversas (patela, osteotomia): cruzar a 90°. Oblíquas curtas (artroscopia, meniscectomia antiga): podem ser ignoradas. Oblíquas longas ou que cruzam a linha média: cuidado com o vértice estreito; ângulo menor que 60° entre as incisões → considerar alternativas.",
          "Incisão mais longa que cicatriza é melhor que curta com tração excessiva; afastadores, pinças e cautério nas bordas lesam a pele.",
          "Garrote reduz a tensão de oxigênio nas bordas; pressão recomendada de 125 mmHg acima da pressão arterial média (Clarke; INSALL cap. 169).",
          "No trauma (platô, fêmur distal): fasciotomias, extensões de feridas e pinos de fixador devem respeitar as vias definitivas e uma futura ATJ.",
        ],
        figs: ["INSALL Fig. 107.1", "INSALL Fig. 106.5"],
      },
      {
        t: "Alternativas pré-operatórias para pele de alto risco",
        itens: [
          "Incisão simulada (falsa): fazer a incisão e o descolamento sem artrotomia, fechar e observar; induz efeito de retardo (vascularização aumentada). Cicatrizou bem → ATJ com segurança. Desvantagem: dois procedimentos e, se não cicatrizar, uma ferida para tratar antes da artroplastia.",
          "Expansão tecidual: pele fina, aderida ou múltiplas incisões; expansor subcutâneo com porta proximal, injeções semanais/quinzenais (agulha 23G ou menor), retirado no dia da ATJ com dreno próprio da loja. Expansores retangulares, em crescente e redondos ganham cerca de 38%, 32% e 25% de área (INSALL cap. 107). Técnica preferida dos autores do cap. 169.",
          "Retalho profilático: pele enxertada, irradiada ou cicatriz muito aderida — excisar e cobrir com gastrocnêmio (medial ou lateral, muscular ou miocutâneo); lesões perto do polo superior podem exigir retalho livre.",
          "Matriz dérmica acelular pode reforçar pele fina, desde que em contato com tecido bem vascularizado.",
        ],
        figs: ["INSALL Fig. 107.2"],
      },
      {
        t: "Fechamento e curativo",
        itens: [
          "Everter as bordas (pontos em U verticais, intradérmica na junção dermoepidérmica ou grampos bem colocados); suturas não apertadas — o edema de 24–48 h as aperta.",
          "Cautério na menor potência eficaz, preferir bipolar; normotermia (aquecimento por baixo do paciente; ar forçado sem filtro pode contaminar).",
          "Ferida não deve secar nem macerar: pomada à base de petrolato ou película de poliuretano até epitelizar (1–2 semanas); se vazar sob a película, trocar para lavagem diária e pomada.",
          "Evitar fita circunferencial e meias até a coxa que dobram no joelho; inspecionar imobilizadores.",
        ],
      },
      {
        t: "Ferida pós-operatória: drenagem, hematoma e necrose",
        itens: [
          "Sinais precoces na primeira troca: equimose, flictenas, drenagem abundante ou persistente.",
          "Drenagem serossanguinolenta sem eritema/pus: curativo compressivo ou terapia por pressão negativa, imobilizar, suspender movimento passivo contínuo e ADM; a ferida tem prioridade sobre o movimento. Considerar suspender temporariamente anticoagulante e usar profilaxia mecânica.",
          "Antibiótico empírico com drenagem é controverso (pode mascarar infecção profunda).",
          "Drenagem além de 1 semana (alguns autores: se não parar após 5 dias de tratamento) ou hematoma grande/em expansão → desbridamento no centro cirúrgico: culturas profundas; se a artrotomia estiver aberta ou o hematoma for profundo, expor e lavar a prótese e trocar o polietileno; fechar sem tensão (às vezes retalho de gastrocnêmio).",
          "Retorno precoce à cirurgia por ferida: 0,33% de 17.784 ATJ; nesses joelhos, em 2 anos, cirurgia maior em 5,3% e infecção profunda em 6,0%, contra 0,6% e 0,8% nos demais (Galat). Evacuação de hematoma: 0,24%, com 12,3% de cirurgia maior e 13,6% de infecção profunda em 2 anos.",
          "Não espremer a ferida para drenar hematoma (contaminação retrógrada).",
          "Perda epidérmica superficial menor que 2–3 cm²: cicatrização secundária com curativos.",
          "Necrose de pele: tratar cedo e agressivamente. Pequenas (menos de 4 cm) sobre a patela ou acima: segunda intenção, enxerto de pele parcial ou retalho fasciocutâneo local. Sobre o tendão patelar/tuberosidade: retalho muscular, em geral gastrocnêmio medial (INSALL cap. 169). Imobilizar até delimitar a escara; desbridamento agressivo demais pode abrir para a articulação.",
          "Necrose de espessura total: desbridar e cobrir prontamente — a maioria cobre com gastrocnêmio medial + enxerto de pele parcial; retalho livre raramente (MASTER cap. 37).",
        ],
        figs: ["INSALL Fig. 169.2", "MASTER Fig. 37-1"],
      },
      {
        t: "Escada reconstrutiva",
        tabela: {
          cab: ["Opção", "Quando", "Pontos técnicos"],
          linhas: [
            ["Segunda intenção / curativos", "Perda superficial pequena, sem exposição", "Pomadas, desbridamento enzimático; pressão negativa"],
            ["Enxerto de pele parcial", "Cápsula íntegra, leito vascularizado, sem risco de expor prótese", "Embebição nas primeiras 48 h; circulação suficiente em 5–6 dias; curativo de reforço ou pressão negativa contra cisalhamento; retirar em 5–7 dias"],
            ["Retalho fasciocutâneo local", "Cobertura fina sobre tendão, articulação ou prótese", "Panturrilha posterior (instável em cerca de 1/3), safeno (perfurantes adequadas em cerca de 45%), genicular lateral (coxa distal, polo superolateral da patela)"],
            ["Gastrocnêmio medial", "Terço proximal da tíbia, joelho medial, tuberosidade, patela; prótese exposta", "Pedículo sural medial; ganha cerca de 2 cm soltando a origem ou escarificando a fáscia profunda; muscular + enxerto evita volume"],
            ["Gastrocnêmio lateral", "Defeitos laterais", "Arco limitado pela cabeça da fíbula; proteger o nervo fibular"],
            ["Retalho livre", "Defeito amplo, falha local, região suprapatelar", "Latíssimo do dorso é o mais usado (bom para leito infectado/irradiado); ALT, grácil, reto abdominal, antebraço radial; angio-TC se pulsos/ITB anormais ou trauma prévio"],
          ],
        },
        itens: [
          "Retalhos livres no joelho: cerca de 20% precisam de reexploração por trombose (o pedículo cruza a articulação), mas a sobrevida passa de 97% (INSALL cap. 107).",
          "Vasos receptores: femoral superficial no canal dos adutores, ramo descendente da circunflexa femoral lateral, poplítea, geniculares, surais, tibiais.",
        ],
        figs: ["INSALL Fig. 107.3", "INSALL Fig. 107.5", "INSALL Fig. 107.6"],
      },
    ],
    divergencias: [
      {
        tipo: "diverge",
        tema: "Incisão simulada: tempo e utilidade",
        texto:
          "INSALL cap. 107: incisão simulada 7–10 dias antes da ATJ (uma semana basta para o efeito de retardo). INSALL cap. 169: ATJ 1 a 3 semanas após a incisão simulada cicatrizar e técnica de aplicação limitada hoje, citada por razões históricas — os autores preferem a expansão tecidual.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Intervalo entre retalho profilático e ATJ",
        texto:
          "INSALL cap. 107: o retalho deve preceder a ATJ em algumas semanas a meses, e cobertura simultânea pode ser feita por equipes experientes. INSALL cap. 169: mínimo de 12 semanas entre a cobertura e a artroplastia.",
        fontes: ["INSALL"],
      },
      {
        tipo: "diverge",
        tema: "Antecedência da expansão tecidual",
        texto:
          "Cap. 107: expansor colocado no mínimo 8 semanas antes da ATJ. Cap. 169: reservar 8 a 10 semanas para o processo.",
        fontes: ["INSALL"],
      },
      {
        tipo: "concorda",
        tema: "Incisão mais lateral e gastrocnêmio medial",
        texto:
          "INSALL (caps. 169, 107) e MASTER (caps. 36 e 37) concordam: com várias incisões paralelas, usar a mais lateral; a maioria dos defeitos anteriores após ATJ é coberta com retalho de gastrocnêmio medial (com enxerto de pele), ficando o retalho livre para exceções.",
        fontes: ["INSALL", "MASTER"],
      },
      {
        tipo: "concorda",
        tema: "Drenagem persistente",
        texto:
          "INSALL cap. 169 e MASTER cap. 37 concordam: drenagem prolongada aumenta o risco de infecção periprotética; quando persiste, suspeitar de infecção e indicar desbridamento precoce em vez de antibiótico às cegas.",
        fontes: ["INSALL", "MASTER"],
      },
    ],
    manejo: [
      "Antes de operar: mapear e fotografar cicatrizes, saber a data e o tipo das cirurgias prévias, checar pulsos, tabagismo, glicemia, albumina e hemoglobina.",
      "Escolher a incisão: aproveitar a longitudinal (a mais lateral se várias); cruzar transversas a 90°; ângulo menor que 60° ou pele aderida/irradiada → plástica antes (expansor, retalho).",
      "No ato: descolamento mínimo e profundo à fáscia, cautério baixo, fechamento evertido sem tensão, curativo úmido/película.",
      "Pós-operatório: inspecionar na primeira troca; drenagem → compressão ou pressão negativa, imobilizar, pausar ADM.",
      "Drenagem que não para em cerca de 5–7 dias ou hematoma tenso → centro cirúrgico (culturas, lavagem, troca do polietileno se a artrotomia estiver aberta).",
      "Necrose pequena acima da patela → curativos/enxerto/fasciocutâneo; sobre tendão patelar/tuberosidade ou prótese exposta → gastrocnêmio medial sem demora.",
      "Defeito grande ou falha local → retalho livre com cirurgia plástica.",
      "Acompanhar com infectologista quando houver suspeita ou cultura positiva.",
    ],
    orientacoes: {
      conservador: [
        "Ferida em risco: imobilizador em extensão, elevação, curativo compressivo ou pressão negativa, sem ADM até estabilizar.",
        "Lavagem suave com água e sabão, secar com toques, pomada fina e curativo até epitelizar.",
      ],
      posop: [
        "Após enxerto de pele: curativo de reforço/pressão negativa por 5–7 dias, depois deixar o membro pendente gradualmente; hidratar o enxerto a longo prazo.",
        "Após retalho muscular: proteger o joelho e retomar a ADM conforme liberação da cirurgia plástica.",
        "Profilaxia de TVP mecânica enquanto a ferida não se estabiliza, se o anticoagulante for suspenso.",
      ],
      fisioterapia: [
        "Isometria de quadríceps e mobilização do tornozelo enquanto o joelho está imobilizado.",
        "Retomar flexão progressivamente quando a ferida estiver seca e estável.",
      ],
      pode: [
        "Manter a perna elevada e o curativo limpo e seco.",
        "Andar com o joelho imobilizado, se liberado.",
      ],
      naoPode: [
        "Fumar (atrasa a cicatrização).",
        "Molhar ou deixar a ferida aberta ao ar; aplicar gelo diretamente sobre pele em risco.",
        "Espremer a ferida ou ignorar secreção, vermelhidão ou febre.",
      ],
    },
    fontes: [
      { f: "INSALL", ref: "cap. 106 (Cicatrização dos Tecidos Moles), pp. PDF 1754–1780" },
      { f: "INSALL", ref: "cap. 107 (A Ferida Problemática), pp. PDF 1781–1798" },
      { f: "INSALL", ref: "cap. 169 (Complicações da ATJ — planejamento da incisão, ferida, hematoma, necrose de pele), pp. PDF 2992–2996" },
      { f: "MASTER", ref: "cap. 36 (incisão mais lateral) e cap. 37 (Wound Complications — gastrocnêmio medial)" },
    ],
  },
];
